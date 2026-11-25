import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const fighters: any[] = ROSTER.map((row: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map((f) => [f.slug, f]));

let uncovered = 0, covered = 0;
for (const [key, o] of (BOOK_OUTCOME_LOOKUP as any).entries()) {
  const [x, y] = key.split("|");
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[MISSING] " + key); uncovered++; continue; }
  if (o.kind !== "winner") continue;
  const res = resolveFight(fx, fy);
  if (res.winner.slug === o.winner) continue;
  const cd = (CANON_DUELS as any)[key];
  const hasNote = !!(cd && (cd.note || cd.override));
  if (!hasNote) uncovered++; else covered++;
  console.log((hasNote ? "[COVERED] " : "[UNCOVERED] ") + key + " book=" + o.winner + " arena=" + res.winner.slug + " p=" + res.winner.power + " vs " + res.loser.power + " gap=" + Math.abs(res.winner.power - res.loser.power).toFixed(1) + " canon=" + (cd ? JSON.stringify(cd).slice(0, 90) : "NONE"));
}
console.log("--- book winner-kind mismatches: uncovered=" + uncovered + " covered=" + covered);

for (const c of LORE_CHECKS as any[]) {
  const [x, y, kind] = c;
  if (kind !== ">") continue;
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("[LORE-MISSING] " + x + "|" + y); continue; }
  const res = resolveFight(fx, fy);
  if (res.winner.slug !== x) console.log("[LORE-UNCOVERED] " + x + " must beat " + y + " arena=" + res.winner.slug + " p=" + res.winner.power + "/" + res.loser.power);
}
console.log("lore checks=" + (LORE_CHECKS as any[]).length);
