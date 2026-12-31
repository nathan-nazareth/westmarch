import { ROSTER } from "./src/content/roster";
import { slugify } from "./src/domain/species";
import { rawScore, ageEffect, scoreFighter, resolveFight, type Fighter } from "./src/domain/combat";
import { readFileSync } from "node:fs";

type Row = any;

function toFighter(row: Row): Fighter | null {
  if (Array.isArray(row)) {
    const [name, _al, _sp, _fa, strength, mental, weapon, agility, experience, age, _blurb, av] = row;
    if (!Array.isArray(av)) return null;
    const [maxAge, vigor] = av;
    return { slug: slugify(name), name, strength, mental, weapon, agility, experience, age, maxAge, vigor } as Fighter;
  }
  if (row && typeof row === "object") {
    const name = row.name;
    const av = row.ageVigor ?? row.av ?? [row.maxAge, row.vigor];
    if (!name || !Array.isArray(av)) return null;
    const [maxAge, vigor] = av;
    return {
      slug: slugify(name),
      name,
      strength: row.strength ?? row.STR,
      mental: row.mental ?? row.MENT,
      weapon: row.weapon ?? row.WEAPON,
      agility: row.agility ?? row.AGI,
      experience: row.experience ?? row.EXP,
      age: row.age,
      maxAge,
      vigor,
    } as Fighter;
  }
  return null;
}

const seed = Date.now();
const pick = () => Math.floor(Math.random() * ROSTER.length);

let a: Fighter | null = null;
let b: Fighter | null = null;
let skipped = 0;
for (let guard = 0; guard < 50 && (!a || !b); guard++) {
  const f = toFighter(ROSTER[pick()]);
  if (!f) { skipped++; continue; }
  if (!a) a = f;
  else if (f.slug !== a.slug) b = f;
}
if (!a || !b) throw new Error("could not pick two fighters");

console.log(`SEED: ${seed}  (skipped unparsable rows: ${skipped})`);
console.log(`DUEL: ${a.name} (${a.slug}) vs ${b.name} (${b.slug})`);

for (const f of [a, b] as Fighter[]) {
  const rs = rawScore(f);
  const ae = ageEffect(f.age, f.maxAge, f.vigor);
  const sc = scoreFighter(f);
  console.log(
    `${f.name}: STR=${f.strength} MENT=${f.mental} WPN=${f.weapon} AGI=${f.agility} EXP=${f.experience} raw=${rs.toFixed(2)} age=${f.age}/${f.maxAge} (${f.vigor}) ageEffect=${ae.toFixed(4)} power=${sc.power}`,
  );
}

const ab = resolveFight(a, b);
const ba = resolveFight(b, a);
console.log("RESULT(a,b):", JSON.stringify(ab));
console.log("RESULT(b,a):", JSON.stringify(ba));

const winnerOf = (r: any): string => {
  if (!r) return "?";
  if (r.winner) return typeof r.winner === "string" ? r.winner : (r.winner.name ?? r.winner.slug);
  if (r.winnerSlug) return r.winnerSlug;
  if (r.winnerName) return r.winnerName;
  if (r.verdict) return String(r.verdict);
  return JSON.stringify(Object.keys(r));
};
console.log("WINNER(a,b):", winnerOf(ab));
console.log("WINNER(b,a):", winnerOf(ba));
console.log("ORDER-IDENTICAL:", winnerOf(ab) === winnerOf(ba));

// Maintainers' expected verdicts (book-outcomes.ts / canon-duels.ts are not in-tree).
try {
  const exp = JSON.parse(readFileSync("data/expected-duels.json", "utf8")) as any[];
  const norm = (s: string) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const names = [a.name, b.name].map(norm);
  let hit: any = null;
  for (const e of exp) {
    if (!Array.isArray(e) || e.length < 3) continue;
    const p = [norm(String(e[0])), norm(String(e[1]))];
    if ((p[0] === names[0] && p[1] === names[1]) || (p[0] === names[1] && p[1] === names[0])) hit = e;
  }
  console.log("EXPECTED-DUELS ENTRY:", hit ? JSON.stringify(hit) : "none for this pairing");
  if (hit) console.log("AGREES-WITH-EXPECTED:", norm(String(hit[2])) === norm(winnerOf(ab)));
} catch (e) {
  console.log("EXPECTED-DUELS: unavailable:", (e as Error).message);
}
