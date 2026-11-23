import { DatabaseSync } from 'node:sqlite';
import { readdirSync } from 'fs';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';

function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}

function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Build all keys set
const allKeys = new Set();
const charKeys = new Map(); // slug -> keys
for (const c of chars) {
  const keys = portraitKeys(c);
  charKeys.set(c.slug, keys);
  for (const k of keys) allKeys.add(k);
}

// Check each image stem
const orphanImages = [];
const matchedImages = [];
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!allKeys.has(stem)) {
    orphanImages.push({ file: f, stem });
  } else {
    matchedImages.push({ file: f, stem });
  }
}

// Check each character
const unmatchedChars = [];
for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  if (!file) {
    unmatchedChars.push({ slug: c.slug, name: c.name, keys: Array.from(charKeys.get(c.slug)) });
  }
}

console.log(`=== Orphan images (${orphanImages.length}) ===`);
for (const o of orphanImages) {
  console.log(`  ${o.file} (stem: ${o.stem})`);
}

console.log(`\n=== Duplicate image stems ===`);
const stemCounts = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  stemCounts.set(stem, (stemCounts.get(stem) || 0) + 1);
}
for (const [stem, count] of stemCounts) {
  if (count > 1) {
    console.log(`  ${stem}: ${count} files`);
  }
}

console.log(`\n=== Unmatched characters (${unmatchedChars.length}) ===`);
for (const u of unmatchedChars) {
  console.log(`  ${u.name} (slug: ${u.slug}) keys: ${u.keys.join(', ')}`);
}

console.log(`\n=== Summary ===`);
console.log(`Characters: ${chars.length}`);
console.log(`Image files: ${files.length}`);
console.log(`Matched: ${matchedImages.length}`);
console.log(`Orphan images: ${orphanImages.length}`);
console.log(`Duplicate stem groups: ${Array.from(stemCounts.values()).filter(c => c > 1).length}`);
console.log(`Unmatched characters: ${unmatchedChars.length}`);