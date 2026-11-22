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
