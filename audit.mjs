import fs from 'fs';
import puppeteer from 'puppeteer-core';

const axeSource = fs.readFileSync('./node_modules/axe-core/axe.min.js', 'utf8');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/home/obi-wan-kenobi/.cache/puppeteer/chrome/linux-158.0.8127.36/chrome-linux64/chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/arena', { waitUntil: 'networkidle0', timeout: 60000 });
  
  // Inject axe-core
  await page.evaluate(axeSource);
  
  // Run axe
  const results = await page.evaluate(async () => {
    return await axe.run({ runOnly: { type: 'tag', values: ['wcag2aa'] } });
  });
  
  console.log('Violations:', results.violations.length);
  results.violations.forEach(v => {
    console.log('\n---');
    console.log('Rule:', v.id);
    console.log('Impact:', v.impact);
    console.log('Description:', v.description);
    console.log('Help:', v.help);
    console.log('Nodes:', v.nodes.length);
    v.nodes.forEach(n => {
      console.log('  Target:', n.target);
      console.log('  HTML:', n.html.substring(0, 200));
      console.log('  Failure:', n.failureSummary);
    });
  });
  
  await browser.close();
})();
