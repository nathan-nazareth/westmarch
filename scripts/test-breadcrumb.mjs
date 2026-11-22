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