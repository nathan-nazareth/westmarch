#!/usr/bin/env node
// Performance measurement script for Westmarch
// Measures load times and identifies slow JS/CSS

import { chromium } from 'playwright';

async function measurePage(page, url, name) {
  const startTime = Date.now();
  
  // Track resource loading
  const resources = [];
  page.on('response', response => {
    resources.push({
      url: response.url(),
      type: response.request().resourceType(),
      status: response.status(),
      size: Number(response.headers()['content-length'] || 0),
      timing: response.timing()
    });
  });

  console.log(`\n📊 Measuring: ${name} (${url})`);
  
  const navStart = Date.now();
  const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  const navTime = Date.now() - navStart;
  
  // Wait for any async content
  await page.waitForTimeout(500);
  
  const totalTime = Date.now() - startTime;
  
  // Get performance metrics from the page
  const perfMetrics = await page.evaluate(() => {
    const perf = window.performance;
    const nav = perf.getEntriesByType('navigation')[0];
    const paint = perf.getEntriesByType('paint');
    const resources = perf.getEntriesByType('resource');
    
    return {
      domContentLoaded: nav?.domContentLoadedEventEnd - nav?.startTime,
      loadComplete: nav?.loadEventEnd - nav?.startTime,
      firstPaint: paint.find(p => p.name === 'first-paint')?.startTime,
      firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime,
      resourceCount: resources.length,
      totalResourceSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
      jsHeapSize: perf.memory?.usedJSHeapSize,
      jsHeapTotal: perf.memory?.totalJSHeapSize
    };
  });
  
  // Find slow resources
  const slowResources = resources
    .filter(r => r.timing && (r.timing.responseEnd - r.timing.requestStart) > 100)
    .sort((a, b) => (b.timing.responseEnd - b.timing.requestStart) - (a.timing.responseEnd - a.timing.requestStart))
    .slice(0, 10);
  
  console.log(`  Navigation time: ${navTime}ms`);
  console.log(`  Total time: ${totalTime}ms`);
  console.log(`  DOMContentLoaded: ${perfMetrics.domContentLoaded?.toFixed(1) || 'N/A'}ms`);
  console.log(`  Load complete: ${perfMetrics.loadComplete?.toFixed(1) || 'N/A'}ms`);
  console.log(`  First paint: ${perfMetrics.firstPaint?.toFixed(1) || 'N/A'}ms`);
  console.log(`  FCP: ${perfMetrics.firstContentfulPaint?.toFixed(1) || 'N/A'}ms`);
  console.log(`  Resources: ${perfMetrics.resourceCount}`);
  console.log(`  Total transfer: ${(perfMetrics.totalResourceSize / 1024).toFixed(1)} KB`);
  console.log(`  JS Heap: ${(perfMetrics.jsHeapSize / 1024 / 1024).toFixed(1)} MB / ${(perfMetrics.jsHeapTotal / 1024 / 1024).toFixed(1)} MB`);
  
  if (slowResources.length > 0) {
    console.log(`  ⚠️  Slow resources (>100ms):`);
    for (const r of slowResources) {
      const duration = r.timing.responseEnd - r.timing.requestStart;
      console.log(`    ${duration.toFixed(0)}ms - ${r.url} (${r.type})`);
    }
  }
  
  return { name, url, navTime, totalTime, perfMetrics, slowResources };
}

async function measureSearch(page, query) {
  console.log(`\n🔍 Testing search: "${query}"`);
  
  const input = page.locator('#search-input');
  await input.fill(query);
  await page.waitForTimeout(200); // debounce
  
  const startTime = Date.now();
  const dropdown = page.locator('#search-drop');
  await page.waitForFunction(() => document.querySelector('#search-drop .opt') !== null, { timeout: 5000 });
  const searchTime = Date.now() - startTime;
  
  console.log(`  Search response time: ${searchTime}ms`);
  return searchTime;
}

async function measureArenaSearch(page, query) {
  console.log(`\n⚔️ Testing arena search: "${query}"`);
  
  const input = page.locator('#input-a');
  await input.fill(query);
  await page.waitForTimeout(200);
  
  const startTime = Date.now();
  await page.waitForFunction(() => document.querySelector('#drop-a .opt') !== null, { timeout: 5000 });
  const searchTime = Date.now() - startTime;
  
  console.log(`  Arena search response time: ${searchTime}ms`);
  return searchTime;
}

async function run() {
  console.log('🚀 Starting Westmarch performance tests...');
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  // Enable console logging
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('❌ Console error:', msg.text());
  });
  
  page.on('pageerror', err => {
    console.log('❌ Page error:', err.message);
  });
  
  const results = [];
  
  // Test Guide pages
  console.log('\n========== GUIDE PAGES ==========');
  results.push(await measurePage(page, 'http://localhost:3000/guide', 'Guide Home'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/glossary', 'Glossary'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/dictionary', 'Dictionary'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/verse', 'Verse'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/request', 'Request'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/character/aragorn', 'Character: Aragorn'));
  results.push(await measurePage(page, 'http://localhost:3000/guide/place/moria', 'Place: Moria'));
  
  // Test search performance
  console.log('\n========== SEARCH TESTS ==========');
  await page.goto('http://localhost:3000/guide', { waitUntil: 'networkidle' });
  await measureSearch(page, 'aragorn');
  await measureSearch(page, 'mithril');
  await measureSearch(page, 'nazgul');
  await measureSearch(page, 'gondor');
  
  // Test Arena pages
  console.log('\n========== ARENA PAGES ==========');
  results.push(await measurePage(page, 'http://localhost:3000/arena', 'Arena'));
  
  await page.goto('http://localhost:3000/arena', { waitUntil: 'networkidle' });
  await measureArenaSearch(page, 'aragorn');
  await measureArenaSearch(page, 'gandalf');
  await measureArenaSearch(page, 'sauron');
  
  // Test Night Shift
  console.log('\n========== NIGHT SHIFT ==========');
  results.push(await measurePage(page, 'http://localhost:3000/nightshift', 'Night Shift'));
  
  // Summary
  console.log('\n========== SUMMARY ==========');
  console.log('\nPage Load Times:');
  for (const r of results) {
    console.log(`  ${r.name}: ${r.navTime}ms (DOM: ${r.perfMetrics.domContentLoaded?.toFixed(0) || 'N/A'}ms, FCP: ${r.perfMetrics.firstContentfulPaint?.toFixed(0) || 'N/A'}ms)`);
  }
  
  const avgNav = results.reduce((sum, r) => sum + r.navTime, 0) / results.length;
  console.log(`\nAverage navigation time: ${avgNav.toFixed(0)}ms`);
  
  await browser.close();
  console.log('\n✅ Performance tests complete!');
}

run().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});