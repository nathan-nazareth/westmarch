import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const profile = mkdtempSync(join(tmpdir(), "wm-test-"));
const chrome = spawn("/usr/bin/google-chrome", [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

let buf = "";
const wsUrl = await new Promise((resolve) => {
  chrome.stderr.on("data", (d) => {
    buf += d.toString();
    const m = buf.match(/ws:\/\/[^\s]+/);
    if (m) resolve(m[0]);
  });
});

console.log("WS URL:", wsUrl);

const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));

let id = 0;
const pending = new Map();
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};

const send = (method, params = {}, sid) => new Promise((resolve) => {
  const n = ++id;
  pending.set(n, resolve);
  ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) }));
});

const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;

await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);

await send("Page.navigate", { url: "http://localhost:3000/guide/character/gandalf" }, sid);

// Wait for JS to execute - wait for title to change and content to render
await new Promise((r) => setTimeout(r, 5000));

const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? result?.result?.description ?? null;
};

console.log("Heading:", await ev("document.querySelector('h1')?.innerText"));
console.log("Breadcrumb:", await ev("document.querySelector('.breadcrumb')?.innerText"));
console.log("Power:", await ev("document.querySelector('.power-chip')?.innerText"));
console.log("Content:", await ev("document.getElementById('content')?.innerText.slice(0, 200)"));

ws.close();
chrome.kill();
rmSync(profile, { recursive: true, force: true });