import { resolveFight, powerScore, ageEffect } from "../src/domain/combat.ts";
import { ROSTER } from "../src/content/roster.ts";
const mk = (name: string) => {
  const r = ROSTER.find((x: any) => x[0] === name)!;
  return { slug: String(r[0]).toLowerCase(), name: r[0] as string, stats: { str: r[4], ment: r[5], weapon: r[6], agi: r[7], exp: r[8] } as any, age: r[9] as number, species: r[2] as string };
};
for (const [an, bn] of [["Túrin", "Glaurung"], ["Glaurung", "Túrin"]]) {
  const a = mk(an), b = mk(bn);
  console.log(an, "power", powerScore(a.stats as any).toFixed(1), "ageEff", ageEffect(a.age, 400, "Mortal" as any).toFixed(3));
  console.log(bn, "power", powerScore(b.stats as any).toFixed(1));
  const res = resolveFight(a as any, b as any);
  console.log(`=> ${an} vs ${bn}: ${res.winner}`);
}
