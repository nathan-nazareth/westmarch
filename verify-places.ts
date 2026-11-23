const fs = require('node:fs');
const path = require('node:path');
const files = fs.readdirSync('.tmp-books').filter(f => f.endsWith('.txt'));

// The 12 places in "The Far East, Far South & Outer World"
const farEastPlaces = [
  'burnt-lands-of-the-sun', 'cuivienen', 'dark-land', 'dorwinion',
  'far-harad', 'harondor', 'helcar', 'hildorien',
  'near-harad', 'orocarni', 'rhun-sea', 'walls-of-the-sun'
];

function grepInBooks(pattern: string): string[] {
  const hits: string[] = [];
  for (const f of files) {
    const content = fs.readFileSync(path.join('.tmp-books', f), 'utf8');
    const matches = content.match(new RegExp(pattern, 'i'));
    if (matches) hits.push(f);
  }
  return hits;
}

for (const slug of farEastPlaces) {
  console.log(`\n=== ${slug} ===`);
  for (const f of files) {
    const content = fs.readFileSync(path.join('.tmp-books', f), 'utf8');
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].toLowerCase().includes(slug.toLowerCase())) {
        console.log(`  ${f}:${i+1}: ${lines[i].substring(0, 120)}`);
      }
    }
  }
}
