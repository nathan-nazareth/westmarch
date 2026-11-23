import { ROSTER } from './src/content/roster.js';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import fs from 'fs';

const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build all keys to check for collisions
const allKeys = new Map();
for (const row of ROSTER) {
  const char = { 
    slug: row[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: row[0], 
    aliasesNorm: row[1] 
  };
  const keys = portraitKeys(char);
  for (const k of keys) {
    if (!allKeys.has(k)) allKeys.set(k, []);
    allKeys.get(k).push(row[0]);
  }
}

// Check unmatched entries for potential fixes
const unmatched = [
    "Melkor (Prime)", "Morgoth (Diminished)", "Gandalf the Grey", "Mablung", 
    "Finduilas", "Aegnor", "Haleth", "Aerin", "Tar-Míriel", "Erendis",
    "Lothíriel", "Ioreth", "Old Noakes", "Will Whitfoot", "Ted Sandyman",
    "Dís", "Tom", "Horn of the Mark", "Arkenstone", "Sceptre of Annúminas", "Andúril"
];

console.log("=== Checking potential alias fixes for unmatched entries ===\n");
for (const name of unmatched) {
  const entry = ROSTER.find(r => r[0] === name);
  if (!entry) continue;
  
  const char = { 
    slug: entry[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: entry[0], 
    aliasesNorm: entry[1] 
  };
  const keys = portraitKeys(char);
  
  console.log(`${name}:`);
  console.log(`  Current keys: ${Array.from(keys).join(', ')}`);
  console.log(`  Aliases: ${entry[1]}`);
  
  // Check if any image stem is close to a key
  for (const f of imageFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    // Check if stem is a subset of a key or vice versa
    for (const k of keys) {
      if (k.includes(stem) || stem.includes(k)) {
        console.log(`  POTENTIAL: image "${f}" (stem: ${stem}) relates to key "${k}"`);
      }
    }
  }
  
  // Suggest potential aliases that could match existing images
  for (const f of imageFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (!keys.has(stem)) {
      // Check if adding this stem as an alias would conflict
      const conflicts = allKeys.get(stem);
      if (!conflicts || conflicts.every(c => c === name)) {
        // Check if this stem is related to the character
        if (name.toLowerCase().includes(stem) || stem.includes(name.toLowerCase().replace(/[^a-z0-9]+/g, ""))) {
          console.log(`  SAFE ALIAS IDEA: "${stem}" from "${f}" - no conflicts`);
        }
      } else if (conflicts) {
        console.log(`  CONFLICT: "${stem}" from "${f}" -> ${conflicts.join(', ')}`);
      }
    }
  }
  console.log();
}
