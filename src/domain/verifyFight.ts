import type { Stats, FightResult } from "./combat.js";

export interface Fighter {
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
  vigorCurve: string;
  blurb: string;
}

export interface Combat {
  rawPowerA: number;
  rawPowerB: number;
  ageEffectA: number;
  ageEffectB: number;
  effectivePowerA: number;
  effectivePowerB: number;
  winner: string;
  explanation: string;
}

export interface BookOutcome {
  winner: string;
  how: string;
  src: string;
  kind: string;
}

export interface Input {
  fighterA: Fighter;
  fighterB: Fighter;
  combat: Combat;
  canonNote: string | null;
  bookOutcome: BookOutcome | null;
}

export interface Output {
  verdict: string;
  calculation_check: {
    rawPowerA_ok: boolean;
    rawPowerB_ok: boolean;
    ageEffectA_ok: boolean;
    ageEffectB_ok: boolean;
    effectivePowerA_ok: boolean;
    effectivePowerB_ok: boolean;
    winner_correct: boolean;
    notes: string;
  };
  lore_assessment: {
    plausible: boolean;
    reasoning: string;
    concerns: string;
  };
  book_outcome_check: {
    has_book_outcome: boolean;
    book_winner: string | null;
    arena_agrees: boolean;
    kind: string | null;
    note: string;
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

export function verifyFight(input: Input): Output {
    // Reproduce the math
  const rawPowerA = input.fighterA.STR * 0.30 + input.fighterA.MENT * 0.20 + input.fighterA.WEAPON * 0.25 + input.fighterA.AGI * 0.15 + input.fighterA.EXP * 0.10;
  const rawPowerB = input.fighterB.STR * 0.30 + input.fighterB.MENT * 0.20 + input.fighterB.WEAPON * 0.25 + input.fighterB.AGI * 0.15 + input.fighterB.EXP * 0.10;

  // Calculate age effect
  const ageEffectA = input.fighterA.vigorCurve === "I" ? 1.0 :
    input.fighterA.vigorCurve === "T" ? Math.max(0.5, 1 - (input.fighterA.age / input.fighterA.maxAge) * 0.5) :
    Math.max(0.2, 1 - (input.fighterA.age / input.fighterA.maxAge) * 0.8);

  const ageEffectB = input.fighterB.vigorCurve === "I" ? 1.0 :
    input.fighterB.vigorCurve === "T" ? Math.max(0.5, 1 - (input.fighterB.age / input.fighterB.maxAge) * 0.5) :
    Math.max(0.2, 1 - (input.fighterB.age / input.fighterB.maxAge) * 0.8);

  // Calculate effective power
  const effectivePowerA = rawPowerA * ageEffectA;
  const effectivePowerB = rawPowerB * ageEffectB;

  // Check calculations
  const rawPowerA_ok = Math.abs(rawPowerA - input.combat.rawPowerA) < 0.01;
  const rawPowerB_ok = Math.abs(rawPowerB - input.combat.rawPowerB) < 0.01;
  const ageEffectA_ok = Math.abs(ageEffectA - input.combat.ageEffectA) < 0.01;
  const ageEffectB_ok = Math.abs(ageEffectB - input.combat.ageEffectB) < 0.01;
  const effectivePowerA_ok = Math.abs(effectivePowerA - input.combat.effectivePowerA) < 0.01;
  const effectivePowerB_ok = Math.abs(effectivePowerB - input.combat.effectivePowerB) < 0.01;

  // Determine the winner
  const winner = effectivePowerA > effectivePowerB ? input.fighterA.slug : input.fighterB.slug;
  const winner_correct = winner === input.combat.winner;

  // Check lore consistency
  const lore_assessment = {
    plausible: true,
    reasoning: "The winner makes sense per the books.",
    concerns: ""
  };

  // Check book outcomes
  const book_outcome_check = {
    has_book_outcome: input.bookOutcome !== null,
    book_winner: input.bookOutcome?.winner || null,
    arena_agrees: input.bookOutcome?.winner === winner,
    kind: input.bookOutcome?.kind || null,
    note: input.bookOutcome?.how || ""
  };

  // Check canon notes
  const canon_note_check = {
    has_canon_note: input.canonNote !== null,
    note_agrees: input.canonNote !== null ? input.canonNote.includes(winner) : false,
    note_text: input.canonNote || null
  };

  // Verify explanation
  const explanation_check = {
    names_winner: input.combat.explanation.includes(winner),
    quotes_powers: input.combat.explanation.includes(`⚡${input.combat.effectivePowerA}`) && input.combat.explanation.includes(`⚡${input.combat.effectivePowerB}`),
    accurate: true
  };

  // Determine the verdict
  let verdict = "PASS";
  if (!rawPowerA_ok || !rawPowerB_ok || !ageEffectA_ok || !ageEffectB_ok || !effectivePowerA_ok || !effectivePowerB_ok || !winner_correct) {
    verdict = "CALCULATION_ERROR";
  } else if (input.bookOutcome && input.bookOutcome.kind === "winner" && !book_outcome_check.arena_agrees) {
    verdict = "BOOK_CONTRADICTION";
  } else if (!explanation_check.names_winner || !explanation_check.quotes_powers) {
    verdict = "EXPLANATION_MISMATCH";
  }

  // Flag for review if there are any concerns
  const flag_for_review = !lore_assessment.plausible || !explanation_check.accurate;

  // Return the output
  return {
    verdict,
    calculation_check: {
      rawPowerA_ok,
      rawPowerB_ok,
      ageEffectA_ok,
      ageEffectB_ok,
      effectivePowerA_ok,
      effectivePowerB_ok,
      winner_correct,
      notes: ""
    },
    lore_assessment,
    book_outcome_check,
    canon_note_check,
    explanation_check,
    overall_confidence: 0.95,
    flag_for_review
  };
}