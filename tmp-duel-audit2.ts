import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { CANON_DUELS } from "./src/content/canon-duels.ts";

type F = { slug: string; name: string; strength: number; mental: number; weapon: number; agility: number; experience: number; age: number; maxAge: number; vigor: any };
const fighters: F[] = ROSTER.map((r: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map(f => [f.slug, f]));
let mismatches = 0;
for (const [key, v] of Object.entries(CANON_DUELS as any)) {
  const [sa, sb] = key.split("|");
  const fa = bySlug.get(sa), fb = bySlug.get(sb);
  if (!fa || !fb) { console.log("MISSING " + key); continue; }
  const res = resolveFight(fa as any, fb as any);
  const chron = v.chronicle;
  if (chron && res.winner.slug !== chron) {
    mismatches++;
    const wp = res.winner.slug === fa.slug ? res.winner.power : res.loser.power;
    const lp = res.winner.slug === fa.slug ? res.loser.power : res.winner.power;
    console.log("[CHRONICLE MISMATCH] " + key + " chronicle=" + chron + " arena=" + res.winner.slug + " | " + fa.name + " " + wp + " vs " + fb.name + " " + lp);
  }
}
console.log("chronicle mismatches: " + mismatches);
