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
||||||| e2331f5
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

// Wait for Chrome to start and get WebSocket URL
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

const pages = ["/arena", "/guide", "/guide/character/gandalf", "/nightshift"];

for (const path of pages) {
  console.log(`\n=== Testing ${path} ===`);
  await send("Page.navigate", { url: BASE + path }, sid);
  await new Promise((r) => setTimeout(r, 2000));
  
  // Inject axe source directly
  await send("Runtime.evaluate", { expression: axeSource }, sid);

  const axeResult = await ev(`
    (async () => {
      if (typeof window.axe === 'undefined') return "AXE_UNDEFINED";
      try {
        const res = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
        return JSON.stringify(res);
      } catch (e) {
        return "AXE_ERROR: " + e.message;
      }
    })()
  `);
  
  console.log("Result length:", axeResult?.length || 0);
  if (axeResult && axeResult.startsWith("{")) {
    const parsed = JSON.parse(axeResult);
    console.log(`Violations: ${parsed.violations.length} | Passes: ${parsed.passes.length}`);
    for (const v of parsed.violations) {
      console.log(`  ✗ [${v.impact}] ${v.id}: ${v.description}`);
      console.log(`    Help: ${v.helpUrl}`);
      for (const node of v.nodes) {
        console.log(`    Target: ${node.target.join(" ")}`);
      }
    }
  } else {
    console.log("Error:", axeResult);
  }
}

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
||||||| 883dc17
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
||||||| e2331f5
import puppeteer from "puppeteer";
import { AxePuppeteer } from "@axe-core/puppeteer";

const BASE = process.argv[2] || "http://localhost:3000";
const pages = [
  "/guide",
  "/guide/character/gandalf",
  "/guide/place/rohan",
  "/guide/glossary",
  "/guide/verse",
  "/guide/dictionary",
  "/arena",
  "/nightshift",
];

const browser = await puppeteer.launch({
  headless: "new",
  executablePath: "/home/obi-wan-kenobi/.cache/puppeteer/chrome-headless-shell/linux-157.0.8103.78/chrome-headless-shell-linux64/chrome-headless-shell",
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  timeout: 60000,
});
const results = [];
for (const path of pages) {
  const page = await browser.newPage();
  await page.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 30000 });
  // SPAs paint their content via JS — wait for the page's main region to be non-empty.
  await page.waitForFunction(
    "(document.getElementById('content') || document.getElementById('arena') || document.getElementById('book-page')) && (document.body.innerText || '').length > 80",
    { timeout: 20000 }
  ).catch(() => {});
  await new Promise((r) => setTimeout(r, 500));
  try {
    const report = await new AxePuppeteer(page).analyze();
    results.push({ path, violations: report.violations, passes: report.passes.length });
    console.log(`\n=== ${path} — ${report.violations.length} violations, ${report.passes.length} passes ===`);
    for (const v of report.violations) {
      console.log(`  ✗ [${v.id}] ${v.description}`);
      for (const n of v.nodes.slice(0, 4)) {
        console.log(`      ${n.target.join(", ")}`);
        for (const c of n.failureSummary) console.log(`        ${c}`);
      }
    }
  } catch (e) {
    console.log(`\n=== ${path} — ERROR: ${e.message} ===`);
    results.push({ path, error: e.message });
  }
  await page.close();
}
await browser.close();
const totalV = results.reduce((s, r) => s + (r.violations?.length || 0), 0);
console.log(`\nTOTAL: ${totalV} violations across ${results.length} pages`);
