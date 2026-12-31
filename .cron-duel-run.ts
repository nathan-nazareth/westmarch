import { ROSTER } from "./src/content/roster.ts";
import { rawScore, ageEffect, powerOf, resolveFight } from "./src/domain/combat.ts";
import { slugify, SPECIES } from "./src/domain/species.ts";
import { existsSync, readFileSync } from "node:fs";

const rows: any[] = ROSTER as any[];
function toFighter(r: any): any {
  if (Array.isArray(r)) {
    const [name, aliases, species, faction, str, ment, weapon, agi, exp, age, blurb, mv] = r;
    const sp: any = (SPECIES as any)[species] ?? {};
    const maxAge = Array.isArray(mv) ? mv[0] : (sp.maxAge ?? 100);
    const vigor = Array.isArray(mv) ? mv[1] : (sp.vigor ?? "M");
    return { slug: slugify(name), name, aliases, species, faction, strength: str, mental: ment, weapon, agility: agi, experience: exp, age, maxAge, vigor, blurb };
  }
  return { ...r, slug: r.slug ?? slugify(r.name) };
}
const i = Math.floor(Math.random() * rows.length);
let j = Math.floor(Math.random() * (rows.length - 1));
if (j >= i) j++;
const a = toFighter(rows[i]);
const b = toFighter(rows[j]);
const desc = (f: any) => `${f.name} [${f.slug}] species=${f.species} faction=${f.faction} STR=${f.strength} MENT=${f.mental} WPN=${f.weapon} AGI=${f.agility} EXP=${f.experience} age=${f.age}/${f.maxAge} vigor=${f.vigor} raw=${rawScore(f).toFixed(2)} ageEffect=${ageEffect(f.age, f.maxAge, f.vigor).toFixed(4)} power=${powerOf(f).toFixed(1)}`;
console.log("ROSTER SIZE", rows.length);
console.log("A:", desc(a));
console.log("B:", desc(b));
const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const r3 = resolveFight(a, b);
console.log("A vs B ->", r1.winner.name, "| canon:", JSON.stringify(r1.canon), "| why:", r1.why);
console.log("B vs A ->", r2.winner.name, "| canon:", JSON.stringify(r2.canon));
console.log("deterministic:", r3.winner.name === r1.winner.name, "| symmetric:", r1.winner.slug === r2.winner.slug);
console.log("files:", "book-outcomes", existsSync("src/content/book-outcomes.ts"), "canon-duels", existsSync("src/content/canon-duels.ts"), "expected-duels", existsSync("data/expected-duels.json"));
if (existsSync("data/expected-duels.json")) {
  const txt = readFileSync("data/expected-duels.json", "utf8");
  console.log("expected-duels head:", txt.slice(0, 300).replace(/\s+/g, " "));
  let hits: string[] = [];
  try {
    const j2: any = JSON.parse(txt);
    const list = Array.isArray(j2) ? j2 : (j2.duels ?? j2.expected ?? Object.values(j2));
    for (const e of list as any[]) {
      const s = JSON.stringify(e).toLowerCase();
      const hasA = s.includes(a.slug) || s.includes(String(a.name).toLowerCase());
      const hasB = s.includes(b.slug) || s.includes(String(b.name).toLowerCase());
      if (hasA && hasB) hits.push(JSON.stringify(e));
    }
  } catch (e: any) { console.log("parse fail", e.message); }
  console.log("expected-duels entries for this pairing:", hits.length, hits.join(" || "));
}
