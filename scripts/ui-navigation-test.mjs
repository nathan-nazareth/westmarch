#!/usr/bin/env node

/**
 * UI Navigation Test Script
 * Simulates user tasks and checks for navigation aids using HTTP API
 */

import { readFileSync, accessSync } from "node:fs";

const BASE = process.argv[2] || "http://localhost:3000";

// Colors for output
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

let testCount = 0;
let passCount = 0;
let failCount = 0;
const issues = [];

function log(message, type = 'info') {
  const colors = { info: YELLOW, pass: GREEN, fail: RED };
  console.log(`${colors[type]}${message}${RESET}`);
}

async function checkBreadcrumbs(html, context) {
  testCount++;
  const hasBreadcrumb = html.includes('class="backlink"') || 
                        html.includes('.hub-back') || 
                        html.includes('class="breadcrumb"');
  
  if (hasBreadcrumb) {
    passCount++;
    log(`  ✓ Has breadcrumb/backlink`, 'pass');
    return true;
  } else {
    failCount++;
    issues.push(`Missing breadcrumb on: ${context}`);
    log(`  ✗ Missing breadcrumb/backlink on: ${context}`, 'fail');
    return false;
  }
}

async function checkNavigationButtons(html, context) {
  testCount++;
  const hasNav = html.includes('nav') || 
                 html.includes('nav-tabs') || 
                 html.includes('pagination') ||
                 html.includes('href="/guide') ||
                 html.includes('href="/arena') ||
                 html.includes('href="/"');
  
  if (hasNav) {
    passCount++;
    log(`  ✓ Has navigation elements`, 'pass');
    return true;
  } else {
    failCount++;
    issues.push(`Missing navigation on: ${context}`);
    log(`  ✗ Missing navigation elements on: ${context}`, 'fail');
    return false;
  }
}

async function checkPageLinks(html, context) {
  testCount++;
  const linkCount = (html.match(/<a[^>]*href=/g) || []).length;
  const meaningfulLinkCount = (html.match(/href="\/(guide|arena|)"/g) || []).length;
  
  if (linkCount > 0) {
    passCount++;
    log(`  ✓ Has ${linkCount} navigation links (${meaningfulLinkCount} site links)`, 'pass');
    return true;
  } else {
    failCount++;
    issues.push(`No navigation links on: ${context}`);
    log(`  ✗ No navigation links on: ${context}`, 'fail');
    return false;
  }
}

async function checkPowerDisplay(html, context, expectedPower) {
  testCount++;
  const hasPowerClass = html.includes('class="power"') || 
                        html.includes('class*="pw"') ||
                        html.includes('Effective power') ||
                        html.includes('powerline');
  
  if (hasPowerClass) {
    passCount++;
    log(`  ✓ Power display mechanism exists`, 'pass');
    return true;
  }
  
  failCount++;
  issues.push(`Power display mechanism not found for: ${context}`);
  log(`  ✗ Power display mechanism not found on: ${context}`, 'fail');
  return false;
}

async function fetchHtml(path) {
  try {
    const response = await fetch(`${BASE}${path}`);
    return await response.text();
  } catch (e) {
    console.log(`  ✗ Failed to fetch ${path}: ${e.message}`, 'fail');
    return null;
  }
}

async function fetchJson(path) {
  try {
    const response = await fetch(`${BASE}${path}`);
    return await response.json();
  } catch (e) {
    console.log(`  ✗ Failed to fetch ${path}: ${e.message}`, 'fail');
    return null;
  }
}

async function runTests() {
  log('\n=== UI Navigation Test Suite ===\n', 'info');
  
  // Test 1: Simulate user finding Gandalf's power score
  log('Test: Find Gandalf\'s power score via search', 'info');
  
  // Check Gandalf in roster API
  const gandalfData = await fetchJson('/api/character/gandalf');
  if (gandalfData && gandalfData.power) {
    log(`  ✓ Gandalf\'s power score in API: ${gandalfData.power} ⚡`, 'pass');
    passCount++;
    testCount++;
  } else {
    failCount++;
    testCount++;
    issues.push('Gandalf power score not in API');
    log(`  ✗ Gandalf power score not found in API`, 'fail');
  }
  
  // Navigate to Gandalf's page
  const gandalfHtml = await fetchHtml('/guide/character/gandalf');
  if (gandalfHtml) {
    testCount++;
    log('\nChecking Gandalf character page navigation...', 'info');
    await checkBreadcrumbs(gandalfHtml, 'gandalf');
    await checkNavigationButtons(gandalfHtml, 'gandalf');
    await checkPageLinks(gandalfHtml, 'gandalf');
    await checkPowerDisplay(gandalfHtml, 'gandalf', '85.5');
  } else {
    log('  ✗ Could not fetch Gandalf page HTML', 'fail');
  }
  
  // Test 2: Check Contents page
  log('\nChecking Contents page navigation...', 'info');
  const contentsHtml = await fetchHtml('/guide');
  if (contentsHtml) {
    await checkBreadcrumbs(contentsHtml, 'contents');
    await checkNavigationButtons(contentsHtml, 'contents');
    await checkPageLinks(contentsHtml, 'contents');
  }
  
  // Test 3: Check Arena page
  log('\nChecking Arena page navigation...', 'info');
  const arenaHtml = await fetchHtml('/arena');
  if (arenaHtml) {
    await checkBreadcrumbs(arenaHtml, 'arena');
    await checkNavigationButtons(arenaHtml, 'arena');
    await checkPageLinks(arenaHtml, 'arena');
  }
  
  // Test 4: Check Place page
  log('\nChecking Place page navigation...', 'info');
  const placeHtml = await fetchHtml('/guide/place/lothlorien');
  if (placeHtml) {
    await checkBreadcrumbs(placeHtml, 'lothlorien');
    await checkNavigationButtons(placeHtml, 'lothlorien');
    await checkPageLinks(placeHtml, 'lothlorien');
  }
  
  // Test 5: Check Article page
  log('\nChecking Article page navigation...', 'info');
  const articleHtml = await fetchHtml('/guide/article/start-here');
  if (articleHtml) {
    await checkBreadcrumbs(articleHtml, 'start-here');
    await checkNavigationButtons(articleHtml, 'article');
    await checkPageLinks(articleHtml, 'article');
  }
  
  // Test 6: Check arena fight page (verdict)
  log('\nChecking Arena fight resolution...', 'info');
  const fightData = await fetchJson('/api/fight', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ a: 'gandalf', b: 'durins-bane' })
  });
  
  if (fightData && fightData.winner) {
    log(`  ✓ Arena fight resolved: ${fightData.winner.name} wins (power: ${fightData.winner.power})`, 'pass');
    passCount++;
    testCount++;
  } else {
    failCount++;
    testCount++;
    issues.push('Arena fight could not be resolved');
    log(`  ✗ Arena fight could not be resolved`, 'fail');
  }
  
  // Test 7: Check rosters
  log('\nChecking Roster API...', 'info');
  const roster = await fetchJson('/api/roster');
  if (roster && roster.characters && roster.characters.length > 0) {
    const gandalf = roster.characters.find(c => c.slug === 'gandalf');
    if (gandalf && gandalf.power) {
      log(`  ✓ Gandalf found in roster with power ${gandalf.power} ⚡`, 'pass');
    } else {
      log(`  ✗ Gandalf not found in roster`, 'fail');
    }
    passCount++;
    testCount++;
  } else {
    failCount++;
    testCount++;
    issues.push('Roster API not working');
    log(`  ✗ Roster API not working`, 'fail');
  }
  
  // Summary
  log('\n=== Test Summary ===', 'info');
  log(`\nTotal: ${testCount} tests`, 'info');
  log(`${GREEN}Passed: ${passCount}${RESET}`, 'pass');
  log(`${RED}Failed: ${failCount}${RESET}`, 'fail');
  
  if (issues.length > 0) {
    log(`\n${YELLOW}Issues found:${RESET}`, 'info');
    issues.forEach((issue, i) => console.log(`  ${i + 1}. ${issue}`));
  }
  
  // Return exit code based on failures
  if (failCount > 0) {
    process.exit(1);
  }
}

runTests();