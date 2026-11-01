// ─── Append a duel to the arena chronicle ────────────────────────────────────
// The chronicle (data/duel-of-the-hour.md) is a growing book: each entry is a
// duel the arena actually fought, told from the books' own facts, with the
// engine's line quoted beneath it so a reader can check the arithmetic.
//
// Usage:
//   bun scripts/append-duel.ts <narrative.md> <a-slug> <b-slug> [stamp]
//
// The narrative file holds one paragraph of prose (books only). The script
// writes the heading, the paragraph and the engine's own sentence, so the
// numbers can never drift from the model that produced them.
//
// Writes LF line endings and no BOM — the verse parsers split on "\n\n",
// and CRLF would run the paragraphs together.
import { appendFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { resolveFight } from "../src/domain/combat.js";

const ROOT = join(import.meta.dir, "..");
const FILE = join(ROOT, "data", "duel-of-the-hour.md");

const [narrativePath, aSlug, bSlug, stamp] = process.argv.slice(2);
if (!narrativePath || !aSlug || !bSlug) {
  console.error("usage: bun scripts/append-duel.ts <narrative.md> <a-slug> <b-slug> [stamp]");
  process.exit(1);
}

const FIGHTERS = new Map<string, any>();
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  const slug = slugify(name);
  FIGHTERS.set(slug, {
    slug, name, species, faction, age, blurb,
    stats: { slug, name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor },
  });
}

const A = FIGHTERS.get(aSlug), B = FIGHTERS.get(bSlug);
if (!A || !B) {
  console.error(`unknown fighter: ${!A ? aSlug : bSlug}`);
  process.exit(1);
}

const r = resolveFight(A.stats, B.stats);
const when = stamp ?? new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";

const narrative = readFileSync(narrativePath, "utf-8").replace(/\r\n/g, "\n").trim();
if (!narrative) {
  console.error("the narrative file is empty");
  process.exit(1);
}

const entry = [
  `## ${when} — ${A.name} (${A.faction}) vs ${B.name} (${B.faction})`,
  "",
  narrative,
  "",
  `*Engine: ${r.winner.name} ⚡${r.winner.power} def. ${r.loser.name} ⚡${r.loser.power} — "${r.why}"*`,
  "",
].join("\n");

// Keep the file LF-only and BOM-free, and always one blank line before us.
const existing = readFileSync(FILE, "utf-8").replace(/\r\n/g, "\n");
const prefix = existing.endsWith("\n\n") ? "" : existing.endsWith("\n") ? "\n" : "\n\n";
appendFileSync(FILE, prefix + entry, { encoding: "utf-8" });

console.log(`appended: ${A.name} vs ${B.name} — ${r.winner.name} ⚡${r.winner.power} def. ${r.loser.name} ⚡${r.loser.power}`);
