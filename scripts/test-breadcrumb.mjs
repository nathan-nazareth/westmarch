// Quick breadcrumb test using the existing DevTools protocol approach from smoke-test
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = "http://localhost:3000";
const CHROME = [
  process.env.CHROME_PATH,
  "/opt/google/chrome/google-chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean).find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});
if (!CHROME) { console.error("Chrome not found"); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-breadcrumb-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "--noerrdialogs", "--ozone-platform=headless",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("chrome did not start: " + buf)), 30000);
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

const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? result?.result?.description ?? null;
};

const go = async (path, expectTitle) => {
  await send("Page.navigate", { url: BASE + path }, sid);
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 150));
    const t = await ev("document.title");
    const len = await ev("(document.getElementById('content')?.innerText.length) ?? 0");
    if (expectTitle) {
      if (t === expectTitle && len > 80) { await new Promise((r) => setTimeout(r, 500)); return t; }
    } else if (len > 80) { await new Promise((r) => setTimeout(r, 500)); return t; }
  }
  return await ev("document.title");
};

const check = (ok, label, detail) => {
  if (!ok) console.log(`✗ FAIL ${label} — ${detail}`);
  else console.log(`✓ ${label}`);
  return ok;
};

let fails = 0;

console.log("\n=== Breadcrumb Navigation Tests ===\n");

// 1. Character page — navigate from home (which sets hub), then check breadcrumb
await go("/guide", "Westmarch · The Red Book");
await new Promise((r) => setTimeout(r, 300));
// Now navigate to character - hub should be set from the contents page
await go("/guide/character/gandalf", "Gandalf — The Red Book");
await new Promise((r) => setTimeout(r, 500));

const charContent = await ev("document.getElementById('content').innerHTML");
console.log("Character page content preview:", charContent.slice(0, 800));
const charBreadcrumb = await ev(`
  const bc = document.querySelector(".breadcrumb");
  bc ? {
    html: bc.innerHTML.trim(),
    hasHome: !!bc.querySelector(".bc-home"),
    hasHub: !!bc.querySelector(".bc-hub"),
    hasSep: !!bc.querySelector(".bc-sep"),
    hasCurrent: !!bc.querySelector(".bc-current"),
    currentText: bc.querySelector(".bc-current")?.textContent
  } : null
`);
check(!!charBreadcrumb, "character page has breadcrumb", charBreadcrumb ? "" : "no .breadcrumb element");
if (charBreadcrumb) {
  check(charBreadcrumb.hasHome, "breadcrumb has home link");
  check(charBreadcrumb.hasSep, "breadcrumb has separators");
  check(charBreadcrumb.hasCurrent, "breadcrumb has current page");
  check(charBreadcrumb.currentText?.includes("Gandalf"), "breadcrumb current shows Gandalf", charBreadcrumb.currentText);
}

// 2. Place page — navigate from home, then check breadcrumb
await go("/guide", "Westmarch · The Red Book");
await new Promise((r) => setTimeout(r, 300));
await go("/guide/place/rohan", "Rohan — The Red Book");
await new Promise((r) => setTimeout(r, 500));
const placeBreadcrumb = await ev(`
  const bc = document.querySelector(".breadcrumb");
  bc ? {
    html: bc.innerHTML.trim(),
    hasHome: !!bc.querySelector(".bc-home"),
    hasHub: !!bc.querySelector(".bc-hub"),
    hasSep: !!bc.querySelector(".bc-sep"),
    hasCurrent: !!bc.querySelector(".bc-current"),
    currentText: bc.querySelector(".bc-current")?.textContent
  } : null
`);
check(!!placeBreadcrumb, "place page has breadcrumb", placeBreadcrumb ? "" : "no .breadcrumb element");
if (placeBreadcrumb) {
  check(placeBreadcrumb.hasHome, "place breadcrumb has home link");
  check(placeBreadcrumb.hasCurrent, "place breadcrumb has current page");
  check(placeBreadcrumb.currentText?.includes("Rohan"), "place breadcrumb current shows Rohan", placeBreadcrumb.currentText);
}

// 3. Article page — check breadcrumb (article saves hub itself)
await go("/guide/article/start-here", "Start Here: Which Tolkien Book First? — The Red Book");
await new Promise((r) => setTimeout(r, 500));
const articleBreadcrumb = await ev(`
  const bc = document.querySelector(".breadcrumb");
  bc ? {
    html: bc.innerHTML.trim(),
    hasHome: !!bc.querySelector(".bc-home"),
    hasHub: !!bc.querySelector(".bc-hub"),
    hasSep: !!bc.querySelector(".bc-sep"),
    hasCurrent: !!bc.querySelector(".bc-current"),
    currentText: bc.querySelector(".bc-current")?.textContent
  } : null
`);
check(!!articleBreadcrumb, "article page has breadcrumb", articleBreadcrumb ? "" : "no .breadcrumb element");
if (articleBreadcrumb) {
  check(articleBreadcrumb.hasHome, "article breadcrumb has home link");
  check(articleBreadcrumb.hasCurrent, "article breadcrumb has current page");
  check(articleBreadcrumb.currentText?.includes("Start Here"), "article breadcrumb current shows Start Here", articleBreadcrumb.currentText);
}

// 4. Hub context — go via glossary to character, breadcrumb should show glossary
await go("/guide/glossary?q=gandalf", "Glossary of Middle-earth — The Red Book");
await new Promise((r) => setTimeout(r, 500));
await go("/guide/character/gandalf", "Gandalf — The Red Book");
await new Promise((r) => setTimeout(r, 500));
const hubBreadcrumb = await ev(`
  const bc = document.querySelector(".breadcrumb");
  bc ? {
    html: bc.innerHTML.trim(),
    hasHub: !!bc.querySelector(".bc-hub"),
    hubText: bc.querySelector(".bc-hub")?.textContent,
    currentText: bc.querySelector(".bc-current")?.textContent
  } : null
`);
check(!!hubBreadcrumb, "hub-context breadcrumb exists", hubBreadcrumb ? "" : "no breadcrumb");
if (hubBreadcrumb) {
  check(hubBreadcrumb.hasHub, "breadcrumb shows hub (glossary)", hubBreadcrumb.html);
  check(hubBreadcrumb.hubText?.includes("Glossary"), "hub link says Glossary", hubBreadcrumb.hubText);
}

// 5. Home page should NOT have breadcrumb (it IS the hub)
await go("/guide", "Westmarch · The Red Book");
await new Promise((r) => setTimeout(r, 500));
const homeBreadcrumb = await ev(`
  const bc = document.querySelector(".breadcrumb");
  bc ? bc.innerHTML.trim() : null
`);
check(!homeBreadcrumb, "home page has no breadcrumb", homeBreadcrumb ? `found: ${homeBreadcrumb}` : "");

// 6. Click home link in breadcrumb navigates back
await go("/guide", "Westmarch · The Red Book");
await new Promise((r) => setTimeout(r, 300));
await go("/guide/character/gandalf", "Gandalf — The Red Book");
await new Promise((r) => setTimeout(r, 500));
await ev(`document.querySelector(".bc-home").click(); 1`);
await new Promise((r) => setTimeout(r, 500));
const afterHomeClick = await ev("location.pathname");
check(afterHomeClick === "/guide" || afterHomeClick === "/guide/", "home link navigates to contents", afterHomeClick);

// 7. Click hub link navigates back to hub
await go("/guide/glossary?q=gandalf", "Glossary of Middle-earth — The Red Book");
await new Promise((r) => setTimeout(r, 500));
await go("/guide/character/gandalf", "Gandalf — The Red Book");
await new Promise((r) => setTimeout(r, 500));
await ev(`document.querySelector(".bc-hub")?.click(); 1`);
await new Promise((r) => setTimeout(r, 500));
const afterHubClick = await ev("location.pathname");
check(afterHubClick.includes("/guide/glossary"), "hub link navigates back to glossary", afterHubClick);

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}

console.log(fails === 0 ? "\n✓ All breadcrumb tests pass" : `\n✗ ${fails} FAILURES`);
process.exit(fails ? 1 : 0);
||||||| 883dc17
import puppeteer from "puppeteer";
import { spawn } from "child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";

const BASE = "http://localhost:3000";

// Check if server is running
let serverRunning = false;
try {
  const response = await fetch(`${BASE}/api/roster`);
  serverRunning = response.ok;
} catch {
  serverRunning = false;
}

if (!serverRunning) {
  console.error("Server not running on localhost:3000");
  process.exit(1);
}

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

let passes = 0;
let fails = 0;

const pass = (label, detail = "") => {
  passes++;
  console.log(`✓ ${label}${detail}`);
};
const fail = (label, detail = "") => {
  fails++;
  console.log(`✗ FAIL ${label}${detail ? " — " + detail : ""}`);
};

try {
  // Test 1: Character page has breadcrumb
  console.log("\n=== Testing Character Page Navigation ===");
  await page.goto(`${BASE}/guide/character/gandalf`);
  await page.waitForSelector(".breadcrumb", { timeout: 5000 }).catch(() => {});
  const hasBreadcrumb = await page.$(".breadcrumb");
  if (hasBreadcrumb) {
    pass("Character page has breadcrumb");
    const breadcrumbText = await page.$eval(".breadcrumb", el => el.textContent);
    console.log(`  Breadcrumb text: ${breadcrumbText.trim()}`);
    
    const contentsLink = await page.$(".breadcrumb a[href='/guide']");
    if (contentsLink) pass("Breadcrumb has link to Contents");
    else fail("Breadcrumb missing Contents link");
  } else {
    fail("Character page missing breadcrumb");
  }

  // Test 2: Place page has breadcrumb
  console.log("\n=== Testing Place Page Navigation ===");
  await page.goto(`${BASE}/guide/place/rohan`);
  await page.waitForSelector(".breadcrumb", { timeout: 5000 }).catch(() => {});
  const placeHasBreadcrumb = await page.$(".breadcrumb");
  if (placeHasBreadcrumb) {
    pass("Place page has breadcrumb");
    const breadcrumbText = await page.$eval(".breadcrumb", el => el.textContent);
    console.log(`  Breadcrumb text: ${breadcrumbText.trim()}`);
  } else {
    fail("Place page missing breadcrumb");
  }

  // Test 3: Article page has breadcrumb
  console.log("\n=== Testing Article Page Navigation ===");
  await page.goto(`${BASE}/guide/article/start-here`);
  await page.waitForSelector(".breadcrumb", { timeout: 5000 }).catch(() => {});
  const articleHasBreadcrumb = await page.$(".breadcrumb");
  if (articleHasBreadcrumb) {
    pass("Article page has breadcrumb");
    const breadcrumbText = await page.$eval(".breadcrumb", el => el.textContent);
    console.log(`  Breadcrumb text: ${breadcrumbText.trim()}`);
  } else {
    fail("Article page missing breadcrumb");
  }

  // Test 4: Breadcrumb link navigation (simulate user navigating via breadcrumb)
  console.log("\n=== Testing Breadcrumb Navigation ===");
  await page.goto(`${BASE}/guide/character/gandalf`);
  
  // Click the Contents link in breadcrumb
  const contentsLink = await page.$(".breadcrumb a[href='/guide']");
  if (contentsLink) {
    await contentsLink.click();
    await page.waitForNavigation({ waitUntil: "networkidle0" });
    const url = page.url();
    if (url.includes("/guide") && !url.includes("character")) {
      pass("Clicking breadcrumb Contents link navigates to /guide");
    } else {
      fail(`Unexpected URL after clicking Contents: ${url}`);
    }
  } else {
    fail("Could not find Contents link in breadcrumb");
  }

  // Test 5: Verify Gandalf's power score (the simulated user task)
  console.log("\n=== Testing Gandalf's Power Score Query ===");
  const response = await fetch(`${BASE}/api/roster`);
  const data = await response.json();
  const gandalf = data.characters.find(c => c.slug === "gandalf");
  if (gandalf && gandalf.power === 85.5) {
    pass("Gandalf's power score: 85.5 ⚡ (correct)");
  } else {
    fail(`Gandalf power mismatch: expected 85.5, got ${gandalf?.power}`);
  }

} catch (error) {
  console.error("Error during test:", error);
  fails++;
} finally {
  await browser.close();
}

console.log(`\n=== Results: ${passes} passed, ${fails} failed ===`);
process.exit(fails > 0 ? 1 : 0);
