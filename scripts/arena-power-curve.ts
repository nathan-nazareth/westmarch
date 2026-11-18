// ─── Arena power curve ──────────────────────────────────────────────────────
// Measures what the CLOCK does to the arena's order.
//
// Every fighter's effective power (⚡) is the raw score of his five stats
// multiplied by an age effect (src/domain/species.ts): the mortal curve peaks
// near a third of a life and then falls away, the immortal curve only grows,
// the tough curve plateaus. So the arena's order is not the order of the
// fighters — it is the order of the fighters AND their years.
//
// This tool prints:
//   1. the age effect across the whole roster,
//   2. how far the clock moves each fighter in the order,
//   3. how many of the 30,381 possible pairings the clock decides outright,
//   4. and, if a duel tape is given, how often the taped winner was the
//      fighter with the lower raw score.
//
// Usage:
//   bun scripts/arena-power-curve.ts [tape.jsonl]
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { ageEffect, rawScore, powerScore } from "../src/domain/combat.js";

interface Fighter {
  slug: string; name: string; species: string; faction: string;
  strength: number; mental: number; weapon: number; agility: number;
  experience: number; age: number; maxAge: number; vigor: string;
  raw: number; power: number; effect: number;
}

const FIGHTERS: Fighter[] = [];
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, , ov] = r as any;
  const def = (SPECIES[species] ?? { maxAge: 100, vigor: "M" }) as any;
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  const stats = { strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor } as any;
  FIGHTERS.push({
    slug: slugify(name), name, species, faction,
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge, vigor,
    raw: rawScore(stats), power: powerScore(stats), effect: ageEffect(age, maxAge, vigor),
  });
}

const pct = (x: number) => `${(x * 100).toFixed(0)}%`;
const pad = (s: string, n: number) => s.length >= n ? s : s + " ".repeat(n - s.length);
const padL = (s: string, n: number) => s.length >= n ? s : " ".repeat(n - s.length) + s;

console.log(`Westmarch — the clock on the roster (${FIGHTERS.length} fighters)\n`);

// ── 1. the age effect, banded ─────────────────────────────────────────────
const bands: [string, number][] = [
  ["under 50%", 0], ["50–59%", 0], ["60–69%", 0], ["70–79%", 0],
  ["80–89%", 0], ["90–99%", 0], ["100% (peak)", 0],
];
for (const f of FIGHTERS) {
  const p = f.effect * 100;
  const i = p < 50 ? 0 : p < 60 ? 1 : p < 70 ? 2 : p < 80 ? 3 : p < 90 ? 4 : p < 99.995 ? 5 : 6;
  bands[i][1]++;
}
console.log("The vigour every fighter fights with");
for (const [label, n] of bands) console.log(`  ${pad(label, 14)} ${padL(String(n), 4)}`);

// ── 2. how far the clock moves the order ──────────────────────────────────
const byRaw = [...FIGHTERS].sort((a, b) => b.raw - a.raw);
const byPower = [...FIGHTERS].sort((a, b) => b.power - a.power);
const rankRaw = new Map(byRaw.map((f, i) => [f.slug, i + 1]));
const rankPower = new Map(byPower.map((f, i) => [f.slug, i + 1]));

const moved = FIGHTERS
  .map((f) => ({ f, shift: (rankRaw.get(f.slug) ?? 0) - (rankPower.get(f.slug) ?? 0) }))
  .sort((a, b) => b.shift - a.shift);

console.log("\nThe ten the clock lifts furthest up the order");
for (const { f, shift } of moved.slice(0, 10)) {
  console.log(`  ${pad(f.name, 24)} ${pad(f.species, 11)} raw #${padL(String(rankRaw.get(f.slug)), 3)} → ⚡ #${padL(String(rankPower.get(f.slug)), 3)}  (up ${shift})   vigour ${pct(f.effect)}`);
}
console.log("\nThe ten the clock pushes furthest down");
for (const { f, shift } of moved.slice(-10).reverse()) {
  console.log(`  ${pad(f.name, 24)} ${pad(f.species, 11)} raw #${padL(String(rankRaw.get(f.slug)), 3)} → ⚡ #${padL(String(rankPower.get(f.slug)), 3)}  (down ${-shift})  vigour ${pct(f.effect)}`);
}

console.log("\nThe ten the clock leaves lowest");
for (const f of [...byPower].slice(-10).reverse()) {
  console.log(`  ${pad(f.name, 24)} ${pad(f.species, 11)} raw #${padL(String(rankRaw.get(f.slug)), 3)} → ⚡ #${padL(String(rankPower.get(f.slug)), 3)}  vigour ${pct(f.effect)}  (age ${f.age}/${f.maxAge})`);
}

// ── 3. the pairings the clock decides ──────────────────────────────────────
let inversions = 0;
const flipped: { winner: Fighter; loser: Fighter }[] = [];
for (let i = 0; i < FIGHTERS.length; i++) {
  for (let j = i + 1; j < FIGHTERS.length; j++) {
    const a = FIGHTERS[i], b = FIGHTERS[j];
    if (Math.abs(a.raw - b.raw) < 0.05) continue;
    const strong = a.raw > b.raw ? a : b;
    const weak = strong === a ? b : a;
    if (strong.power < weak.power) {
      inversions++;
      if (flipped.length < 5) flipped.push({ winner: weak, loser: strong });
    }
  }
}
const pairs = (FIGHTERS.length * (FIGHTERS.length - 1)) / 2;
console.log(`\nThe pairings the clock decides: ${inversions} of ${pairs} (${((inversions / pairs) * 100).toFixed(1)}%)`);
console.log("  — won by the fighter with the LOWER raw score, the clock deciding it.");
for (const { winner, loser } of flipped) {
  console.log(`  ${pad(winner.name, 24)} raw ${winner.raw.toFixed(2)} (${pct(winner.effect)}) beats ${pad(loser.name, 24)} raw ${loser.raw.toFixed(2)} (${pct(loser.effect)}) — ⚡${winner.power} to ⚡${loser.power}`);
}

// ── 4. the fights the books settle, and how much the clock carries ────────
const byslug = new Map(FIGHTERS.map((f) => [f.slug, f]));
const settled = Object.entries(BOOK_OUTCOMES).filter(([k]) => {
  const [a, b] = k.split("|");
  return byslug.has(a) && byslug.has(b);
});
let clockCarried = 0;
let clockCarriedAgreed = 0;
let agreed = 0;
console.log("\nThe fights the books settle, where the CLOCK carries the verdict");
for (const [key, outcome] of settled) {
  const [a, b] = key.split("|");
  const fa = byslug.get(a)!, fb = byslug.get(b)!;
  const w = byslug.get(outcome.winner);
  if (!w) continue;
  const other = w === fa ? fb : fa;
  if (outcome.kind === "winner") agreed++;
  if (w.raw < other.raw) {
    clockCarried++;
    if (outcome.kind === "winner") clockCarriedAgreed++;
    console.log(`  ${pad(w.name, 24)} beats ${pad(other.name, 24)} in the books — raw ${w.raw.toFixed(1)} to ${other.raw.toFixed(1)}, but ⚡${w.power} to ${other.power} (vigour ${pct(w.effect)} to ${pct(other.effect)})  [${outcome.kind}]`);
  }
}
console.log(`  ${clockCarried} of ${settled.length} book-settled fights are won by the fighter with the LOWER raw score.`);
console.log(`  Of the ${agreed} the arena agrees with, ${clockCarriedAgreed} hold only because of the clock.`);

// ── 5. the tape, if one is given ──────────────────────────────────────────
const tapeArg = process.argv[2];
if (tapeArg) {
  const path = join(import.meta.dir, "..", tapeArg);
  if (!existsSync(path)) {
    console.log(`\nNo tape at ${tapeArg} — skipping the taped count.`);
  } else {
    const byslug = new Map(FIGHTERS.map((f) => [f.slug, f]));
    let taped = 0, clock = 0, ties = 0, unknown = 0;
    for (const line of readFileSync(path, "utf8").split("\n")) {
      if (!line.trim()) continue;
      let d: any;
      try { d = JSON.parse(line); } catch { continue; }
      const a = byslug.get(d.a), b = byslug.get(d.b);
      const w = byslug.get(d.winner);
      if (!a || !b || !w) { unknown++; continue; }
      taped++;
      if (Math.abs(a.raw - b.raw) < 0.05) { ties++; continue; }
      const rawLower = a.raw > b.raw ? b : a;
      if (w === rawLower) clock++;
    }
    console.log(`\nThe tape (${tapeArg})`);
    console.log(`  duels read: ${taped}${unknown ? `  (${unknown} lines with an unknown fighter)` : ""}`);
    console.log(`  won by the fighter with the lower raw score: ${clock} (${((clock / Math.max(1, taped - ties)) * 100).toFixed(1)}% of the duels where raw scores differ)`);
    console.log(`  duels between fighters of equal raw score: ${ties}`);

    const wins = new Map<string, number>(FIGHTERS.map((f) => [f.slug, 0]));
    let distinctWinners = 0;
    for (const line of readFileSync(path, "utf8").split("\n")) {
      if (!line.trim()) continue;
      let d: any;
      try { d = JSON.parse(line); } catch { continue; }
      if (!wins.has(d.winner)) continue;
      if (wins.get(d.winner) === 0) distinctWinners++;
      wins.set(d.winner, (wins.get(d.winner) ?? 0) + 1);
    }
    const neverWon = FIGHTERS.filter((f) => (wins.get(f.slug) ?? 0) === 0);
    console.log(`\n  ${distinctWinners} of ${FIGHTERS.length} fighters won a duel; ${neverWon.length} never did:`);
    for (const f of neverWon) {
      console.log(`    ${pad(f.name, 24)} ${pad(f.species, 11)} age ${padL(String(f.age), 5)}/${f.maxAge}  vigour ${pct(f.effect)}  raw #${rankRaw.get(f.slug)} → ⚡ #${rankPower.get(f.slug)}`);
    }
  }
}
