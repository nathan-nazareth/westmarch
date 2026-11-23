// Audit portrait resolution against the seeded DB (same source as gen-manifest).
// Run with: bun run scripts/audit-portraits.mjs
import { Database } from "bun:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new Database("db/duels.db", { readonly: true });
const chars = db.query("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images");
const imgFiles = files.filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const claimed = new Map(); // filename -> [fighter]
const missing = [];
let resolved = 0;

for (const c of chars) {
  const file = matchPortraitFile(imgFiles, portraitKeys(c));
  if (file) {
    resolved++;
    if (!claimed.has(file)) claimed.set(file, []);
    claimed.get(file).push(`${c.name} (${c.slug})`);
  } else {
    missing.push(c);
  }
}

const orphans = imgFiles.filter((f) => !claimed.has(f));
const dups = [...claimed.entries()].filter(([, v]) => v.length > 1);

console.log(`Fighters in DB: ${chars.length}, image files: ${imgFiles.length}`);
console.log(`Resolved to a real image: ${resolved}`);
console.log(`Falling back to SVG monogram: ${missing.length}`);
for (const m of missing) console.log(`  MISS  ${m.name} (${m.slug})`);
console.log(`\nORPHANS (${orphans.length}) — no fighter claims them:`);
for (const f of orphans) console.log(`  ORPHAN  ${f}`);
console.log(`\nFILES CLAIMED BY >1 fighter (${dups.length}):`);
for (const [f, v] of dups) console.log(`  DUP  ${f} <- ${v.join(" | ")}`);
