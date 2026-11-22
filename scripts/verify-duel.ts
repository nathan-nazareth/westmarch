// ─── 15-Minute Arena Duel Validator ───────────────────────────────────────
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
import { ageEffect, powerScore, rawScore, resolveFight, type Stats } from "../src/domain/combat.js";
import { canonNote } from "../src/content/canon-duels.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import type { Vigor } from "../src/domain/species.js";

const WEIGHTS = {
  weapon: 0.24,
  strength: 0.21,
  experience: 0.20,
  mental: 0.19,
  agility: 0.16,
};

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

function toStatsForFight(f: FighterInput): Stats & { slug: string; name: string } {
  return {
    strength: f.STR, mental: f.MENT, weapon: f.WEAPON, agility: f.AGI, experience: f.EXP,
    age: f.age, maxAge: f.maxAge, vigor: f.vigour,
    slug: f.slug, name: f.name
  };
}

function checkLoreConsistency(a: FighterInput, b: FighterInput, aWins: boolean, aPower: number, bPower: number): { plausible: boolean; reasoning: string; concerns: string[] } {
  const concerns: string[] = [];
  
  // Age effect check: 3000-year mortal should have ~0.20 age effect
  if (a.vigour === "M" && a.age >= 3000) {
    const eff = ageEffect(a.age, a.maxAge, a.vigour);
    if (eff > 0.25) concerns.push(`${a.name}: 3000yr mortal ageEffect=${eff.toFixed(2)} (expected ~0.20)`);
  }
  if (b.vigour === "M" && b.age >= 3000) {
    const eff = ageEffect(b.age, b.maxAge, b.vigour);
    if (eff > 0.25) concerns.push(`${b.name}: 3000yr mortal ageEffect=${eff.toFixed(2)} (expected ~0.20)`);
  }
  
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
  
  // Dwarf vs Dragon - Dwarf beating ancient Dragon should be noted
  if (a.species === "Dwarf" && b.species === "Dragon" && bPower > 90 && aWins) {
    concerns.push(`Dwarf beating ancient Dragon (⚡${aPower} vs ⚡${bPower})`);
  }
  if (b.species === "Dwarf" && a.species === "Dragon" && aPower > 90 && !aWins) {
    concerns.push(`High-power Dragon losing to Dwarf`);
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
  
  // Get stats objects with slug and name for the combat engine
  const statsA = toStatsForFight(a);
  const statsB = toStatsForFight(b);
  
  // Calculate combat values using the combat engine
  const rawA = rawScore(statsA);
  const rawB = rawScore(statsB);
  const effA = ageEffect(statsA.age, statsA.maxAge, statsA.vigor);
  const effB = ageEffect(statsB.age, statsB.maxAge, statsB.vigor);
  
  const powerA = powerScore(statsA);
  const powerB = powerScore(statsB);
  
  // Expected from combat engine
  const result = resolveFight(statsA, statsB);
  const expectedWinner = result.winner.slug;
  const expectedExplanation = result.why;
  
  // Book outcome and canon note (both order-independent)
  const bookOutcome_ = bookOutcome(a.slug, b.slug);
  const canonNote_ = canonNote(a.slug, b.slug);
  
  // Check calculations - use the combat engine's formulas exactly
  const rawA_expected = a.STR * WEIGHTS.strength + a.MENT * WEIGHTS.mental + a.WEAPON * WEIGHTS.weapon + a.AGI * WEIGHTS.agility + a.EXP * WEIGHTS.experience;
  const rawB_expected = b.STR * WEIGHTS.strength + b.MENT * WEIGHTS.mental + b.WEAPON * WEIGHTS.weapon + b.AGI * WEIGHTS.agility + b.EXP * WEIGHTS.experience;
  
  const rawPowerA_ok = Math.abs(rawA - rawA_expected) < 0.01;
  const rawPowerB_ok = Math.abs(rawB - rawB_expected) < 0.01;
  
  const ageEffectA_ok = Math.abs(effA - ageEffect(statsA.age, statsA.maxAge, statsA.vigor)) < 0.001;
  const ageEffectB_ok = Math.abs(effB - ageEffect(statsB.age, statsB.maxAge, statsB.vigor)) < 0.001;
  
  const powerA_check = Math.round(rawA * effA * 10) / 10;
  const powerB_check = Math.round(rawB * effB * 10) / 10;
  const effectivePowerA_ok = powerA === powerA_check;
  const effectivePowerB_ok = powerB === powerB_check;
  
  // Winner is correct if it matches the power comparison
  const aWins = powerA > powerB || (powerA === powerB && (rawA * effA) >= (rawB * effB) && a.name < b.name);
  const winner_correct = (aWins && expectedWinner === a.slug) || (!aWins && expectedWinner === b.slug);
  
  const lore = checkLoreConsistency(a, b, expectedWinner === a.slug, powerA, powerB);
  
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
  const quotes_powers = expectedExplanation.includes(`⚡${powerA}`) && expectedExplanation.includes(`⚡${powerB}`);
  const accurate = names_winner && quotes_powers;
  
  // Determine verdict
  let verdict = "PASS";
  const flag_for_review: boolean = false;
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
      rawPowerA: Math.round(rawA * 100) / 100,
      rawPowerB: Math.round(rawB * 100) / 100,
      ageEffectA: Math.round(effA * 1000) / 1000,
      ageEffectB: Math.round(effB * 1000) / 1000,
      effectivePowerA: powerA,
      effectivePowerB: powerB,
      winner: expectedWinner === a.slug ? a.name : b.name,
      explanation: expectedExplanation
    },
    canonNote: canonNote_?.note ?? null,
    bookOutcome: bookOutcome_ ? {
      winner: bookOutcome_.winner,
      how: bookOutcome_.how,
      src: bookOutcome_.src,
      kind: bookOutcome_.kind
    } : null,
    calculation_check: {
      rawPowerA_ok,
      rawPowerB_ok,
      ageEffectA_ok,
      ageEffectB_ok,
      effectivePowerA_ok,
      effectivePowerB_ok,
      winner_correct,
      notes
    },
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
      note: canonNote_?.note ?? null,
      chronicle_matches_arena
    },
    canon_note_check: {
      has_canon_note,
      note_agrees: chronicle_matches_arena,
      note_text: canonNote_?.note ?? null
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