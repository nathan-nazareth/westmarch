// ─── Navigation simulation — real Chrome, Puppeteer ────────────────────────
// Drives the Red Book as a user would: starts at the Contents page, follows a
// link to a character, and confirms the breadcrumb trail is present so the
// reader can see where they are and how to get back.
//
// node scripts/simulate-navigation.mjs http://127.0.0.1:3000
import puppeteer from "puppeteer-core";

const BASE = process.argv[2] || "http://127.0.0.1:3000";

const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/home/obi-wan-kenobi/.cache/puppeteer/chrome/linux-157.0.8103.78/chrome-linux64/chrome",
  headless: "new",
  pipe: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--window-size=1280,1000",
  ],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Start at the contents page.
await page.goto(`${BASE}/guide`, { waitUntil: "domcontentloaded", timeout: 30000 });
await page.waitForFunction(() => document.querySelector('#content a[href^="/guide/character/"]'), { timeout: 15000 });
const homeTitle = await page.title();
console.log(`[1] Contents page: title="${homeTitle}"`);

// 2. Follow the first Persons link to a character page.
const charLink = await page.$('a[href^="/guide/character/"]');
if (!charLink) {
  console.log("✗ FAIL: No character link found");
  const contentHtml = await page.$eval("#content", (el) => el.innerHTML).catch(() => "NO CONTENT");
  console.log("Content HTML:", contentHtml.slice(0, 500));
  await browser.close();
  process.exit(1);
}
const charHref = await (await charLink.getProperty("href")).jsonValue();
console.log(`[2] Clicking link to: ${charHref}`);

// Click and wait for the SPA navigation (no real page load)
await charLink.click();
await wait(3000);

const charTitle = await page.title();
console.log(`[3] Character page: title="${charTitle}"`);

// Debug: print the content HTML
const contentHtml = await page.$eval("#content", (el) => el.innerHTML).catch(() => "NO CONTENT");
console.log("Content HTML preview:", contentHtml.slice(0, 800));

// 4. The breadcrumb must be present and show the trail.
const breadcrumbHtml = await page.$eval("nav.breadcrumb, .breadcrumb, [class*='breadcrumb']", (el) => el.outerHTML).catch(() => null);
console.log(`[4] Breadcrumb HTML: ${breadcrumbHtml || "MISSING"}`);
const hasContents = breadcrumbHtml && breadcrumbHtml.includes('href="/guide"');
const hasSeparator = breadcrumbHtml && breadcrumbHtml.includes("›");
const hasCurrent = breadcrumbHtml && breadcrumbHtml.includes("bc-current");
console.log(`    trail → Contents / Hub / <name>: ${hasContents && hasSeparator && hasCurrent ? "✓" : "✗ FAIL"}`);

// 5. The Contents link in the breadcrumb must return to the guide (SPA nav).
if (hasContents) {
  await page.click('nav.breadcrumb a[href="/guide"], .breadcrumb a[href="/guide"]');
  await wait(1000);
  const backTitle = await page.title();
  console.log(`[5] Back to Contents: title="${backTitle}"`);
  const backOk = backTitle === homeTitle;
  console.log(`    returns to contents: ${backOk ? "✓" : "✗ FAIL"}`);
}

await browser.close();

const ok = hasContents && hasSeparator && hasCurrent && errors.length === 0;
if (errors.length) console.log(`console errors: ${errors.join(" | ")}`);
console.log(ok ? "\n✓ Navigation simulation passed" : `\n✗ FAILURES`);
process.exit(ok ? 0 : 1);
||||||| c06022e
// ─── Navigation simulation — real Chrome, Puppeteer ────────────────────────
// Drives the Red Book as a user would: starts at the Contents page, follows a
// link to a character, and confirms the breadcrumb trail is present so the
// reader can see where they are and how to get back.
//
//   node scripts/simulate-navigation.mjs http://127.0.0.1:3000
import puppeteer from "puppeteer-core";

const BASE = process.argv[2] || "http://127.0.0.1:3000";

const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/bin/google-chrome-stable",
  headless: "new",
  pipe: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--window-size=1280,1000",
  ],
});
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Start at the contents page.
await page.goto(`${BASE}/guide`, { waitUntil: "domcontentloaded", timeout: 30000 });
await page.waitForFunction(() => document.querySelector('#content a[href^="/guide/character/"]'), { timeout: 15000 });
const homeTitle = await page.title();
console.log(`[1] Contents page: title="${homeTitle}"`);

// 2. Follow the first Persons link to a character page.
const charLink = await page.$('a[href^="/guide/character/"]');
if (!charLink) {
  console.log("✗ FAIL: No character link found");
  const contentHtml = await page.$eval("#content", (el) => el.innerHTML).catch(() => "NO CONTENT");
  console.log("Content HTML:", contentHtml.slice(0, 500));
  await browser.close();
  process.exit(1);
}
const charHref = await (await charLink.getProperty("href")).jsonValue();
console.log(`[2] Clicking link to: ${charHref}`);

// Click and wait for the SPA navigation (no real page load)
await charLink.click();
await wait(3000);

const charTitle = await page.title();
console.log(`[3] Character page: title="${charTitle}"`);

// Debug: print the content HTML
const contentHtml = await page.$eval("#content", (el) => el.innerHTML).catch(() => "NO CONTENT");
console.log("Content HTML preview:", contentHtml.slice(0, 800));

// 4. The breadcrumb must be present and show the trail.
const breadcrumbHtml = await page.$eval("nav.breadcrumb, .breadcrumb, [class*='breadcrumb']", (el) => el.outerHTML).catch(() => null);
console.log(`[4] Breadcrumb HTML: ${breadcrumbHtml || "MISSING"}`);
const hasContents = breadcrumbHtml && breadcrumbHtml.includes('href="/guide"');
const hasSeparator = breadcrumbHtml && breadcrumbHtml.includes("›");
const hasCurrent = breadcrumbHtml && breadcrumbHtml.includes("bc-current");
console.log(`    trail → Contents / Hub / <name>: ${hasContents && hasSeparator && hasCurrent ? "✓" : "✗ FAIL"}`);

// 5. The Contents link in the breadcrumb must return to the guide (SPA nav).
if (hasContents) {
  await page.click('nav.breadcrumb a[href="/guide"], .breadcrumb a[href="/guide"]');
  await wait(1000);
  const backTitle = await page.title();
  console.log(`[5] Back to Contents: title="${backTitle}"`);
  const backOk = backTitle === homeTitle;
  console.log(`    returns to contents: ${backOk ? "✓" : "✗ FAIL"}`);
}

await browser.close();

const ok = hasContents && hasSeparator && hasCurrent && errors.length === 0;
if (errors.length) console.log(`console errors: ${errors.join(" | ")}`);
console.log(ok ? "\n✓ Navigation simulation passed" : `\n✗ FAILURES`);
process.exit(ok ? 0 : 1);
