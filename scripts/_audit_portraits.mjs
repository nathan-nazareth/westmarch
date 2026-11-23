import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// keys per char
const unmatched = [];
const claimed = {}; // file -> [slugs]
const usedFiles = new Set();
for (const c of chars) {
  const keys = portraitKeys(c);
  const match = matchPortraitFile(files, keys);
  if (match) { usedFiles.add(match); (claimed[match]=claimed[match]||[]).push(c.slug); }
  else unmatched.push(c.slug);
}

// orphans: files matching no slug/alias
const orphanFiles = files.filter(f => !usedFiles.has(f));

// duplicates: files claimed by more than one slug
const dupFiles = Object.entries(claimed).filter(([,v]) => v.length > 1);

console.log("TOTAL CHARACTERS:", chars.length);
console.log("TOTAL IMAGE FILES:", files.length);
console.log("UNMATCHED FIGHTERS (" + unmatched.length + "):", unmatched.join(", "));
console.log("\nORPHAN FILES (" + orphanFiles.length + "):", orphanFiles.join(", "));
console.log("\nDUPLICATE FILES (" + dupFiles.length + "):");
for (const [f, slugs] of dupFiles) console.log("  ", f, "->", slugs.join(", "));
