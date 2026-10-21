// ─── Combat model ───────────────────────────────────────────────────────────
import type { Vigor } from "./species";

export interface Stats {
  strength: number;     // physical strength
  mental: number;       // mental strength (will, lore, magic)
  weapon: number;       // weapon strength
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: Vigor;
}

// Stat weights (sum = 1.0) — raw score lands on a 0–100 scale.
export const WEIGHTS = {
  strength: 0.24,
  mental: 0.18,
  weapon: 0.22,
  agility: 0.16,
  experience: 0.2,
};

/** Effect of age on combat power, 0..1 — see species.ts for the lore. */
export function ageEffect(age: number, maxAge: number, vigor: Vigor): number {
  const frac = Math.max(0, Math.min(1, age / maxAge));
  if (vigor === "I") {
    // Immortal: power grows with age, never declines.
    return 0.55 + 0.45 * Math.sqrt(frac);
  }
  if (vigor === "T") {
    // Tough-bred: long plateau, barely fades (dwarves die fighting).
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    return 1 - 0.15 * Math.pow((frac - 0.55) / 0.45, 1.5);
  }
  // Mortal: peak near 30% of life, then decline.
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}

export function rawScore(s: Stats): number {
  return (
    s.strength * WEIGHTS.strength +
    s.mental * WEIGHTS.mental +
    s.weapon * WEIGHTS.weapon +
    s.agility * WEIGHTS.agility +
    s.experience * WEIGHTS.experience
  );
}

/** Effective power 0–100 (age-adjusted). */
export function powerScore(s: Stats): number {
  return Math.round(rawScore(s) * ageEffect(s.age, s.maxAge, s.vigor) * 10) / 10;
}

export interface FightSide {
  slug: string;
  name: string;
  power: number;
  roll: number;
  effect: number; // age multiplier used
}

export interface FightResult {
  winner: FightSide;
  loser: FightSide;
}

/** Each fighter rolls power ×(0.75–1.25) — the underdog can always land a lucky blow. */
export function resolveFight(a: Stats & { slug: string; name: string },
                             b: Stats & { slug: string; name: string }): FightResult {
  const pa = powerScore(a);
  const pb = powerScore(b);
  const ra = pa * (0.75 + Math.random() * 0.5);
  const rb = pb * (0.75 + Math.random() * 0.5);
  const sideA: FightSide = { slug: a.slug, name: a.name, power: pa, roll: Math.round(ra * 10) / 10, effect: Math.round(ageEffect(a.age, a.maxAge, a.vigor) * 100) / 100 };
  const sideB: FightSide = { slug: b.slug, name: b.name, power: pb, roll: Math.round(rb * 10) / 10, effect: Math.round(ageEffect(b.age, b.maxAge, b.vigor) * 100) / 100 };

  let aWins: boolean;
  if (Math.abs(ra - rb) > 1e-9) aWins = ra > rb;
  else if (Math.abs(pa - pb) > 1e-9) aWins = pa > pb; // tiebreak: pure skill
  else aWins = Math.random() < 0.5;                   // perfect stalemate

  return aWins
    ? { winner: sideA, loser: sideB }
    : { winner: sideB, loser: sideA };
}
