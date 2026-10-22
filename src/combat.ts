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
// Deliberately no single stat dominates: in an armed duel the weapon skill
// you bring matters most, raw strength is second, veteran cunning close
// behind, will and lore next, speed last (it only keeps you alive).
export const WEIGHTS = {
  weapon: 0.24,
  strength: 0.21,
  experience: 0.20,
  mental: 0.19,
  agility: 0.16,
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
  why: string;
}

const STAT_LABELS: Record<string, string> = {
  weapon: "weapon skill",
  strength: "strength",
  experience: "experience",
  mental: "mental strength",
  agility: "agility",
};

/** A short, generated reason for the outcome — based on the real numbers. */
export function explainFight(
  winner: Stats & { name: string },
  loser: Stats & { name: string },
  wp: number, lp: number, upset: boolean
): string {
  const keys = Object.keys(STAT_LABELS) as (keyof Stats)[];
  const edges = keys
    .map((k) => ({ k, label: STAT_LABELS[k], wv: winner[k] as number, lv: loser[k] as number, diff: (winner[k] as number) - (loser[k] as number) }))
    .sort((a, b) => b.diff - a.diff);
  const best = edges[0];              // winner's biggest edge
  const worst = edges[edges.length - 1]; // loser's biggest edge

  const wEff = ageEffect(winner.age, winner.maxAge, winner.vigor);
  const lEff = ageEffect(loser.age, loser.maxAge, loser.vigor);
  const ageGap = wEff - lEff;

  let s: string;
  if (upset && best.diff <= 0) {
    s = `${loser.name} was the favourite on paper and even held the edge in every stat, but battle is chaos — fate rolled against ${loser.name} and ${winner.name} seized the day`;
  } else if (upset) {
    s = `${loser.name} was the favourite on paper (⚡${lp} to ⚡${wp}), but the rolls of battle went against it — ${winner.name}'s ${best.label} (${best.wv} to ${best.lv}) told in the clutch`;
  } else if (best.diff <= 0) {
    s = `${winner.name} never led on a single stat, yet fought at ${Math.round(wEff * 100)}% of full vigour against ${loser.name}'s ${Math.round(lEff * 100)}% — the long years carried the day (⚡${wp} to ⚡${lp})`;
  } else if (worst.diff <= -6) {
    s = `Even though ${loser.name}'s ${worst.label} was the better (${worst.lv} to ${worst.wv}), ${winner.name}'s ${best.label} (${best.wv} to ${best.lv}) and overall power (⚡${wp} to ⚡${lp}) was too much for it to make a difference`;
  } else {
    s = `${winner.name} matched or beat ${loser.name} almost everywhere — ${best.label} (${best.wv} to ${best.lv}) and overall power (⚡${wp} to ⚡${lp}) decided it`;
  }

  if (ageGap >= 0.15) s += `, and age stood with ${winner.name} (${Math.round(wEff * 100)}% vigour to ${Math.round(lEff * 100)}%)`;
  else if (ageGap <= -0.15) s += `, even though the years actually favoured ${loser.name} (${Math.round(lEff * 100)}% vigour to ${Math.round(wEff * 100)}%)`;

  return s + ".";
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

  return {
    winner: aWins ? sideA : sideB,
    loser: aWins ? sideB : sideA,
    why: explainFight(aWins ? a : b, aWins ? b : a,
      aWins ? pa : pb, aWins ? pb : pa, (aWins ? pb : pa) > (aWins ? pa : pb)),
  };
}
