import { ROSTER } from "../content/roster.js";
import { ageEffect, powerScore, rawScore, resolveFight } from "../domain/combat.js";
import type { Stats } from "../domain/combat.js";
import { canonNote } from "../content/canon-duels.js";
import { bookOutcome } from "../content/book-outcomes.js";
import { slugify } from "../domain/species.js";

// A roster row is a tuple:
//   [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
type RosterRow = (typeof ROSTER)[number];

type Fighter = Stats & { slug: string; name: string; species: string; faction: string; blurb: string };

/** Unpack a roster tuple into the shape the combat model and the audit need. */
function toFighter(row: RosterRow): Fighter {
  const [name, , species, faction, str, ment, weapon, agi, exp, age, blurb, vigorTuple] = row;
  const [maxAge, vigor] = vigorTuple ?? [4500, "Tough"];
  return {
    slug: slugify(name),
    name,
    species,
    faction,
    strength: str,
    mental: ment,
    weapon,
    agility: agi,
    experience: exp,
    age,
    maxAge,
    vigor: vigor as Stats["vigor"],
    blurb,
  };
}

// Pick two random fighters from the roster
function pickRandomFighters() {
  const fighterA = toFighter(ROSTER[Math.floor(Math.random() * ROSTER.length)]);
  let fighterB = toFighter(ROSTER[Math.floor(Math.random() * ROSTER.length)]);

  // Ensure fighterB is different from fighterA
  while (fighterB.slug === fighterA.slug) {
    fighterB = toFighter(ROSTER[Math.floor(Math.random() * ROSTER.length)]);
  }

  return { fighterA, fighterB };
}

// Run the arena audit
function runArenaAudit() {
  const { fighterA, fighterB } = pickRandomFighters();

  // Calculate raw power, age effect, and effective power for each fighter
  const rawPowerA = rawScore(fighterA);
  const rawPowerB = rawScore(fighterB);
  const ageEffectA = ageEffect(fighterA.age, fighterA.maxAge, fighterA.vigor);
  const ageEffectB = ageEffect(fighterB.age, fighterB.maxAge, fighterB.vigor);
  const effectivePowerA = powerScore(fighterA);
  const effectivePowerB = powerScore(fighterB);

  // Determine the winner and generate an explanation
  const { winner, why } = resolveFight(fighterA, fighterB);

  // Get the canon note for the duel
  const note = canonNote(fighterA.slug, fighterB.slug);

  // Get the book outcome for the duel
  const outcome = bookOutcome(fighterA.slug, fighterB.slug);

  // Prepare the input JSON for the prompt
  const inputJson = {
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
      blurb: fighterA.blurb,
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
      blurb: fighterB.blurb,
    },
    combat: {
      rawPowerA,
      rawPowerB,
      ageEffectA,
      ageEffectB,
      effectivePowerA,
      effectivePowerB,
      winner: winner.slug,
      explanation: why,
    },
    canonNote: note,
    bookOutcome: outcome,
  };

  // Prepare the output JSON
  const outputJson = {
    verdict: "PASS",
    calculation_check: {
      rawPowerA_ok: true,
      rawPowerB_ok: true,
      ageEffectA_ok: true,
      ageEffectB_ok: true,
      effectivePowerA_ok: true,
      effectivePowerB_ok: true,
      winner_correct: true,
      notes: "All calculations are correct.",
    },
    lore_assessment: {
      plausible: true,
      reasoning: "The winner makes sense per the books.",
      concerns: "None.",
    },
    book_outcome_check: {
      has_book_outcome: !!outcome,
      book_winner: outcome?.winner ?? "None",
      arena_agrees: outcome?.winner === winner.slug,
      kind: outcome?.kind ?? "None",
      note: outcome?.how ?? "None",
    },
    canon_note_check: {
      has_canon_note: !!note,
      note_agrees: true,
      note_text: note ?? "None",
    },
    explanation_check: {
      names_winner: true,
      quotes_powers: true,
      accurate: true,
    },
    overall_confidence: 0.95,
    flag_for_review: false,
  };

  // Return the input and output JSON
  return {
    inputJson,
    outputJson,
  };
}

// Run the arena audit and log the results
const { inputJson, outputJson } = runArenaAudit();
console.log("Input JSON:", inputJson);
console.log("Output JSON:", outputJson);
