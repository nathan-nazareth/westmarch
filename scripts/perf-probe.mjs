// ─── Perf probe — real Chrome, DevTools protocol, zero dependencies ────────
// Measures what the user actually feels: navigation timing, bytes over the
// wire, request count, and long tasks on each page.
//
//   node scripts/perf-probe.mjs http://localhost:3123
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chromium",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => { try { accessSync(p); return true; } catch { return false; } });
if (!CHROME) { console.error("Chrome not found."); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-perf-"));
const chrome = spawn(CHROME, [
  "--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("chrome did not start: " + buf)), 30000);
  const drain = (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } };
  chrome.stdout.on("data", drain);
  chrome.stderr.on("data", drain);
  chrome.stdout.on("data", () => {});
  chrome.stderr.on("data", () => {});
});

const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const events = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  else if (msg.method) events.push(msg);
};
const send = (method, params = {}, sid) =>
  new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });

const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);
await send("Network.enable", {}, sid);
await send("Performance.enable", {}, sid);

const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? null;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Bytes actually transferred per URL, from the network events.
const bytesByUrl = new Map();
const countByUrl = new Map();
const watchNet = () => {
  for (const e of events) {
    if (e.method === "Network.responseReceived") {
      const r = e.params.response;
      const k = r.url.replace(BASE, "") || "/";
      bytesByUrl.set(k, (bytesByUrl.get(k) || 0) + (r.encodedDataLength || 0));
      countByUrl.set(k, (countByUrl.get(k) || 0) + 1);
    }
  }
};

const paths = process.argv[3] ? process.argv[3].split(",") : ["/", "/guide", "/arena"];
for (const p of paths) {
  bytesByUrl.clear(); countByUrl.clear(); events.length = 0;
  await send("Network.clearBrowserCache", {}, sid);
  await send("Page.navigate", { url: BASE + p }, sid);
  // Wait for the page to settle.
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    await sleep(200);
    const ready = await ev("document.readyState");
    if (ready === "complete") break;
  }
  await sleep(2500); // let late fetches and images land

  const timing = await ev(`JSON.stringify((() => {
    const n = performance.getEntriesByType('navigation')[0];
    const res = performance.getEntriesByType('resource');
    const paints = performance.getEntriesByType('paint').map(p => ({ name: p.name, start: Math.round(p.startTime) }));
    return {
      ttfb: Math.round(n.responseStart),
      domContentLoaded: Math.round(n.domContentLoadedEventEnd),
      load: Math.round(n.loadEventEnd),
      paints,
      resourceCount: res.length,
      transferBytes: res.reduce((s, r) => s + (r.transferSize || 0), 0),
      encodedBytes: res.reduce((s, r) => s + (r.encodedBodySize || 0), 0),
      decodedBytes: res.reduce((s, r) => s + (r.decodedBodySize || 0), 0),
      slowest: res.map(r => ({ url: r.name.replace(location.origin, ''), start: Math.round(r.startTime), dur: Math.round(r.duration), enc: r.encodedBodySize, dec: r.decodedBodySize }))
        .sort((a,b) => b.dur - a.dur).slice(0, 8),
      domNodes: document.getElementsByTagName('*').length,
    };
  })())`);

  // Long tasks via PerformanceObserver is not retroactive; use the timeline instead.
  const metrics = await ev(`JSON.stringify((() => {
    const l = performance.getEntriesByType('longtask') || [];
    return { longtasks: l.length, longest: l.map(x => Math.round(x.duration)).sort((a,b)=>b-a).slice(0,5) };
  })())`);

  const t = JSON.parse(timing || "{}");
  const m = JSON.parse(metrics || "{}");
  watchNet();
  const top = [...bytesByUrl.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  console.log("\n=== " + p + " ===");
  console.log(`ttfb ${t.ttfb}ms  DCL ${t.domContentLoaded}ms  load ${t.load}ms  paints ${JSON.stringify(t.paints)}`);
  console.log(`requests ${t.resourceCount}  transfer ${Math.round(t.transferBytes/1024)}KB  encoded ${Math.round(t.encodedBytes/1024)}KB  decoded ${Math.round(t.decodedBytes/1024)}KB  domNodes ${t.domNodes}`);
  console.log("slowest resources: " + (t.slowest || []).map(s => `${s.url} ${s.dur}ms ${Math.round(s.enc/1024)}KB->${Math.round(s.dec/1024)}KB`).join("\n                 "));
  console.log("heaviest bytes: " + top.map(([u, b]) => `${u} ${Math.round(b/1024)}KB x${countByUrl.get(u)}`).join(", "));
}

chrome.kill();
rmSync(profile, { recursive: true, force: true });
process.exit(0);
