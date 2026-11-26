// ─── Combat model ───────────────────────────────────────────────────────────
import type { Vigor } from "./species.js";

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

// Fighters have a fixed age profile, so repeated duels otherwise recompute
// the same square roots and powers. Keep this cache deliberately small: the
// live roster is tiny, while an unbounded map would retain needless data.
// Numeric nested maps avoid allocating a temporary string key for every duel.
// The leaf count remains bounded so the cache cannot retain endless profiles.
const AGE_EFFECT_CACHE = new Map<Vigor, Map<number, Map<number, number>>>();
const AGE_EFFECT_CACHE_LIMIT = 256;
let ageEffectCacheSize = 0;

/** Effect of age on combat power, 0..1 - see species.ts for the lore. */
export function ageEffect(age: number, maxAge: number, vigor: Vigor): number {
  let ageCache = AGE_EFFECT_CACHE.get(vigor)?.get(age);
  const cached = ageCache?.get(maxAge);
  if (cached !== undefined) return cached;

  // Immortal: power grows with age, never declines.
  // Allow frac > 1 when age > maxAge so older immortals are more powerful.
  const frac = vigor === "I" ? age / maxAge : Math.max(0, Math.min(1, age / maxAge));
  let effect: number;
  if (vigor === "I") {
    effect = 0.55 + 0.45 * Math.sqrt(frac);
  } else if (vigor === "T") {
    // Tough-bred: long plateau, barely fades (dwarves die fighting).
    effect = frac < 0.55
      ? 0.7 + 0.3 * (frac / 0.55)
      : 1 - 0.15 * Math.pow((frac - 0.55) / 0.45, 1.5);
  } else {
    // Mortal: peak near 30% of life, then decline.
    effect = frac < 0.3
      ? 0.5 + 0.5 * (frac / 0.3)
      : 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
  }

  if (ageEffectCacheSize >= AGE_EFFECT_CACHE_LIMIT) {
    AGE_EFFECT_CACHE.clear();
    ageEffectCacheSize = 0;
    ageCache = undefined;
  }

  let vigorCache = AGE_EFFECT_CACHE.get(vigor);
  if (!vigorCache) {
    vigorCache = new Map<number, Map<number, number>>();
    AGE_EFFECT_CACHE.set(vigor, vigorCache);
  }
  if (!ageCache) {
    ageCache = new Map<number, number>();
    vigorCache.set(age, ageCache);
  }
  ageCache.set(maxAge, effect);
  ageEffectCacheSize++;
  return effect;
}
const {
  weapon: WEAPON_WEIGHT,
  strength: STRENGTH_WEIGHT,
  experience: EXPERIENCE_WEIGHT,
  mental: MENTAL_WEIGHT,
  agility: AGILITY_WEIGHT,
} = WEIGHTS;

export function rawScore(s: Stats): number {
  const { weapon, strength, experience, mental, agility } = s;
  return (
    weapon * WEAPON_WEIGHT +
    strength * STRENGTH_WEIGHT +
    experience * EXPERIENCE_WEIGHT +
    mental * MENTAL_WEIGHT +
    agility * AGILITY_WEIGHT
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
  effect: number; // age multiplier used
}

export interface FightResult {
  winner: FightSide;
  loser: FightSide;
  why: string;
}

const STAT_KEYS = ["weapon", "strength", "experience", "mental", "agility"] as const;
type StatKey = (typeof STAT_KEYS)[number];
const STAT_LABELS: Record<StatKey, string> = {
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
  wp: number, lp: number,
  winnerEffect?: number, loserEffect?: number
): string {
  let bestKey: StatKey = STAT_KEYS[0];
  let worstKey: StatKey = STAT_KEYS[0];
  let bestWv = 0;
  let bestLv = 0;
  let worstWv = 0;
  let worstLv = 0;
  let bestDiff = Number.NEGATIVE_INFINITY;
  let worstDiff = Number.POSITIVE_INFINITY;
  let led = 0;
  let trailed = 0;

  // Scan the five stats in place: no per-duel key list, edge objects, sort, or filters.
  // Retain the selected values here to avoid four dynamic property lookups later.
  for (let i = 0; i < STAT_KEYS.length; i++) {
    const key = STAT_KEYS[i]!;
    const winnerValue = winner[key];
    const loserValue = loser[key];
    const diff = winnerValue - loserValue;
    if (diff > bestDiff) {
      bestDiff = diff;
      bestKey = key;
      bestWv = winnerValue;
      bestLv = loserValue;
    }
    // Keep the last equally-small stat to preserve the former sort tie order.
    if (diff <= worstDiff) {
      worstDiff = diff;
      worstKey = key;
      worstWv = winnerValue;
      worstLv = loserValue;
    }
    if (diff > 0) led++;
    else if (diff < 0) trailed++;
  }

  const bestLabel = STAT_LABELS[bestKey];
  const worstLabel = STAT_LABELS[worstKey];

  const wEff = winnerEffect ?? ageEffect(winner.age, winner.maxAge, winner.vigor);
  const lEff = loserEffect ?? ageEffect(loser.age, loser.maxAge, loser.vigor);
  const ageGap = wEff - lEff;
  const powerGap = wp - lp;

  let s: string;
  if (bestDiff <= 0) {
    s = `${winner.name} never led on a single stat, yet fought at ${Math.round(wEff * 100)}% of full vigour against ${loser.name}'s ${Math.round(lEff * 100)}% — the long years carried the day (⚡${wp} to ⚡${lp})`;
  } else if (worstDiff <= -6) {
    s = `Even though ${loser.name}'s ${worstLabel} was the better (${worstLv} to ${worstWv}), ${winner.name}'s ${bestLabel} (${bestWv} to ${bestLv}) and overall power (⚡${wp} to ⚡${lp}) was too much for it to make a difference`;
  } else if (powerGap < 3) {
    s = `A near-even duel on paper (⚡${wp} to ⚡${lp}) — ${winner.name}'s ${bestLabel} (${bestWv} to ${bestLv}) tipped the balance`;
  } else if (led >= 4 && trailed === 0) {
    s = `${winner.name} matched or beat ${loser.name} almost everywhere — ${bestLabel} (${bestWv} to ${bestLv}) and overall power (⚡${wp} to ⚡${lp}) decided it`;
  } else if (led >= 3) {
    s = `${winner.name} took ${bestLabel} (${bestWv} to ${bestLv}) and overall power (⚡${wp} to ⚡${lp}) — leading on ${led} of the stats to ${loser.name}'s ${trailed}`;
  } else {
    s = `${winner.name}'s edge on ${bestLabel} (${bestWv} to ${bestLv}) and overall power (⚡${wp} to ⚡${lp}) were enough despite trailing on ${trailed} stats`;
  }

  if (ageGap >= 0.15) s += `, and age stood with ${winner.name} (${Math.round(wEff * 100)}% vigour to ${Math.round(lEff * 100)}%)`;
  else if (ageGap <= -0.15) s += `, even though the years actually favoured ${loser.name} (${Math.round(lEff * 100)}% vigour to ${Math.round(wEff * 100)}%)`;

  return s + ".";
}

/** Deterministic: the higher effective power ALWAYS wins.
 * The effective power is the model's own number, unrounded; the displayed ⚡
 * is rounded to a tenth, and two fighters can show the same ⚡ while their
 * effective powers differ. Those are not ties. A true tie (identical
 * fighters) breaks deterministically: raw score, then strength, then name. */
export function resolveFight(a: Stats & { slug: string; name: string },
                             b: Stats & { slug: string; name: string }): FightResult {
  const aRaw = rawScore(a);
  const bRaw = rawScore(b);
  const aEffect = ageEffect(a.age, a.maxAge, a.vigor);
  const bEffect = ageEffect(b.age, b.maxAge, b.vigor);
  const ta = aRaw * aEffect;
  const tb = bRaw * bEffect;
  const pa = Math.round(ta * 10) / 10;
  const pb = Math.round(tb * 10) / 10;
  const sideA: FightSide = { slug: a.slug, name: a.name, power: pa, effect: Math.round(aEffect * 100) / 100 };
  const sideB: FightSide = { slug: b.slug, name: b.name, power: pb, effect: Math.round(bEffect * 100) / 100 };

  // Higher effective power wins. The displayed power is rounded to a tenth,
  // so two fighters can show the same ⚡ and still differ: the model's own
  // unrounded number decides such a tie, or the age effect would drop out of
  // the verdict altogether.
  let cmp = tb - ta;                       // higher power wins
  if (cmp === 0) cmp = pb - pa;            // rounded power (equal above)
  if (cmp === 0) cmp = bRaw - aRaw;  // tiebreak: raw talent
  if (cmp === 0) cmp = b.strength - a.strength;    // tiebreak: muscle
  let aWins: boolean;
  if (cmp === 0) aWins = a.name < b.name;          // final: alphabetical
  else aWins = cmp < 0;

  return {
    winner: aWins ? sideA : sideB,
    loser: aWins ? sideB : sideA,
    why: explainFight(
      aWins ? a : b, aWins ? b : a, aWins ? pa : pb, aWins ? pb : pa,
      aWins ? aEffect : bEffect, aWins ? bEffect : aEffect
    ),
  };
}
