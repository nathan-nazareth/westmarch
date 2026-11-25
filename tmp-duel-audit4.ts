import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";
import { BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { CANON_DUELS } from "./src/content/canon-duels.ts";

type F = { slug: string; name: string; strength: number; mental: number; weapon: number; agility: number; experience: number; age: number; maxAge: number; vigor: any };
const fighters: F[] = ROSTER.map((r: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map(f => [f.slug, f]));
let fails = 0, nears = 0;
for (const c of LORE_CHECKS as any[]) {
  const [x, y, kind, why] = c;
  const fx: any = bySlug.get(x), fy: any = bySlug.get(y);
  if (!fx || !fy) { console.log("MISSING " + x + "|" + y); fails++; continue; }
  const res = resolveFight(fx, fy);
  const gap = Math.abs(res.winner.power - res.loser.power);
  if (kind === ">" && res.winner.slug !== x) { console.log("[LORE FAIL] " + x + " must beat " + y + " but arena says " + res.winner.slug + " (gap " + gap.toFixed(2) + ") :: " + why); fails++; }
  else if (kind === "~" && gap > 1.5) { console.log("[LORE NEAR FAIL] " + x + "|" + y + " gap=" + gap.toFixed(2) + " :: " + why); nears++; }
}
console.log("lore checks=" + (LORE_CHECKS as any[]).length + " hard-fails=" + fails + " near-fails=" + nears);

// canon chronicle fields vs arena
let cm = 0;
for (const [key, v] of Object.entries(CANON_DUELS as any)) {
  const [sa, sb] = key.split("|");
  const fa: any = bySlug.get(sa), fb: any = bySlug.get(sb);
  if (!fa || !fb) continue;
  const res = resolveFight(fa, fb);
  if (v.chronicle && res.winner.slug !== v.chronicle) { console.log("[CHRONICLE MISMATCH] " + key + " chronicle=" + v.chronicle + " arena=" + res.winner.slug); cm++; }
}
console.log("chronicle mismatches=" + cm);

// book outcomes: winner-kind must agree with arena, no note required but check
let bm = 0;
for (const [key, o] of Object.entries(BOOK_OUTCOME_LOOKUP as any)) {
  const [x, y] = key.split("|");
  const fx: any = bySlug.get(x), fy: any = bySlug.get(y);
  if (!fx || !fy) { console.log("BOOK MISSING " + key); bm++; continue; }
  const res = resolveFight(fx, fy);
  if (o.kind === "winner" && res.winner.slug !== o.winner) { console.log("[BOOK FAIL] " + key + " book=" + o.winner + " arena=" + res.winner.slug + " note=" + ((CANON_DUELS as any)[key]?.note ? "y" : "n")); bm++; }
}
console.log("book winner-kind mismatches=" + bm);
