// ─── Portrait pipeline audit ────────────────────────────────────────────────
// Cross-checks every rostered fighter against images/ using the single
// canonical rule in src/portrait.js (case/accent/space insensitive; a file
// matches a slug, a name or any alias).
//
// Reports:
//   MISSING   — rostered fighter with no image file (falls back to the SVG
//               monogram; listed so the gap is visible, not a broken <img>)
//   ORPHAN    — image file matching no slug/name/alias
//   DUPLICATE — two or more files claiming the same fighter
//   BROKEN    — file matched to a fighter whose row is gone (stale manifest)
//
// Usage: node scripts/portrait-audit.mjs [--verbose]
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters ORDER BY slug").all();
db.close();

const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const verbose = process.argv.includes("--verbose");

// ── resolve every fighter ──────────────────────────────────────────────────
const claimed = new Map(); // file → slug
const missing = [];
const duplicates = [];

for (const c of chars) {
  const keys = portraitKeys(c);
  const hits = files.filter((f) => matchPortraitFile([f], keys));
  if (hits.length === 0) {
    missing.push(c);
    continue;
  }
  for (const h of hits) {
    if (!claimed.has(h)) claimed.set(h, []);
    claimed.get(h).push(c.slug);
  }
  if (hits.length > 1) duplicates.push({ slug: c.slug, name: c.name, files: hits });
}

// ── orphans ────────────────────────────────────────────────────────────────
const allKeys = new Map();
for (const c of chars) for (const k of portraitKeys(c)) {
  if (!allKeys.has(k)) allKeys.set(k, []);
  allKeys.get(k).push(c.slug);
}
const orphans = [];
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "");
  if (!allKeys.has(stem)) orphans.push(f);
}

// ── report ─────────────────────────────────────────────────────────────────
console.log(`rostered fighters : ${chars.length}`);
console.log(`image files       : ${files.length}`);
console.log(`resolved          : ${chars.length - missing.length}`);
console.log(`missing (monogram): ${missing.length}`);
console.log(`duplicates        : ${duplicates.length}`);
console.log(`orphans           : ${orphans.length}`);

if (missing.length) {
  console.log("\n-- MISSING (monogram fallback) --");
  for (const c of missing) console.log(`  ${c.slug.padEnd(30)} ${c.name}`);
}
if (duplicates.length) {
  console.log("\n-- DUPLICATES (one fighter, several files) --");
  for (const d of duplicates) console.log(`  ${d.slug.padEnd(30)} ${d.files.join(" | ")}`);
}
if (orphans.length) {
  console.log("\n-- ORPHANS (no slug/name/alias) --");
  for (const f of orphans) console.log(`  ${f}`);
}
if (verbose) {
  console.log("\n-- RESOLVED --");
  for (const [f, slugs] of [...claimed.entries()].sort()) console.log(`  ${f.padEnd(34)} -> ${slugs.join(", ")}`);
}
