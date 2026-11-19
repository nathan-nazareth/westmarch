// ─── Arena tie-break audit ──────────────────────────────────────────────────
// What the arena does when the power scale cannot tell two fighters apart.
//
// The engine (src/domain/combat.ts) resolves a duel in four steps:
//   1. higher effective power (⚡) wins;
//   2. on equal power, the higher raw talent wins;
//   3. on equal raw talent, the stronger fighter wins;
//   4. on equal strength, the fighter whose NAME comes first in the alphabet.
//
// This tool measures how much of the arena that last order actually carries:
// how many pairings reach each step, how many fighters the arena cannot
// distinguish at all, how many of the books' settled fights the arena
// "agrees" with only because of a tie-break, and how many duels turn on the
// rounding of the ⚡ scale.
//
// Usage:
//   bun scripts/arena-tiebreak.ts
import { ROSTER } from "../src/content/roster.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { WEIGHTS, rawScore, powerScore, ageEffect } from "../src/domain/combat.js";

interface Fighter {
  slug: string;
  name: string;
  species: string;
  faction: string;
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: "I" | "T" | "M";
  effect: number;
  raw: number;
  power: number;
  truePower: number;
}

const FIGHTERS: Fighter[] = [];
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, , ov] = r as any;
  const def = (SPECIES[species] ?? { maxAge: 100, vigor: "M" }) as any;
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  const stats = {
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge, vigor,
  };
  const raw = rawScore(stats);
  const effect = ageEffect(age, maxAge, vigor);
  FIGHTERS.push({
    slug: slugify(name),
    name,
    species,
    faction,
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge, vigor,
    effect,
    raw,
    power: powerScore(stats),
    truePower: raw * effect,
  });
}

const BY_SLUG = new Map(FIGHTERS.map((f) => [f.slug, f]));

type Step = "power" | "raw" | "strength" | "name";

/** Which step of the engine decided a duel — the engine's own order. */
function decide(fa: Fighter, fb: Fighter): { winner: Fighter; step: Step } {
  if (fa.power !== fb.power) {
    return { winner: fa.power > fb.power ? fa : fb, step: "power" };
  }
  if (fa.raw !== fb.raw) {
    return { winner: fa.raw > fb.raw ? fa : fb, step: "raw" };
  }
  if (fa.strength !== fb.strength) {
    return { winner: fa.strength > fb.strength ? fa : fb, step: "strength" };
  }
  return { winner: fa.name < fb.name ? fa : fb, step: "name" };
}

const PAIRS: [Fighter, Fighter][] = [];
for (let i = 0; i < FIGHTERS.length; i++) {
  for (let j = i + 1; j < FIGHTERS.length; j++) PAIRS.push([FIGHTERS[i], FIGHTERS[j]]);
}

const pad = (s: string, n: number) => (s.length >= n ? s : s + " ".repeat(n - s.length));
const padL = (s: string, n: number) => (s.length >= n ? s : " ".repeat(n - s.length) + s);
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

console.log(`Westmarch — the tie-break (${FIGHTERS.length} fighters, ${PAIRS.length.toLocaleString()} pairings)\n`);

// ── 1. which step decides ──────────────────────────────────────────────────
const byStep: Record<Step, number> = { power: 0, raw: 0, strength: 0, name: 0 };
const examples: Record<Step, { a: Fighter; b: Fighter; winner: Fighter }[]> = {
  power: [], raw: [], strength: [], name: [],
};
for (const [fa, fb] of PAIRS) {
  const { winner, step } = decide(fa, fb);
  byStep[step]++;
  if (examples[step].length < 8) examples[step].push({ a: fa, b: fb, winner });
}

console.log("Which step of the engine decides the duel");
for (const [step, n] of Object.entries(byStep) as [Step, number][]) {
  const label =
    step === "power" ? "the power scale (⚡)" :
    step === "raw" ? "the raw talent" :
    step === "strength" ? "the muscle" :
    "the alphabet";
  console.log(`  ${pad(label, 22)} ${padL(n.toLocaleString(), 9)} duels  ${pct(n / PAIRS.length)}`);
}

// ── 2. the fighters the arena cannot tell apart ────────────────────────────
// Two fighters with the same five stats, the same age and the same vigor are
// the same fighter as far as the engine is concerned.
function rowKey(f: Fighter): string {
  return [f.strength, f.mental, f.weapon, f.agility, f.experience, f.age, f.maxAge, f.vigor].join("|");
}
const byRow = new Map<string, Fighter[]>();
for (const f of FIGHTERS) {
  const key = rowKey(f);
  const list = byRow.get(key) ?? [];
  list.push(f);
  byRow.set(key, list);
}
const identicalGroups = [...byRow.values()].filter((l) => l.length > 1);
let identicalPairs = 0;
for (const g of identicalGroups) identicalPairs += (g.length * (g.length - 1)) / 2;
console.log(
  `\nThe rows the arena cannot tell apart: ${identicalGroups.length} groups, ` +
  `${identicalPairs} pairings between fighters with identical stats, age and vigour`
);
for (const g of identicalGroups) {
  console.log(
    `    ${g.map((f) => `${f.name} (${f.species}, ${f.faction})`).join("  ·  ")}` +
    `  — STR ${g[0].strength}, MENT ${g[0].mental}, WEAPON ${g[0].weapon}, AGI ${g[0].agility}, EXP ${g[0].experience}, age ${g[0].age}`
  );
}

// ── 3. the shared power values ─────────────────────────────────────────────
const byPower = new Map<number, Fighter[]>();
for (const f of FIGHTERS) {
  const list = byPower.get(f.power) ?? [];
  list.push(f);
  byPower.set(f.power, list);
}
let fightersInTies = 0;
let tiePairs = 0;
let trueInversions = 0;
const inversionExamples: { winner: Fighter; loser: Fighter }[] = [];
for (const list of byPower.values()) {
  if (list.length < 2) continue;
  fightersInTies += list.length;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      tiePairs++;
      const { winner } = decide(list[i], list[j]);
      const loser = winner.slug === list[i].slug ? list[j] : list[i];
      // The ⚡ scale rounds to a tenth. If the winner's true (unrounded) power
      // is the LOWER of the two, the rounded scale handed the duel to the
      // weaker fighter.
      if (winner.truePower < loser.truePower) {
        trueInversions++;
        if (inversionExamples.length < 8) inversionExamples.push({ winner, loser });
      }
    }
  }
}
console.log(
  `\nThe shared power values: ${fightersInTies} of ${FIGHTERS.length} fighters share their ⚡ with another fighter;` +
  ` ${tiePairs} pairings are between fighters of exactly equal power`
);
console.log(
  `  of those, ${trueInversions} are handed to the fighter with the LOWER true power — the rounding of the ⚡ scale, not the model, decides them`
);
for (const { winner, loser } of inversionExamples) {
  console.log(
    `    ${pad(winner.name, 24)} over ${pad(loser.name, 24)} — ⚡${winner.power.toFixed(1)} to ⚡${loser.power.toFixed(1)},` +
    ` true ${winner.truePower.toFixed(3)} to ${loser.truePower.toFixed(3)}`
  );
}

const biggestGroups = [...byPower.entries()]
  .filter(([, list]) => list.length > 1)
  .sort((a, b) => b[1].length - a[1].length)
  .slice(0, 8);
console.log("\n  The largest knots of fighters standing on the same power value:");
for (const [power, list] of biggestGroups) {
  console.log(`    ⚡${padL(power.toFixed(1), 5)}  ${list.map((f) => f.name).join(", ")}`);
}

// ── 4. the books' settled fights ───────────────────────────────────────────
const SETTLED = Object.entries(BOOK_OUTCOMES).filter(([key, o]) => {
  const [a, b] = key.split("|");
  return o.kind === "winner" && BY_SLUG.has(a) && BY_SLUG.has(b);
});

console.log(`\nThe books' settled fights the roster can judge: ${SETTLED.length}`);
const stepsForBooks: Record<Step, number> = { power: 0, raw: 0, strength: 0, name: 0 };
const agreeByTiebreak: string[] = [];
const disagree: string[] = [];

for (const [key, outcome] of SETTLED) {
  const [a, b] = key.split("|");
  const fa = BY_SLUG.get(a)!, fb = BY_SLUG.get(b)!;
  const { winner, step } = decide(fa, fb);
  stepsForBooks[step]++;
  const bookWinner = BY_SLUG.get(outcome.winner)!;
  const bookLoser = bookWinner.slug === fa.slug ? fb : fa;
  const line =
    `  ${pad(bookWinner.name, 22)} over ${pad(bookLoser.name, 22)}` +
    ` ⚡${padL(bookWinner.power.toFixed(1), 5)} to ⚡${padL(bookLoser.power.toFixed(1), 5)}` +
    ` (raw ${bookWinner.raw.toFixed(2)} to ${bookLoser.raw.toFixed(2)})` +
    ` — the arena decides it by ${step}`;
  if (winner.slug === outcome.winner) {
    if (step !== "power") agreeByTiebreak.push(line);
  } else {
    disagree.push(line);
  }
}

console.log(
  `  agreed with the books: ${SETTLED.length - disagree.length}; disagreed: ${disagree.length}` +
  ` — by deciding step: power ${stepsForBooks.power}, raw ${stepsForBooks.raw}, strength ${stepsForBooks.strength}, name ${stepsForBooks.name}`
);
if (agreeByTiebreak.length) {
  console.log("\n  The agreements that rest on a tie-break — the alphabet speaking:");
  for (const l of agreeByTiebreak) console.log(l);
}
if (disagree.length) {
  console.log("\n  The disagreements with the books:");
  for (const l of disagree) console.log(l);
}

// ── 5. the hair's-breadth duels ────────────────────────────────────────────
const margins = PAIRS.map(([fa, fb]) => Math.abs(fa.power - fb.power));
const sortedMargins = [...margins].sort((a, b) => a - b);
const under = (x: number) => margins.filter((m) => m <= x).length;
console.log(
  `\nThe margin of victory: median ${sortedMargins[Math.floor(sortedMargins.length / 2)].toFixed(1)} points;` +
  ` ${under(0.1).toLocaleString()} duels are decided by a tenth of a point or less`
);

// How sensitive is each fighter's standing? Count the duels each fighter
// would lose if one point were taken off their strongest stat.
console.log("\nThe one-point test: duels each fighter would turn if one point were taken off their strongest stat");
const sensitivity: { f: Fighter; flipped: number }[] = [];
for (const f of FIGHTERS) {
  const stats: any = {
    strength: f.strength, mental: f.mental, weapon: f.weapon,
    agility: f.agility, experience: f.experience, age: f.age, maxAge: f.maxAge, vigor: f.vigor,
  };
  const best = (["strength", "mental", "weapon", "agility", "experience"] as string[])
    .sort((x, y) => stats[y] - stats[x])[0];
  stats[best] -= 1;
  const lowered: Fighter = { ...f, raw: rawScore(stats), power: powerScore(stats), truePower: rawScore(stats) * f.effect };
  let flipped = 0;
  for (const [fa, fb] of PAIRS) {
    if (fa.slug !== f.slug && fb.slug !== f.slug) continue;
    const fa2 = fa.slug === f.slug ? lowered : fa;
    const fb2 = fb.slug === f.slug ? lowered : fb;
    if (decide(fa2, fb2).winner.slug !== decide(fa, fb).winner.slug) flipped++;
  }
  sensitivity.push({ f, flipped });
}
sensitivity.sort((a, b) => b.flipped - a.flipped);
for (const { f, flipped } of sensitivity.slice(0, 8)) {
  console.log(`  ${pad(f.name, 24)} ⚡${padL(f.power.toFixed(1), 5)}  ${padL(String(flipped), 4)} of their ${FIGHTERS.length - 1} duels would turn`);
}
const worst = sensitivity[0];
console.log(
  `  — the arena's order is stiff: no fighter's standing turns on more than ${worst.flipped} duels out of ${FIGHTERS.length - 1}`
);

// ── 6. the duels the tie-breaks decide ─────────────────────────────────────
for (const step of ["raw", "strength", "name"] as Step[]) {
  if (!examples[step].length) continue;
  const label = step === "raw" ? "the raw talent" : step === "strength" ? "the muscle" : "the alphabet";
  console.log(`\nThe duels ${label} decides:`);
  for (const { a, b, winner } of examples[step]) {
    console.log(
      `    ${pad(winner.name, 24)} over ${pad(a.slug === winner.slug ? b.name : a.name, 24)}` +
      ` — ⚡${a.power.toFixed(1)} to ⚡${b.power.toFixed(1)}, raw ${a.raw.toFixed(2)} to ${b.raw.toFixed(2)},` +
      ` strength ${a.strength} to ${b.strength}`
    );
  }
}

// ── 7. the scale itself ────────────────────────────────────────────────────
console.log(`\nThe weights the arena scores on: ${Object.entries(WEIGHTS).map(([k, v]) => `${k} ${v}`).join(", ")}`);
const powers = FIGHTERS.map((f) => f.power).sort((a, b) => a - b);
console.log(
  `  ⚡ runs ${powers[0].toFixed(1)} to ${powers[powers.length - 1].toFixed(1)};` +
  ` ${new Set(powers).size} distinct values for ${FIGHTERS.length} fighters`
);
