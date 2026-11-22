import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

async function runAudit() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Test guide page
  await page.goto('http://localhost:3000/guide.html', { waitUntil: 'networkidle' });
  
  const guideResults = await new AxeBuilder({ page }).analyze();
  
  console.log('=== GUIDE PAGE VIOLATIONS ===');
  if (guideResults.violations.length === 0) {
    console.log('No violations found!');
  } else {
    guideResults.violations.forEach(v => {
      console.log(`\n[${v.impact}] ${v.id}: ${v.description}`);
      console.log(`  Help: ${v.helpUrl}`);
      v.nodes.forEach(n => console.log(`  Node: ${n.html}`));
    });
  }
  
  // Test arena page
  await page.goto('http://localhost:3000/arena.html', { waitUntil: 'networkidle' });
  
  const arenaResults = await new AxeBuilder({ page }).analyze();
  
  console.log('\n=== ARENA PAGE VIOLATIONS ===');
  if (arenaResults.violations.length === 0) {
    console.log('No violations found!');
  } else {
    arenaResults.violations.forEach(v => {
      console.log(`\n[${v.impact}] ${v.id}: ${v.description}`);
      console.log(`  Help: ${v.helpUrl}`);
      v.nodes.forEach(n => console.log(`  Node: ${n.html}`));
    });
  }
  
  await browser.close();
}

runAudit().catch(console.error);
