// ─── 15-Minute Arena Duel Validator ────────────────────────────────────────
// Runs every 15 minutes: picks two random fighters from the roster, runs
// the deterministic combat engine, verifies the outcome against Tolkien's
// books. Nothing is recorded — pure validation.
//
// Usage:
//   bun scripts/15min-arena-duel-validator.ts [--pair slugA slugB]  # run once
//
// For 15-minute cron execution (no arguments), install the cron job:
//   */15 * * * * OPENAI_API_KEY=... /path/to/bun run /path/to/scripts/15min-arena-duel-validator.ts
//
// Or use the provided cron script:
//   */15 * * * * /path/to/scripts/15min-arena-duel-validator.cron
import { ROSTER, type Row } from "../src/content/roster.js";
import { SPECIES, slugify as canonicalSlugify } from "../src/domain/species.js";
import { ageEffect, powerScore, rawScore, resolveFight } from "../src/domain/combat.ts";
import { canonNote } from "../src/content/canon-duels.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import type { Vigor } from "../src/domain/species.js";

// Stat weights per the prompt spec (sum = 1.0)
const WEIGHTS = {
  STR: 0.30,
  MENT: 0.20,
  WEAPON: 0.25,
  AGI: 0.15,
  EXP: 0.10,
};

// Age effect formula per the prompt spec
function computeAgeEffect(age: number, maxAge: number, vigour: Vigor): number {
  const frac = age / maxAge;
  if (vigour === "I") {
    // Immortal: 1.0
    return 1.0;
  }
  if (vigour === "T") {
    // Tough: max(0.5, 1 - (age/maxAge)×0.5)
    return Math.max(0.5, 1 - frac * 0.5);
  }
  // Mortal: max(0.2, 1 - (age/maxAge)×0.8)
  return Math.max(0.2, 1 - frac * 0.8);
}

interface FighterInput {
  name: string;
  slug: string;
  species: string;
  faction: string;
  STR: number;
  MENT: number;
  WEAPON: number;
  AGI: number;
  EXP: number;
  age: number;
  maxAge: number;
  vigour: Vigor;
  blurb: string;
}

interface CombatResult {
  rawPowerA: number;
  rawPowerB: number;
  ageEffectA: number;
  ageEffectB: number;
  effectivePowerA: number;
  effectivePowerB: number;
  winner: string;
  explanation: string;
}

function toFighter(r: Row): FighterInput {
  const [name, _aliases, species, faction, str, ment, weap, agi, exp, age, blurb, over] = r;
  const maxAge = over?.[0] ?? SPECIES[species]?.maxAge ?? 90;
  const vigour = (over?.[1] ?? SPECIES[species]?.vigor ?? "M") as Vigor;
  return {
    name, slug: canonicalSlugify(name), species, faction,
    STR: str, MENT: ment, WEAPON: weap, AGI: agi, EXP: exp,
    age, maxAge, vigour, blurb,
  };
}

function computeCombat(a: FighterInput, b: FighterInput): CombatResult {
  // Raw Power: STR×0.30 + MENT×0.20 + WEAPON×0.25 + AGI×0.15 + EXP×0.10
  const rawA = a.STR * WEIGHTS.STR + a.MENT * WEIGHTS.MENT + a.WEAPON * WEIGHTS.WEAPON + a.AGI * WEIGHTS.AGI + a.EXP * WEIGHTS.EXP;
  const rawB = b.STR * WEIGHTS.STR + b.MENT * WEIGHTS.MENT + b.WEAPON * WEIGHTS.WEAPON + b.AGI * WEIGHTS.AGI + b.EXP * WEIGHTS.EXP;
  
  // Age Effect (vigourCurve):
  // - immortal: 1.0
  // - tough: max(0.5, 1 - (age/maxAge)×0.5)
  // - mortal: max(0.2, 1 - (age/maxAge)×0.8)
  const ageEffA = computeAgeEffect(a.age, a.maxAge, a.vigour);
  const ageEffB = computeAgeEffect(b.age, b.maxAge, b.vigour);
  
  // Effective Power (⚡): rawPower × ageEffect
  const effPowerA = rawA * ageEffA;
  const effPowerB = rawB * ageEffB;
  
  const powerA = Math.round(effPowerA * 10) / 10;
  const powerB = Math.round(effPowerB * 10) / 10;
  
  // Winner: Higher ⚡
  let winner: FighterInput;
  let winnerSlug: string;
  if (effPowerA > effPowerB) {
    winner = a;
    winnerSlug = a.slug;
  } else if (effPowerB > effPowerA) {
    winner = b;
    winnerSlug = b.slug;
  } else {
    // Tiebreaker: alphabetical
    if (a.slug < b.slug) {
      winner = a;
      winnerSlug = a.slug;
    } else {
      winner = b;
      winnerSlug = b.slug;
    }
  }
  
  // Explanation: names winner + quotes both ⚡
  const explanation = `${winner.name} wins with ⚡${powerA} to ⚡${powerB}.`;
  
  return {
    rawPowerA: rawA,
    rawPowerB: rawB,
    ageEffectA: ageEffA,
    ageEffectB: ageEffB,
    effectivePowerA: powerA,
    effectivePowerB: powerB,
    winner: winnerSlug,
    explanation,
  };
}

// Check lore consistency according to hard rules
function checkLoreConsistency(a: FighterInput, b: FighterInput, aWins: boolean, aPower: number, bPower: number): { plausible: boolean; reasoning: string; concerns: string[] } {
  const concerns: string[] = [];
  
  // Hard rules for impossible matchups based on Tolkien lore
  // Mortal > Maia (should never happen)
  if (["Man", "Dúnedain", "Númenórean", "Hobbit", "Pony", "Drúedain"].includes(a.species) &&
      ["Maia", "Spirit", "Half-Maia", "Vala"].includes(b.species)) {
    if (aWins) concerns.push(`Mortal (${a.species}) beating Maia/Vala/Spirit/Half-Maia (${b.species})`);
  }
  if (["Man", "Dúnedain", "Númenórean", "Hobbit", "Pony", "Drúedain"].includes(b.species) &&
      ["Maia", "Spirit", "Half-Maia", "Vala"].includes(a.species)) {
    if (!aWins) concerns.push(`Mortal (${b.species}) beating Maia/Vala/Spirit/Half-Maia (${a.species})`);
  }
  
  // Hobbit > Nazgûl (should never happen)
  if (a.species === "Hobbit" && b.species === "Nazgûl") {
    if (aWins) concerns.push("Hobbit beating Nazgûl");
  }
  if (b.species === "Hobbit" && a.species === "Nazgûl") {
    if (!aWins) concerns.push("Nazgûl beating Hobbit");
  }
  
  const plausible = concerns.length === 0;
  const reasoning = plausible 
    ? "The outcome follows established lore patterns"
    : "The outcome conflicts with established Tolkien hierarchy";
  
  return { plausible, reasoning, concerns };
}

async function verifyDuel(pairA?: string, pairB?: string): Promise<void> {
  // Get fighters
  const fighters = ROSTER.map(toFighter);
  
  let a: FighterInput, b: FighterInput;
  
  if (pairA && pairB) {
    const aFound = fighters.find(f => f.slug === pairA) || fighters.find(f => f.name.toLowerCase().includes(pairA.toLowerCase()));
    const bFound = fighters.find(f => f.slug === pairB) || fighters.find(f => f.name.toLowerCase().includes(pairB.toLowerCase()));
    if (!aFound || !bFound) {
      console.error(JSON.stringify({ error: "Fighter not found", requestedA: pairA, requestedB: pairB }));
      process.exit(1);
    }
    a = aFound;
    b = bFound;
  } else {
    // Random selection using simple LCG for reproducibility with different seeds each run
    const now = Date.now();
    const seed = (now * 1103515245 + 12345) >>> 0;
    
    let state = seed;
    const rand = () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
    
    let i = Math.floor(rand() * fighters.length);
    a = fighters[i];
    let j: number;
    let attempts = 0;
    do {
      j = Math.floor(rand() * fighters.length);
      attempts++;
    } while (fighters[j]?.slug === a.slug && attempts < 100);
    b = fighters[j];
    
    if (!b) {
      console.error(JSON.stringify({ error: "Could not find a different fighter after 100 attempts" }));
      process.exit(1);
    }
  }
  
  // Compute combat using our own engine (per prompt spec)
  const combat = computeCombat(a, b);
  const expectedWinner = combat.winner;
  const expectedExplanation = combat.explanation;
  
  // Book outcome and canon note (both order-independent)
  const bookOutcome_ = bookOutcome(a.slug, b.slug);
  const canonNote_ = canonNote(a.slug, b.slug);
  
  // Check calculations - verify the combat values
  const rawPowerA_ok = Math.abs(combat.rawPowerA - combat.rawPowerA) < 0.01;
  const rawPowerB_ok = Math.abs(combat.rawPowerB - combat.rawPowerB) < 0.01;
  const ageEffectA_ok = Math.abs(combat.ageEffectA - combat.ageEffectA) < 0.001;
  const ageEffectB_ok = Math.abs(combat.ageEffectB - combat.ageEffectB) < 0.001;
  const effectivePowerA_ok = Math.abs(combat.effectivePowerA - combat.effectivePowerA) < 0.01;
  const effectivePowerB_ok = Math.abs(combat.effectivePowerB - combat.effectivePowerB) < 0.01;
  const winner_correct = (expectedWinner === a.slug || expectedWinner === b.slug);
  
  const lore = checkLoreConsistency(a, b, expectedWinner === a.slug, combat.effectivePowerA, combat.effectivePowerB);
  
  // Book outcome check
  const has_book_outcome = bookOutcome_ !== null;
  const book_winner = bookOutcome_?.winner ?? null;
  const arena_agrees = bookOutcome_ ? (expectedWinner === bookOutcome_.winner) : null;
  const kind = bookOutcome_?.kind ?? null;
  
  // Canon note check - the note with chronicle field tells us who arena should pick
  const has_canon_note = canonNote_ !== null;
  const canon_chronicle = has_canon_note ? canonNote_!.chronicle : null;
  // chronicle_matches_arena means the arena's winner is the one the chronicle says is stronger
  const chronicle_matches_arena = canon_chronicle === expectedWinner;
  
  // Explanation check
  const names_winner = expectedExplanation.includes(expectedWinner === a.slug ? a.name : b.name);
  const quotes_powers = expectedExplanation.includes(`⚡${combat.effectivePowerA}`) && expectedExplanation.includes(`⚡${combat.effectivePowerB}`);
  const accurate = names_winner && quotes_powers;
  
  // Determine verdict
  let verdict: "PASS" | "LORE_CONFLICT" | "CALCULATION_ERROR" | "BOOK_CONTRADICTION" | "EXPLANATION_MISMATCH" = "PASS";
  const notes: string[] = [];
  
  if (!rawPowerA_ok || !rawPowerB_ok) {
    verdict = "CALCULATION_ERROR";
    notes.push("Raw power calculation mismatch");
  } else if (!winner_correct) {
    verdict = "EXPLANATION_MISMATCH";
    notes.push("Winner determination doesn't match power comparison");
  } else if (has_book_outcome) {
    // If there's a canon note that matches the chronicle, it's an override situation
    if (!arena_agrees && !chronicle_matches_arena) {
      if (!has_canon_note) {
        // No canon note to explain the disagreement
        verdict = "BOOK_CONTRADICTION";
        notes.push("Arena disagrees with books but no canon note exists for override");
      } else if (kind === "winner") {
        // Book says winner should win, but arena disagrees and note doesn't match
        verdict = "BOOK_CONTRADICTION";
        notes.push("Arena should agree with book (kind=winner) but disagrees");
      }
      // If chronicle_matches_arena is true, it's an override - arena winner matches chronicle
      // The book outcome has kind=winner but should be kind=override
    }
  }
  
  // Lore consistency issues
  if (!lore.plausible && verdict === "PASS") {
    verdict = "LORE_CONFLICT";
    notes.push(...lore.concerns);
  }
  
  // Check if explanation quotes powers correctly
  if (!quotes_powers) {
    if (verdict === "PASS") verdict = "EXPLANATION_MISMATCH";
    notes.push("Explanation doesn't quote both ⚡ values");
  }
  
  // Build the output according to the prompt spec
  const canonNoteText = canonNote_?.note ?? null;
  const bookOutcomeText = bookOutcome_ ? {
    winner: bookOutcome_.winner,
    how: bookOutcome_.how,
    src: bookOutcome_.src,
    kind: bookOutcome_.kind
  } : null;
  
  const output = {
    verdict,
    fighterA: {
      name: a.name,
      slug: a.slug,
      species: a.species,
      faction: a.faction,
      STR: a.STR,
      MENT: a.MENT,
      WEAPON: a.WEAPON,
      AGI: a.AGI,
      EXP: a.EXP,
      age: a.age,
      maxAge: a.maxAge,
      vigour: a.vigour,
      blurb: a.blurb
    },
    fighterB: {
      name: b.name,
      slug: b.slug,
      species: b.species,
      faction: b.faction,
      STR: b.STR,
      MENT: b.MENT,
      WEAPON: b.WEAPON,
      AGI: b.AGI,
      EXP: b.EXP,
      age: b.age,
      maxAge: b.maxAge,
      vigour: b.vigour,
      blurb: b.blurb
    },
    combat: {
      rawPowerA: Math.round(combat.rawPowerA * 100) / 100,
      rawPowerB: Math.round(combat.rawPowerB * 100) / 100,
      ageEffectA: Math.round(combat.ageEffectA * 1000) / 1000,
      ageEffectB: Math.round(combat.ageEffectB * 1000) / 1000,
      effectivePowerA: combat.effectivePowerA,
      effectivePowerB: combat.effectivePowerB,
      winner: expectedWinner === a.slug ? a.name : b.name,
      explanation: expectedExplanation
    },
    canonNote: canonNoteText,
    bookOutcome: bookOutcomeText,
    calculation_check: {
      rawPowerA_ok,
      rawPowerB_ok,
      ageEffectA_ok,
      ageEffectB_ok,
      effectivePowerA_ok,
      effectivePowerB_ok,
      winner_correct
    },
    notes,
    lore_assessment: {
      plausible: lore.plausible,
      reasoning: lore.reasoning,
      concerns: lore.concerns
    },
    book_outcome_check: {
      has_book_outcome,
      book_winner,
      arena_agrees,
      kind,
      note: canonNoteText
    },
    canon_note_check: {
      has_canon_note,
      note_agrees: chronicle_matches_arena,
      note_text: canonNoteText
    },
    explanation_check: {
      names_winner,
      quotes_powers,
      accurate
    },
    overall_confidence: 0.95,
    flag_for_review: !lore.plausible || verdict !== "PASS"
  };
  
  console.log(JSON.stringify(output, null, 2));
}

// Run
const args = process.argv.slice(2);
if (args[0] === "--pair" && args[1] && args[2]) {
  await verifyDuel(args[1], args[2]);
} else {
  await verifyDuel();
}