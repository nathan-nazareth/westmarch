// ─── Request trace — every network request with its own timing ───────────
// Prints one line per request: start → end, bytes, and the URL. Makes the
// slow requests and the request count obvious.
//
//   node scripts/trace-requests.mjs http://localhost:3123 /guide
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const PATHS = (process.argv[3] || "/,/guide,/arena").split(",");
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => { try { accessSync(p); return true; } catch { return false; } });
if (!CHROME) { console.error("Chrome not found."); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-trace-"));
const chrome = spawn(CHROME, [
  "--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("chrome did not start")), 30000);
  const drain = (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } };
  chrome.stdout.on("data", drain);
  chrome.stderr.on("data", drain);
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
const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? null;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const p of PATHS) {
  events.length = 0;
  await send("Network.clearBrowserCache", {}, sid);
  await send("Page.navigate", { url: BASE + p }, sid);
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    await sleep(200);
    if ((await ev("document.readyState")) === "complete") break;
  }
  await sleep(3000);

  // Pair each request with its response and finish time.
  const starts = new Map();
  const rows = [];
  for (const e of events) {
    if (e.method === "Network.requestWillBeSent") {
      starts.set(e.params.requestId, { url: e.params.request.url, t: e.params.timestamp, method: e.params.request.method });
    } else if (e.method === "Network.responseReceived") {
      const s = starts.get(e.params.requestId);
      if (s) {
        rows.push({
          url: s.url.replace(BASE, "") || "/",
          method: s.method,
          start: s.t,
          end: e.params.timestamp,
          status: e.params.response.status,
          bytes: e.params.response.encodedDataLength || 0,
          type: e.params.type,
        });
      }
    }
  }
  const t0 = Math.min(...rows.map((r) => r.start));
  console.log("\n===== " + p + " =====  " + rows.length + " requests");
  const byType = {};
  for (const r of rows) {
    const k = r.type || "Other";
    (byType[k] = byType[k] || { n: 0, bytes: 0 });
    byType[k].n++;
    byType[k].bytes += r.bytes;
  }
  for (const [k, v] of Object.entries(byType)) console.log(`  ${k.padEnd(12)} ${String(v.n).padStart(3)} reqs  ${(v.bytes / 1024).toFixed(0).padStart(6)} KB`);
  console.log("  --- requests, in completion order ---");
  for (const r of rows.sort((a, b) => a.end - b.end)) {
    const s = ((r.start - t0) * 1000).toFixed(0);
    const e = ((r.end - t0) * 1000).toFixed(0);
    console.log(`  ${s.padStart(5)}→${e.padStart(5)}ms ${String(r.bytes).padStart(8)}B ${String(r.status).padStart(3)} ${r.type?.padEnd(9) || ""} ${r.url.slice(0, 70)}`);
  }
}
chrome.kill();
process.exit(0);
