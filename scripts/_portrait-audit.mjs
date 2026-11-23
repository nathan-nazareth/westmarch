import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();
const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const byStem = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/,"")));
  if (!byStem.has(stem)) byStem.set(stem, []);
  byStem.get(stem).push(f);
}

const unmatched = [], dups = [], matched = new Map();
const claimedStems = new Set();
for (const c of chars) {
  const keys = portraitKeys(c);
  const hits = [];
  for (const k of keys) for (const f of (byStem.get(k) ?? [])) if (!hits.includes(f)) hits.push(f);
  if (hits.length === 0) unmatched.push(c);
  else {
    matched.set(c.slug, hits);
    for (const h of hits) claimedStems.add(clean(normalize(h.replace(/\.[^.]+$/,""))));
  }
}

for (const [slug, hits] of matched) {
  if (hits.length > 1) {
    const c = chars.find(x => x.slug === slug);
    dups.push({ slug, name: c.name, hits });
  }
}
const orphans = files.filter(f => !claimedStems.has(clean(normalize(f.replace(/\.[^.]+$/,"")))));

console.log("characters:", chars.length, " image files:", files.length);
console.log("\n=== UNMATCHED (fall back to monogram) ===", unmatched.length);
for (const c of unmatched) console.log("  ", c.slug.padEnd(28), "|", c.name, "| aliases:", c.aliases_norm);
console.log("\n=== DUPLICATES (2+ files for one fighter) ===", dups.length);
for (const d of dups) console.log("  ", d.slug, "|", d.name, "->", d.hits.join(" , "));
console.log("\n=== ORPHANS (no fighter claims) ===", orphans.length);
for (const o of orphans) console.log("  ", o);
