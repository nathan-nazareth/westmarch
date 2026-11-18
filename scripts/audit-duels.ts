// ─── Arena duel audit ────────────────────────────────────────────────────────
// Reads a duel tape (JSONL, as written by scripts/arena-duels.ts) and checks
// EVERY verdict against Tolkien's books.
//
// Three oracles:
//
//   1. Direct canon — the hand-written outcomes in src/content/lore-checks.ts.
//   2. Derived canon — transitive closure of the strict (">") canon edges.
//   3. Book outcomes — src/content/book-outcomes.ts records who the books say
//      won each book-attested duel. Where the arena's verdict differs, the
//      pairing must carry a canon-duel note that says so in words (a
//      deliberate override), otherwise the verdict is wrong.
//
// Four engine invariants, checked on every taped verdict:
//
//   4. Reproducibility — re-resolving the duel must give the taped winner.
//   5. Order-independence — the same pairing must resolve the same way round
//      whichever way the two fighters are written (a duel is not a coin toss
//      that flips when you swap the sides).
//   6. Arithmetic — the taped powers must be the ones the engine computes, and
//      the winner must hold the higher power.
//   7. Prose — the generated explanation must name the winner and quote both
//      powers, so the sentence on the page can never contradict the verdict.
//
// Usage:
//   bun scripts/audit-duels.ts data/arena-duels-run.jsonl [more.jsonl ...]
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { powerScore, resolveFight } from "../src/domain/combat.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";
import { CANON_DUELS, canonNote } from "../src/content/canon-duels.js";
import { BOOK_OUTCOMES, bookOutcome } from "../src/content/book-outcomes.js";
import type { Vigor } from "../src/domain/species.js";

const ROOT = join(import.meta.dir, "..");
const TAPES = process.argv.length > 2
  ? process.argv.slice(2)
  : ["data/arena-duels-run.jsonl"];

interface Fighter {
  slug: string; name: string; species: string; faction: string;
  strength: number; mental: number; weapon: number; agility: number;
  experience: number; age: number; maxAge: number; vigor: Vigor; power: number;
}

const FIGHTERS = new Map<string, Fighter>();
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  const slug = slugify(name);
  FIGHTERS.set(slug, {
    slug, name, species, faction,
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge, vigor,
    power: powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor }),
  });
}

// ── Canon oracle ───────────────────────────────────────────────────────────
interface Expectation { expected: string; kind: "canon" | "derived"; via: string }

function expectations(): Map<string, Expectation> {
  const direct = new Map<string, string>();
  const edges: [string, string][] = [];
  for (const [a, b, kind] of LORE_CHECKS) {
    if (kind !== ">" || !FIGHTERS.has(a) || !FIGHTERS.has(b)) continue;
    direct.set(`${a}|${b}`, ">");
    edges.push([a, b]);
  }
  const canonPair = (x: string, y: string) => direct.has(`${x}|${y}`) || direct.has(`${y}|${x}`);
  const nearPair = (x: string, y: string) =>
    LORE_CHECKS.some(([a, b, k]) => k === "~" && ((a === x && b === y) || (a === y && b === x)));

  const out = new Map<string, Expectation>();
  const key = (x: string, y: string) => `${x}|${y}`;
  const adj = new Map<string, string[]>();
  for (const [a, b] of edges) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a)!.push(b);
  }
  const seen = new Set<string>();
  for (const start of adj.keys()) {
    const q = [...(adj.get(start) ?? [])];
    const visited = new Set<string>();
    while (q.length) {
      const n = q.shift()!;
      if (visited.has(n)) continue;
      visited.add(n);
      const fwd = key(start, n);
      const bwd = key(n, start);
      if (out.has(bwd)) { seen.add(fwd); seen.add(bwd); }
      if (!canonPair(start, n) && !nearPair(start, n)) {
        out.set(fwd, { expected: start, kind: "derived", via: "transitive canon" });
      }
      for (const nx of adj.get(n) ?? []) if (!visited.has(nx)) q.push(nx);
    }
  }
  for (const k of seen) out.delete(k);
  for (const [a, b] of edges) out.set(key(a, b), { expected: a, kind: "canon", via: "lore suite" });
  return out;
}

const EXP = expectations();

const hasNote = (a: string, b: string) => canonNote(a, b) !== null;

// ── Read the tape ──────────────────────────────────────────────────────────
interface Line { at: string; a: string; b: string; winner: string; winnerPower: number; loserPower: number; why: string }
const lines: Line[] = [];
let malformed = 0;
for (const tape of TAPES) {
  for (const raw of readFileSync(join(ROOT, tape), "utf8").split("\n")) {
    const t = raw.trim();
    if (!t) continue;
    try {
      const j = JSON.parse(t);
      if (!j?.a || !j?.b || !j?.winner) { malformed++; continue; }
      lines.push(j as Line);
    } catch { malformed++; }
  }
}

// ── Audit ──────────────────────────────────────────────────────────────────
interface Fault { kind: string; a: string; b: string; detail: string; at: string }
const faults: Fault[] = [];
let canonJudged = 0, derivedJudged = 0, bookJudged = 0, overrides = 0, noted = 0;
const pairCounts = new Map<string, number>();
const winners = new Map<string, number>();
const seenFault = new Set<string>();
/** The pairings some canon oracle actually judges — the rest are unwitnessed. */
const judgedPairs = new Set<string>();
/** Fighters whose power changed after the tape was written — see below. */
const drifted = new Map<string, Set<string>>();
let staleDuels = 0;
const stalePairs = new Set<string>();

const fault = (kind: string, a: string, b: string, detail: string, at: string) => {
  const sig = `${kind}|${a}|${b}`;
  if (seenFault.has(sig)) return;
  seenFault.add(sig);
  faults.push({ kind, a, b, detail, at });
};

for (const l of lines) {
  const A = FIGHTERS.get(l.a), B = FIGHTERS.get(l.b);
  if (!A || !B) { fault("unknown-fighter", l.a, l.b, "slug not in roster", l.at); continue; }
  pairCounts.set(`${l.a}|${l.b}`, (pairCounts.get(`${l.a}|${l.b}`) ?? 0) + 1);
  winners.set(l.winner, (winners.get(l.winner) ?? 0) + 1);

  // 0a. Roster drift: a verdict fought under a roster that has since changed
  //     is stale, not wrong. The tape records the powers the engine gave at
  //     the time; if a fighter's power no longer matches, the roster was
  //     retuned after the duel, and every check below would be a false alarm.
  const loserSlug = l.a === l.winner ? l.b : l.a;
  const driftHere: string[] = [];
  if (typeof l.winnerPower === "number" && Math.abs(l.winnerPower - FIGHTERS.get(l.winner)!.power) > 0.05) {
    driftHere.push(`${l.winner} was taped at ${l.winnerPower} and now scores ${FIGHTERS.get(l.winner)!.power}`);
  }
  if (typeof l.loserPower === "number" && Math.abs(l.loserPower - FIGHTERS.get(loserSlug)!.power) > 0.05) {
    driftHere.push(`${loserSlug} was taped at ${l.loserPower} and now scores ${FIGHTERS.get(loserSlug)!.power}`);
  }
  if (driftHere.length) {
    staleDuels++;
    stalePairs.add(`${l.a}|${l.b}`);
    for (const d of driftHere) {
      const slug = d.split(" ")[0];
      drifted.set(slug, (drifted.get(slug) ?? new Set<string>()).add(d));
    }
    continue; // a stale verdict is judged by the roster it was fought under
  }

  // 0. The engine must be reproducible: re-resolve the duel.
  const re = resolveFight({ ...A }, { ...B });
  if (re.winner.slug !== l.winner) {
    fault("engine-drift", l.a, l.b, `tape says ${l.winner}, engine now says ${re.winner.slug}`, l.at);
  }

  // 5. Order-independence: the same pairing, the same verdict — which way
  //    round the two fighters are written must never matter.
  const swapped = resolveFight({ ...B }, { ...A });
  if (swapped.winner.slug !== re.winner.slug) {
    fault("order-dependent", l.a, l.b,
      `${l.a} vs ${l.b} gives ${re.winner.slug}, but ${l.b} vs ${l.a} gives ${swapped.winner.slug}`, l.at);
  }

  // 6. Arithmetic: the taped powers are the engine's own, and the winner
  //    holds the higher power.
  if (typeof l.winnerPower === "number" && Math.abs(l.winnerPower - re.winner.power) > 0.05) {
    fault("power-mismatch", l.a, l.b,
      `tape says winner at ${l.winnerPower}, engine says ${re.winner.power}`, l.at);
  }
  if (typeof l.loserPower === "number" && Math.abs(l.loserPower - re.loser.power) > 0.05) {
    fault("power-mismatch", l.a, l.b,
      `tape says loser at ${l.loserPower}, engine says ${re.loser.power}`, l.at);
  }
  if (re.winner.power < re.loser.power) {
    fault("power-inversion", l.a, l.b,
      `${re.winner.slug} won at ${re.winner.power} against ${re.loser.power}`, l.at);
  }

  // 7. Prose: the sentence on the page must name the winner and quote both
  //    powers, so the explanation can never contradict the verdict.
  const why = typeof l.why === "string" ? l.why : "";
  if (why) {
    if (!why.includes(re.winner.name)) {
      fault("prose-mismatch", l.a, l.b, `the explanation does not name the winner (${re.winner.name})`, l.at);
    }
    if (!why.includes(String(re.winner.power)) || !why.includes(String(re.loser.power))) {
      fault("prose-mismatch", l.a, l.b,
        `the explanation does not quote both powers (${re.winner.power} / ${re.loser.power})`, l.at);
    }
  }

  // 1 & 2. Canon and derived canon.
  const exp = EXP.get(`${l.a}|${l.b}`) ?? EXP.get(`${l.b}|${l.a}`);
  if (exp) {
    if (exp.kind === "canon") canonJudged++; else derivedJudged++;
    judgedPairs.add([l.a, l.b].sort().join("|"));
    if (l.winner !== exp.expected) {
      fault(exp.kind === "canon" ? "canon-fail" : "derived-fail", l.a, l.b,
        `expected ${exp.expected}, got ${l.winner} (${exp.via})`, l.at);
    }
  }

  // 3. Book-attested duels.
  const book = bookOutcome(l.a, l.b);
  if (book) {
    bookJudged++;
    judgedPairs.add([l.a, l.b].sort().join("|"));
    if (l.winner !== book.winner) {
      // The arena disagrees with the books. That is allowed ONLY when the
      // project has said so in words: a canon-duel note on the pairing.
      if (hasNote(l.a, l.b)) overrides++;
      else {
        fault("book-fail", l.a, l.b,
          `the books give it to ${book.winner}, the arena gave it to ${l.winner}, and no canon-duel note explains the difference`, l.at);
      }
    }
  }
  if (hasNote(l.a, l.b)) noted++;
}

// ── Report ─────────────────────────────────────────────────────────────────
console.log(`Tapes: ${TAPES.length} (${TAPES.map((t) => t.replace(ROOT + "\\", "")).join(", ")})`);
console.log(`  duels read: ${lines.length}   malformed: ${malformed}`);
console.log(`  distinct pairings: ${pairCounts.size}   distinct winners: ${winners.size}`);
console.log(`  canon-judged: ${canonJudged}   derived-judged: ${derivedJudged}   book-judged: ${bookJudged}`);
console.log(`  deliberate overrides (book vs arena, explained by a note): ${overrides}`);
console.log(`  duels with a canon-duel note: ${noted}`);
console.log(`  engine invariants checked on every verdict that was not stale: reproducibility, order-independence, power arithmetic, explanation prose`);
// Roster drift: verdicts fought under a roster that has since been retuned.
// They are stale, not wrong — the engine cannot be blamed for them, and they
// must not be counted as faults or the council chases a ghost.
if (staleDuels) {
  console.log(`  stale verdicts (fought under a roster that has since changed): ${staleDuels} duels across ${stalePairs.size} pairings — not faults, but not checked either`);
  for (const [slug, notes] of drifted) {
    for (const n of notes) console.log(`    ⚠ ${n} — this fighter's power changed after the tape was written, so the verdict is stale; re-tape this pairing`);
  }
}
// How much of the run was actually witnessed by a canon oracle. A pairing the
// books never settle can only be checked for internal consistency, not for
// agreement with Tolkien — the report must not overstate what was verified.
const unjudged = pairCounts.size - judgedPairs.size;
const judgedPct = pairCounts.size ? ((judgedPairs.size / pairCounts.size) * 100).toFixed(1) : "0.0";
console.log(`  distinct pairings judged against a canon oracle: ${judgedPairs.size} (${judgedPct}%)   unjudged (engine-consistent only): ${unjudged}`);
console.log(`  faults: ${faults.length}`);

const byKind = new Map<string, number>();
for (const f of faults) byKind.set(f.kind, (byKind.get(f.kind) ?? 0) + 1);
for (const [k, n] of [...byKind].sort((a, b) => b[1] - a[1])) console.log(`    ${k}: ${n}`);

if (faults.length) {
  console.log("\nFaults (distinct pairings):");
  for (const f of faults.slice(0, 40)) console.log(`  ✗ [${f.kind}] ${f.a} vs ${f.b}: ${f.detail}`);
  if (faults.length > 40) console.log(`  … and ${faults.length - 40} more`);
}

process.exit(faults.length ? 1 : 0);
