// ─── Combat model ───────────────────────────────────────────────────────────
import type { Vigor } from "./species.js";

/** The Eldest stands outside the arena's arithmetic — Tom Bombadil is weighed
 *  nowhere, so the guide payloads show "?" where his kind or power would be. */
export const UNWEIGHABLE = "tom-bombadil";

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

// Hoist per-vigor coefficients used inside ageEffect() to module scope so
// the four constant divisions are parsed once instead of re-evaluated from
// literals on every cache miss.
const SQRT_TOUGH = 0.3 / 0.45;
const POW_TOUGH_EXP = 1.5;
const POW_MORT_EXP = 1.3;
const MORT_PEAK = 0.3;

/** Effect of age on combat power, 0..1 - see species.ts for the lore. */
export function ageEffect(age: number, maxAge: number, vigor: Vigor): number {
  let ageCache = AGE_EFFECT_CACHE.get(vigor)?.get(age);
  const cached = ageCache?.get(maxAge);
  if (cached !== undefined) return cached;

  // Immortal: power grows with age, never declines. Let frac exceed 1
  // when age > maxAge so older immortals are more powerful.
  const frac = vigor === "I" ? age / maxAge : Math.max(0, Math.min(1, age / maxAge));
  let effect: number;
  if (vigor === "I") {
    effect = 0.55 + 0.45 * Math.sqrt(frac);
  } else if (vigor === "T") {
    // Tough-bred: long plateau, barely fades (dwarves die fighting).
    effect = frac < 0.55
      ? 0.7 + 0.3 * (frac / 0.55)
      : 1 - 0.15 * Math.pow((frac - 0.55) * SQRT_TOUGH, POW_TOUGH_EXP);
  } else {
    // Mortal: peak near 30% of life, then decline.
    effect = frac < MORT_PEAK
      ? 0.5 + 0.5 * (frac / MORT_PEAK)
      : 1 - 0.55 * Math.pow((frac - MORT_PEAK) / (1 - MORT_PEAK), POW_MORT_EXP);
  }

  // Evict a single vigor's tree when the global cache cap is reached,
  // rather than clearing all three vigours' entries at once.
  if (ageEffectCacheSize >= AGE_EFFECT_CACHE_LIMIT) {
    const evicted = AGE_EFFECT_CACHE.get(vigor);
    if (evicted) {
      for (const ageMap of evicted.values()) ageEffectCacheSize -= ageMap.size;
      AGE_EFFECT_CACHE.delete(vigor);
    }
  }

  let vigorCache = AGE_EFFECT_CACHE.get(vigor);
  if (!vigorCache) {
    vigorCache = new Map<number, Map<number, number>>();
    AGE_EFFECT_CACHE.set(vigor, vigorCache);
  }
  let ageCacheRef = vigorCache.get(age);
  if (!ageCacheRef) {
    ageCacheRef = new Map<number, number>();
    vigorCache.set(age, ageCacheRef);
  }
  ageCacheRef.set(maxAge, effect);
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
  return combatProfile(s).power;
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
  /** Whether the winner is the canonically-first participant (a.slug < b.slug order).
   *  Callers that may invoke resolveFight in either argument order can decide
   *  which side won without re-comparing slug strings per request. */
  winnerIsFirst: boolean;
}

/**
 * A fighter's stats are immutable roster data. Cache the derived combat
 * profile on the fighter object so each fighter is scored once across all
 * of its different opponents, rather than once for every pair.
 * WeakMap keys avoid retaining fighters after the roster releases them.
 */
interface CombatProfile {
  raw: number;
  effective: number;
  effect: number;
  power: number;
  /** The effect rounded to a percentage — the form the duel payload shows.
   *  Storing it on the profile keeps the cache-miss duel path off the
   *  two per-side round products it used to recompute every time. */
  effectDisplay: number;
}

const COMBAT_PROFILE_CACHE = new WeakMap<Stats, CombatProfile>();

// A fighter's slug and name are immutable roster data, but the old duel
// path allocated two fresh side objects (each copying both strings) on
// every result-cache miss. Derive the stable base once, per fighter, on
// first use: a miss then copies no strings at all.
interface FightSideBase {
  slug: string;
  name: string;
}
const SIDE_BASE_CACHE = new WeakMap<Stats, FightSideBase>();
function sideBase(s: Stats & { slug: string; name: string }): FightSideBase {
  let base = SIDE_BASE_CACHE.get(s);
  if (!base) {
    base = { slug: s.slug, name: s.name };
    SIDE_BASE_CACHE.set(s, base);
  }
  return base;
}

/** Cached per-fighter profile — exported so cron validators can read
 *  raw + effect once instead of calling rawScore() and ageEffect() separately
 *  and re-multiplying them. The underlying cache is the same WeakMap the
 *  duel path already maintains, so a resolved fight reuses the exact same
 *  numbers without an extra allocation. */
export function getFighterProfile(s: Stats): CombatProfile {
  return combatProfile(s);
}

function combatProfile(s: Stats): CombatProfile {
  let profile = COMBAT_PROFILE_CACHE.get(s);
  if (!profile) {
    const raw = rawScore(s);
    const effect = ageEffect(s.age, s.maxAge, s.vigor);
    // Build the profile from one shared product: the old code computed
    // `raw * effect` for `effective` and re-multiplied it for `power`, so a
    // single profile build paid for the same product twice. Deriving the
    // displayed ⚡ from the stored `effective` value is bit-identical (the
    // old `raw * effect * 10` already associates left-to-right as
    // `(raw * effect) * 10`) and removes the redundant multiply.
    const effective = raw * effect;
    profile = {
      raw,
      effective,
      effect,
      power: Math.round(effective * 10) / 10,
      effectDisplay: Math.round(effect * 100) / 100,
    };
    COMBAT_PROFILE_CACHE.set(s, profile);
  }
  return profile;
}
const STAT_LABELS = {
  weapon: "weapon skill",
  strength: "strength",
  experience: "experience",
  mental: "mental strength",
  agility: "agility",
} as const;

type StatLabel = (typeof STAT_LABELS)[keyof typeof STAT_LABELS];

/** A short, generated reason for the outcome — based on the real numbers. */
export function explainFight(
  winner: Stats & { name: string },
  loser: Stats & { name: string },
  wp: number, lp: number,
  winnerEffect: number, loserEffect: number
): string {
  const wWeapon = winner.weapon;
  const lWeapon = loser.weapon;
  const wStrength = winner.strength;
  const lStrength = loser.strength;
  const wExperience = winner.experience;
  const lExperience = loser.experience;
  const wMental = winner.mental;
  const lMental = loser.mental;
  const wAgility = winner.agility;
  const lAgility = loser.agility;

  const weaponDiff = wWeapon - lWeapon;
  const strengthDiff = wStrength - lStrength;
  const experienceDiff = wExperience - lExperience;
  const mentalDiff = wMental - lMental;
  const agilityDiff = wAgility - lAgility;

  // Scan the five stats without dynamic property lookups or per-duel arrays.
  // Strictly-greater keeps the first best stat; less-than-or-equal keeps the
  // last worst stat, preserving the former tie order.
  let bestLabel: StatLabel = STAT_LABELS.weapon;
  let worstLabel: StatLabel = STAT_LABELS.weapon;
  let bestWv = wWeapon;
  let bestLv = lWeapon;
  let worstWv = wWeapon;
  let worstLv = lWeapon;
  let bestDiff = weaponDiff;
  let worstDiff = weaponDiff;
  let led = weaponDiff > 0 ? 1 : 0;
  let trailed = weaponDiff < 0 ? 1 : 0;

  if (strengthDiff > bestDiff) {
    bestDiff = strengthDiff;
    bestLabel = STAT_LABELS.strength;
    bestWv = wStrength;
    bestLv = lStrength;
  }
  if (strengthDiff <= worstDiff) {
    worstDiff = strengthDiff;
    worstLabel = STAT_LABELS.strength;
    worstWv = wStrength;
    worstLv = lStrength;
  }
  if (strengthDiff > 0) led++;
  else if (strengthDiff < 0) trailed++;

  if (experienceDiff > bestDiff) {
    bestDiff = experienceDiff;
    bestLabel = STAT_LABELS.experience;
    bestWv = wExperience;
    bestLv = lExperience;
  }
  if (experienceDiff <= worstDiff) {
    worstDiff = experienceDiff;
    worstLabel = STAT_LABELS.experience;
    worstWv = wExperience;
    worstLv = lExperience;
  }
  if (experienceDiff > 0) led++;
  else if (experienceDiff < 0) trailed++;

  if (mentalDiff > bestDiff) {
    bestDiff = mentalDiff;
    bestLabel = STAT_LABELS.mental;
    bestWv = wMental;
    bestLv = lMental;
  }
  if (mentalDiff <= worstDiff) {
    worstDiff = mentalDiff;
    worstLabel = STAT_LABELS.mental;
    worstWv = wMental;
    worstLv = lMental;
  }
  if (mentalDiff > 0) led++;
  else if (mentalDiff < 0) trailed++;

  if (agilityDiff > bestDiff) {
    bestDiff = agilityDiff;
    bestLabel = STAT_LABELS.agility;
    bestWv = wAgility;
    bestLv = lAgility;
  }
  if (agilityDiff <= worstDiff) {
    worstDiff = agilityDiff;
    worstLabel = STAT_LABELS.agility;
    worstWv = wAgility;
    worstLv = lAgility;
  }
  if (agilityDiff > 0) led++;
  else if (agilityDiff < 0) trailed++;

  const wEff = winnerEffect;
  const lEff = loserEffect;
  const ageGap = wEff - lEff;
  const powerGap = wp - lp;
  // Hoist the vigour percentages the template branches share: the branch
  // strings used to re-derive the same two Math.round products up to three
  // times each, so compute them once and let every branch splice the
  // cached numbers.
  const wPct = Math.round(wEff * 100);
  const lPct = Math.round(lEff * 100);

  let s: string;
  if (bestDiff <= 0) {
    s = `${winner.name} never led on a single stat, yet fought at ${wPct}% of full vigour against ${loser.name}'s ${lPct}% — the long years carried the day (⚡${wp} to ⚡${lp})`;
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

  if (ageGap >= 0.15) s += `, and age stood with ${winner.name} (${wPct}% vigour to ${lPct}%)`;
  else if (ageGap <= -0.15) s += `, even though the years actually favoured ${loser.name} (${lPct}% vigour to ${wPct}%)`;

  return s + ".";
}

/** Deterministic: the higher effective power ALWAYS wins.
 * The effective power is the model's own number, unrounded; the displayed ⚡
 * is rounded to a tenth, and two fighters can show the same ⚡ while their
 * effective powers differ. Those are not ties. A true tie (identical
 * fighters) breaks deterministically: raw score, then strength, then name. */
function resolveFightUncached(a: Stats & { slug: string; name: string },
                             b: Stats & { slug: string; name: string }): FightResult {
  const aProfile = combatProfile(a);
  const bProfile = combatProfile(b);
  const aRaw = aProfile.raw;
  const bRaw = bProfile.raw;
  const aEffect = aProfile.effect;
  const bEffect = bProfile.effect;
  const ta = aProfile.effective;
  const tb = bProfile.effective;
  const pa = aProfile.power;
  const pb = bProfile.power;
  // Copy no strings on the miss path: the side objects spread a fighter's
  // immutable base, allocated once and shared across every duel it fights.
  const baseA = sideBase(a);
  const baseB = sideBase(b);
  const sideA: FightSide = { ...baseA, power: pa, effect: aProfile.effectDisplay };
  const sideB: FightSide = { ...baseB, power: pb, effect: bProfile.effectDisplay };

  // Higher effective power wins. The displayed power is rounded to a tenth,
  // so two fighters can show the same ⚡ and still differ: the model's own
  // unrounded number decides such a tie, or the age effect would drop out of
  // the verdict altogether.
  let cmp = tb - ta;                       // higher power wins
  // When the unrounded effective powers are exactly equal, the rounded
  // displayed powers (a pure function of the value) are equal too, so the
  // old "rounded power" re-compare could only ever re-yield 0: the first
  // real tiebreak is raw talent. The redundant branch is gone.
  if (cmp === 0) cmp = bRaw - aRaw;  // tiebreak: raw talent
  if (cmp === 0) cmp = b.strength - a.strength;    // tiebreak: muscle
  // One boolean: alphabetical only matters on a true tie. This collapses the
  // old two-branch let/init pair on every cache miss.
  const aWins = cmp < 0 || (cmp === 0 && a.name < b.name);

  // Branch once on the verdict instead of re-testing `aWins` six times at
  // the explainFight argument site — the string build dominates a miss, so
  // keep the wrapper around it flat.
  const why = aWins
    ? explainFight(a, b, pa, pb, aEffect, bEffect)
    : explainFight(b, a, pb, pa, bEffect, aEffect);
  return {
    winner: aWins ? sideA : sideB,
    loser: aWins ? sideB : sideA,
    winnerIsFirst: aWins,
    why,
  };
}

/**
 * Repeated matchups are common in the arena, so reuse the complete
 * deterministic result (including its explanation). Key the cache by fighter
 * object identity instead of slug: a reseeded roster may replace an object
 * while retaining its slug, and identity avoids allocating a string key for
 * every duel. Weak entries disappear with the roster; the size counter keeps
 * the cache bounded between rebuilds.
 */
let fightResultCache = new WeakMap<Stats, WeakMap<Stats, FightResult>>();
let fightResultCacheSize = 0;
const FIGHT_RESULT_CACHE_LIMIT = 512;

export function resolveFight(a: Stats & { slug: string; name: string },
                             b: Stats & { slug: string; name: string }): FightResult {
  // The cache is keyed by object identity, so a repeated pairing is found
  // by trying both stored orders - no slug string compare on the hot path.
  // Only a genuine miss pays the compare, to store the entry in canonical
  // (slug) order so either later argument order reads the same entry.
  const cachedA = fightResultCache.get(a)?.get(b);
  if (cachedA) return cachedA;
  const cachedB = fightResultCache.get(b)?.get(a);
  if (cachedB) return cachedB;

  const result = resolveFightUncached(a, b);

  // Arena duels repeatedly hit the same pairs, so when the bound is
  // reached keep the warm entries instead of flushing the whole table:
  // discarding 512 hot entries to store one new pair only hurts the hit
  // rate. The canonical-order work below exists only to serve a stored
  // entry, so a warm cache (the steady state) returns the fresh result
  // immediately — one integer test, no slug compare, no flag flip.
  if (fightResultCacheSize >= FIGHT_RESULT_CACHE_LIMIT) return result;

  // Canonicalise by slug so the entry is stored in one order and either
  // participant order finds it later.
  const first = a.slug < b.slug ? a : b;
  const second = first === a ? b : a;
  // The flag is computed relative to argument order; re-express it relative
  // to the canonical first so the cached entry is order-independent — any
  // later call in either order reads the same flag.
  if (first !== a) result.winnerIsFirst = !result.winnerIsFirst;

  let byOpponent = fightResultCache.get(first);
  if (!byOpponent) {
    byOpponent = new WeakMap<Stats, FightResult>();
    fightResultCache.set(first, byOpponent);
  }
  byOpponent.set(second, result);
  fightResultCacheSize++;
  return result;
}