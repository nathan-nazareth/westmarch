import { ROSTER } from './src/content/roster.js';
import { portraitKeys } from './src/portrait.js';
import fs from 'fs';

const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build all keys to check for conflicts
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

// For each unmatched entry, find images that could match if we add an alias
const unmatched = [
    "Melkor (Prime)", "Ungoliant (Hungry)", "Gandalf the Grey", "Mablung", 
    "Finduilas", "Aegnor", "Haleth", "Aerin", "Tar-Míriel", "Erendis",
    "Lothíriel", "Ioreth", "Old Noakes", "Will Whitfoot", "Ted Sandyman",
    "Dís", "Tom", "Horn of the Mark", "Arkenstone", "Sceptre of Annúminas", "Andúril"
];

console.log("=== Safe alias fixes (no conflicts) ===\n");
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
  console.log(`  Current aliases: ${entry[1] || "(none)"}`);
  
  // Check each image stem - if it doesn't conflict, suggest as alias
  for (const f of imageFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (!keys.has(stem)) {
      const conflicts = allKeys.get(stem);
      if (!conflicts || (conflicts.length === 1 && conflicts[0] === name)) {
        // Check if stem is reasonably related to the character name
        const nameNorm = clean(normalize(entry[0]));
        if (nameNorm.includes(stem) || stem.includes(nameNorm)) {
          console.log(`  SAFE ALIAS: "${stem}" from "${f}" - no conflicts, related to name`);
        } else if (stem.length > 3) {
          // Check if it's a known variant
          console.log(`  POSSIBLE ALIAS: "${stem}" from "${f}" - no conflicts`);
        }
      }
    }
  }
  console.log();
}
