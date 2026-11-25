import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight, rawScore, ageEffect } from "./src/domain/combat.ts";
import { bookOutcome, BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { canonNote } from "./src/content/canon-duels.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

type F = { slug: string; name: string; strength: number; mental: number; weapon: number; agility: number; experience: number; age: number; maxAge: number; vigor: any };

const fighters: F[] = ROSTER.map((r: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map(f => [f.slug, f]));
console.log("fighters=" + fighters.length + " uniqueSlugs=" + bySlug.size);

function duel(a: F, b: F) {
  const res = resolveFight(a as any, b as any);
  return { aRaw: Math.round(rawScore(a as any) * 100) / 100, bRaw: Math.round(rawScore(b as any) * 100) / 100, aEff: Math.round(ageEffect(a.age, a.maxAge, a.vigor) * 1000) / 1000, bEff: Math.round(ageEffect(b.age, b.maxAge, b.vigor) * 1000) / 1000, winner: res.winner.slug, loser: res.loser.slug, why: res.why };
}

const pick = () => fighters[Math.floor(Math.random() * fighters.length)];
let a = pick(), b = pick();
while (b.slug === a.slug) b = pick();
console.log("RANDOM DUEL: " + a.name + " vs " + b.name + " :: " + JSON.stringify(duel(a, b)));
const bo = bookOutcome(a.slug, b.slug);
console.log("  book: " + (bo ? bo.kind + " -> " + bo.winner : "none") + " | canon note: " + (canonNote(a.slug, b.slug) ? "yes" : "no"));

console.log("--- BOOK PAIR SCAN ---");
for (const [key, outcome] of BOOK_OUTCOME_LOOKUP) {
  const parts = key.split("|");
  const fa = bySlug.get(parts[0]), fb = bySlug.get(parts[1]);
  if (!fa || !fb) { console.log("MISSING FIGHTER " + key); continue; }
  const d = duel(fa, fb);
  if (d.winner !== outcome.winner) {
    const note = canonNote(parts[0], parts[1]);
    const ok = outcome.kind === "override" || !!note;
    console.log((ok ? "[ok-override] " : "[CONTRADICTION] ") + key + " book=" + outcome.kind + ":" + outcome.winner + " arena=" + d.winner + " (" + d.aRaw + "x" + d.aEff + " vs " + d.bRaw + "x" + d.bEff + ") note=" + (note ? "yes" : "NO"));
  }
}

console.log("--- LORE CHECK (> ) SCAN ---");
for (const c of LORE_CHECKS as any[]) {
  const x = c[0], y = c[1], kind = c[2];
  if (kind !== ">") continue;
  const fx = bySlug.get(x), fy = bySlug.get(y);
  if (!fx || !fy) { console.log("LORE MISSING " + x + "|" + y); continue; }
  const d = duel(fx, fy);
  if (d.winner !== x) console.log("[LORE CONTRADICTION] " + x + "|" + y + " arena=" + d.winner + " (" + d.aRaw + "x" + d.aEff + " vs " + d.bRaw + "x" + d.bEff + ")");
}
