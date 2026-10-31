// Captures a screenshot of a page — used to compare a refactor's output
// against the original pixel for pixel.
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium"]
  .find((p) => { try { accessSync(p); return true; } catch { return false; } });

const profile = mkdtempSync(join(tmpdir(), "wm-shot-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--remote-debugging-port=0",
  `--user-data-dir=${profile}`, "--window-size=1280,1000", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = ""; const t = setTimeout(() => rej(new Error("no chrome")), 30000);
  chrome.stderr.on("data", (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } });
});
chrome.stderr.on("data", () => {});
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); } };
const send = (method, params = {}, sid) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });
const { result: t } = await send("Target.getTargets");
const page = t.targetInfos.find((x) => x.type === "page");
const { result: a } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = a.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);

const [,, url, outFile, fullPage] = process.argv;
await send("Page.navigate", { url }, sid);
await new Promise((r) => setTimeout(r, 3000));
const opts = { format: "png" };
if (fullPage === "--full") {
  const { result: m } = await send("Page.getLayoutMetrics", {}, sid);
  const h = Math.ceil(m.cssContentSize?.height || 1000);
  opts.captureBeyondViewport = true;
  opts.clip = { x: 0, y: 0, width: 1280, height: h, scale: 1 };
}
const { result } = await send("Page.captureScreenshot", opts, sid);
writeFileSync(outFile, Buffer.from(result.data, "base64"));
console.log("wrote", outFile);
ws.close(); chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
