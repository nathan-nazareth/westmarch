// ─── Arena stat weights ────────────────────────────────────────────────────
// Measures what the arena actually LISTENS to.
//
// A fighter's raw score is five stats under five fixed weights
// (src/domain/combat.ts): weapon 0.24, strength 0.21, experience 0.20,
// mental 0.19, agility 0.16. The house comment there says "deliberately no
// single stat dominates". This tool tests that claim against the roster and
// the books:
//
//   1. the spread of each stat across the roster, and how often each stat is
//      the winner's biggest edge — the stat the arena's own explanation names;
//   2. THE FLATTEN TEST: erase one stat (every fighter given the roster
//      median for it) and count how many duels change their winner, and how
//      many of the fights the books settle change their verdict;
//   3. THE DOUBLE TEST: double one stat's weight (the others give up the
//      difference in proportion) and count the same;
//   4. how far a stat's weight can drift before the books' verdicts break.
//
// Usage:
//   bun scripts/arena-stat-weights.ts
import { ROSTER } from "../src/content/roster.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { ageEffect, explainFight } from "../src/domain/combat.js";

type StatKey = "weapon" | "strength" | "experience" | "mental" | "agility";

const STATS: StatKey[] = ["weapon", "strength", "experience", "mental", "agility"];

const BASE_WEIGHTS: Record<StatKey, number> = {
  weapon: 0.24,
  strength: 0.21,
  experience: 0.20,
  mental: 0.19,
  agility: 0.16,
};

const LABELS: Record<StatKey, string> = {
  weapon: "weapon skill",
  strength: "strength",
  experience: "experience",
  mental: "mental strength",
  agility: "agility",
};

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
}

const FIGHTERS: Fighter[] = [];
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, , ov] = r as any;
  const def = (SPECIES[species] ?? { maxAge: 100, vigor: "M" }) as any;
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  FIGHTERS.push({
    slug: slugify(name),
    name,
    species,
    faction,
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge, vigor,
    effect: ageEffect(age, maxAge, vigor),
  });
}

const bySlug = new Map(FIGHTERS.map((f) => [f.slug, f]));

/** Raw score under a given weight vector. */
function raw(f: Fighter, weights: Record<StatKey, number>): number {
  return (
    f.strength * weights.strength +
    f.mental * weights.mental +
    f.weapon * weights.weapon +
    f.agility * weights.agility +
    f.experience * weights.experience
  );
}

/** Effective power, rounded exactly as the engine rounds it. */
function power(f: Fighter, weights: Record<StatKey, number>): number {
  return Math.round(raw(f, weights) * f.effect * 10) / 10;
}

/**
 * The engine's own resolution (src/domain/combat.ts): the higher effective
 * power wins; ties break by raw score, then strength, then name.
 */
function winner(fa: Fighter, fb: Fighter, weights: Record<StatKey, number>): Fighter {
  const pa = power(fa, weights), pb = power(fb, weights);
  let cmp = pb - pa;
  if (cmp === 0) cmp = raw(fb, weights) - raw(fa, weights);
  if (cmp === 0) cmp = fb.strength - fa.strength;
  if (cmp === 0) return fa.name < fb.name ? fa : fb;
  return cmp < 0 ? fa : fb;
}

/** The book-settled fights the roster can actually judge. */
const SETTLED = Object.entries(BOOK_OUTCOMES).filter(([key]) => {
  const [a, b] = key.split("|");
  return bySlug.has(a) && bySlug.has(b);
});

/** Does the arena agree with the books on this pairing? (kind "winner" only) */
function agrees(fa: Fighter, fb: Fighter, weights: Record<StatKey, number>): boolean {
  const key = [fa.slug, fb.slug].sort().join("|");
  const outcome = BOOK_OUTCOMES[key];
  if (!outcome || outcome.kind !== "winner") return false;
  const w = winner(fa, fb, weights);
  return w.slug === outcome.winner;
}

const PAIRS: [Fighter, Fighter][] = [];
for (let i = 0; i < FIGHTERS.length; i++) {
  for (let j = i + 1; j < FIGHTERS.length; j++) PAIRS.push([FIGHTERS[i], FIGHTERS[j]]);
}

const pad = (s: string, n: number) => (s.length >= n ? s : s + " ".repeat(n - s.length));
const padL = (s: string, n: number) => (s.length >= n ? s : " ".repeat(n - s.length) + s);
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

console.log(`Westmarch — what the arena listens to (${FIGHTERS.length} fighters, ${PAIRS.length.toLocaleString()} pairings)\n`);

// ── 1. the spread of each stat, and how often it names the duel ───────────
console.log("The five stats");
for (const k of STATS) {
  const values = FIGHTERS.map((f) => f[k]).sort((a, b) => a - b);
  const median = values[Math.floor(values.length / 2)];
  console.log(
    `  ${pad(LABELS[k], 16)} weight ${padL(BASE_WEIGHTS[k].toFixed(2), 5)}   ` +
    `roster ${padL(String(values[0]), 3)}–${padL(String(values[values.length - 1]), 3)} ` +
    `(median ${padL(String(median), 3)}, spread ${values[values.length - 1] - values[0]})`
  );
}

// Which stat is the winner's biggest edge? (the stat the arena's own
// explanation names in every verdict it writes)
const deciding: Record<StatKey, number> = { weapon: 0, strength: 0, experience: 0, mental: 0, agility: 0 };
let tiedEdges = 0;
for (const [fa, fb] of PAIRS) {
  const w = winner(fa, fb, BASE_WEIGHTS);
  const l = w === fa ? fb : fa;
  let best: StatKey = "weapon", bestDiff = -Infinity;
  for (const k of STATS) {
    const d = (w[k] as number) - (l[k] as number);
    if (d > bestDiff) { bestDiff = d; best = k; }
  }
  deciding[best]++;
}
console.log("\nThe stat the arena's own explanation names — the winner's biggest edge");
for (const k of STATS) {
  const share = deciding[k] / PAIRS.length;
  console.log(`  ${pad(LABELS[k], 16)} ${padL(String(deciding[k]), 6)} duels  (${pct(share)})  ${"█".repeat(Math.round(share * 60))}`);
}

// ── 2. THE FLATTEN TEST — erase a stat and count what changes ─────────────
console.log("\nTHE FLATTEN TEST — every fighter given the roster median for one stat");
console.log("  (how much of the arena's order is that one stat holding up)");

const medians: Record<StatKey, number> = {} as any;
for (const k of STATS) {
  const values = FIGHTERS.map((f) => f[k]).sort((a, b) => a - b);
  medians[k] = values[Math.floor(values.length / 2)];
}

const baselineBook = SETTLED.filter(([key]) => {
  const [a, b] = key.split("|");
  return agrees(bySlug.get(a)!, bySlug.get(b)!, BASE_WEIGHTS);
}).length;

console.log(`\n  ${pad("stat", 16)} ${pad("duels changed", 15)} ${pad("share", 9)} ${pad("book verdicts broken", 22)} of ${baselineBook} the arena agrees with`);
const flattenResults: { k: StatKey; flipped: number; bookBroken: number; examples: string[] }[] = [];

for (const k of STATS) {
  const flattened = FIGHTERS.map((f) => ({ ...f, [k]: medians[k] } as Fighter));
  const flatBySlug = new Map(flattened.map((f) => [f.slug, f]));
  let flipped = 0;
  const examples: string[] = [];
  for (const [fa, fb] of PAIRS) {
    const base = winner(fa, fb, BASE_WEIGHTS);
    const flat = winner(flatBySlug.get(fa.slug)!, flatBySlug.get(fb.slug)!, BASE_WEIGHTS);
    if (base.slug !== flat.slug) {
      flipped++;
      if (examples.length < 3) {
        const loser = base.slug === fa.slug ? fb : fa;
        examples.push(`${flat.name} takes it from ${base.name} (${loser.name} was the pick)`);
      }
    }
  }
  let bookBroken = 0;
  for (const [key] of SETTLED) {
    const [a, b] = key.split("|");
    if (agrees(bySlug.get(a)!, bySlug.get(b)!, BASE_WEIGHTS) &&
        !agrees(flatBySlug.get(a)!, flatBySlug.get(b)!, BASE_WEIGHTS)) {
      bookBroken++;
      if (examples.length < 6) {
        const fa = bySlug.get(a)!, fb = bySlug.get(b)!;
        const outcome = BOOK_OUTCOMES[key];
        const w = bySlug.get(outcome.winner)!;
        const other = w.slug === fa.slug ? fb : fa;
        examples.push(`${w.name} over ${other.name} — the books say so, and without ${LABELS[k]} the arena says otherwise`);
      }
    }
  }
  flattenResults.push({ k, flipped, bookBroken, examples });
  console.log(
    `  ${pad(LABELS[k], 16)} ${padL(String(flipped), 15)} ${pad(pct(flipped / PAIRS.length), 9)} ${padL(String(bookBroken), 22)}`
  );
}

// ── 3. THE DOUBLE TEST — double one weight, the others give up the rest ───
console.log("\nTHE DOUBLE TEST — one stat's weight doubled, the other four give up the difference in proportion");
console.log(`\n  ${pad("stat", 16)} ${pad("duels changed", 15)} ${pad("share", 9)} ${pad("book verdicts broken", 22)} of ${baselineBook} the arena agrees with`);
for (const k of STATS) {
  const weights = { ...BASE_WEIGHTS };
  const others = STATS.filter((x) => x !== k);
  const rest = 1 - BASE_WEIGHTS[k];
  weights[k] = BASE_WEIGHTS[k] * 2;
  for (const o of others) weights[o] = BASE_WEIGHTS[o] * (1 - BASE_WEIGHTS[k] / rest);
  let flipped = 0;
  for (const [fa, fb] of PAIRS) {
    if (winner(fa, fb, BASE_WEIGHTS).slug !== winner(fa, fb, weights).slug) flipped++;
  }
  let bookBroken = 0;
  for (const [key] of SETTLED) {
    const [a, b] = key.split("|");
    if (agrees(bySlug.get(a)!, bySlug.get(b)!, BASE_WEIGHTS) &&
        !agrees(bySlug.get(a)!, bySlug.get(b)!, weights)) bookBroken++;
  }
  console.log(
    `  ${pad(LABELS[k], 16)} ${padL(String(flipped), 15)} ${pad(pct(flipped / PAIRS.length), 9)} ${padL(String(bookBroken), 22)}`
  );
}

// ── 4. how far a weight can drift before the books break ──────────────────
console.log("\nHow far each weight can drift before the arena loses the books");
console.log("  (the stat's weight is multiplied by (1+d); the other four shrink in proportion to keep the sum at 1)");
for (const k of STATS) {
  const marks: string[] = [];
  for (const d of [0.25, 0.5, 1.0, 2.0]) {
    const weights = { ...BASE_WEIGHTS };
    const others = STATS.filter((x) => x !== k);
    const rest = 1 - BASE_WEIGHTS[k];
    weights[k] = BASE_WEIGHTS[k] * (1 + d);
    for (const o of others) weights[o] = BASE_WEIGHTS[o] * (1 - (BASE_WEIGHTS[k] * d) / rest);
    let broken = 0;
    for (const [key] of SETTLED) {
      const [a, b] = key.split("|");
      if (agrees(bySlug.get(a)!, bySlug.get(b)!, BASE_WEIGHTS) &&
          !agrees(bySlug.get(a)!, bySlug.get(b)!, weights)) broken++;
    }
    marks.push(`+${Math.round(d * 100)}%: ${broken}`);
  }
  console.log(`  ${pad(LABELS[k], 16)} ${marks.join("   ")}`);
}

// ── 5. the examples the flatten test found ────────────────────────────────
console.log("\nWhat the flatten test turned over");
for (const { k, examples } of flattenResults) {
  if (!examples.length) continue;
  console.log(`\n  Without ${LABELS[k]}:`);
  for (const e of examples) console.log(`    ${e}`);
}

// ── 6. THE NOISE FLOOR — how close the calls are ──────────────────────────
console.log("\nTHE NOISE FLOOR — how close the arena's calls are");

// How spread out are the five stats, really?
console.log("\nThe spread of each stat across the roster (standard deviation, and the middle half)");
for (const k of STATS) {
  const values = FIGHTERS.map((f) => f[k]);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length);
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = sorted[Math.floor(sorted.length * 0.25)];
  const q3 = sorted[Math.floor(sorted.length * 0.75)];
  console.log(
    `  ${pad(LABELS[k], 16)} sd ${padL(sd.toFixed(1), 5)}   middle half ${padL(String(q1), 3)}–${padL(String(q3), 3)}` +
    `   (a fighter one sd above the mean is ${(sd * BASE_WEIGHTS[k]).toFixed(1)} points of power)`
  );
}

// The raw scores themselves: how wide is the band the five stats make?
const raws = FIGHTERS.map((f) => raw(f, BASE_WEIGHTS)).sort((a, b) => a - b);
const rawMean = raws.reduce((a, b) => a + b, 0) / raws.length;
const rawSd = Math.sqrt(raws.reduce((a, b) => a + (b - rawMean) ** 2, 0) / raws.length);
console.log(
  `\n  Raw score: ${raws[0].toFixed(1)}–${raws[raws.length - 1].toFixed(1)}, mean ${rawMean.toFixed(1)}, sd ${rawSd.toFixed(1)}` +
  ` — the whole roster spans ${(raws[raws.length - 1] - raws[0]).toFixed(1)} points of raw score`
);

// The order of the arena: how far apart are neighbours?
const byPower = [...FIGHTERS].sort((a, b) => power(b, BASE_WEIGHTS) - power(a, BASE_WEIGHTS));
const gaps: number[] = [];
for (let i = 1; i < byPower.length; i++) {
  gaps.push(Math.round((power(byPower[i - 1], BASE_WEIGHTS) - power(byPower[i], BASE_WEIGHTS)) * 10) / 10);
}
const sortedGaps = [...gaps].sort((a, b) => a - b);
console.log(
  `  The ⚡ order: the median gap between neighbours is ${sortedGaps[Math.floor(sortedGaps.length / 2)].toFixed(1)} points;` +
  ` ${gaps.filter((g) => g <= 0.5).length} of ${gaps.length} neighbour pairs are within half a point`
);
const sharedPower = new Map<number, number>();
for (const f of byPower) {
  const p = power(f, BASE_WEIGHTS);
  sharedPower.set(p, (sharedPower.get(p) ?? 0) + 1);
}
let sameValue = 0;
for (const n of sharedPower.values()) if (n > 1) sameValue += n;
console.log(`  ${sameValue} of ${FIGHTERS.length} fighters share their power value with another fighter — the tie-break decides their duels.`);

// The margin of every pairing, and how thin the deciding edge is.
const margins: number[] = [];
let edge1 = 0, edge2 = 0, edge3 = 0;
for (const [fa, fb] of PAIRS) {
  const w = winner(fa, fb, BASE_WEIGHTS);
  const l = w === fa ? fb : fa;
  margins.push(Math.abs(power(w, BASE_WEIGHTS) - power(l, BASE_WEIGHTS)));
  let best = 0;
  for (const k of STATS) best = Math.max(best, (w[k] as number) - (l[k] as number));
  if (best <= 1) edge1++;
  if (best <= 2) edge2++;
  if (best <= 3) edge3++;
}
const sortedMargins = [...margins].sort((a, b) => a - b);
const under = (x: number) => margins.filter((m) => m <= x).length;
console.log(
  `\n  The margin of victory: median ${sortedMargins[Math.floor(sortedMargins.length / 2)].toFixed(1)} points;` +
  ` ${under(1)} duels (${pct(under(1) / PAIRS.length)}) decided by a point or less`
);
console.log(
  `  The edge the explanation names: ${edge1} duels (${pct(edge1 / PAIRS.length)}) are won by a fighter whose biggest stat edge is ONE POINT or less;` +
  ` ${edge2} (${pct(edge2 / PAIRS.length)}) by two points or less`
);

// The clock, for comparison: how much power the age effect swings.
const effects = FIGHTERS.map((f) => f.effect);
const minEffect = Math.min(...effects), maxEffect = Math.max(...effects);
console.log(
  `  For comparison, the clock swings a fighter's vigour from ${pct(minEffect)} to ${pct(maxEffect)}` +
  ` — on a raw score of ${rawMean.toFixed(1)} that is a swing of ${(rawMean * (maxEffect - minEffect)).toFixed(1)} points of power,` +
  ` against a roster spread of ${(raws[raws.length - 1] - raws[0]).toFixed(1)} raw points.`
);

// ── 7. THE TIE-BREAK — duels the power scale cannot settle ────────────────
console.log("\nTHE TIE-BREAK — duels the power scale cannot settle");
let equalPower = 0;
let equalPowerAndRaw = 0;
const nameDecided: { a: Fighter; b: Fighter }[] = [];
for (const [fa, fb] of PAIRS) {
  const pa = power(fa, BASE_WEIGHTS), pb = power(fb, BASE_WEIGHTS);
  if (pa !== pb) continue;
  equalPower++;
  if (raw(fa, BASE_WEIGHTS) === raw(fb, BASE_WEIGHTS)) {
    equalPowerAndRaw++;
    if (nameDecided.length < 6) nameDecided.push({ a: fa, b: fb });
  }
}
console.log(
  `  ${equalPower} of ${PAIRS.length} duels (${pct(equalPower / PAIRS.length)}) are between fighters with the SAME effective power;` +
  ` ${equalPowerAndRaw} of those also share a raw score, so the fight is settled by strength and then by NAME.`
);
for (const { a, b } of nameDecided) {
  const w = winner(a, b, BASE_WEIGHTS);
  const l = w === a ? b : a;
  console.log(
    `    ${pad(w.name, 24)} over ${pad(l.name, 24)} — ⚡${power(a, BASE_WEIGHTS)} to ⚡${power(b, BASE_WEIGHTS)},` +
    ` raw ${raw(a, BASE_WEIGHTS).toFixed(2)} to ${raw(b, BASE_WEIGHTS).toFixed(2)}, strength ${a.strength} to ${b.strength} — the name decided it`
  );
}

if (nameDecided.length) {
  const { a, b } = nameDecided[0];
  const w = winner(a, b, BASE_WEIGHTS);
  const l = w === a ? b : a;
  const why = explainFight(w as any, l as any, power(w, BASE_WEIGHTS), power(l, BASE_WEIGHTS));
  console.log(`\n  And the arena's own sentence for one of them:\n    "${why}"`);
}


