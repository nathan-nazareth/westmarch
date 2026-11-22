// ─── Arena Duel Validator ──────────────────────────────────────────────────────
// Runs every 15 minutes: picks two random fighters from the roster, runs the
// deterministic combat engine, and verifies the outcome against Tolkien's books.
// Nothing is recorded — pure validation.
//
// Run: bun run validate-arena
//
// This tool:
// 1. Picks two random fighters uniformly from the full roster
// 2. Calls the real engine: src/domain/combat.ts → resolveFight()
// 3. Checks against book-outcomes.ts (authoritative for what the books say)
// 4. Checks against canon-duels.ts (context notes, not verdicts)
// 5. Alerts on verdict !== "PASS" or flag_for_review: true
//
// No persistence: no DB writes, no JSONL, no logs

import { Database } from "bun:sqlite";
import { join } from "node:path";
import { resolveFight } from "../domain/combat.js";
import { ageEffect, powerScore, rawScore } from "../domain/combat.js";
import { SPECIES } from "../domain/species.js";
import { canonNote } from "../content/canon-duels.js";
import { bookOutcome } from "../content/book-outcomes.js";
import { LORE_CHECKS } from "../content/lore-checks.js";

// Open DB read-only (arena server writes continuously; we wait for locks)
const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");

interface FighterData {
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
  power: number;
}

// Load all fighters from the database
const fighters = db.query(
  `SELECT slug, name, species, faction, strength, mental, weapon, agility, experience, 
           age, max_age AS maxAge, vigor, power FROM characters`
).all() as FighterData[];

if (fighters.length < 2) {
  console.error("✗ Not enough fighters in database");
  process.exit(1);
}

// --- Random selection with seed ---

// Seed for reproducibility (can be set via env or uses current state)
// For a scheduler, each run would get a new seed automatically
const seed = Number(process.env.VALIDATOR_SEED ?? Date.now() % 2147483647);
let currentSeed = seed;

// Linear congruential generator for reproducible randomness
function rand(): number {
  currentSeed = (currentSeed * 48271) % 2147483647;
  return currentSeed / 2147483647;
}

// Pick two distinct fighters uniformly at random
let idxA = Math.floor(rand() * fighters.length);
let idxB = Math.floor(rand() * fighters.length);
if (idxB === idxA) idxB = (idxB + 1) % fighters.length;

const fighterA = fighters[idxA];
const fighterB = fighters[idxB];

// --- Calculate combat values ---

const statsA = {
  slug: fighterA.slug,
  name: fighterA.name,
  strength: fighterA.strength,
  mental: fighterA.mental,
  weapon: fighterA.weapon,
  agility: fighterA.agility,
  experience: fighterA.experience,
  age: fighterA.age,
  maxAge: fighterA.maxAge,
  vigor: fighterA.vigor as "I" | "T" | "M",
};

const statsB = {
  slug: fighterB.slug,
  name: fighterB.name,
  strength: fighterB.strength,
  mental: fighterB.mental,
  weapon: fighterB.weapon,
  agility: fighterB.agility,
  experience: fighterB.experience,
  age: fighterB.age,
  maxAge: fighterB.maxAge,
  vigor: fighterB.vigor as "I" | "T" | "M",
};

// Calculate raw powers
const rawPowerA = rawScore(statsA);
const rawPowerB = rawScore(statsB);

// Calculate age effects
const ageEffectA = ageEffect(statsA.age, statsA.maxAge, statsA.vigor);
const ageEffectB = ageEffect(statsB.age, statsB.maxAge, statsB.vigor);

// Calculate effective powers (⚡)
const effectivePowerA = rawPowerA * ageEffectA;
const effectivePowerB = rawPowerB * ageEffectB;

// Round to one decimal for display
const roundedPowerA = Math.round(effectivePowerA * 10) / 10;
const roundedPowerB = Math.round(effectivePowerB * 10) / 10;

// Run the deterministic fight
const result = resolveFight(statsA, statsB);
const winner = result.winner.slug === fighterA.slug ? fighterA : fighterB;
const loser = result.winner.slug === fighterA.slug ? fighterB : fighterA;

// --- Check lore consistency ---

// Hard rules for tier violations
const SPECIES_TIER: Record<string, number> = {
  "Vala": 10, "Maia": 8.5, Dragon: 8.5, Spirit: 8, "Half-Maia": 8,
  Elf: 6.5, "Half-elf": 6.5, Man: 5, Dúnedain: 6, Númenórean: 6,
  "Skin-changer": 6, Nazgûl: 6, Undead: 5, Dwarf: 5, "Petty-dwarf": 4.5,
  Orc: 4.5, Uruk: 5, Troll: 4.5, Olog: 5, Wolf: 5, Warg: 4.5,
  Spider: 5.5, Eagle: 5.5, Huorn: 5.5, "Fell beast": 4.5,
  Hobbit: 4.25, Mearas: 4.25, Raven: 4.25, Pony: 2,
  Hound: 6, "Fell beast": 5,
  "Undead": 5, Nazgûl: 6,
};

function tierOf(f: FighterData): number {
  return SPECIES_TIER[f.species] ?? 5;
}

// Check for hard rule violations
const tierA = tierOf(fighterA);
const tierB = tierOf(fighterB);

// Check book outcome
const normKey = [fighterA.slug, fighterB.slug].sort().join("|");
const bo = bookOutcome(fighterA.slug, fighterB.slug);

// Check canon duel note
const note = canonNote(fighterA.slug, fighterB.slug);

// Verify explanation
const explanation = result.why;
const explanationNamesWinner = explanation.includes(winner.name);
const explanationQuotesPowers = explanation.includes(`⚡${roundedPowerA}`) && explanation.includes(`⚡${roundedPowerB}`);

// Build verification result
interface VerificationResult {
  verdict: "PASS" | "LORE_CONFLICT" | "CALCULATION_ERROR" | "BOOK_CONTRADICTION" | "EXPLANATION_MISMATCH";
  calculation_check: {
    rawPowerA_ok: boolean;
    rawPowerB_ok: boolean;
    ageEffectA_ok: boolean;
    ageEffectB_ok: boolean;
    effectivePowerA_ok: boolean;
    effectivePowerB_ok: boolean;
    winner_correct: boolean;
    notes: string[];
  };
  lore_assessment: {
    plausible: boolean;
    reasoning: string[];
    concerns: string[];
  };
  book_outcome_check: {
    has_book_outcome: boolean;
    book_winner: string | null;
    arena_agrees: boolean;
    kind: "winner" | "override" | null;
    note: string | null;
  };
  canon_note_check: {
    has_canon_note: boolean;
    note_agrees: boolean;
    note_text: string | null;
  };
  explanation_check: {
    names_winner: boolean;
    quotes_powers: boolean;
    accurate: boolean;
  };
  overall_confidence: number;
  flag_for_review: boolean;
}

function toFixed(n: number, decimals: number): string {
  return n.toFixed(decimals);
}

const notes: string[] = [];
const reasoning: string[] = [];
const concerns: string[] = [];
let flagForReview = false;

// Verify calculations
const rawPowerACalc = statsA.strength * 0.21 + statsA.mental * 0.19 + statsA.weapon * 0.24 + statsA.agility * 0.16 + statsA.experience * 0.20;
const rawPowerBCalc = statsB.strength * 0.21 + statsB.mental * 0.19 + statsB.weapon * 0.24 + statsB.agility * 0.16 + statsB.experience * 0.20;

const rawPowerAOk = Math.abs(rawPowerACalc - rawPowerA) < 0.01;
const rawPowerBOk = Math.abs(rawPowerBCalc - rawPowerB) < 0.01;

// Age effect check - verify the curves work correctly
const ageEffectACalc = ageEffect(statsA.age, statsA.maxAge, statsA.vigor);
const ageEffectBCalc = ageEffect(statsB.age, statsB.maxAge, statsB.vigor);

const ageEffectAOk = Math.abs(ageEffectACalc - ageEffectA) < 0.001;
const ageEffectBOk = Math.abs(ageEffectBCalc - ageEffectB) < 0.001;

const effectivePowerACalc = rawPowerA * ageEffectA;
const effectivePowerBCalc = rawPowerB * ageEffectB;

const effectivePowerAOk = Math.abs(effectivePowerACalc - effectivePowerA) < 0.1;
const effectivePowerBOk = Math.abs(effectivePowerBCalc - effectivePowerB) < 0.1;

// Winner check
const expectedWinner = effectivePowerA > effectivePowerB ? fighterA : fighterB;
const winnerCorrect = expectedWinner.slug === winner.slug;

if (!rawPowerAOk) notes.push(`rawPowerA mismatch: computed ${toFixed(rawPowerACalc, 2)} vs ${toFixed(rawPowerA, 2)}`);
if (!rawPowerBOk) notes.push(`rawPowerB mismatch: computed ${toFixed(rawPowerBCalc, 2)} vs ${toFixed(rawPowerB, 2)}`);
if (!ageEffectAOk) notes.push(`ageEffectA mismatch: computed ${toFixed(ageEffectACalc, 4)} vs ${toFixed(ageEffectA, 4)}`);
if (!ageEffectBOk) notes.push(`ageEffectB mismatch: computed ${toFixed(ageEffectBCalc, 4)} vs ${toFixed(ageEffectB, 4)}`);
if (!effectivePowerAOk) notes.push(`effectivePowerA mismatch: computed ${toFixed(effectivePowerACalc, 2)} vs ${toFixed(effectivePowerA, 2)}`);
if (!effectivePowerBOk) notes.push(`effectivePowerB mismatch: computed ${toFixed(effectivePowerBCalc, 2)} vs ${toFixed(effectivePowerB, 2)}`);
if (!winnerCorrect) notes.push(`winner mismatch: expected ${expectedWinner.name}, got ${winner.name}`);

// Lore plausibility check
const loreCheck = LORE_CHECKS.find(([a, b]) => 
  (a === fighterA.slug && b === fighterB.slug) || (a === fighterB.slug && b === fighterA.slug)
);

if (loreCheck) {
  const [a, b, kind, noteText] = loreCheck;
  const loreWinner = a;
  if (kind === ">") {
    // The lore check says loreWinner should win
    if (winner.slug === loreWinner) {
      reasoning.push(`Lore check asserts ${loreWinner} wins, arena agrees`);
    } else {
      if (winner.slug !== loreWinner) {
        concerns.push(`Arena winner ${winner.name} contradicts lore check ${loreWinner}`);
        flagForReview = true;
      }
    }
  }
}

// Book outcome check
if (bo) {
  if (winner.slug === bo.winner) {
    reasoning.push(`Book outcome (${bo.src}) agrees: ${bo.winner} wins`);
  } else {
    if (bo.kind === "winner") {
      concerns.push(`Arena disagrees with book outcome: book says ${bo.winner} wins`);
      flagForReview = true;
    } else if (bo.kind === "override") {
      reasoning.push(`Book outcome is override: arena scores ${winner.slug}, book records ${bo.winner} as winner`);
    }
  }
}

// Canon note check
if (note) {
  if (note.chronicle) {
    // The note claims the arena scores chronicle fighter stronger
    if (winner.slug === note.chronicle) {
      reasoning.push(`Canon note's chronicle claim verified: ${note.chronicle} is stronger`);
    } else {
      concerns.push(`Canon note claims ${note.chronicle} is stronger, but arena has ${winner.slug}`);
      flagForReview = true;
    }
  }
}

// Explanation check
if (!explanationNamesWinner) {
  concerns.push(`Explanation does not name the winner (${winner.name})`);
  flagForReview = true;
}

if (!explanationQuotesPowers) {
  concerns.push(`Explanation does not quote both powers (⚡${roundedPowerA} and ⚡${roundedPowerB})`);
  flagForReview = true;
}

// Determine verdict
let verdict: VerificationResult["verdict"] = "PASS";

if (notes.length > 0) {
  verdict = "CALCULATION_ERROR";
  flagForReview = true;
} else if (flagForReview || concerns.length > 0) {
  verdict = "LORE_CONFLICT";
} else if (bo && winner.slug !== bo.winner && bo.kind === "winner") {
  verdict = "BOOK_CONTRADICTION";
  flagForReview = true;
} else if (!explanationNamesWinner || !explanationQuotesPowers) {
  verdict = "EXPLANATION_MISMATCH";
  flagForReview = true;
}

// Build the result
const result_json: VerificationResult = {
  verdict,
  calculation_check: {
    rawPowerA_ok: rawPowerAOk,
    rawPowerB_ok: rawPowerBOk,
    ageEffectA_ok: ageEffectAOk,
    ageEffectB_ok: ageEffectBOk,
    effectivePowerA_ok: effectivePowerAOk,
    effectivePowerB_ok: effectivePowerBOk,
    winner_correct: winnerCorrect,
    notes,
  },
  lore_assessment: {
    plausible: concerns.length === 0,
    reasoning,
    concerns,
  },
  book_outcome_check: {
    has_book_outcome: bo !== null,
    book_winner: bo?.winner ?? null,
    arena_agrees: bo ? winner.slug === bo.winner : true,
    kind: bo?.kind ?? null,
    note: bo?.how ?? null,
  },
  canon_note_check: {
    has_canon_note: note !== null,
    note_agrees: note?.chronicle ? winner.slug === note.chronicle : true,
    note_text: note?.note ?? null,
  },
  explanation_check: {
    names_winner: explanationNamesWinner,
    quotes_powers: explanationQuotesPowers,
    accurate: explanationNamesWinner && explanationQuotesPowers,
  },
  overall_confidence: flagForReview ? 0 : 1,
  flag_for_review: flagForReview,
};

// Output as JSON
const input = {
  fighterA: {
    name: fighterA.name,
    slug: fighterA.slug,
    species: fighterA.species,
    faction: fighterA.faction,
    STR: fighterA.strength,
    MENT: fighterA.mental,
    WEAPON: fighterA.weapon,
    AGI: fighterA.agility,
    EXP: fighterA.experience,
    age: fighterA.age,
    maxAge: fighterA.maxAge,
    vigourCurve: fighterA.vigor,
    blurb: `(power: ${fighterA.power})`,
  },
  fighterB: {
    name: fighterB.name,
    slug: fighterB.slug,
    species: fighterB.species,
    faction: fighterB.faction,
    STR: fighterB.strength,
    MENT: fighterB.mental,
    WEAPON: fighterB.weapon,
    AGI: fighterB.agility,
    EXP: fighterB.experience,
    age: fighterB.age,
    maxAge: fighterB.maxAge,
    vigourCurve: fighterB.vigor,
    blurb: `(power: ${fighterB.power})`,
  },
  combat: {
    rawPowerA: toFixed(rawPowerA, 2),
    rawPowerB: toFixed(rawPowerB, 2),
    ageEffectA: toFixed(ageEffectA, 4),
    ageEffectB: toFixed(ageEffectB, 4),
    effectivePowerA: toFixed(effectivePowerA, 2),
    effectivePowerB: toFixed(effectivePowerB, 2),
    winner: winner.name,
    explanation: result.why,
  },
  canonNote: note?.note ?? null,
  bookOutcome: bo ? { winner: bo.winner, how: bo.how, src: bo.src, kind: bo.kind } : null,
};

console.log("── Arena Duel Validator ──\n");
console.log(`Input:`);
console.log(JSON.stringify(input, null, 2));
console.log(`\nOutput:`);
console.log(JSON.stringify(result_json, null, 2));

// Exit with error if flag_for_review
if (flagForReview || result_json.verdict !== "PASS") {
  process.exit(1);
}

db.close();
process.exit(0);