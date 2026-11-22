import puppeteer from 'puppeteer';
import axeCore from 'axe-core';
import fs from 'fs';
import path from 'path';

async function runA11y() {
  const browser = await puppeteer.launch({ 
    headless: 'new', 
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    executablePath: '/usr/bin/google-chrome'
  });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:3000/arena', { waitUntil: 'networkidle2' });
  
  const results = await page.evaluate(async () => {
    // axe-core is available globally after addScriptTag
    return await axe.run(document, { 
      runOnly: {
        type: 'tag',
        values: ['wcag2aa']
      }
    });
  });
  
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
}

runA11y().catch(console.error);
