/* eslint-env node */
/* global process, console */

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
    "--disable-gpu",
  ],
});

const page = await browser.newPage();
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => {
  errors.push(err.message);
});

console.log(`[1] Loading ${BASE} …`);
await page.goto(BASE, { waitUntil: "domcontentloaded" });

const homeTitle = await page.title();
console.log(`    title: "${homeTitle}"`);

const hasContents = await page.$("section[aria-labelledby='contents-heading']") !== null;
console.log(`    has contents section: ${hasContents ? "✓" : "✗ FAIL"}`);

const firstLink = await page.$("section[aria-labelledby='contents-heading'] a");
if (!firstLink) {
  console.log("    ✗ FAIL: no link found in contents");
  await browser.close();
  process.exit(1);
}
const firstLinkText = await firstLink.evaluate((a) => a.textContent?.trim());
console.log(`[2] Following first link: "${firstLinkText}" …`);
await firstLink.click();
await page.waitForNavigation({ waitUntil: "domcontentloaded" });

const charTitle = await page.title();
console.log(`    title: "${charTitle}"`);

const hasSeparator = await page.$("nav[aria-label='Breadcrumb']") !== null;
console.log(`    has breadcrumb nav: ${hasSeparator ? "✓" : "✗ FAIL"}`);

const hasCurrent = await page.$("nav[aria-label='Breadcrumb'] [aria-current='page']") !== null;
console.log(`    breadcrumb shows current page: ${hasCurrent ? "✓" : "✗ FAIL"}`);

const breadcrumbLinks = await page.$$("nav[aria-label='Breadcrumb'] a");
if (breadcrumbLinks.length === 0) {
  console.log("    ✗ FAIL: no links in breadcrumb");
} else {
  const lastLink = breadcrumbLinks[breadcrumbLinks.length - 1];
  const href = await lastLink.evaluate((a) => a.getAttribute("href"));
  console.log(`[3] Clicking breadcrumb back link: ${href}`);
  await lastLink.click();
  await page.waitForNavigation({ waitUntil: "domcontentloaded" });

  const backTitle = await page.title();
  console.log(`    title: "${backTitle}"`);
  const backOk = backTitle === homeTitle;
  console.log(`    returns to contents: ${backOk ? "✓" : "✗ FAIL"}`);
}

await browser.close();

const ok = hasContents && hasSeparator && hasCurrent && errors.length === 0;
if (errors.length) console.log(`console errors: ${errors.join(" | ")}`);
console.log(ok ? "\n✓ Navigation simulation passed" : `\n✗ FAILURES`);
process.exit(ok ? 0 : 1);