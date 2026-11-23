import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images");

const matches = new Map();
const noMatch = [];

for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  if (file) {
    if (!matches.has(file)) matches.set(file, []);
    matches.get(file).push(c.name);
  } else {
    noMatch.push({ slug: c.slug, name: c.name });
  }
}

console.log(`Portraits matched: ${matches.size}`);
console.log(`Characters without portrait: ${noMatch.length}`);
console.log(`Total image files: ${files.length}`);

const dupes = [...matches.entries()].filter(([f, n]) => n.length > 1);
if (dupes.length > 0) {
  console.log("\n=== DUPLICATE MATCHES ===");
  for (const [file, names] of dupes) {
    console.log(`${file}: ${names.join(", ")}`);
  }
}

if (noMatch.length > 0) {
  console.log("\n=== CHARACTERS WITHOUT PORTRAIT ===");
  for (const c of noMatch) {
    console.log(`${c.name} (${c.slug})`);
  }
}
