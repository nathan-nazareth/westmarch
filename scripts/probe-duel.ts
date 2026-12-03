import { resolveFight } from "../src/domain/combat.ts";
import { ROSTER } from "../src/content/roster.ts";
import { speciesProfile } from "../src/domain/species.ts";
const stat = (name: string) => {
  const r = ROSTER.find((x: any) => x[0] === name)!;
  const prof = speciesProfile(r[2]);
  return { slug: String(r[0]).toLowerCase(), name: r[0], power: 0, effect: 0,
    stats: { strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8], age: r[9], maxAge: prof.maxAge, vigor: prof.vigor } };
};
const a = stat("Túrin"), b = stat("Glaurung");
console.log("Túrin raw", (a.stats.weapon*0.24+a.stats.strength*0.21+a.stats.experience*0.20+a.stats.mental*0.19+a.stats.agility*0.16).toFixed(2));
console.log("Glaurung raw", (b.stats.weapon*0.24+b.stats.strength*0.21+b.stats.experience*0.20+b.stats.mental*0.19+b.stats.agility*0.16).toFixed(2));
const res = resolveFight(a as any, b as any);
console.log("winner:", res.winner.name, "| why:", res.why.slice(0, 120));
const res2 = resolveFight(b as any, a as any);
console.log("reversed winner:", res2.winner.name);
