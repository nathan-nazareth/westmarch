import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = process.argv[3] || "shot.png";
const URLPATH = process.argv[4] || "/guide/dictionary?q=palant%C3%ADr";
const CHROME = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].filter(Boolean)
  .find((p) => { try { accessSync(p); return true; } catch { return false; } });
if (!CHROME) { console.error("no chrome"); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-shot-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1100,1500",
  "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("no chrome")), 30000);
  chrome.stderr.on("data", (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) { clearTimeout(t); res(m[0]); } });
});
chrome.stderr.on("data", () => {});
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); } };
const send = (method, params = {}, sid) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });
const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Page.navigate", { url: BASE + URLPATH }, sid);
await new Promise((r) => setTimeout(r, 3000));
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }, sid);
writeFileSync(OUT, Buffer.from(shot.result.data, "base64"));
console.log("saved " + OUT);
chrome.kill();
process.exit(0);
