import fs from 'fs';

// Get all fighter slugs from roster
const rosterContent = fs.readFileSync('src/content/roster.ts', 'utf8');
const lines = rosterContent.split('\n');

const rosterSlugs = new Set<string>();
for (const line of lines) {
  // Look for slug patterns - they're usually in the first element of each row
  // Format: ["Name", "aliases", ...
  const match = line.match(/^\s*\["([^"]+)"/);
  if (match) {
    const name = match[1].toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    rosterSlugs.add(name);
  }
}

console.log('Total roster slugs:', rosterSlugs.size);

// Check the 24 canon-only entries
const canonOnlyEntries = [
  'gandalf|durins-bane',
  'gandalf-the-grey|durins-bane',
  'turin|glaurung',
  'glorfindel|durins-bane',
  'thorondor|morgoth-diminished',
  'gil-galad|elrond',
  'gil-galad|aragorn',
  'sauron|glaurung',
  'sauron|durins-bane',
  'durins-bane|durin-the-deathless',
  'legolas|boromir',
  'thingol|beleg',
  'thingol|finrod-felagund',
  'turin|tuor',
  'smaug|girion',
  'tuor|maeglin',
  'turin|beren',
  'turin|beleg',
  'thingol|gothmog',
  'tulkas|melkor-prime',
  'eonwe|sauron',
  'morgoth-diminished|ungoliant-hungry',
  'eol|aredhel',
  'watcher-in-the-water|oin',
];

for (const entry of canonOnlyEntries) {
  const [a, b] = entry.split('|');
  const aExists = rosterSlugs.has(a);
  const bExists = rosterSlugs.has(b);
  if (!aExists || !bExists) {
    console.log(`MISSING: ${entry} (a=${aExists}, b=${bExists})`);
  }
}
