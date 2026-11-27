import { ROSTER } from './src/content/roster.ts';
import { readdirSync } from 'fs';
import { portraitKeys } from './src/portrait.js';

const files = readdirSync('./images');

const chars = ROSTER.map(([name, aliases, species, faction, ...rest]) => {
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return { name, aliases, slug, species, faction };
});

// For each file, show which character it matches and via which key
console.log('=== FILE MATCHES ===\n');
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '');
  const matchingChars = [];
  for (const char of chars) {
    const keys = portraitKeys(char);
    if (keys.has(stem)) {
      matchingChars.push({ name: char.name, key: stem });
    }
  }
  if (matchingChars.length === 1) {
    console.log(`  ${f} -> ${matchingChars[0].name} (via ${matchingChars[0].key})`);
  } else if (matchingChars.length > 1) {
    console.log(`  ${f} -> AMBIGUOUS: ${matchingChars.map(c => c.name).join(', ')}`);
  } else {
    console.log(`  ${f} -> ORPHAN (stem: ${stem})`);
  }
}
