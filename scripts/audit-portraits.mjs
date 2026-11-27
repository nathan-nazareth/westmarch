import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { readdirSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");

// Portrait matching logic (copied from src/portrait.js)
const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
  const keys = new Set([clean(normalize(slug)), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

const PORTRAIT_EXTENSION = /\.(png|jpe?g|webp|gif|svg)$/i;
const PORTRAIT_INDEX_CACHE = new WeakMap();

function portraitIndex(files) {
  const cached = PORTRAIT_INDEX_CACHE.get(files);
  if (cached) return cached;

  const index = new Map();
  for (let order = 0; order < files.length; order++) {
    const file = files[order];
    if (!PORTRAIT_EXTENSION.test(file)) continue;
    const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
    if (!index.has(stem)) index.set(stem, { file, order });
  }
  PORTRAIT_INDEX_CACHE.set(files, index);
  return index;
}

function matchPortraitFile(files, keys) {
  const index = portraitIndex(files);
  let match = null;
  for (const key of keys) {
    const candidate = index.get(key);
    if (candidate && (!match || candidate.order < match.order)) match = candidate;
  }
  return match?.file ?? null;
}

// Get image files
const imagesDir = resolve(ROOT, "images");
const imageFiles = readdirSync(imagesDir).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Parse roster.ts directly to get all entries - use a better approach
const rosterContent = readFileSync(resolve(ROOT, "src/content/roster.ts"), "utf-8");

// Find all array entries by looking for lines starting with ["Name"
const entries = [];
const lines = rosterContent.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  // Match lines like: ["Name", "aliases", "Species", "Faction", ...
  // But entries can span multiple lines or be on the same line
  // Let's use a simpler approach: find all [" patterns
  const matches = [...line.matchAll(/\["([^"]+)",\s*"([^"]*)",\s*"([^"]+)",\s*"([^"]+)"/g)];
  for (const match of matches) {
    const [, name, aliases, species, faction] = match;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    entries.push({ name, aliases, species, faction, slug });
  }
}

console.log(`=== PORTRAIT AUDIT ===`);
console.log(`Roster entries: ${entries.length}`);
console.log(`Image files: ${imageFiles.length}`);
console.log("");

// Build allKeys map for orphan detection
const allKeys = new Map();
for (const entry of entries) {
  const keys = portraitKeys({ slug: entry.slug, name: entry.name, aliasesNorm: entry.aliases });
  for (const key of keys) {
    if (!allKeys.has(key)) allKeys.set(key, []);
    allKeys.get(key).push(entry);
  }
}

// Check each roster entry
console.log("=== ROSTER ENTRIES WITHOUT IMAGES ===");
let missingCount = 0;
for (const entry of entries) {
  const keys = portraitKeys({ slug: entry.slug, name: entry.name, aliasesNorm: entry.aliases });
  const match = matchPortraitFile(imageFiles, keys);
  if (!match) {
    missingCount++;
    console.log(`MISSING: ${entry.name} (slug: ${entry.slug})`);
    console.log(`  Keys: ${[...keys].join(", ")}`);
    console.log(`  Aliases: ${entry.aliases}`);
  }
}
console.log(`Total missing: ${missingCount}`);
console.log("");

// Check for orphans (images not matching any roster entry)
console.log("=== ORPHAN IMAGES (no matching roster entry) ===");
let orphanCount = 0;
const orphanFiles = [];
for (const file of imageFiles) {
  const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
  if (!allKeys.has(stem)) {
    orphanCount++;
    orphanFiles.push({ file, stem });
    console.log(`ORPHAN: ${file} (stem: ${stem})`);
  }
}
console.log(`Total orphans: ${orphanCount}`);
console.log("");

// Check for duplicates (multiple images matching the same roster entry)
console.log("=== DUPLICATE IMAGES FOR SAME FIGHTER ===");
const fileToEntries = new Map();
for (const file of imageFiles) {
  const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
  const matchedEntries = allKeys.get(stem) || [];
  for (const entry of matchedEntries) {
    const key = entry.name;
    if (!fileToEntries.has(key)) fileToEntries.set(key, []);
    fileToEntries.get(key).push(file);
  }
}

let duplicateCount = 0;
for (const [fighter, files] of fileToEntries) {
  if (files.length > 1) {
    duplicateCount++;
    console.log(`DUPLICATE: ${fighter} has ${files.length} images:`);
    for (const f of files) console.log(`  - ${f}`);
  }
}
console.log(`Total fighters with duplicates: ${duplicateCount}`);
console.log("");

// Check for stem collisions (different fighters sharing a stem)
console.log("=== STEM COLLISIONS (different fighters, same normalized stem) ===");
const stemToFighters = new Map();
for (const entry of entries) {
  const keys = portraitKeys({ slug: entry.slug, name: entry.name, aliasesNorm: entry.aliases });
  for (const key of keys) {
    if (!stemToFighters.has(key)) stemToFighters.set(key, []);
    stemToFighters.get(key).push(entry.name);
  }
}

let collisionCount = 0;
for (const [stem, fighters] of stemToFighters) {
  const unique = [...new Set(fighters)];
  if (unique.length > 1) {
    collisionCount++;
    console.log(`COLLISION: stem="${stem}" matches: ${unique.join(", ")}`);
  }
}
console.log(`Total stem collisions: ${collisionCount}`);
console.log("");

// Show all roster entries and their matched image
console.log("=== FULL MATCHING REPORT ===");
for (const entry of entries) {
  const keys = portraitKeys({ slug: entry.slug, name: entry.name, aliasesNorm: entry.aliases });
  const match = matchPortraitFile(imageFiles, keys);
  const status = match ? "✓" : "✗";
  console.log(`${status} ${entry.name} -> ${match || "NO IMAGE (SVG fallback)"}`);
}

// Summary of actionable issues
console.log("");
console.log("=== ACTIONABLE ISSUES ===");
console.log("1. Missing images (will use SVG fallback):");
for (const entry of entries) {
  const keys = portraitKeys({ slug: entry.slug, name: entry.name, aliasesNorm: entry.aliases });
  const match = matchPortraitFile(imageFiles, keys);
  if (!match) {
    console.log(`   - ${entry.name}`);
  }
}
console.log("");
console.log("2. Orphan images (no roster match):");
for (const { file, stem } of orphanFiles) {
  console.log(`   - ${file} (stem: ${stem})`);
}
console.log("");
console.log("3. Stem collisions (aliases shared across fighters):");
for (const [stem, fighters] of stemToFighters) {
  const unique = [...new Set(fighters)];
  if (unique.length > 1) {
    console.log(`   - "${stem}" shared by: ${unique.join(", ")}`);
  }
}