#!/usr/bin/env node
// Simulate a user task: find Gandalf's power score and navigate between pages

import puppeteer from 'puppeteer';

async function simulateTask() {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  try {
    // Start at the guide home page
    console.log('Navigating to /guide...');
    await page.goto('http://localhost:3000/guide', { waitUntil: 'networkidle0' });
    
    // Wait for content to load - wait for the TOC to be populated
    await page.waitForFunction(() => {
      const toc = document.querySelector('.toc');
      return toc && toc.textContent.includes('Túrin');
    }, { timeout: 15000 });
    
    // Click on Gandalf link from the home page featured links
    console.log('Looking for Gandalf link...');
    const gandalfLink = await page.$('a[href="/guide/character/gandalf"]');
    if (!gandalfLink) {
      console.log('Gandalf not in featured links, trying search...');
      // Use search
      await page.type('#search-input', 'gandalf');
      await page.waitForSelector('#search-drop .opt', { timeout: 5000 });
      await page.click('#search-drop .opt');
    } else {
      await gandalfLink.click();
    }
    
    // Wait for character page to load
    await page.waitForFunction(() => {
      const profile = document.querySelector('.profile');
      return profile && profile.querySelector('h1')?.textContent?.includes('Gandalf');
    }, { timeout: 10000 });
    
    // Check if we're on Gandalf's page
    const name = await page.$eval('h1', el => el.textContent);
    console.log(`On page: ${name}`);
    
    // Look for power score - check if there's a power display
    const powerElement = await page.$('.powerline, .powernum, [class*="power"]');
    if (powerElement) {
      const power = await page.evaluate(el => el.textContent, powerElement);
      console.log(`Found power: ${power}`);
    } else {
      // Try to find effective power in the page
      const bodyText = await page.evaluate(() => document.body.textContent);
      const powerMatch = bodyText.match(/⚡?\s*(\d+\.?\d*)/);
      if (powerMatch) {
        console.log(`Found power score: ${powerMatch[1]}`);
      } else {
        console.log('No power score visible on character page');
      }
    }
    
    // Navigate back to contents - check for backlink
    const backlink = await page.$('a.backlink');
    if (backlink) {
      console.log('Backlink found, clicking to return to contents...');
      await backlink.click();
      await page.waitForFunction(() => {
        const toc = document.querySelector('.toc');
        return toc && toc.textContent.includes('Túrin');
      }, { timeout: 5000 });
      console.log('Successfully navigated back to contents');
    } else {
      console.log('No backlink found - navigation aid missing!');
    }
    
    // Now try the arena
    console.log('\n--- Testing Arena Navigation ---');
    await page.goto('http://localhost:3000/arena', { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => {
      const arena = document.querySelector('.arena');
      return arena && arena.querySelector('#input-a');
    }, { timeout: 10000 });
    
    // Search for Gandalf in arena
    await page.type('#input-a', 'gandalf');
    await page.waitForSelector('#drop-a .opt', { timeout: 5000 });
    const gandalfOption = await page.$('#drop-a .opt');
    if (gandalfOption) {
      await gandalfOption.click();
    }
    
    // Check if Gandalf's card shows power
    await page.waitForFunction(() => {
      const card = document.querySelector('#card-a');
      return card && !card.hidden && document.querySelector('#power-a')?.textContent;
    }, { timeout: 5000 });
    const powerA = await page.$eval('#power-a', el => el.textContent);
    console.log(`Gandalf's effective power in arena: ${powerA}`);
    
    // Check for breadcrumb or back navigation
    const arenaBacklink = await page.$('a[href="/guide"]');
    if (arenaBacklink) {
      const text = await page.evaluate(el => el.textContent, arenaBacklink);
      console.log(`Found guide link in arena: ${text}`);
    }
    
    console.log('\n--- Navigation Test Complete ---');
    
  } catch (error) {
    console.error('Error during simulation:', error);
  } finally {
    await browser.close();
  }
}

simulateTask();