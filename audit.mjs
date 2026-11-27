import { ROSTER } from './src/content/roster.ts';
import { readdirSync } from 'fs';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';

const files = readdirSync('./images');
console.log(`Total image files: ${files.length}`);
console.log(`Total roster entries: ${ROSTER.length}`);

// Build character objects with slugs
const chars = ROSTER.map(([name, aliases, species, faction, ...rest]) => {
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return { name, aliases, slug, species, faction };
});

// For each character, find matching image
let matched = 0;
let unmatched = [];
let matchedFiles = new Set();

for (const char of chars) {
  const keys = portraitKeys(char);
  const match = matchPortraitFile(files, keys);
  if (match) {
    matched++;
    matchedFiles.add(match);
  } else {
    unmatched.push({ name: char.name, slug: char.slug, keys: Array.from(keys).slice(0, 5) });
  }
}

console.log(`\nMatched: ${matched}`);
console.log(`Unmatched: ${unmatched.length}`);

if (unmatched.length > 0) {
  console.log('\n--- UNMATCHED CHARACTERS ---');
  for (const u of unmatched) {
    console.log(`${u.name} (slug: ${u.slug}) - keys: ${u.keys.join(', ')}`);
  }
}

// Orphan files (images not matched to any character)
const allFilesSet = new Set(files);
const orphanFiles = files.filter(f => !matchedFiles.has(f));
console.log(`\n--- ORPHAN FILES (${orphanFiles.length}) ---`);
for (const f of orphanFiles) {
  console.log(f);
}

// Check for duplicates (multiple files matching same character)
console.log('\n--- DUPLICATE CHECK ---');
const charToFiles = new Map();
for (const char of chars) {
  const keys = portraitKeys(char);
  const matchingFiles = files.filter(f => {
    const stem = f.replace(/\.[^.]+$/, '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '');
    return keys.has(stem);
  });
  if (matchingFiles.length > 1) {
    console.log(`${char.name}: ${matchingFiles.join(', ')}`);
  }
}
