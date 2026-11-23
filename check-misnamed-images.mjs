import { ROSTER } from './src/content/roster.js';
import { portraitKeys } from './src/portrait.js';
import fs from 'fs';

const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build reverse map: key -> roster entries
const keyToRoster = new Map();
for (const row of ROSTER) {
  const char = { 
    slug: row[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: row[0], 
    aliasesNorm: row[1] 
  };
  const keys = portraitKeys(char);
  for (const k of keys) {
    if (!keyToRoster.has(k)) keyToRoster.set(k, []);
    keyToRoster.get(k).push(row[0]);
  }
}

// Check each image - does it match exactly ONE roster entry?
console.log("=== Checking for mis-slugged images ===\n");
let misSluggled = 0;
let ambiguous = 0;
let unmatchedImages = 0;

for (const f of imageFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  const matches = keyToRoster.get(stem) || [];
  
  if (matches.length === 0) {
    unmatchedImages++;
    console.log(`ORPHAN: ${f} (stem: ${stem}) - matches NO roster entry`);
  } else if (matches.length > 1) {
    ambiguous++;
    console.log(`AMBIGUOUS: ${f} (stem: ${stem}) -> ${matches.join(', ')}`);
  } else {
    // Check if the matched roster entry's slug/name actually corresponds to this file
    // This is subjective - let's just check if the stem matches the expected slug
    const matchedEntry = matches[0];
    const entry = ROSTER.find(r => r[0] === matchedEntry);
    if (entry) {
      const expectedSlug = entry[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      if (stem !== expectedSlug && stem !== clean(normalize(entry[0]))) {
        // Check if it matches an alias
        const aliases = entry[1].split(',').map(a => clean(normalize(a.trim()))).filter(Boolean);
        if (!aliases.includes(stem)) {
          console.log(`POTENTIALLY MIS-SLUGGED: ${f} (stem: ${stem}) -> "${matchedEntry}" (slug: ${expectedSlug}, aliases: ${aliases.join(', ')})`);
          misSluggled++;
        }
      }
    }
  }
}

console.log(`\nSummary: ${unmatchedImages} orphans, ${ambiguous} ambiguous, ${misSluggled} potentially mis-slugged`);
