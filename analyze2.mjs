import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images");

console.log("=== DETAILED MATCHING FOR KEY CASES ===");

// Check Mablung
const mablung1 = chars.find(c => c.slug === 'mablung');
const mablung2 = chars.find(c => c.slug === 'mablung-of-ithilien');
console.log("\nMablung (Doriath):", mablung1);
console.log("Keys:", Array.from(portraitKeys(mablung1)));
console.log("Match:", matchPortraitFile(files, portraitKeys(mablung1)));

console.log("\nMablung of Ithilien:", mablung2);
console.log("Keys:", Array.from(portraitKeys(mablung2)));
console.log("Match:", matchPortraitFile(files, portraitKeys(mablung2)));

// Check Tom Bombadil vs Tom (troll)
const tombombadil = chars.find(c => c.slug === 'tom-bombadil');
const tomtroll = chars.find(c => c.slug === 'tom');
console.log("\nTom Bombadil:", tombombadil);
console.log("Keys:", Array.from(portraitKeys(tombombadil)));
console.log("Match:", matchPortraitFile(files, portraitKeys(tombombadil)));

console.log("\nTom (troll):", tomtroll);
console.log("Keys:", Array.from(portraitKeys(tomtroll)));
console.log("Match:", matchPortraitFile(files, portraitKeys(tomtroll)));

// Check Finduilas (two entries)
const finduilas1 = chars.find(c => c.slug === 'finduilas');
const finduilas2 = chars.find(c => c.slug === 'finduilas-of-dol-amroth');
console.log("\nFinduilas (Nargothrond):", finduilas1);
console.log("Keys:", Array.from(portraitKeys(finduilas1)));
console.log("Match:", matchPortraitFile(files, portraitKeys(finduilas1)));

console.log("\nFinduilas of Dol Amroth:", finduilas2);
console.log("Keys:", Array.from(portraitKeys(finduilas2)));
console.log("Match:", matchPortraitFile(files, portraitKeys(finduilas2)));

// Check all files that might match "tom"
console.log("\n=== ALL FILES WITH 'tom' IN NAME ===");
for (const f of files) {
  if (f.toLowerCase().includes('tom')) {
    console.log(`  ${f}`);
  }
}

// Check all files that might match "mablung"
console.log("\n=== ALL FILES WITH 'mablung' IN NAME ===");
for (const f of files) {
  if (f.toLowerCase().includes('mablung')) {
    console.log(`  ${f}`);
  }
}

// Check all files that might match "finduilas"
console.log("\n=== ALL FILES WITH 'finduilas' IN NAME ===");
for (const f of files) {
  if (f.toLowerCase().includes('finduilas')) {
    console.log(`  ${f}`);
  }
}

// Check what the "Mablung.png" file matches to
console.log("\n=== STEM ANALYSIS FOR MABLUNG FILES ===");
const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

for (const f of files) {
  if (f.toLowerCase().includes('mablung')) {
    const stem = f.replace(/\.[^.]+$/, "");
    const norm = clean(normalize(stem));
    console.log(`  ${f} -> stem: "${stem}" -> normalized: "${norm}"`);
  }
}

// Check what keys mablung and mablung-of-ithilien have
console.log("\nMablung keys:", Array.from(portraitKeys(mablung1)).sort());
console.log("Mablung-of-ithilien keys:", Array.from(portraitKeys(mablung2)).sort());

// Check which files have stems matching these keys
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, "");
  const norm = clean(normalize(stem));
  const keys1 = portraitKeys(mablung1);
  const keys2 = portraitKeys(mablung2);
  if (keys1.has(norm)) console.log(`  ${f} matches mablung via key "${norm}"`);
  if (keys2.has(norm)) console.log(`  ${f} matches mablung-of-ithilien via key "${norm}"`);
}
