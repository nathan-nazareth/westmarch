import { readdirSync } from 'fs';

function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}

// Parse roster entries - extract name and aliases
const roster = readdirSync('src/content/roster.ts', 'utf-8');
const nameRegex = /\[\s*"([^"]+)",\s*"([^"]*)"/g;
const rosterEntries = [];
let match;
while ((match = nameRegex.exec(roster)) !== null) {
  rosterEntries.push({ name: match[1], aliases: match[2] });
}

// Compute all roster keys
const allRosterKeys = new Set();
for (const entry of rosterEntries) {
  const { name, aliases } = entry;
  const slug = name.replace(/[^a-z0-9]+/g, "").toLowerCase();
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliases).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  for (const k of keys) allRosterKeys.add(k);
}

// Get all image stems
const files = readdirSync('images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const imageStems = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!imageStems.has(stem)) imageStems.set(stem, []);
  imageStems.get(stem).push(f);
}

// Find orphan images (stems not in roster keys)
const orphanImages = [];
for (const [stem, imgFiles] of imageStems) {
  if (!allRosterKeys.has(stem)) {
    orphanImages.push(...imgFiles);
  }
}

// Find roster entries with no matching image
const unmatchedChars = [];
for (const entry of rosterEntries) {
  const keys = new Set();
  const { name, aliases } = entry;
  const slug = name.replace(/[^a-z0-9]+/g, "").toLowerCase();
  keys.add(clean(slug));
  keys.add(clean(normalize(name)));
  for (const a of String(aliases).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  let hasMatch = false;
  for (const [stem] of imageStems) {
    if (keys.has(stem)) { hasMatch = true; break; }
  }
  if (!hasMatch) {
    unmatchedChars.push(entry);
  }
}

console.log(`=== Orphan images (files matching no roster slug/alias) ===`);
console.log(`Count: ${orphanImages.length}`);
for (const f of orphanImages) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  console.log(`  ${f} (stem: ${stem})`);
}

console.log(`\n=== Roster entries with no matching image ===`);
console.log(`Count: ${unmatchedChars.length}`);
for (const entry of unmatchedChars) {
  console.log(`  ${entry.name} (aliases: ${entry.aliases.substring(0, 50)}${entry.aliases.length > 50 ? '...' : ''})`);
}