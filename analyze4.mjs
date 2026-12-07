import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images");

// Check for alias collisions - same key appearing for multiple characters
const keyToSlugs = {};
for (const c of chars) {
  const keys = portraitKeys(c);
  for (const key of keys) {
    if (!keyToSlugs[key]) keyToSlugs[key] = [];
    keyToSlugs[key].push(c.slug);
  }
}

console.log("=== ALIAS COLLISIONS (keys shared by multiple characters) ===");
let collisionCount = 0;
for (const [key, slugs] of Object.entries(keyToSlugs)) {
  if (slugs.length > 1) {
    collisionCount++;
    if (collisionCount <= 30) {
      console.log(`  "${key}" -> ${slugs.join(", ")}`);
    }
  }
}
console.log(`Total collisions: ${collisionCount}`);

// Check which collisions actually matter (both characters have images and the shared key matches a file)
console.log("\n=== COLLISIONS THAT AFFECT FILE MATCHING ===");
for (const [key, slugs] of Object.entries(keyToSlugs)) {
  if (slugs.length > 1) {
    // Check if any file matches this key
    for (const f of files) {
      const stem = f.replace(/\.[^.]+$/, "");
      const norm = clean(normalize(stem));
      if (norm === key) {
        console.log(`  Key "${key}" (file: ${f}) shared by: ${slugs.join(", ")}`);
        // Show which character actually gets it
        for (const slug of slugs) {
          const c = chars.find(x => x.slug === slug);
          const matched = matchPortraitFile(files, portraitKeys(c));
          console.log(`    ${slug} -> matched: ${matched}`);
        }
      }
    }
  }
}
