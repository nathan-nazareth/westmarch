import { Database } from "bun:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Build all character keys
const allCharKeys = new Map(); // key -> [slug, name]
for (const c of chars) {
  const keys = portraitKeys(c);
  for (const key of keys) {
    if (!allCharKeys.has(key)) allCharKeys.set(key, []);
    allCharKeys.get(key).push({ slug: c.slug, name: c.name });
  }
}

// Check each image
console.log("=== IMAGES WITH MATCHING CHARACTERS ===");
const matchedImages = new Set();
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
  if (allCharKeys.has(stem)) {
    matchedImages.add(f);
    const matches = allCharKeys.get(stem);
    console.log(`  ${f} (stem: ${stem}) -> ${matches.map(m => m.slug + " (" + m.name + ")").join(", ")}`);
  }
}

console.log("\n=== ORPHAN IMAGES (no matching character) ===");
let orphanCount = 0;
for (const f of files) {
  if (!matchedImages.has(f)) {
    orphanCount++;
    const stem = f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
    console.log(`  ${f} (stem: ${stem})`);
  }
}
console.log(`Total orphans: ${orphanCount}`);

console.log("\n=== CHARACTERS WITH MULTIPLE MATCHING IMAGES ===");
const charToImages = new Map();
for (const c of chars) {
  const keys = portraitKeys(c);
  const matches = [];
  for (const f of files) {
    const stem = f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
    for (const key of keys) {
      if (stem === key) {
        matches.push(f);
        break;
      }
    }
  }
  if (matches.length > 1) {
    charToImages.set(c.slug, matches);
  }
}
charToImages.forEach((flist, slug) => {
  console.log(`  ${slug}: ${flist.join(", ")}`);
});

console.log("\n=== UNMATCHED CHARACTERS (fallback to SVG) ===");
let unmatchedCount = 0;
for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  if (!file) {
    unmatchedCount++;
    const keys = portraitKeys(c);
    console.log(`  ${c.slug} (${c.name}) - keys: ${[...keys].join(", ")}`);
  }
}
console.log(`Total unmatched: ${unmatchedCount}`);