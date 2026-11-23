// Temporary audit: cross-check roster slugs vs images/ using canonical rule.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "../src/portrait.js";

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

let matched = 0, missed = 0;
const misses = [];
const charToFiles = {}; // slug -> [files]
const fileToChars = {}; // stem -> [slug...]  (orphans: stem matching nothing)

for (const c of chars) {
  const keys = portraitKeys(c);
  const hits = files.filter(f => {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    return keys.has(stem);
  });
  if (hits.length) {
    matched++;
    charToFiles[c.slug] = hits;
    for (const f of hits) {
      const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      (fileToChars[stem] = fileToChars[stem] || []).push(c.slug);
    }
  } else {
    missed++;
    misses.push(c.slug);
  }
}

console.log(`ROSTERED: ${chars.length} | MATCHED: ${matched} | MISSED: ${missed}`);
console.log("\n--- MISSED (no image resolved) ---");
for (const s of misses) console.log(s);

console.log("\n--- DUPLICATES (one fighter <- multiple image files) ---");
let dups = 0;
for (const [slug, hits] of Object.entries(charToFiles)) {
  if (hits.length > 1) {
    dups++;
    console.log(`${slug} <- ${hits.join(", ")}`);
  }
}
if (dups === 0) console.log("(none)");

console.log("\n--- ORPHANS (image matching no roster slug/alias) ---");
const matchedStems = new Set(Object.keys(fileToChars));
let orphans = 0;
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!matchedStems.has(stem)) {
    orphans++;
    console.log(f);
  }
}
if (orphans === 0) console.log("(none)");
