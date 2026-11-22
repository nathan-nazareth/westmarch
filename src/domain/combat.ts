import { Row } from "../content/roster.js";

// Calculate raw power for a fighter
function calculateRawPower(fighter: Row): number {
  const [, , , , STR, MENT, WEAPON, AGI, EXP] = fighter;
  return STR * 0.30 + MENT * 0.20 + WEAPON * 0.25 + AGI * 0.15 + EXP * 0.10;
}

// Calculate age effect for a fighter
function calculateAgeEffect(fighter: Row): number {
  const [, , , , , , , , , age, , [maxAge, vigourCurve]] = fighter;
  const maxAgeOverride = maxAge || 4500; // Default max age for immortals
  const vigourOverride = vigourCurve || "I"; // Default vigour curve for immortals

  switch (vigourOverride) {
    case "I": // Immortal
      return 1.0;
    case "T": // Tough
      return Math.max(0.5, 1 - (age / maxAgeOverride) * 0.5);
    case "M": // Mortal
      return Math.max(0.2, 1 - (age / maxAgeOverride) * 0.8);
    default:
      return 1.0; // Default to immortal
  }
}

// Calculate effective power for a fighter
function calculateEffectivePower(fighter: Row): number {
  const rawPower = calculateRawPower(fighter);
  const ageEffect = calculateAgeEffect(fighter);
  return rawPower * ageEffect;
}

// Determine the winner of a duel
function determineWinner(fighterA: Row, fighterB: Row): { winner: Row, explanation: string } {
  const effectivePowerA = calculateEffectivePower(fighterA);
  const effectivePowerB = calculateEffectivePower(fighterB);

  if (effectivePowerA > effectivePowerB) {
    return {
      winner: fighterA,
      explanation: `${fighterA[0]} wins with an effective power of ${effectivePowerA.toFixed(2)} over ${fighterB[0]}'s ${effectivePowerB.toFixed(2)}`
    };
  } else {
    return {
      winner: fighterB,
      explanation: `${fighterB[0]} wins with an effective power of ${effectivePowerB.toFixed(2)} over ${fighterA[0]}'s ${effectivePowerA.toFixed(2)}`
    };
  }
}

export { calculateRawPower, calculateAgeEffect, calculateEffectivePower, determineWinner };
