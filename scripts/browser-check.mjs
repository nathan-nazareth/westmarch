// ─── Minimal Chrome DevTools Protocol harness ──────────────────────────────
// Launches headless Chrome, opens a page, collects console messages and
// uncaught exceptions, evaluates JS in the page, and can screenshot.
// Used to verify the frontend after refactors.
//
// Usage: node scripts/browser-check.mjs <url> [--shot out.png] [--eval "js"]
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2];
const shotArg = process.argv.indexOf("--shot");
const evalArg = process.argv.indexOf("--eval");
const shot = shotArg > -1 ? process.argv[shotArg + 1] : null;
const evalJs = evalArg > -1 ? process.argv[evalArg + 1] : null;

const profile = mkdtempSync(join(tmpdir(), "wm-chrome-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,900",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

const wsUrl = await new Promise((resolve, reject) => {
  let buf = "";
  const t = setTimeout(() => reject(new Error("chrome did not start: " + buf)), 30000);
  chrome.stderr.on("data", (d) => {
    buf += d.toString();
    const m = buf.match(/ws:\/\/[^\s]+/);
    if (m) { clearTimeout(t); resolve(m[0]); }
  });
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
const send = (method, params = {}, sessionId) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params, ...(sessionId ? { sessionId } : {}) }));
  });

// Attach to the page target.
const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);
await send("Log.enable", {}, sid);
await send("Network.enable", {}, sid);

await send("Page.navigate", { url }, sid);
await new Promise((r) => setTimeout(r, 3500));

const problems = [];
for (const e of events) {
  if (e.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(e.params.type)) {
    problems.push(`console.${e.params.type}: ` + e.params.args.map((a) => a.value ?? a.description ?? a.type).join(" "));
  }
  if (e.method === "Runtime.exceptionThrown") {
    const d = e.params.exceptionDetails;
    problems.push("exception: " + (d.exception?.description || d.text));
  }
  if (e.method === "Log.entryAdded" && ["error", "warning"].includes(e.params.entry.level)) {
    problems.push(`log.${e.params.entry.level}: ${e.params.entry.text}`);
  }
  if (e.method === "Network.responseReceived" && e.params.response.status >= 400) {
    problems.push(`http ${e.params.response.status}: ${e.params.response.url}`);
  }
}

let evalResult = null;
const evalExpr = evalJs ?? `(document.getElementById("content")||document.body).innerText.slice(0,600)`;
if (evalJs || true) {
  const { result } = await send("Runtime.evaluate", { expression: evalExpr, returnByValue: true, awaitPromise: true }, sid);
  evalResult = result?.result?.value ?? result?.result?.description ?? null;
}

if (shot) {
  const { result } = await send("Page.captureScreenshot", { format: "png" }, sid);
  writeFileSync(shot, Buffer.from(result.data, "base64"));
}

console.log(JSON.stringify({ url, problems, evalResult }, null, 2));

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
