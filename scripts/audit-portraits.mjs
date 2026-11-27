// ── Portrait audit: roster ↔ images/ via the canonical rule in src/portrait.js ─
// Flags: broken <img> (no file), orphans (file matches nobody), duplicates
// (two files claim one fighter). Run with `bun run audit-portraits`.
// Relics (species=Relic) are non-fighters and intentionally portrait-less.
import { readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm, species FROM characters").all();
db.close();
const files = readdirSync("images");

const usedFiles = new Set();
const broken = [];
const brokenRelics = [];
const orphans = [];
const dupes = new Map(); // file -> [slugs]

for (const c of chars) {
  const keys = portraitKeys(c);
  const match = matchPortraitFile(files, keys);
  if (!match) {
    if (c.species === "Relic") brokenRelics.push(c.slug);
    else broken.push(c.slug);
    continue;
  }
  usedFiles.add(match);
  if (dupes.has(match)) dupes.get(match).push(c.slug);
  else dupes.set(match, [c.slug]);
}

// Files that matched nobody.
for (const f of files) if (!usedFiles.has(f)) orphans.push(f);

// Files that matched more than one slug.
const conflicts = [...dupes.entries()].filter(([, ss]) => ss.length > 1);

const fighters = chars.filter(c => c.species !== "Relic").length;
console.log(`Roster: ${chars.length} entries (${fighters} fighters, ${chars.length - fighters} relics); images: ${files.length} files`);
console.log(`Mapped: ${fighters - broken.length} fighters + ${brokenRelics.length} relics (intentionally portrait-less)`);
console.log(`Broken <img> (fighters with no file): ${broken.length}`);
for (const s of broken) console.log(`  ✗ ${s}`);
console.log(`Relics without portraits (expected): ${brokenRelics.length}`);
for (const s of brokenRelics) console.log(`  ○ ${s}`);
console.log(`Orphans (file matches no slug/alias): ${orphans.length}`);
for (const f of orphans) console.log(`  ? ${f}`);
console.log(`Conflicts (file claims >1 fighter): ${conflicts.length}`);
for (const [f, ss] of conflicts) console.log(`  ⚠ ${f}  ←  ${ss.join(", ")}`);

// Only fail on pipeline integrity issues (orphans/conflicts), not missing art.
if (orphans.length || conflicts.length) process.exit(1);
