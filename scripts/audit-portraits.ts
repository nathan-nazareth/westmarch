// Audit portrait resolution against the seeded DB (same source as gen-manifest).
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all() as {
  slug: string;
  name: string;
  aliases_norm: string;
}[];
db.close();
const files = readdirSync("images");

const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

console.log(`Fighters in DB: ${chars.length}, files in images/: ${files.length}`);

const missing = [];
const fileToSlugs = new Map();
for (const c of chars) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) missing.push(`${c.slug} (${c.name})`);
  else {
    if (!fileToSlugs.has(file)) fileToSlugs.set(file, []);
    fileToSlugs.get(file).push(c.slug);
  }
}

console.log(`\nMISSING (${missing.length}) — served with SVG monogram (fallback is fine):`);
for (const m of missing) console.log("  " + m);

const orphans = files.filter((f) => {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) return false;
  const stem = clean(norm(f.replace(/\.[^.]+$/, "")));
  return !chars.some((c) => portraitKeys(c).has(stem));
});
console.log(`\nORPHANS (${orphans.length}) — no fighter claims them:`);
for (const o of orphans) console.log("  " + o);

console.log(`\nFILES CLAIMED BY >1 fighter (duplicates):`);
let dupCount = 0;
for (const [f, slugs] of fileToSlugs) {
  if (slugs.length > 1) { console.log(`  ${f} -> ${slugs.join(", ")}`); dupCount++; }
}
if (!dupCount) console.log("  none");

console.log(`\nFIGHTERS WITH >1 matching file:`);
let fCount = 0;
for (const c of chars) {
  const keys = portraitKeys(c);
  const ms = files.filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f) && keys.has(clean(norm(f.replace(/\.[^.]+$/, "")))));
  if (ms.length > 1) { console.log(`  ${c.slug} -> ${ms.join(", ")} (manifest uses ${matchPortraitFile(files, keys)})`); fCount++; }
}
if (!fCount) console.log("  none");
