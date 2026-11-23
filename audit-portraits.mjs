import { portraitKeys } from './src/portrait.js';
import { ROSTER } from './src/content/roster.ts';
import fs from 'fs';

// Parse roster to get all fighters with their keys
const fighters = [];
for (const row of ROSTER) {
  const [name, aliases, species, faction, ...rest] = row;
  // Generate slug from name (lowercase, spaces to hyphens, remove special chars)
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  
  const char = { slug, name, aliasesNorm: aliases };
  const keys = portraitKeys(char);
  fighters.push({ name, slug, keys: Array.from(keys) });
}

// Get all image files
const files = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Normalize function from portrait.js
const normalize = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, '');

// Match each fighter to images
console.log('=== FIGHTER MATCHES ===');
const matched = new Set();
const unmatchedFighters = [];
for (const f of fighters) {
  let found = null;
  for (const file of files) {
    const stem = clean(normalize(file.replace(/\.[^.]+$/, '')));
    if (f.keys.includes(stem)) {
      found = file;
      matched.add(file);
      break;
    }
  }
  if (found) {
    console.log(`OK: ${f.name} -> ${found}`);
  } else {
    console.log(`MISSING: ${f.name} (slug: ${f.slug}, keys: ${f.keys.join(', ')})`);
    unmatchedFighters.push(f);
  }
}

console.log('\n=== ORPHAN IMAGES ===');
const orphans = files.filter(f => !matched.has(f));
for (const o of orphans) {
  console.log(`ORPHAN: ${o}`);
}

console.log('\n=== DUPLICATES (multiple images for same fighter) ===');
// Check for duplicates by seeing which images match which fighters
const fileToFighters = {};
for (const file of files) {
  const stem = clean(normalize(file.replace(/\.[^.]+$/, '')));
  const matchingFighters = fighters.filter(f => f.keys.includes(stem));
  if (matchingFighters.length > 1) {
    console.log(`FILE ${file} matches: ${matchingFighters.map(f => f.name).join(', ')}`);
  }
  if (matchingFighters.length > 0) {
    fileToFighters[file] = matchingFighters.map(f => f.name);
  }
}

// Check fighters with multiple images
const fighterToFiles = {};
for (const [file, fnames] of Object.entries(fileToFighters)) {
  for (const fname of fnames) {
    if (!fighterToFiles[fname]) fighterToFiles[fname] = [];
    fighterToFiles[fname].push(file);
  }
}
for (const [fname, flist] of Object.entries(fighterToFiles)) {
  if (flist.length > 1) {
    console.log(`FIGHTER ${fname} has ${flist.length} images: ${flist.join(', ')}`);
  }
}

console.log('\n=== SUMMARY ===');
console.log(`Total fighters: ${fighters.length}`);
console.log(`Matched: ${fighters.length - unmatchedFighters.length}`);
console.log(`Unmatched: ${unmatchedFighters.length}`);
console.log(`Total images: ${files.length}`);
console.log(`Orphans: ${orphans.length}`);