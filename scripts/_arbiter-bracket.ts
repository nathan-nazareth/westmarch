// TEMP (arbiter hour): resolve the bracket's fights and print the engine's numbers.
import { ROSTER } from "../src/content/roster.js";
import { resolveFight, powerScore } from "../src/domain/combat.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";
import { CANON_DUELS } from "../src/content/canon-duels.js";

const byslug = new Map(ROSTER.map((r) => [slugify(r[0]), r]));
const toStats = (r: any) => {
  const [name, , species, , s, m, w, ag, e, age, , ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, strength: s, mental: m, weapon: w,
           agility: ag, experience: e, age,
           maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
};
const all = new Map([...byslug].map(([k, v]) => [k, toStats(v)]));

const fights: [string, string][] = [
  // Tier 1 — the Fallen Powers
  ["morgoth-diminished", "sauron"],
  ["morgoth-diminished", "ungoliant-unlight"],
  ["sauron", "ungoliant-unlight"],
  // Tier 2 — Kings and Ring-Bearers
  ["fingolfin", "gil-galad"],
  ["fingolfin", "elrond"],
  ["gil-galad", "elrond"],
  // Tier 3 — Mortals and the Fellowship
  ["aragorn", "boromir"],
  ["aragorn", "eowyn"],
  ["boromir", "eowyn"],
  // Bonus
  ["eonwe", "sauron"],
  ["tuor", "maeglin"],
  ["maeglin", "thingol"],
  ["huan", "glaurung"],
  ["azog", "thror"],
];

const norm = (a: string, b: string) => [a, b].sort().join("|");

for (const [a, b] of fights) {
  const A = all.get(a), B = all.get(b);
  if (!A || !B) { console.log(`MISSING ${a} / ${b}`); continue; }
  const r = resolveFight(A, B);
  const bo = (BOOK_OUTCOMES as any)[norm(a, b)];
  const cd = (CANON_DUELS as any)[norm(a, b)];
  const pa = powerScore(A), pb = powerScore(B);
  console.log(`\n=== ${A.name} vs ${B.name} [${norm(a, b)}]`);
  console.log(`  ${A.name}: S${A.strength} M${A.mental} W${A.weapon} A${A.agility} E${A.experience} age${A.age}/${A.maxAge} ${A.vigor} -> ⚡${pa}`);
  console.log(`  ${B.name}: S${B.strength} M${B.mental} W${B.weapon} A${B.agility} E${B.experience} age${B.age}/${B.maxAge} ${B.vigor} -> ⚡${pb}`);
  console.log(`  RESULT: ${r.winner.name} ⚡${r.winner.power} def. ${r.loser.name} ⚡${r.loser.power}`);
  console.log(`  WHY: ${r.why}`);
  console.log(`  BOOK_OUTCOME: ${bo ? `${bo.winner} (${bo.kind}, src ${bo.src}) — ${bo.how}` : "none"}`);
  console.log(`  CANON_NOTE: ${cd ? `(${cd.src}) ${cd.note}` : "none"}`);
}
