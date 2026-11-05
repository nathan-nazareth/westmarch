// Quick CDP probe: what does the dictionary page actually show?
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].filter(Boolean).find((p) => { try { accessSync(p); return true; } catch { return false; } });
if (!CHROME) { console.error("no chrome"); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-probe-"));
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
const ev = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return r.result?.result?.value;
};
const goto = async (url) => {
  await send("Page.enable", {}, sid);
  await send("Page.navigate", { url }, sid);
  await new Promise((r) => setTimeout(r, 2500));
};

for (const q of ["mithril", "miruvor", "palant"]) {
  await goto(`${BASE}/guide/dictionary?q=${q}`);
  const txt = await ev(`(() => {
    const e = document.querySelector('.dict-entry');
    if (!e) return 'NO ENTRY';
    const t = e.querySelector('.dict-gloss').textContent;
    return JSON.stringify({ head: t.slice(0, 160), codes: [...t.slice(0,40)].map(c=>c.charCodeAt(0)) });
  })()`);
  console.log("=== " + q + " ===");
  console.log(txt);
}
rmSync(profile, { recursive: true, force: true });
chrome.kill();
