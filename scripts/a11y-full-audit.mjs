import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { WebSocket } from "ws";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/snap/bin/chromium",
].filter(Boolean).find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});
if (!CHROME) { console.error("Chrome not found"); process.exit(1); }

const axeSource = readFileSync("./node_modules/axe-core/axe.min.js", "utf8");

const profile = mkdtempSync(join(tmpdir(), "wm-a11y-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=9222", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "--ozone-platform=headless", "--use-angle=swiftshader-webgl",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

let wsUrl = "";
for (let i = 0; i < 15; i++) {
  await new Promise((r) => setTimeout(r, 2000));
  try {
    const resp = await fetch("http://localhost:9222/json/version");
    const data = await resp.json();
    wsUrl = data.webSocketDebuggerUrl;
    console.log("Chrome debug port ready");
    break;
  } catch (e) {
    console.log(`Waiting for Chrome debug port... (${i+1}/15)`);
  }
}
if (!wsUrl) {
  console.error("Chrome debug port not ready");
  chrome.kill();
  process.exit(1);
}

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
  return result?.result?.value ?? result?.result?.description ?? null;
};

const pages = [
  "/arena", 
  "/guide", 
  "/guide/character/gandalf", 
  "/guide/place/rohan",
  "/guide/glossary",
  "/guide/verse",
  "/guide/dictionary",
  "/nightshift"
];

for (const path of pages) {
  console.log(`\n=== Testing ${path} ===`);
  await send("Page.navigate", { url: BASE + path }, sid);
  // Wait for network to settle
  await new Promise((r) => setTimeout(r, 3000));
  
  // Inject axe source directly
  await send("Runtime.evaluate", { expression: axeSource }, sid);

  const axeResult = await ev(`
    (async () => {
      if (typeof window.axe === 'undefined') return "AXE_UNDEFINED";
      try {
        const res = await window.axe.run(document, { 
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } 
        });
        return JSON.stringify(res);
      } catch (e) {
        return "AXE_ERROR: " + e.message;
      }
    })()
  `);
  
  console.log("Result length:", axeResult?.length || 0);
  if (axeResult && axeResult.startsWith("{")) {
    const parsed = JSON.parse(axeResult);
    console.log(`Violations: ${parsed.violations.length} | Passes: ${parsed.passes.length} | Incomplete: ${parsed.incomplete.length}`);
    for (const v of parsed.violations) {
      console.log(`  ✗ [${v.impact}] ${v.id}: ${v.description}`);
      console.log(`    Help: ${v.helpUrl}`);
      for (const node of v.nodes) {
        console.log(`    Target: ${node.target.join(" ")}`);
        if (node.html) console.log(`    HTML: ${node.html.slice(0, 200)}`);
      }
    }
    // Log incomplete items too
    if (parsed.incomplete.length > 0) {
      console.log("  ⚠ Incomplete checks (need manual review):");
      for (const v of parsed.incomplete) {
        console.log(`    - ${v.id}: ${v.description}`);
        console.log(`      Help: ${v.helpUrl}`);
        for (const node of v.nodes) {
          console.log(`      Target: ${node.target.join(" ")}`);
        }
      }
    }
  } else {
    console.log("Error:", axeResult);
  }
}

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}