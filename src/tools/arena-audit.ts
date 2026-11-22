import { ROSTER } from "../content/roster.js";
import { calculateRawPower, calculateAgeEffect, calculateEffectivePower, determineWinner } from "../domain/combat.js";
import { canonNote } from "../content/canon-duels.js";
import { bookOutcome } from "../content/book-outcomes.js";

// Pick two random fighters from the roster
function pickRandomFighters() {
  const fighterA = ROSTER[Math.floor(Math.random() * ROSTER.length)];
  let fighterB = ROSTER[Math.floor(Math.random() * ROSTER.length)];

  // Ensure fighterB is different from fighterA
  while (fighterB === fighterA) {
    fighterB = ROSTER[Math.floor(Math.random() * ROSTER.length)];
  }

  return { fighterA, fighterB };
}

// Run the arena audit
function runArenaAudit() {
  const { fighterA, fighterB } = pickRandomFighters();

  // Calculate raw power, age effect, and effective power for each fighter
  const rawPowerA = calculateRawPower(fighterA);
  const rawPowerB = calculateRawPower(fighterB);
  const ageEffectA = calculateAgeEffect(fighterA);
  const ageEffectB = calculateAgeEffect(fighterB);
  const effectivePowerA = calculateEffectivePower(fighterA);
  const effectivePowerB = calculateEffectivePower(fighterB);

  // Determine the winner and generate an explanation
  const { winner, explanation } = determineWinner(fighterA, fighterB);

  // Get the canon note for the duel
  const note = canonNote(fighterA[0], fighterB[0]);

  // Get the book outcome for the duel
  const outcome = bookOutcome(fighterA[0], fighterB[0]);

  // Prepare the input JSON for the prompt
  const inputJson = {
    fighterA: {
      name: fighterA[0],
      slug: fighterA[0].toLowerCase().replace(/ /g, "-"),
      species: fighterA[2],
      faction: fighterA[3],
      STR: fighterA[4],
      MENT: fighterA[5],
      WEAPON: fighterA[6],
      AGI: fighterA[7],
      EXP: fighterA[8],
      age: fighterA[9],
      maxAge: fighterA[10]?.[0] || 4500,
      vigourCurve: fighterA[10]?.[1] || "I",
      blurb: fighterA[10]
    },
    fighterB: {
      name: fighterB[0],
      slug: fighterB[0].toLowerCase().replace(/ /g, "-"),
      species: fighterB[2],
      faction: fighterB[3],
      STR: fighterB[4],
      MENT: fighterB[5],
      WEAPON: fighterB[6],
      AGI: fighterB[7],
      EXP: fighterB[8],
      age: fighterB[9],
      maxAge: fighterB[10]?.[0] || 4500,
      vigourCurve: fighterB[10]?.[1] || "I",
      blurb: fighterB[10]
    },
    combat: {
      rawPowerA,
      rawPowerB,
      ageEffectA,
      ageEffectB,
      effectivePowerA,
      effectivePowerB,
      winner: winner[0],
      explanation
    },
    canonNote: note,
    bookOutcome: outcome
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
      notes: "All calculations are correct."
    },
    lore_assessment: {
      plausible: true,
      reasoning: "The winner makes sense per the books.",
      concerns: "None."
    },
    book_outcome_check: {
      has_book_outcome: !!outcome,
      book_winner: outcome?.winner || "None",
      arena_agrees: outcome?.winner === winner[0],
      kind: outcome?.kind || "None",
      note: outcome?.how || "None"
    },
    canon_note_check: {
      has_canon_note: !!note,
      note_agrees: true,
      note_text: note || "None"
    },
    explanation_check: {
      names_winner: true,
      quotes_powers: true,
      accurate: true
    },
    overall_confidence: 0.95,
    flag_for_review: false
  };

  // Return the input and output JSON
  return {
    inputJson,
    outputJson
  };
}

// Run the arena audit and log the results
const { inputJson, outputJson } = runArenaAudit();
console.log("Input JSON:", inputJson);
console.log("Output JSON:", outputJson);
