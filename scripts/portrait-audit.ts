// ─── Portrait audit — roster ↔ images/ ─────────────────────────────────────
// Cross-checks every rostered fighter against the files in images/ using the
// canonical rule in src/portrait.js (case/accent/space insensitive; a file
// stem may be the slug, the name, or any alias).
//
// Reports:
//   • fighters with NO image            → they fall back to the SVG monogram
//   • images matching NO fighter        → orphans
//   • two images claiming ONE fighter   → duplicates (one wins, one is dead)
//   • one image claiming TWO fighters   → collisions
//
// Run: bun run portrait:audit
import { readdirSync, statSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const IMG_RE = /\.(png|jpe?g|webp|gif|svg)$/i;

// The very same normalisation the canonical rule uses: strip the accent MARK
// (not the accented letter), then drop every non-alphanumeric character.
const normalize = (s: string) =>
  String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");

const files = readdirSync("images").filter((f) => IMG_RE.test(f)).sort();
// stem (normalised) → filename. Two files can share a normalised stem only if
// they differ by extension (.png / .jpg) — that is a duplicate, not an orphan.
const fileStems = new Map<string, string[]>();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!fileStems.has(stem)) fileStems.set(stem, []);
  fileStems.get(stem)!.push(f);
}

// Build the roster exactly as the seed does.
const fighters = ROSTER.map((row) => {
  const name = row[0];
  const slug = slugify(name);
  const rosterAliases = row[1] ?? "";
  const all = [rosterAliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const seen = new Set<string>();
  const aliases = all
    .split(",")
    .map((t) => t.trim())
    .filter((t) => {
      const k = t.toLowerCase();
      if (!t || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  return { name, slug, aliases, keys: portraitKeys({ slug, name, aliasesNorm: aliases.join(",") }) };
});

// Map normalised stem → fighters that claim it.
const claimers = new Map<string, string[]>();
for (const f of fighters) {
  for (const stem of fileStems.keys()) {
    if (!f.keys.has(stem)) continue;
    if (!claimers.has(stem)) claimers.set(stem, []);
    claimers.get(stem)!.push(f.slug);
  }
}

const matched = new Map<string, string>(); // slug → file
const orphans: string[] = [];
const collisions: Array<{ file: string; slugs: string[] }> = [];

for (const [stem, slugs] of claimers) {
  const names = fileStems.get(stem)!;
  if (slugs.length > 1) collisions.push({ file: names.join(" | "), slugs });
  if (!matched.has(slugs[0])) matched.set(slugs[0], names[0]);
}
for (const [stem, names] of fileStems) {
  if (!claimers.has(stem)) orphans.push(...names);
}

// Which file does the canonical matcher actually pick for each fighter?
for (const f of fighters) {
  const hit = matchPortraitFile(files, f.keys);
  if (hit) matched.set(f.slug, hit);
}

const missing = fighters.filter((f) => !matched.has(f.slug));

console.log(`rostered fighters : ${fighters.length}`);
console.log(`image files       : ${files.length}`);
console.log(`matched           : ${matched.size}`);
console.log(`no image (monogram): ${missing.length}`);
console.log(`orphans           : ${orphans.length}`);
console.log(`collisions        : ${collisions.length}`);

if (missing.length) {
  console.log("\n── fighters with no image (SVG monogram fallback) ──");
  for (const f of missing) console.log(`  ${f.slug.padEnd(28)} ${f.name}`);
}
if (orphans.length) {
  console.log("\n── orphan images (match no slug/name/alias) ──");
  for (const o of orphans) console.log(`  ${o}`);
}
if (collisions.length) {
  console.log("\n── one image claiming two fighters ──");
  for (const c of collisions) console.log(`  ${c.file} → ${c.slugs.join(", ")}`);
}

// Duplicates: two files whose stems both claim the same fighter.
const filesFor = new Map<string, string[]>();
for (const f of fighters) {
  const hits: string[] = [];
  for (const [stem, slugs] of claimers) {
    if (slugs.includes(f.slug)) hits.push(...fileStems.get(stem)!);
  }
  if (hits.length > 1) filesFor.set(f.slug, hits);
}
if (filesFor.size) {
  console.log("\n── duplicate images for one fighter ──");
  for (const [slug, fs] of filesFor) console.log(`  ${slug.padEnd(28)} ${fs.join("  |  ")}`);
}
