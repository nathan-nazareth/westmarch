import { spawn } from "node:child_process";
import { accessSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].filter(Boolean)
  .find((p) => { try { accessSync(p); return true; } catch { return false; } });
if (!CHROME) { console.error("no chrome"); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-probe2-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("no chrome: " + buf)), 30000);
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
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid)).result?.result?.value;
await send("Page.enable", {}, sid);
await send("Page.navigate", { url: `${BASE}/guide/dictionary?q=palant%C3%ADr` }, sid);
await new Promise((r) => setTimeout(r, 3000));

const info = await ev(`(() => {
  const entries = [...document.querySelectorAll('.dict-entry')];
  const pal = entries.find(e => e.querySelector('.dict-word').textContent.includes('palant'));
  if (!pal) return 'NOT FOUND';
  const t = pal.querySelector('.dict-gloss').textContent;
  const bad = [...t].filter(c => c.charCodeAt(0) < 9 || (c.charCodeAt(0) > 13 && c.charCodeAt(0) < 32)).length;
  return JSON.stringify({
    word: pal.querySelector('.dict-word').textContent.trim().split(/\\s+/)[0],
    chars: t.length,
    controlChars: bad,
    hasBackslashN: t.includes('\\\\n'),
    startsWith: t.slice(0, 120),
    endsWith: t.slice(-90)
  }, null, 1);
})()`);
console.log(info);
chrome.kill();
process.exit(0);
