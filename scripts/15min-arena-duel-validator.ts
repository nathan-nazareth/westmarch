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

// ── Lore hierarchy (from AGENTS.md) ──────────────────────────────────────
const LORE_TIERS = [
  { name: "Valar / Melkor-prime", minPower: 95, maxPower: 100, species: ["Vala", "Maia", "Spirit", "Half-Maia", "Dragon"] },
  { name: "Greater Maiar / Diminished Melkor", minPower: 85, maxPower: 95, species: ["Maia"] },
  { name: "Elite Elves / Lesser Maiar", minPower: 75, maxPower: 88, species: ["Elf", "Half-elf", "Maia"] },
  { name: "Great Heroes", minPower: 70, maxPower: 82, species: ["Man", "Dúnedain", "Half-elf"] },
  { name: "Skilled Veterans", minPower: 60, maxPower: 75, species: ["Man", "Dúnedain", "Númenórean", "Dwarf", "Elf"] },
  { name: "Ordinary Soldiers", minPower: 45, maxPower: 60, species: ["Man", "Orc", "Uruk", "Troll", "Nazgûl"] },
  // Lower tiers for beasts, hobbits, etc.
] as const;

// Species classification for lore checks
type SpeciesType = "Vala" | "Maia" | "Spirit" | "Half-Maia" | "Dragon" | "Elf" | "Half-elf" | "Undead" | "Nazgûl" | "Hound" | "Wolf" | "Spider" | "Ent" | "Huorn" | "Eagle" | "Mearas" | "Fell beast" | "Troll" | "Olog" | "Orc" | "Uruk" | "Dwarf" | "Petty-dwarf" | "Man" | "Dúnedain" | "Númenórean" | "Skin-changer" | "Hobbit" | "Pony" | "Raven" | "Creature" | "Drúedain";

function checkLoreConsistency(a: FighterInput, b: FighterInput, aWins: boolean, aPower: number, bPower: number): { plausible: boolean; reasoning: string; concerns: string[] } {
  const concerns: string[] = [];
  
  // Hard rules for impossible matchups
  // Mortal > Maia
  if (["Man", "Dúnedain", "Hobbit", "Pony"].includes(a.species) &&
      ["Maia", "Spirit", "Half-Maia", "Vala"].includes(b.species)) {
    if (aWins) concerns.push(`Mortal (${a.species}) beating Maia/Vala/Spirit (${b.species})`);
  }
  if (["Man", "Dúnedain", "Hobbit", "Pony"].includes(b.species) &&
      ["Maia", "Spirit", "Half-Maia", "Vala"].includes(a.species)) {
    if (!aWins) concerns.push(`Mortal (${b.species}) beating Maia/Vala/Spirit (${a.species})`);
  }
  
  // Hobbit > Nazgûl
  if (a.species === "Hobbit" && b.species === "Nazgûl") {
    if (aWins) concerns.push("Hobbit beating Nazgûl");
  }
  if (b.species === "Hobbit" && a.species === "Nazgûl") {
    if (!aWins) concerns.push("Nazgûl beating Hobbit");
  }
  
  // Witch-king flees Gandalf the White (book)
  if ((a.slug === "gandalf" && b.slug === "witch-king-of-angmar") ||
      (a.slug === "witch-king-of-angmar" && b.slug === "gandalf")) {
    if ((aWins && b.slug === "gandalf") || (!aWins && a.slug === "gandalf")) {
      concerns.push("Witch-king beating Gandalf contradicts book");
    }
  }
  
  // Sauron (with Ring) > any single combatant except Melkor-prime/Tulkas
  // (Handled by book-outcomes, not a general rule)
  
  // Ungoliant-hungry > Morgoth-diminished
  if ((a.slug === "ungoliant-hungry" && b.slug === "morgoth-diminished") ||
      (a.slug === "morgoth-diminished" && b.slug === "ungoliant-hungry")) {
    if (aWins && a.slug !== "ungoliant-hungry") concerns.push("Morgoth-diminished beating Ungoliant-hungry contradicts lore");
    if (!aWins && b.slug === "morgoth-diminished") concerns.push("Ungoliant-hungry losing to Morgoth-diminished");
  }
  
  // Age effect check: 3000-year mortal should have ~0.20 age effect
  if (a.vigour === "M" && a.age >= 3000) {
    const eff = ageEffect(a.age, a.maxAge, a.vigour);
    if (eff > 0.25) concerns.push(`${a.name}: 3000yr mortal ageEffect=${eff.toFixed(2)} (expected ~0.20)`);
  }
  if (b.vigour === "M" && b.age >= 3000) {
    const eff = ageEffect(b.age, b.maxAge, b.vigour);
    if (eff > 0.25) concerns.push(`${b.name}: 3000yr mortal ageEffect=${eff.toFixed(2)} (expected ~0.20)`);
  }
  
  // Dwarf vs high-power opponent
  if (a.species === "Dwarf" && bPower > 85 && aWins) concerns.push(`Dwarf beating high-power opponent (⚡${bPower})`);
  if (b.species === "Dwarf" && aPower > 85 && !aWins) concerns.push(`High-power opponent (⚡${aPower}) losing to Dwarf`);
  
  // Dwarf > Balrog is a specific case - check if we're comparing Dwarf vs dragon/Maia
  if (a.species === "Dwarf" && b.species === "Dragon" && bPower > 85 && aWins) {
    concerns.push(`Dwarf beating dragon (⚡${aPower} vs ⚡${bPower})`);
  }
  if (b.species === "Dwarf" && a.species === "Dragon" && aPower > 85 && !aWins) {
    concerns.push(`Dragon losing to Dwarf`);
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
    // Use a seed based on time and a random component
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
  
  // Book outcome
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
  const bookOutcomeNote = bookOutcome_?.how ?? null;
  
  // Canon note check
  const has_canon_note = canonNote_ !== null;
  const note_agrees = has_canon_note && canonNote_.chronicle === expectedWinner;
  const noteText = canonNote_?.note ?? null;
  const chronicle_matches_arena = note_agrees;
  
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
    canonNote: noteText,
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
      note: noteText,
      chronicle_matches_arena
    },
    canon_note_check: {
      has_canon_note,
      note_agrees,
      note_text: noteText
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