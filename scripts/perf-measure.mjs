// ── Performance measurement harness ──
// Drives the live app in headless Chrome and reports load times for every
// route the routine navigates. Uses performance.now() for client-side
// timing and Chrome's Navigation Timing API for server-side.

import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://localhost:3000";
const ROUTES = [
  "/",
  "/guide",
  "/guide/glossary",
  "/guide/dictionary",
  "/guide/verse",
  "/guide/request",
  "/guide/character/gandalf",
  "/guide/character/frodo",
  "/guide/character/aragorn",
  "/guide/place/moria",
  "/guide/place/mordor",
  "/guide/article/the-silmarils",
  "/arena",
  "/nightshift",
];

async function measure(page, url) {
  const navStart = Date.now();
  await page.goto(url, { waitUntil: "networkidle" });
  const navEnd = Date.now();
  const perf = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    const lcp = performance.getEntriesByType("largest-contentful-paint")[0];
    const ttfb = nav?.responseStart ?? 0;
    const fcp = paint.find((e) => e.name === "first-contentful-paint")?.startTime ?? 0;
    const lcpTime = lcp?.startTime ?? 0;
    return { ttfb, fcp, lcp: lcpTime, domReady: nav?.domContentLoadedEventEnd ?? 0, load: nav?.loadEventEnd ?? 0 };
  });
  return { url, serverMs: navEnd - navStart, ...perf };
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const results = [];
  for (const route of ROUTES) {
    try {
      const r = await measure(page, BASE + route);
      results.push(r);
      console.log(`${r.serverMs}ms server | ${r.ttfb}ms TTFB | ${r.fcp}ms FCP | ${r.lcp}ms LCP | ${route}`);
    } catch (e) {
      console.log(`FAIL: ${route} — ${e.message}`);
    }
  }
  await browser.close();
  const sorted = [...results].sort((a, b) => b.serverMs - a.serverMs);
  console.log("\n── Slowest routes ──");
  for (const r of sorted.slice(0, 5)) console.log(`${r.serverMs}ms ${r.url}`);
}

main().catch((e) => { console.error(e); process.exit(1); });