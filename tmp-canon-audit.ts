import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { CANON_DUELS, canonNote } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const fighters: any[] = ROSTER.map((row: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map((f) => [f.slug, f]));
let problems = 0;

// 1. order independence of the engine
for (const [key] of (BOOK_OUTCOME_LOOKUP as any).entries()) {
  const [x, y] = key.split("|");
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) continue;
  const r1 = resolveFight(fx, fy).winner.slug;
  const r2 = resolveFight(fy, fx).winner.slug;
  if (r1 !== r2) { console.log("[ORDER-DEPENDENT] " + key + " -> " + r1 + " vs " + r2); problems++; }
}

// 2. canon-duel chronicle claims must match the arena, and every override must carry a note
for (const [key, entry] of Object.entries(CANON_DUELS as any)) {
  const [x, y] = key.split("|");
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[MISSING FIGHTER] canon " + key); problems++; continue; }
  const res = resolveFight(fx, fy);
  if (entry.chronicle && res.winner.slug !== entry.chronicle) { console.log("[CHRONICLE MISMATCH] " + key + " claim=" + entry.chronicle + " arena=" + res.winner.slug + " p=" + res.winner.power + "/" + res.loser.power); problems++; }
}
for (const [key, o] of (BOOK_OUTCOME_LOOKUP as any).entries()) {
  const [x, y] = key.split("|");
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[MISSING FIGHTER] book " + key); problems++; continue; }
  const res = resolveFight(fx, fy);
  const note = canonNote(x, y);
  if (o.kind === "winner" && res.winner.slug !== o.winner) {
    if (!note) { console.log("[UNCOVERED BOOK FAIL] " + key + " book=" + o.winner + " arena=" + res.winner.slug + " p=" + res.winner.power + "/" + res.loser.power); problems++; }
    else console.log("[COVERED] " + key + " book=" + o.winner + " arena=" + res.winner.slug);
  }
  if (o.kind === "override" && !note) { console.log("[OVERRIDE WITHOUT NOTE] " + key); problems++; }
}

// 3. lore checks
for (const c of LORE_CHECKS as any[]) {
  const [x, y, kind, why] = c;
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[MISSING FIGHTER] lore " + x + "|" + y); problems++; continue; }
  const res = resolveFight(fx, fy);
  const gap = Math.abs(res.winner.power - res.loser.power);
  if (kind === ">" && res.winner.slug !== x) { console.log("[LORE FAIL] " + x + " must beat " + y + " arena=" + res.winner.slug + " p=" + res.winner.power + "/" + res.loser.power + " :: " + why.slice(0,60)); problems++; }
  if (kind === "~" && gap > 1.5) { console.log("[LORE NEAR FAIL] " + x + "|" + y + " gap=" + gap.toFixed(2) + " :: " + why.slice(0,60)); problems++; }
}
console.log("PROBLEMS=" + problems + "  (lore=" + (LORE_CHECKS as any[]).length + " book=" + (BOOK_OUTCOME_LOOKUP as any).size + " canon=" + Object.keys(CANON_DUELS as any).length + ")");
