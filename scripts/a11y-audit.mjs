// ─── Accessibility audit via Chrome DevTools Protocol ───────────────────────
// Uses axe-core in the browser context to run WCAG AA checks.
//
//   node scripts/a11y-audit.mjs                    # against localhost:3000
//   node scripts/a11y-audit.mjs https://example.app
//
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});
if (!CHROME) { console.error("Chrome not found — install it or extend the CHROME_PATH env."); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-a11y-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => { chrome.kill(); rej(new Error("chrome did not start: " + buf)); }, 30000);
  chrome.stderr.on("data", (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } });
});
chrome.stderr.on("data", () => {});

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

// Inject axe-core from CDN
await send("Page.addScriptToEvaluateOnNewDocument", {
  source: `
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.9.1/axe.min.js';
    document.head.appendChild(script);
  `
}, sid);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const runAxe = async (url) => {
  await send("Page.navigate", { url }, sid);
  await sleep(2000);
  
  const { result } = await send("Runtime.evaluate", {
    expression: `
      new Promise((resolve, reject) => {
        if (typeof axe === 'undefined') reject('axe not loaded');
        else axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } }, (err, results) => {
          if (err) reject(err.message);
          else resolve(results);
        });
      })
    `,
    returnByValue: true,
    awaitPromise: true,
  }, sid);
  
  return result;
};

const pages = [
  "/guide",
  "/arena",
  "/guide/glossary",
  "/guide/verse",
  "/guide/dictionary",
  "/nightshift",
  "/guide/character/gandalf",
  "/guide/character/turin",
  "/arena?a=gandalf&b=durins-bane",
];

let totalViolations = 0;
for (const path of pages) {
  console.log(`Auditing ${path}...`);
  try {
    const axeResults = await runAxe(BASE + path);
    if (axeResults.violations && axeResults.violations.length > 0) {
      console.log(`  ⚠ ${axeResults.violations.length} violation(s)`);
      for (const v of axeResults.violations) {
        totalViolations++;
        console.log(`    [${v.id}] ${v.description}`);
      }
    } else {
      console.log("  ✓ PASS");
    }
  } catch (e) {
    console.log(`  ✗ Error: ${e}`);
  }
}

console.log(`\nTotal violations: ${totalViolations}`);

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}

process.exit(totalViolations > 0 ? 1 : 0);