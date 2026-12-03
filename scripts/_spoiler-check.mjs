// One-off: the gate label on the spoilers-on load path (the reported bug).
import { spawn } from "node:child_process";
import { accessSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = "tmp-spoiler-profile2";
const chrome = spawn(CHROME, [
  "--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${tmp}`, "--window-size=1280,1000",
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
await new Promise((r) => { ws.onopen = r; });
let mid = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
function send(method, params = {}) {
  return new Promise((resolve) => { const id = ++mid; pending.set(id, resolve); ws.send(JSON.stringify({ id, method, params })); });
}
async function ev(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) console.error("page error:", JSON.stringify(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails));
  return r.result?.result?.value;
}

const fails = [];
const check = (ok, what) => { console.log(`${ok ? "✓" : "✗"} ${what}`); if (!ok) fails.push(what); };

await send("Page.enable"); await send("Runtime.enable");
const go = async (url) => { await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 1500)); };
await go("http://localhost:3000/guide/character/turin");

// Turn spoilers ON the way the toggle does, then reload — the "land on the page" path.
await ev(`localStorage.setItem("redbook-endings","on"); 1`);
await go("http://localhost:3000/guide/character/turin");

check((await ev(`document.querySelectorAll(".deep-body.open").length`)) > 0, "spoilers on: ending body is open on landing");
const label = await ev(`document.querySelector(".deep-gate")?.textContent`);
check(label === "🕯️ Hide ending", `spoilers on: gate label reads "Hide ending" (got: ${JSON.stringify(label)})`);
const expanded = await ev(`document.querySelector(".deep-gate")?.getAttribute("aria-expanded")`);
check(expanded === "true", `spoilers on: aria-expanded true (got: ${JSON.stringify(expanded)})`);

await ev(`document.querySelector("#spoiler-toggle").click(); 1`);
await new Promise((r) => setTimeout(r, 300));
const offLabel = await ev(`document.querySelector(".deep-gate")?.textContent`);
check(offLabel === "🕯️ The ending is hidden — tap to read it now", `toggle off: label follows (got: ${JSON.stringify(offLabel)})`);

await ev(`document.querySelector(".deep-gate").click(); 1`);
await new Promise((r) => setTimeout(r, 300));
const backLabel = await ev(`document.querySelector(".deep-gate")?.textContent`);
check(backLabel === "🕯️ Hide ending", `gate click: label follows (got: ${JSON.stringify(backLabel)})`);

ws.close(); chrome.kill(); rmSync(tmp, { recursive: true, force: true, maxRetries: 3, retryDelay: 500 });
console.log(fails.length ? `${fails.length} FAILURES` : "All checks pass");
process.exit(fails.length ? 1 : 0);
