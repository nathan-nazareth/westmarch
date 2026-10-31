// Drives the guide's interactive parts: spoiler toggle, header search,
// glossary filter, riddle guessing, and in-app link navigation.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile = mkdtempSync(join(tmpdir(), "wm-chrome-"));
const chrome = spawn(CHROME, ["--headless=new","--disable-gpu","--no-first-run","--remote-debugging-port=0",
  `--user-data-dir=${profile}`,"--window-size=1280,900","about:blank"], { stdio: ["ignore","pipe","pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = ""; const t = setTimeout(() => rej(new Error("no chrome: "+buf)), 30000);
  chrome.stderr.on("data", d => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } });
});
const ws = new WebSocket(wsUrl);
await new Promise(r => (ws.onopen = r));
let id = 0; const pending = new Map(); const events = [];
ws.onmessage = m => { const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  else if (msg.method) events.push(msg); };
const send = (method, params = {}, sid) => new Promise(r => { const n = ++id; pending.set(n, r);
  ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });
const { result: t } = await send("Target.getTargets");
const page = t.targetInfos.find(x => x.type === "page");
const { result: a } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = a.sessionId;
await send("Page.enable", {}, sid); await send("Runtime.enable", {}, sid); await send("Log.enable", {}, sid);
const evalJs = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? result?.result?.description ?? null;
};
const go = async (url) => { await send("Page.navigate", { url }, sid); await new Promise(r => setTimeout(r, 2500)); };
const base = process.argv[2] || "http://localhost:3000";
const out = {};

// 1. Spoiler toggle flips the deep-body open state and persists.
await go(`${base}/guide/character/gandalf`);
out.spoilerBefore = await evalJs(`document.querySelectorAll(".deep-body.open").length`);
await evalJs(`document.getElementById("spoiler-toggle").click(); 1`);
await new Promise(r => setTimeout(r, 200));
out.spoilerAfter = await evalJs(`document.querySelectorAll(".deep-body.open").length`);
out.spoilerLabel = await evalJs(`document.querySelector(".spoiler-label").textContent`);
out.spoilerStored = await evalJs(`localStorage.getItem("redbook-endings")`);

// 2. Header search returns suggestions.
await go(`${base}/guide`);
await evalJs(`const i=document.getElementById("search-input"); i.value="gandalf"; i.dispatchEvent(new Event("input")); 1`);
await new Promise(r => setTimeout(r, 900));
out.searchResults = await evalJs(`document.querySelectorAll("#search-drop .opt").length`);
out.searchFirst = await evalJs(`(document.querySelector("#search-drop .opt") || {}).innerText || ""`);

// 3. In-app link click navigates without a reload.
await go(`${base}/guide`);
await evalJs(`document.querySelector('a[href="/guide/character/turin"]').click(); 1`);
await new Promise(r => setTimeout(r, 1500));
out.linkNavPath = await evalJs(`location.pathname`);
out.linkNavTitle = await evalJs(`document.title`);

// 4. Glossary filter narrows the list.
await go(`${base}/guide/glossary`);
await evalJs(`const i=document.getElementById("gloss-filter"); i.value="moria"; i.dispatchEvent(new Event("input")); 1`);
await new Promise(r => setTimeout(r, 400));
out.glossCount = await evalJs(`document.getElementById("gloss-count").textContent`);
out.glossEntries = await evalJs(`document.querySelectorAll("#gloss-list .gloss-entry").length`);

// 5. Riddle: a correct guess marks the card solved.
await go(`${base}/guide/verse`);
out.riddleAnswer = await evalJs(`document.querySelector(".riddle-card")?.dataset.answer ?? ""`);
await evalJs(`const c=document.querySelector(".riddle-card"); const i=c.querySelector(".riddle-input");
  i.value=c.dataset.answer; c.querySelector(".riddle-guess-form").dispatchEvent(new Event("submit",{cancelable:true,bubbles:true})); 1`);
await new Promise(r => setTimeout(r, 400));
out.riddleSolved = await evalJs(`document.querySelectorAll(".riddle-card.solved").length`);
out.riddleScore = await evalJs(`document.getElementById("riddles-score")?.textContent ?? ""`);

const problems = [];
for (const e of events) {
  if (e.method === "Runtime.exceptionThrown") problems.push("exception: " + (e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text));
  if (e.method === "Log.entryAdded" && ["error","warning"].includes(e.params.entry.level)) problems.push(`log.${e.params.entry.level}: ${e.params.entry.text}`);
}
out.problems = problems;
console.log(JSON.stringify(out, null, 2));
ws.close(); chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
