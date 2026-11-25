import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";
type F = any;
const fighters: F[] = ROSTER.map((r: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 90, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});
const bySlug = new Map(fighters.map(f => [f.slug, f]));
const rows: any[] = [];
for (const c of LORE_CHECKS as any[]) {
  const [x, y, kind, why] = c;
  const fx: any = bySlug.get(x), fy: any = bySlug.get(y);
  if (!fx || !fy) continue;
  const res = resolveFight(fx, fy);
  rows.push({ pair: x + " vs " + y, kind, gap: +(res.winner.power - res.loser.power).toFixed(2), why });
}
rows.sort((a,b) => a.gap - b.gap);
for (const r of rows.slice(0, 12)) console.log(r.gap + "  " + r.kind + "  " + r.pair + "  :: " + r.why.slice(0,70));
