// One-off: repro for "dropdown click sometimes opens the wrong fighter".
// Types a partial query, then clicks the SECOND option with a slow mouse
// hold (150ms > the 80ms blur timer). Expect: #name-a equals the clicked
// option's name, not the top match's.
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});
if (!CHROME) { console.error("Chrome not found"); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-click-"));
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
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
const send = (method, params = {}, sid) =>
  new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });

const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);

const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? null;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await send("Page.navigate", { url: "http://localhost:3000/arena" }, sid);
await sleep(1800);

// Type a partial query with several matches.
// Clear the prefill first, then type a partial query with several matches.
await ev(`(i => { i.value = ""; i.dispatchEvent(new Event("input")); i.focus(); })(document.querySelector("#input-a")); true`);
await send("Input.insertText", { text: "saur" }, sid);
await sleep(600); // search debounce + render

const info = await ev(`(() => {
  const opts = [...document.querySelectorAll("#drop-a .opt")].filter(o => o.dataset.slug);
  const pick = (o) => {
    const r = o.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, slug: o.dataset.slug, name: o.querySelector(".who")?.textContent.split(" aka ")[0].trim() };
  };
  return { count: opts.length, second: opts[1] ? pick(opts[1]) : null, first: opts[0] ? pick(opts[0]) : null };
})()`);
console.log(`options: ${info.count}; clicking 2nd: "${info.second?.name}"`);

// Slow human click: mousedown, hold 150ms (> the 80ms blur timer), mouseup.
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: info.second.x, y: info.second.y, button: "left", clickCount: 1 }, sid);
await sleep(150);
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: info.second.x, y: info.second.y, button: "left", clickCount: 1 }, sid);
await sleep(300);

const shown = await ev(`document.querySelector("#name-a")?.textContent.trim()`);
const pass = shown === info.second.name;
console.log(`shown: "${shown}"  expected: "${info.second.name}"  → ${pass ? "PASS" : "FAIL"}`);
ws.close();
chrome.kill();
process.exit(pass ? 0 : 1);
