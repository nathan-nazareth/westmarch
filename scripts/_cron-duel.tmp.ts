import { readFileSync } from "node:fs";
import { ROSTER } from "../src/content/roster.ts";
import { rawScore, ageEffect, resolveFight, type Fighter } from "../src/domain/combat.ts";

type Row = (string | number | [number, string])[];
const rows = ROSTER as unknown as Row[];
const mk = (row: Row): Fighter => {
  const tail = row[11];
  const [slug, name, , , strength, mental, weapon, agility, experience, age] = row;
  const maxAge = Array.isArray(tail) ? tail[0] : 90;
  const vigor = (Array.isArray(tail) ? tail[1] : "M") as Fighter["vigor"];
  return { slug: String(slug), name: String(name), strength: strength as number, mental: mental as number, weapon: weapon as number, agility: agility as number, experience: experience as number, age: age as number, maxAge, vigor } as Fighter;
};
const bySlug = new Map<string, Fighter>();
for (const r of rows) bySlug.set(String(r[0]), mk(r));
const slugs = [...bySlug.keys()];
const aSlug = slugs[Math.floor(Math.random() * slugs.length)];
let bSlug = slugs[Math.floor(Math.random() * slugs.length)];
while (bSlug === aSlug) bSlug = slugs[Math.floor(Math.random() * slugs.length)];
const a = bySlug.get(aSlug)!, b = bySlug.get(bSlug)!;
const va = resolveFight(a, b);
const vb = resolveFight(b, a);
const winner = va.winner.name;

let expectedWinner: string | null = null;
try {
  const expected = JSON.parse(readFileSync(new URL("../data/expected-duels.json", import.meta.url), "utf8"));
  const obj = expected as Record<string, unknown>;
  for (const [key, val] of Object.entries(obj)) {
    if (key.includes(a.name) && key.includes(b.name)) expectedWinner = String(val);
  }
} catch { expectedWinner = null; }

console.log(JSON.stringify({
  duel: [a.name, b.name],
  winner,
  bothOrders: va.winnerIsFirst === !vb.winnerIsFirst,
  raw: [rawScore(a), rawScore(b)],
  ageF: [ageEffect(a.age, a.maxAge, a.vigor), ageEffect(b.age, b.maxAge, b.vigor)],
  power: [va.power ?? 0, vb.power ?? 0],
  canonNote: va.canon,
  expectedWinner,
  contradict: expectedWinner !== null && expectedWinner !== winner,
}, null, 2));
