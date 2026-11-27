// Portrait audit script - cross-checks roster slugs against images/ using canonical matching rule

import { readFileSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

// Canonical matching rule from src/portrait.js
const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { slug, name, aliasesNorm } = char;
  const keys = new Set([clean(normalize(slug)), clean(normalize(name))]);
  for (const a of String(aliasesNorm).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

// Load roster
const rosterContent = readFileSync(join(ROOT, 'src/content/roster.ts'), 'utf-8');

// Parse roster entries - extract name, aliases, and generate slug
const rows = [];
const rowRegex = /\["([^"]+)",\s*"([^"]*)",/g;
let match;
while ((match = rowRegex.exec(rosterContent)) !== null) {
  const name = match[1];
  const aliases = match[2];
  rows.push({ name, aliases });
}

console.log(`Found ${rows.length} roster entries`);

// Generate slug for each entry (same logic as seed.ts)
function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const fighters = rows.map(r => ({
  name: r.name,
  aliases: r.aliases,
  slug: slugify(r.name),
  aliasesNorm: r.aliases,
  keys: portraitKeys({ slug: slugify(r.name), name: r.name, aliasesNorm: r.aliases })
}));

// Load image files
const imagesDir = join(ROOT, 'images');
const imageFileList = readdirSync(imagesDir).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
console.log(`Found ${imageFileList.length} image files`);

// Index images by normalized stem
const imageIndex = new Map();
for (let i = 0; i < imageFileList.length; i++) {
  const file = imageFileList[i];
  const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
  if (!imageIndex.has(stem)) {
    imageIndex.set(stem, { file, order: i });
  }
}

// Match each fighter
const matched = new Map(); // fighter name -> matched file
const usedImages = new Set(); // image files that matched
const unmatchedFighters = [];
const duplicateMatches = new Map(); // image file -> array of fighters

for (const fighter of fighters) {
  let match = null;
  let matchOrder = Infinity;
  for (const key of fighter.keys) {
    const candidate = imageIndex.get(key);
    if (candidate && candidate.order < matchOrder) {
      match = candidate;
      matchOrder = candidate.order;
    }
  }
  if (match) {
    matched.set(fighter.name, match.file);
    usedImages.add(match.file);
    if (!duplicateMatches.has(match.file)) {
      duplicateMatches.set(match.file, []);
    }
    duplicateMatches.get(match.file).push(fighter.name);
  } else {
    unmatchedFighters.push(fighter);
  }
}

// Find orphans (images not used by any fighter)
const orphans = imageFileList.filter(f => !usedImages.has(f));

// Find duplicates (images matched to multiple fighters)
const duplicates = new Map();
for (const [file, fighters] of duplicateMatches) {
  if (fighters.length > 1) {
    duplicates.set(file, fighters);
  }
}

console.log('\n=== SUMMARY ===');
console.log(`Total fighters: ${fighters.length}`);
console.log(`Matched: ${matched.size}`);
console.log(`Unmatched: ${unmatchedFighters.length}`);
console.log(`Total images: ${imageFileList.length}`);
console.log(`Used images: ${usedImages.size}`);
console.log(`Orphans: ${orphans.length}`);
console.log(`Duplicate matches: ${duplicates.size}`);

console.log('\n=== UNMATCHED FIGHTERS ===');
for (const f of unmatchedFighters) {
  console.log(`  ${f.name} (slug: ${f.slug}, aliases: ${f.aliases})`);
  console.log(`    Keys: ${Array.from(f.keys).join(', ')}`);
}

console.log('\n=== ORPHAN IMAGES ===');
for (const f of orphans) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  console.log(`  ${f} (stem: ${stem})`);
}

console.log('\n=== DUPLICATE MATCHES ===');
for (const [file, fighters] of duplicates) {
  console.log(`  ${file} -> ${fighters.join(', ')}`);
}

console.log('\n=== ALL MATCHES ===');
for (const [fighter, file] of matched) {
  const isDup = duplicates.has(file) ? ' [DUP]' : '';
  console.log(`  ${fighter} -> ${file}${isDup}`);
}