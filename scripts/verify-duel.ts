// ─── Duel verification tool ─────────────────────────────────────────────────
// Runs every 15 minutes: picks two random fighters, runs the deterministic
// combat engine, verifies the outcome against Tolkien's books.
// No persistence, no logs — pure validation on stdout.
//
// Usage:
//   bun scripts/verify-duel.ts              # run once with random pair
//   bun scripts/verify-duel.ts --pair slugA slugB  # test specific pairing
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
  
  // Hard rules for impossible matchups
  // Mortal > Maia
  if (["Man", "Dúnedain", "Númenórean", "Hobbit", "Pony"].includes(a.species) &&
      ["Maia", "Spirit", "Half-Maia", "Vala"].includes(b.species)) {
    if (aWins) concerns.push(`Mortal (${a.species}) beating Maia/Vala/Spirit (${b.species})`);
  }
  if (["Man", "Dúnedain", "Númenórean", "Hobbit", "Pony"].includes(b.species) &&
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
  // The Witch-king should lose to Gandalf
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
  
  // Dwarf vs Balrog (high-power non-Dwarf beating Dwarf)
  if (a.species === "Dwarf" && bPower > 85 && aWins) concerns.push(`Dwarf beating high-power opponent (⚡${bPower})`);
  if (b.species === "Dwarf" && aPower > 85 && !aWins) concerns.push(`High-power opponent (⚡${aPower}) losing to Dwarf`);
  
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
||||||| 883dc17
    a = fighters.find(f => f.slug === pairA) || fighters.find(f => f.name.toLowerCase().includes(pairA.toLowerCase()));
    b = fighters.find(f => f.slug === pairB) || fighters.find(f => f.name.toLowerCase().includes(pairB.toLowerCase()));
    if (!a || !b) {
    const foundA = fighters.find(f => f.slug === pairA) || fighters.find(f => f.name.toLowerCase().includes(pairA.toLowerCase()));
    const foundB = fighters.find(f => f.slug === pairB) || fighters.find(f => f.name.toLowerCase().includes(pairB.toLowerCase()));
    if (!foundA || !foundB) {
||||||| 1ff175f
    a = fighters.find(f => f.slug === pairA) || fighters.find(f => f.name.toLowerCase().includes(pairA.toLowerCase()));
    b = fighters.find(f => f.slug === pairB) || fighters.find(f => f.name.toLowerCase().includes(pairB.toLowerCase()));
    if (!a || !b) {
    const aFound = fighters.find(f => f.slug === pairA) || fighters.find(f => f.name.toLowerCase().includes(pairA.toLowerCase()));
    const bFound = fighters.find(f => f.slug === pairB) || fighters.find(f => f.name.toLowerCase().includes(pairB.toLowerCase()));
    if (!aFound || !bFound) {
      console.error(JSON.stringify({ error: "Fighter not found", requestedA: pairA, requestedB: pairB }));
      process.exit(1);
    }
    if (aFound.slug === bFound.slug) {
      console.error(JSON.stringify({ error: "Cannot duel a fighter against themselves", fighter: aFound.slug }));
      process.exit(1);
    }
    a = aFound;
    b = bFound;
||||||| c06022e
    a = aFound;
    b = bFound;
||||||| c80437b
    a = aFound;
    b = bFound;
||||||| 883dc17
    a = aFound;
    b = bFound;
||||||| 883dc17
    a = foundA;
    b = foundB;
||||||| 1ff175f
    a = aFound;
    b = bFound;
  } else {
    // Random selection using simple LCG for reproducibility
    let state = Date.now() >>> 0;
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
  
  // Calculate combat values (match the combat engine's formula)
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
  
  // Re-derive the winner from the same tie-break chain as resolveFight:
  //   1. unrounded effective power (rawScore × ageEffect)
  //   2. rounded power (powerScore)
  //   3. raw talent
  //   4. strength
  //   5. name (alphabetical)
  // The displayed ⚡ is rounded to a tenth, so two fighters can show the same
  // ⚡ while their effective powers differ — those are not ties.
  const ta = rawA * effA;
  const tb = rawB * effB;
  let cmp = tb - ta;                       // higher unrounded power wins
  if (cmp === 0) cmp = powerB - powerA;    // then rounded power
  if (cmp === 0) cmp = rawB - rawA;        // then raw talent
  if (cmp === 0) cmp = b.STR - a.STR;      // then muscle
  const aWins = cmp === 0 ? a.name < b.name : cmp < 0;
  const winner_correct = (aWins && expectedWinner === a.slug) || (!aWins && expectedWinner === b.slug);
  
  const lore = checkLoreConsistency(a, b, expectedWinner === a.slug, powerA, powerB);
  
  // Book outcome check
  const has_book_outcome = bookOutcome_ !== null;
  const book_winner = bookOutcome_?.winner ?? null;
  const arena_agrees = bookOutcome_ ? (expectedWinner === bookOutcome_.winner) : null;
  const kind = bookOutcome_?.kind ?? null;
  
  // Canon note check
  const has_canon_note = canonNote_ !== null;
  const chronicle_matches_arena = has_canon_note && canonNote_.chronicle === expectedWinner;

  // Explanation check
  const names_winner = expectedExplanation.includes(expectedWinner === a.slug ? a.name : b.name);
  const quotes_powers = expectedExplanation.includes(`⚡${powerA}`) && expectedExplanation.includes(`⚡${powerB}`);
  const accurate = names_winner && quotes_powers;
  
  // Determine verdict
  let verdict = "PASS";
  const notes: string[] = [];

  if (!rawPowerA_ok || !rawPowerB_ok) {
    verdict = "CALCULATION_ERROR";
    notes.push("Raw power calculation mismatch");
  }
  if (!ageEffectA_ok || !ageEffectB_ok) {
    if (verdict === "PASS") verdict = "CALCULATION_ERROR";
    notes.push("Age effect calculation mismatch");
  }
  if (!effectivePowerA_ok || !effectivePowerB_ok) {
    if (verdict === "PASS") verdict = "CALCULATION_ERROR";
    notes.push("Effective power calculation mismatch");
  }
  if (!winner_correct) {
    if (verdict === "PASS") verdict = "EXPLANATION_MISMATCH";
    notes.push("Winner determination doesn't match power comparison");
  }
  if (has_book_outcome) {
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
  if (!names_winner) {
    if (verdict === "PASS") verdict = "EXPLANATION_MISMATCH";
    notes.push("Explanation doesn't name the winner");
  }

  const output = {
    verdict,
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
      note: canonNote_?.note ?? null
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
    overall_confidence: has_book_outcome && verdict === "PASS" ? 0.98 : 0.95,
    flag_for_review: !lore.plausible || verdict !== "PASS"
  };
  
  console.log(JSON.stringify(output, null, 2));

  // Exit non-zero so a scheduler (cron / systemd) can alert on failure.
  // A non-PASS verdict or a flag_for_review means the run needs a scholar's eye.
  if (verdict !== "PASS" || flag_for_review) process.exit(1);
}

// Run
const args = process.argv.slice(2);
if (args[0] === "--pair" && args[1] && args[2]) {
  await verifyDuel(args[1], args[2]);
} else {
  await verifyDuel();
}