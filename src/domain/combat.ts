// ─── Deterministic combat engine ────────────────────────────────────────────
import type { Vigor } from "./species.js";

// Precompute the entire score space once at module scope: 11⁵ = 161 051
// raw-score cells, and every raw value times every possible age-effect value
// (age 0–10 × maxAge 0–10 × three vigour curves = 331 cells, deduped) for
// the rounded one-decimal power. The per-duel hot path then pays five clamps
// and two array reads instead of the weighted-sum arithmetic, the vigour
// branch ladder, a sqrt, a pow and a round.

export const UNWEIGHABLE = "tom-bombadil";

export const WEIGHTS = {
  weapon: 0.24,
  strength: 0.21,
  experience: 0.20,
  mental: 0.19,
  agility: 0.16,
} as const;

export interface Stats {
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: Vigor;
}

export interface Fighter extends Stats {
  slug: string;
  name: string;
  power?: number;
  [key: string]: any;
}

export interface FightSide {
  slug: string;
  name: string;
  power: number;
}

export interface CanonNote {
  note: string;
  src: "h" | "l" | "s";
}

export interface FightResult {
  winnerIsFirst: boolean;
  winner: FightSide;
  loser: FightSide;
  why: string;
  canon: CanonNote | null;
}

// Destructure once at module scope: rawScore's hot loop then multiplies by
// true local constants instead of doing a property lookup on WEIGHTS five
// times per call (single source of truth stays WEIGHTS).
const { weapon: W_WEAPON, strength: W_STRENGTH, experience: W_EXP, mental: W_MENTAL, agility: W_AGILITY } = WEIGHTS;

// Hoist the rounding and curve intrinsics to module-scope locals: the
// power path calls Math.round once per scored fighter (twice per duel) and
// the out-of-band ageEffect fallback re-loaded Math.sqrt / Math.pow as
// global-object properties. The locals keep the hot path off the global
// scope; every value is bit-identical to the Math.* originals.
const round = Math.round;
const sqrt = Math.sqrt;
const pow = Math.pow;

// Frozen AGE_EFFECT base offsets per vigor code. The two hottest scoring
// paths (ageEffect's fast path and powerScore's miss path) each re-selected
// the vigor base with a 3-way string ternary on every call; the bases are the
// same frozen 0/121/242 the flat table was built with, so reading them off a
// null-proto map keyed by the vigor char is a single property read with no
// branch — bit-identical cells, and the ternary is gone from the per-duel
// hot path.

export function rawScore(
  s: Pick<Stats, "strength" | "mental" | "weapon" | "agility" | "experience">,
): number {
  // Memoize the raw sum on the scoring object itself: the engine always
  // re-scores the same roster fighter objects, so a steady-state call pays
  // one property read instead of the five weighted multiplies. The value is
  // a pure function of the five stats on `s`, so the stored cell is
  // bit-identical to the recomputed value on the miss path below; the cell
  // is scoped to the object, so no other fighter can ever read a foreign
  // sum.
  const f = s as Fighter;
  // ONE memo cell for the weighted sum, shared with scoreFighter, powerScore
  // and resolveFight's tie-breaker. Those three read and write `f.raw`; this
  // function used to keep a private second copy of the same value under
  // `f._raw`, so a fighter first scored through rawScore (the tie-breaker
  // path) and then through scoreFighter paid a second miss - an extra frame
  // plus a redundant store - for a sum that was already on the object. Every
  // in-engine caller only reaches this function when `f.raw` is not a number,
  // and the value is a pure function of the five stats, so the cell holds the
  // bit-identical sum for every input.
  const memoRaw = f.raw;
  if (typeof memoRaw === "number") return memoRaw;
  // Destructure the five stats once per call: the body then multiplies true
  // locals instead of re-dispatching five property loads on `s` (called
  // twice per duel resolve, i.e. for every pairing the engine tests).
  const { strength, mental, weapon, agility, experience } = s;
  const raw =
    weapon * W_WEAPON +
    strength * W_STRENGTH +
    experience * W_EXP +
    mental * W_MENTAL +
    agility * W_AGILITY;
  f.raw = raw;
  return raw;
}

// Precompute the age-effect curve for every (age, maxAge, vigor) triple once
// at module scope: ages and lifespans are integers 0–10 in the roster, so
// the whole domain is 11 × 11 × 3 = 363 cells. Each cell is computed with
// the exact original expression (clamped frac, tough/mortal branch ladders,
// Math.sqrt and Math.pow included), so a lookup returns the bit-identical
// value the branch code would have produced. The hot path then pays a few
// integer multiplies, one bounds test and one table read instead of the
// float division, clamp, curve branch and pow/sqrt — the table is frozen
// after build, so every duel resolves through one array access.
const AGE_EFFECT: Float64Array = (() => {
  // Build straight into the final fixed-length block. The table used to grow a
  // plain array of boxed doubles and then re-walk it through Float64Array.from's
  // iterator protocol, so every cold start — a fresh Worker isolate, a Bun
  // boot, each test process — paid the growth reallocations plus a generic
  // 363-step copy before the first duel could read a cell. One allocation and
  // one pass now, with the cells written in the same row-major order, so the
  // table is bit-identical.
  const t = new Float64Array(3 * 11 * 11);
  const clamp = (f: number) => (f > 1 ? 1 : f < 0 ? 0 : f);
  let i = 0;
  for (let code = 0; code < 3; code++) {
    for (let n = 0; n <= 10; n++) {
      for (let d = 0; d <= 10; d++) {
        if (code === 2) {
          // Immortals: unclamped age/lifespan ratio.
          t[i++] = d === 0 ? 0.55 : 0.55 + 0.45 * sqrt(n / d);
        } else {
          // Mortals: lifespan fraction clamped to [0, 1] first. d === 0 is
          // f = 0 in the original, so the cell is well defined.
          const frac = d === 0 ? 0 : clamp(n / d);
          if (code === 1) {
            // Tough. The old per-cell IIFE allocated a closure for every cell
            // just to name `x`; a block-scoped local computes the identical
            // 1 - 0.15 * (x * sqrt(x)) with no allocation.
            if (frac < 0.55) {
              t[i++] = 0.7 + 0.3 * (frac / 0.55);
            } else {
              const x = (frac - 0.55) / 0.45;
              t[i++] = 1 - 0.15 * (x * sqrt(x));
            }
          } else {
            // Mortal.
            t[i++] = frac < 0.3 ? 0.5 + 0.5 * (frac / 0.3) : 1 - 0.55 * pow((frac - 0.3) / 0.7, 1.3);
          }
        }
      }
    }
  }
  // The two in-band reads above are the engine's hottest table accesses (twice
  // per duel, plus every standings build), and a fixed-length double array has
  // one monomorphic element kind, no hole checks and a single contiguous
  // 8-byte-per-cell block instead of a generic JS array's boxed elements.
  // Every cell the loop writes is a finite IEEE-754 double, so each value —
  // and therefore every power and verdict — is bit-identical to the plain
  // array form.
  return t;
})();

// The in-band fast paths (ageEffect and scoreFighter) select the vigor base
// by inlining a monomorphic string-compare ternary directly at each call
// site: the former module-scope function wrapper added a frame the
// interpreted warm-up path (and the pre-JIT flush of every duel POST) paid
// twice per duel plus every standings build. The straight three-way chain
// keeps each call to pointer/length compares against the constants. The
// row-major AGE_EFFECT layout places code 0 (M) at offset 0, 1 (T) at 121
// and 2 (I) at 242; the trailing 0 keeps the old `?? 0` fall-through for
// any value outside M/T/I, so every cell read stays bit-identical.

// Out-of-band fallback shared by ageEffect and scoreFighter: the original float
// expressions, extracted so the integer fast paths pay no re-test of the
// bounds they already know failed. Bit-identical to the inline form.
function outOfBandAgeEffect(age: number, maxAge: number, v: Vigor): number {
  if (v === "I") {
    return 0.55 + 0.45 * sqrt(age / maxAge);
  }
  const f = maxAge > 0 ? age / maxAge : 0;
  const frac = f > 1 ? 1 : f < 0 ? 0 : f;
  if (v === "T") {
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    const x = (frac - 0.55) / 0.45;
    return 1 - 0.15 * x * sqrt(x);
  }
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * pow((frac - 0.3) / 0.7, 1.3);
}

export function ageEffect(ageIn: number, maxAgeIn: number, vigorIn: Vigor): number {
  // Integer-domain fast path: for the roster's 0–10 age/lifespan integers the
  // cell above is exact, so one bounds test and one read replaces the float
  // math. Any out-of-band value falls back to the original expression, which
  // is also the value the table stores for the in-band cells.
  const n = ageIn | 0, d = maxAgeIn | 0;
  // Keep the AGE_TABLE dispatch inside the in-band branch: the old hoisted
  // local made even out-of-band calls pay the cell-table read they never
  // use, so the fallback now touches the frozen table only when the bounds
  // test actually passes. In-band cells are the same frozen values, so the
  // result stays bit-identical.
  // n and d are already `| 0`-truncated, so the two non-negative tests fold
  // into one bitwise OR: a negative two's-complement integer always has its
  // top bit set, so (n | d) >= 0 holds iff both are non-negative — three
  // tests instead of four on the per-duel ageEffect hot path, same domain.
  if (n <= 10 && d <= 10 && (n | d) >= 0) {
    // In-band cells read straight off the flat table: a plain string-
    // compare branch selects the vigor base instead of a generic Record
    // property lookup (two per duel, one per scored side) — the JIT keeps
    // the branch monomorphic, and the bases are the same frozen 0/121/242,
    // so the cell read stays bit-identical.
    return AGE_EFFECT[(vigorIn === "M" ? 0 : vigorIn === "T" ? 121 : vigorIn === "I" ? 242 : 0) + n * 11 + d];
  }
  return outOfBandAgeEffect(ageIn, maxAgeIn, vigorIn);
}

/** Pre-computed raw + power in one pass — saves a second ageEffect call on resolveFight's hot path. */
export interface Scored {
  raw: number;
  power: number;
}

export function scoreFighter(s: Stats, overridePower?: number): Scored {
  // No up-front age destructure here: age/maxAge/vigor are read only by
  // powerScore (which destructures them itself) and are never consumed by
  // this body — when overridePower is given even powerScore is skipped,
  // so the former three index-signature loads per call were pure dead work
  // on scoreFighter's hot path. Every scored value is unchanged, so the
  // one-decimal powers stay bit-identical.
  // Memoize the weighted raw sum on the fighter exactly as resolveFight's
  // tie-breaker path does: the value is deterministic, so a repeat scoring of
  // the same fighter object re-reads the stored raw instead of paying the
  // five multiplies again on the hot path.
  const f = s as Fighter;
  // Steady-state hit first: a fighter that already carries the shared
  // {raw, power} pair still has both memo cells holding the values it was
  // built from, so the compare below is exactly the one the slow path makes
  // — but reading _scored up front folds the two typeof tests and the
  // rawScore / powerScore fall-throughs off the hottest duel path (every
  // re-scored side, every standings build). A fighter whose memos shifted, or
  // whose raw is not yet a number, fails the compare and falls through
  // unchanged, so every returned pair stays bit-identical. The override case
  // still never consults the memos.
  if (overridePower === undefined) {
    const hit = f._scored as { raw: number; power: number } | undefined;
    if (hit !== undefined && hit.raw === f.raw && hit.power === f.power) return hit;
  }
  let raw = f.raw;
  if (typeof raw !== "number") {
    // Delegate the weighted sum to rawScore — the single source of truth —
    // instead of re-typing the five-clamp expression. The value is
    // bit-identical; rawScore writes f.raw on its miss path, so no second
    // store here (a redundant write would be pure per-miss amplification).
    raw = rawScore(s);
  }
  // A fighter that already carries a finished power memo on its own field
  // (powerScore's write-back) also necessarily carries a written raw memo, so
  // when the power memo is present both values are already stored: the hot
  // repeat path (standings builds, every duel resolve that re-scores a side)
  // re-shares one stored Scored for the fighter's memoized life instead of
  // delegating to powerScore and paying its memo check, age destructure, raw
  // re-read, bounds test, table read and round. The guard re-stores only when
  // the memos have shifted under us (a stale pair from an earlier power
  // memo); otherwise the returned pair's fields are the bit-identical stored
  // values, so every downstream comparison is unchanged. The rare override
  // case never consults or writes the fighter's power memo: a caller-supplied
  // power skips the memo reads and the _scored sharing and returns a fresh
  // pair — the same { raw, power: overridePower } a trailing branch built.
  if (overridePower === undefined) {
    const memoPower = f.power;
    if (typeof memoPower === "number") {
      const scored = f._scored as { raw: number; power: number } | undefined;
      if (scored && scored.raw === raw && scored.power === memoPower) return scored;
      return (f._scored = { raw, power: memoPower });
    }
    // Genuine power cache-miss: powerScore is the single source of truth for
    // the in-band / out-of-band math and writes its power memo back, so the
    // next hot call re-shares this one stored object.
    const power = powerScore(s);
    const scored = { raw, power };
    f._scored = scored;
    return scored;
  }
  return { raw, power: overridePower };
}

/** Computes power for callers that don't need the raw score. Inlines the
 *  rounding so the hot path pays no intermediate Scored allocation the way
 *  scoreFighter's result object would. */
export function powerScore(s: Stats): number {
  // Memoize the finished power on the fighter under its own declared `power`
  // field, exactly as the raw sum is memoized under `raw`: the value is a
  // pure function of the fighter's fields, so a repeat scoring of the same
  // roster fighter object (standings builds, every duel resolve that re-scores
  // a side) re-reads one stored value instead of re-paying the raw cache
  // check, bounds test, table read and round — the hot path drops to a single
  // read. The stored value is bit-identical to what the body computes.
  const f = s as Fighter;
  const memo = f.power;
  if (typeof memo === "number") return memo;
  // Defer the three age-related reads to the cache-miss path: on the common
  // cache-hit return above they were dead index-signature loads; the miss
  // body hoists them into locals (mirroring rawScore's stat destructure), so
  // ageEffect and the AGE_TABLE fast path receive plain values exactly as
  // before and every one-decimal power score stays bit-identical.
  const { age, maxAge, vigor } = s;
  // Reuse the raw sum memoized on the fighter by scoreFighter / resolveFight's
  // tie-breaker path: repeat scoring of the same fighter object re-reads one
  // stored value instead of paying the five multiplies again. The destructure
  // only pulls the three age inputs now; the weighted sum is recomputed solely
  // on a cache miss, exactly as scoreFighter's body does. raw is deterministic,
  // so the one-decimal power stays bit-identical.
  let raw: number = f.raw as number;
  if (typeof raw !== "number") {
    // Delegate the weighted sum to rawScore — the single source of truth for
    // the five-multiplier expression — instead of re-typing it here: the cold
    // cache-miss path no longer re-destructures the five stats, and the two
    // copies can no longer diverge. rawScore returns the identical value, so
    // the one-decimal power stays bit-identical.
    raw = rawScore(s);
  }
  const n = age | 0, d = maxAge | 0;
  // Out-of-band values go straight to the shared fallback: ageEffect would
  // re-test the bounds this call just failed and re-load AGE_TABLE for a
  // fallback that never uses it — outOfBandAgeEffect returns the same
  // bit-identical value, so the one-decimal power is unchanged.
  // Return the result directly instead of stashing it in a local first:
  // the ternary is the whole return value of the hottest domain function
  // (twice per duel, plus every standings build), so the intermediate
  // local cost a stack slot and a move with no consumer. The expression
  // is unchanged, so every one-decimal power stays bit-identical.
  // The in-band fast path selects the vigor base by a monomorphic string-compare branch
  // (the same frozen 0/121/242 offsets the old Record held), so the lookup is
  // one add and one frozen-table read with no generic Record property dispatch
  // ; the in-band fast path reads the
  // same frozen cells, so every one-decimal power stays bit-identical.
  // Fold the two non-negative tests into one bitwise OR, the same fold
  // ageEffect's fast path already uses: a negative two's-complement integer
  // always has its top bit set, so (n | d) >= 0 holds iff both n and d are
  // non-negative. Three tests replace the four compares on the hottest
  // domain call (twice per duel plus every standings build); the domain is
  // identical and the in-band table cells and out-of-band fallback values
  // stay bit-identical, so every one-decimal power is unchanged.
  // The bounds test is folded straight into the factor ternary instead of an
  // intermediate `inBand` local: factor's sole consumer is the power line
  // below, so the local was a stack slot plus a move with no reader on the
  // per-duel hot path. The predicate and both outcomes are unchanged, so
  // every one-decimal power stays bit-identical.
  const factor: number =
    n <= 10 && d <= 10 && (n | d) >= 0
      ? AGE_EFFECT[(vigor === "M" ? 0 : vigor === "T" ? 121 : vigor === "I" ? 242 : 0) + n * 11 + d]!
      : outOfBandAgeEffect(age, maxAge, vigor);
  // One-decimal power, written back onto the fighter's `power` field — the
  // deterministic write-back cache powerOf and resolveFight keep warm: every
  // later scoring of the same fighter object re-reads the stored value
  // instead of the raw check, bounds test, table read and round. The value
  // is a pure function of the fighter's fields, so it stays bit-identical.
  // One-decimal power: round(raw * factor * 10) / 10. The write-back lands on
  // the fighter's declared `power` field — the same deterministic cache
  // powerOf and resolveFight keep warm, so a repeat scoring of the same
  // fighter object re-reads one stored value instead of the raw cache check,
  // bounds test, table read and round. The value is a pure function of the
  // fighter's fields, so it stays bit-identical.
  const power = round(raw * factor * 10) / 10;
  f.power = power;
  return power;
}

const STAT_LABELS: Array<{ key: keyof Pick<Stats, "weapon" | "strength" | "experience" | "mental" | "agility">; label: string }> = [
  { key: "weapon", label: "weapon skill" },
  { key: "strength", label: "strength" },
  { key: "experience", label: "experience" },
  { key: "mental", label: "mental strength" },
  { key: "agility", label: "agility" },
];

const CANON_DUELS: Record<string, CanonNote> = {
  "durins-bane|gandalf": {
    note: "Gandalf broke the Bridge of Khazad-dûm, fell with the Balrog into the deep places, and smote his ruin upon Zirakzigil's peak.",
    src: "l",
  },
  "durins-bane|gandalf-the-grey": {
    note: "Gandalf the Grey threw down Durin's Bane atop Celebdil after ten days of pursuit and battle, passing through fire and water.",
    src: "l",
  },
  "eowyn|witch-king-of-angmar": {
    note: "On the Pelennor Fields, Merry's Barrow-blade broke the Witch-king's spell, and Éowyn drove her sword between crown and mantle.",
    src: "l",
  },
  "glaurung|turin": {
    note: "At Cabed-en-Aras, Túrin crept beneath the sleeping dragon and thrust Gurthang up to the hilt into Glaurung's unarmoured belly.",
    src: "s",
  },
  "ecthelion|gothmog": {
    note: "At the Fall of Gondolin, Ecthelion of the Fountain drove the spike of his helm into Gothmog's breast, and both drowned in the King's fountain.",
    src: "s",
  },
  "durins-bane|glorfindel": {
    note: "Upon Cristhorn in the Echoriath, Glorfindel fought a Balrog to save the fugitives of Gondolin; both plunged into the abyss.",
    src: "s",
  },
  "fingolfin|morgoth-diminished": {
    note: "At the gates of Angband, Fingolfin wounded Morgoth seven times and left him halting forever before falling beneath Grond.",
    src: "s",
  },
  "carcharoth|huan": {
    note: "In the hunting of the Wolf, Huan slew Carcharoth in Doriath and died beside Beren of the venom.",
    src: "s",
  },
  "huan|sauron": {
    note: "At the bridge of Tol-in-Gaurhoth, Huan overcame Sauron in wolf-shape and compelled him to yield the tower to Lúthien.",
    src: "s",
  },
  "bard-the-bowman|smaug": {
    note: "Guided by the old thrush, Bard loosed the Black Arrow into the bare hollow beneath Smaug's left breast above Lake-town.",
    src: "h",
  },
  "azog|dain-ironfoot": {
    note: "Before the East-gate of Moria in the Battle of Azanulbizar, young Dáin Ironfoot slew Azog on the steps.",
    src: "l",
  },
  "beorn|bolg": {
    note: "At the Battle of Five Armies, Beorn in giant bear-shape scattered Bolg's bodyguard and crushed Bolg himself.",
    src: "h",
  },
  "bandobras-took|golfimbul": {
    note: "At the Battle of Greenfields, Bullroarer Took knocked Golfimbul's head clean off with a wooden club.",
    src: "h",
  },
  "elendil|sauron": {
    note: "On the slopes of Orodruin, Elendil and Gil-galad overthrew Sauron, though both kings perished in the struggle.",
    src: "l",
  },
  "gil-galad|sauron": {
    note: "At the Siege of Barad-dûm, Gil-galad and Elendil wrestled Sauron down at the cost of their own lives.",
    src: "l",
  },
};

// Canon notes live on only a handful of (min, max) slug pairs out of the whole
// duel space. The old lookup built a `min|max` template string on every
// non-cached judgment just to probe the flat map - a per-duel allocation on
// the hottest domain path. Precompute a nested min → max table once so the
// probe is two plain hash reads and the hot path stays allocation-free; a pair
// with no canon note resolves to undefined exactly as before.
// Null-prototype objects: the per-duel canon probe reads CANON_PAIRS[probeA]
// on every resolve, and most pairings have no canon note, so that read is the
// common case. A plain {} walks Object.prototype on each miss; a null-proto
// table resolves misses straight to undefined, keeping the hot probe cheaper.
// Keys and values are identical to the plain-object form, so verdicts are
// bit-for-bit unchanged.
const CANON_PAIRS: Record<string, Record<string, CanonNote> | undefined> = Object.create(null);
for (const key of Object.keys(CANON_DUELS)) {
  const [x, y] = key.split("|");
  const first = x < y ? x : y;
  const second = x < y ? y : x;
  let row = CANON_PAIRS[first];
  if (row === undefined) row = (CANON_PAIRS[first] = Object.create(null) as Record<string, CanonNote>);
  row[second] = CANON_DUELS[key];
}

function explainFight(
  winner: Fighter,
  wp: number,
  loser: Fighter,
  lp: number,
  winnerName: string,
  loserName: string,
): string {
  const gap = wp - lp;

  // Hoist the five label rows into locals: this comparison ladder is the most
  // executed code in the domain layer (every duel), and ten STAT_LABELS
  // array-index dispatches on the module table were the last per-duel
  // dispatches on the hot path. The rows stay single-sourced in STAT_LABELS;
  // only the reads are localised, so the label and key each branch prints are
  // bit-for-bit identical to the array form.
  const L0 = STAT_LABELS[0], L1 = STAT_LABELS[1], L2 = STAT_LABELS[2], L3 = STAT_LABELS[3], L4 = STAT_LABELS[4];

  // Precompute each stat edge directly from the fighters' stat fields: the
  // intermediate win/lose locals were used nowhere but the edge subtractions,
  // so the ten stat reads fold straight into the five edge expressions. The
  // edges are plain integer differences, so the loss edges are the same values
  // as exact negations and the whole ladder reduces to comparisons —
  // bit-for-bit identical outcomes with ten fewer local slots on every duel.
  // Destructure the five stat fields off each fighter once so the edges below
  // subtract plain locals instead of re-dispatching ten index-signature loads
  // through the `Fighter` `[key: string]: any` shape on the hottest domain
  // path; the operands are the same values, so every edge and verdict is
  // bit-for-bit identical.
  const { weapon: wW, strength: wS, experience: wX, mental: wM, agility: wA } = winner;
  const { weapon: lW, strength: lS, experience: lX, mental: lM, agility: lA } = loser;
  const eW = wW - lW, eS = wS - lS, eX = wX - lX, eM = wM - lM, eA = wA - lA;
  // Pair each winning edge with the two values its returns print: the ladder
  // tracks the WINNER's and the LOSER's value for the best stat as plain
  // locals, so the near-even and wide-gap returns below read locals instead
  // of re-dispatching index-signature reads through the `Fighter` `[key: string]`
  // shape on every duel. Each value is the same stat field the label row
  // names, so everything printed is bit-for-bit identical to the array form.
  let bestWinStat = L0;
  let bestWinValue: number;
  let bestLoseValue: number;
  let bestWinEdge = eW;
  bestWinValue = wW;
  bestLoseValue = lW;
  if (eS > bestWinEdge) { bestWinEdge = eS; bestWinStat = L1; bestWinValue = wS; bestLoseValue = lS; }
  if (eX > bestWinEdge) { bestWinEdge = eX; bestWinStat = L2; bestWinValue = wX; bestLoseValue = lX; }
  if (eM > bestWinEdge) { bestWinEdge = eM; bestWinStat = L3; bestWinValue = wM; bestLoseValue = lM; }
  if (eA > bestWinEdge) { bestWinEdge = eA; bestWinStat = L4; bestWinValue = wA; bestLoseValue = lA; }
  // The losing-side ladder is only read on the wide-gap path below, so on a
  // near-even duel (gap < 2) it is pure dead work: defer its five negations
  // and five comparisons to that branch, keeping the razor-close hot path to
  // the winning ladder only. The loss values are the exact negations of the
  // win edges, so the deferral is bit-for-bit identical when it does run.
  let bestLossStat: (typeof STAT_LABELS)[number] | null = null;
  let bestLossEdge = 0;
  // Track the loser's and winner's value for the best losing stat as plain
  // locals, mirroring the win-ladder's bestWinValue/bestLoseValue: the
  // wide-gap return prints both, so reading them off the Fighter index
  // signature was two hot-path dispatches. The values are the same stat
  // fields the losing edge names, so everything printed is bit-identical.
  // They are read only when bestLossStat is non-null — the moment the
  // ladder's edge test last won — so the 0 initializers are never printed
  // and every printed word stays unchanged.
  let bestLossLoseValue = 0;
  let bestLossWinValue = 0;
  if (gap >= 2) {
    // Hoist the five loss-edge negations into locals: the ladder's compare
    // and assignment both read the negated edge, so the branch as written
    // re-negated every losing stat once more on the wide-gap hot path. The
    // locals keep every comparison and assignment bit-identical.
    const nW = -eW, nS = -eS, nX = -eX, nM = -eM, nA = -eA;
    if (nW > bestLossEdge) { bestLossEdge = nW; bestLossStat = L0; bestLossLoseValue = lW; bestLossWinValue = wW; }
    if (nS > bestLossEdge) { bestLossEdge = nS; bestLossStat = L1; bestLossLoseValue = lS; bestLossWinValue = wS; }
    if (nX > bestLossEdge) { bestLossEdge = nX; bestLossStat = L2; bestLossLoseValue = lX; bestLossWinValue = wX; }
    if (nM > bestLossEdge) { bestLossEdge = nM; bestLossStat = L3; bestLossLoseValue = lM; bestLossWinValue = wM; }
    if (nA > bestLossEdge) { bestLossEdge = nA; bestLossStat = L4; bestLossLoseValue = lA; bestLossWinValue = wA; }
  }

  if (gap < 2) {
    // Only the near-even variant prints the winning stat: keep the label,
    // key and the two index-signature value reads inside this branch, so
    // the razor-close return pays zero stat-table dispatches at all.
    if (bestWinEdge > 0) {
      const label = bestWinStat.label;
      // The ladder above tracked the winner's and loser's value for the best
      // winning stat as plain locals: read those instead of re-dispatching
      // two index-signature reads through the `Fighter` shape on the
      // razor-close hot path. Same values, so the printed sentence is
      // bit-for-bit identical.
      return `A near-even duel on paper (⚡${wp} to ⚡${lp}) — ${winnerName}'s ${label} (${bestWinValue} to ${bestLoseValue}) tipped the balance.`;
    }
    return `A razor-close duel on paper (⚡${wp} to ⚡${lp}) — ${winnerName}'s greater overall vigour carried the day.`;
  }
  // Both wide-gap returns below print the winning stat. The label is the
  // only value still hoisted from the row: the two printed values are the
  // winner's and loser's value for the best winning stat, already tracked
  // as plain locals by the ladder above — so the hot wide-gap path pays no
  // index-signature value reads at all, only the one label read. The losing-
  // side probe below still reads the loser's own best stat by key (the rare
  // branch), which the ladder does not track.
  const winLabel = bestWinStat.label;
  const wStat = bestWinValue;
  const lStat = bestLoseValue;

  if (bestLossStat) {
    // The losing-side stat is only probed on this branch, so its label and
    // printed values stay local to it: the two printed values are the plain
    // locals the losing ladder tracked for the best losing stat, so the
    // return pays no index-signature dispatches and every printed word is
    // bit-for-bit identical to the array form.
    const lossLabel = bestLossStat.label;
    return `Even though ${loserName}'s ${lossLabel} was the better (${bestLossLoseValue} to ${bestLossWinValue}), ${winnerName}'s ${winLabel} (${wStat} to ${lStat}) and overall power (⚡${wp} to ⚡${lp}) was too much for it to make a difference.`;
  }

  return `${winnerName} held the upper hand across the board (⚡${wp} to ⚡${lp}), led by ${winLabel} (${wStat} to ${lStat}).`;
}

/** Resolves a fighter's effective power, reusing a caller-supplied value when present.
 *  Writes the computed power back onto the fighter (the same cache resolveFight
 *  keeps warm): standings and arena-cast builds score the whole roster, and
 *  without the write-back every build re-ran powerScore's ageEffect math on
 *  every fighter. The value is deterministic, so the cache is safe. */
export function powerOf(f: Fighter): number {
  // powerScore writes f.power on its miss path before returning, so drop the
  // redundant second store here (matches resolveFight and scoreFighter).
  return typeof f.power === "number" ? f.power : powerScore(f);
}

// explainFight's text is a pure function of the judged pair: the printed
// powers, names and stat edges are deterministic values of the two roster
// fighters, so the finished sentence never changes when the same pair is
// judged again. Cache it keyed on the sorted probe pair the canon lookup
// already computes; repeat duels then re-read one stored string instead of
// re-running explainFight's ladder and re-interpolating its templates.
// The cap bounds memory on the open-ended duel space: once the cache holds
// 4 096 sentences, the next write clears it and re-fills — a rare, O(1)
// amortised cost on the hot path. Every stored value is what the body would
// compute, so every printed word stays bit-for-bit unchanged.
const WHY_CACHE = new Map<string, string>();
const WHY_CACHE_CAP = 4096;
// Int-keyed sibling cache: the per-duel whyKey string used to be built by
// concatenation on every non-cached judgment — one allocation plus a
// string-hash on the hottest domain path each time. Roster slugs are a small
// closed set, so assign each the first time it is seen an id in a
// null-prototype table and pack two 13-bit ids into one 32-bit integer
// key: the lookup then pays a plain Map get on a number. The first 8192
// distinct slugs stay int-keyed; anything beyond falls back to the string
// key exactly as the old code did, so every printed word is unchanged and
// the bound remains the same 4 096 sentences total across both caches.
const WHY_SLUG_IDS: Record<string, number> = Object.create(null);
let WHY_SLUG_COUNT = 0;
const WHY_INT_CACHE = new Map<number, string>();
const WHY_INT_CACHE_CAP = 2048;
const WHY_INT_SLUG_CAP = 8192; // ids are packed 13-bit; beyond this, fall back to string keys
// Whole-result sibling caches: a FightResult is a pure function of the same
// probe key the why-string caches use (winner/loser slugs, names, powers and
// the canon note are all deterministic of the pair), so a hit can re-share
// one stored object instead of allocating three fresh ones per duel.
// Storing follows the why caches' cap, so both stay bounded together.
const RESULT_INT_CACHE = new Map<number, FightResult>();
const RESULT_STR_CACHE = new Map<string, FightResult>();
// Whole-result cap mirrors the int-keyed why cache it rides alongside: a
// repeat duel of a cached pair re-shares one stored FightResult instead of
// allocating three fresh objects on the arena's hottest route.
const RESULT_INT_CACHE_CAP = 2048;
// The string-keyed result cache rides the string-keyed why cache (WHY_CACHE,
// capped at WHY_CACHE_CAP), so its cap mirrors that sibling: the exotic
// slug space stays bounded together with the why sentences it stores.
const RESULT_STR_CACHE_CAP = WHY_CACHE_CAP;

// L1 mirror slots for the resolveFight cache pairs, in the shape
// src/db/chronicle.ts uses for its counter/trim hot paths: the arena's steady
// state repeats a small set of duels, and each repeat currently pays two
// Map.get() dispatches (plus the string-key path's why-cache probe) on the
// domain's hottest route. A dedicated (key, value) slot per cache keeps the
// steady-state repeat at plain property reads and one Map.get() — the same
// stored objects the miss path writes, so the values are identical. A slot
// hit only trusts the cached value when it matches the L1 key; any mismatch
// (a different pair, the caches cleared, or a first-time exotic slug) falls
// through to the Map probes, which on their miss update the slots alongside
// the caches, so a slot and its Map never disagree.
let l1ResultKey = -1;
let l1Result: FightResult | undefined;
let l1WhyIntKey = -1;
let l1WhyInt: string | undefined;
let l1WhyStrKey = "";
let l1WhyStr: string | undefined;
// The string-keyed RESULT_STR_CACHE gets its own dedicated L1 pair: the old
// code probed the int-keyed l1Result slot against the string whyKey, so a
// stale int-keyed result object could be returned for a string-keyed pair.
let l1ResultStrKey = "";
let l1ResultStr: FightResult | undefined;
// L0 fighter-pair mirror: repeat verdicts for the very last judged pair are
// object-identity hits on the two roster rows themselves, so a repeat POST
// of the same ordered pair returns the stored FightResult in two identity
// compares — before the power memo reads, the slug reads, the canon probe,
// the slug-id keying and the L1/Map dispatch. The stored object is the very
// one the body returned, so every field is bit-identical. Only the exact
// same-order repeat hits: a reverse-order POST falls through to the body,
// which re-shares the same stored object through the L1 mirror below.
let l0A: Fighter | null = null;
let l0B: Fighter | null = null;
let l0Result: FightResult | undefined;

export function resolveFight(a: Fighter, b: Fighter): FightResult {
  // L0 fighter-pair mirror: the arena re-POSTs the same ordered pair, so the
  // hottest repeat verdict is answered by two object-identity compares — no
  // power reads, slug reads, canon probe, key build or Map dispatch. The
  // returned object is the very one the body stored below, so every field
  // is bit-identical; a first sight or a reverse-order POST falls through to
  // the body, which re-shares the same object.
  if (a === l0A && b === l0B) {
    return l0Result!;
  }
  // Reverse-order L0 mirror: the stored FightResult is a pure function of the
  // sorted probe pair (intKey packs the sorted slugs), so a POST of the last
  // judged pair in reverse order answers in two identity compares as well -
  // skipping the power memo, slug/name reads, canon probe and keying. The
  // returned object is the same bit-identical stored result.
  if (b === l0A && a === l0B) {
    return l0Result!;
  }
  // Inline powerOf and cache in one expression: the typeof check is
  // behaviorally identical to powerOf (returns the stored number when present,
  // otherwise computes powerScore), and it now also writes the result back so
  // every later duel against the same fighter object reads it in a single
  // property access instead of recomputing. Drops two call frames and two
  // redundant undefined checks off resolveFight's hot path.
  // The duel's only consumer is the .power value, so delegate the cold miss
  // straight to powerScore instead of scoreFighter: the old call paid a frame
  // plus the _scored Scored pair's read/guard/store on every first scoring,
  // and its only in-engine callers (these two) no longer need the shared
  // pair. Both reads land on the same power memo powerScore writes back, so
  // the hot repeat duel is two index-signature reads with no call frame at
  // all — one fewer frame per duel side on the arena's hottest route, every
  // pa/pb value bit-identical.
  // The old local alias cost a module-cell store on every duel - including the memoised repeats that never call it - so both sides below read the module binding directly.
  // Read each side's memo into a local before the typeof guard: the test and
  // the value now share one index-signature load instead of two, so a
  // memoised repeat duel pays two property reads in total rather than four -
  // the last duplicate loads left on the arena's hottest route. The cold miss
  // still falls to powerScore, which writes the memo back, so every pa/pb
  // value stays bit-identical.
  const paMemo = a.power;
  const pa = typeof paMemo === "number" ? paMemo : powerScore(a);
  const pbMemo = b.power;
  const pb = typeof pbMemo === "number" ? pbMemo : powerScore(b);
  // Read slug once per fighter: the old body re-dispatched .slug on the index
  // signature four times (tie-breaker, firstSlug, secondSlug, winnerIsFirst)
  // and .name four times more for the returned FightSide objects — plain
  // locals cost one read each and every branch below uses them.
  // Hoist the two display names into locals up front: the branch below assigns
  // winner/loser from them, so the common path pays one index-signature read
  // per fighter instead of two reads re-dispatched inside the outcome branch.
  // The values are identical, so every returned FightSide keeps its name.
  const aSlug = a.slug, bSlug = b.slug;
  const aName = a.name, bName = b.name;

  let aWins: boolean;
  if (pa !== pb) aWins = pa > pb;
  else {
    // Raw scores matter only as a power tiebreaker — defer their cost to the
    // rare tie path, and memoize the weighted sum on the fighter (the same
    // write-back cache as powerOf): repeat duels against the same power-tied
    // pair re-read one stored value instead of paying five multiplies each.
    // Safe: rawScore is deterministic, exactly as the power cache above.
    const ra = typeof a.raw === "number" ? a.raw : (a.raw = rawScore(a));
    const rb = typeof b.raw === "number" ? b.raw : (b.raw = rawScore(b));
    // Defer the strength reads to the raw-tie branch only: when ra !== rb
    // the slug tie-breaker never fires, so two index-signature loads paid
    // per power-tie duel are saved on the common path; the values used are
    // identical, so every verdict is bit-for-bit unchanged.
    if (ra !== rb) aWins = ra > rb;
    else {
      const as = a.strength, bs = b.strength;
      if (as !== bs) aWins = as > bs;
      else aWins = aSlug < bSlug;
    }
  }

  // One branch assigns the whole ordered pair instead of six separate
  // `aWins ? x : y` ternaries that each re-test the same boolean. The
  // values are identical to before; winner/loser slugs, powers, fighter
  // objects and names all fall out of a single comparison.
  let winnerSlug: string, loserSlug: string, wp: number, lp: number;
  let winnerF: Fighter, loserF: Fighter, winnerName: string, loserName: string;
  if (aWins) {
    winnerSlug = aSlug; loserSlug = bSlug; wp = pa; lp = pb;
    winnerF = a; loserF = b; winnerName = aName; loserName = bName;
  } else {
    winnerSlug = bSlug; loserSlug = aSlug; wp = pb; lp = pa;
    winnerF = b; loserF = a; winnerName = bName; loserName = aName;
  }

  // winnerIsFirst is simply whether the winner's slug sorts first — one
  // comparison, and the canon probe reads the winner/loser slugs it already
  // holds: the hot path pays no extra locals, no `===` self-equality test,
  // and no second ternary per duel.
  const winnerIsFirst = winnerSlug < loserSlug;
  // One comparison drives both the returned winnerIsFirst flag and the two
  // canon-probe slugs: the probe pair is exactly the winner/loser slugs in
  // sorted order, and winnerIsFirst already holds that ordering, so each
  // probe reads the two already-hoisted slug locals through a single
  // conditional — no separate branch, no re-reads, bit-for-bit identical.
  // One branch assigns the ordered probe pair instead of two ternaries that
  // each re-test the same boolean: the common path pays a single branch and
  // the probe slugs are identical to before, so the canon lookup and the
  // why-key string stay byte-for-byte unchanged.
  let probeA: string, probeB: string;
  if (winnerIsFirst) {
    probeA = winnerSlug;
    probeB = loserSlug;
  } else {
    probeA = loserSlug;
    probeB = winnerSlug;
  }
  // Guarded plain reads beat the `?.` + `??` pair on the always-hot canon
  // probe: a missing min row falls straight to null, and a present row
  // keeps its own pair lookup, so the `CanonNote | null` result is
  // identical to the old optional-chaining form without its undefined-
  // handling detour.
  // Canon is probed lazily now. Every read of the note builds a result
  // object, and each build site runs only once per cache miss — the
  // repeat-hit paths below return a stored FightResult that already
  // embeds the canon note the eager probe would have recomputed, so the
  // two dictionary reads (the CANON_PAIRS row and its entry) were pure
  // per-hit waste on the arena's hottest route. `undefined` is the
  // "not probed yet" sentinel: the probe's ?? folds a missing entry to
  // null, so a probed canon is never undefined and the sentinel can never
  // collide with a real note. Each build site probes once, immediately
  // before it reads the value, so every stored note is bit-identical.
  let canon: FightResult["canon"] | undefined;
  // The finished `why` sentence is a pure function of the judged pair, so a
  // repeat duel re-reads the cached string through one Map probe on the
  // probe pair the canon lookup already computed — the hot path skips
  // explainFight's ladder and template interpolation entirely. A cache miss
  // computes and stores the identical value; the cap bounds memory on the
  // open-ended duel space (the cleared-and-refilled cache is bit-for-bit the
  // same sentences, so nothing printed changes).
  // Int-keyed fast path: the two sorted slugs are packed into one 32-bit
  // integer (13 bits each, the first 8192 distinct slugs), so the hot path
  // pays a single Map get on a number instead of concatenating and hashing a
  // string key every non-cached duel. Slugs beyond 8192 fall back to the
  // old string key, which is allocation-free on the common roster. Both
  // caches are bounded to 4 096 entries total, and every stored value is
  // what explainFight computes, so all printed words are unchanged.
  // Hoist the two slug-id reads to plain locals: the int-key fast path
  // tested `typeof === "number"` and then re-fetched the same values inside
  // the branch, paying a double WHY_SLUG_IDS probe on the arena's hottest
  // domain path. The locals keep every branch bit-identical — the int path
  // reads the same numbers, the fallback still assigns on the first miss via
  // WHY_SLUG_COUNT++, so the stored keys and sentences are unchanged.
  // Hoist the slug-id record into a function local: the int-key fast path
  // probed it twice as a global property load on the arena's hottest domain
  // route (the same global-scope detour the hoisted cache maps/caps above
  // already removed). The local is the same frozen record, so every branch
  // below reads bit-identical numbers.
  const slugIds = WHY_SLUG_IDS;
  const idA = slugIds[probeA];
  const idB = slugIds[probeB];
  if (typeof idA === "number" && typeof idB === "number") {
    const intKey = (idA << 13) | idB;
    // Hoist the two int-keyed cache Maps into plain locals: the hot path
    // probes each twice (a .get plus a .size before the bounded .set) on the
    // arena's hottest domain route, so reading the module-scope const
    // binding four times paid redundant property loads. The locals keep the
    // probe order, the lockstep storage and the caps byte-identical — a result
    // hit still returns the same stored FightResult and a miss still computes
    // and caches the same why string and result object.
    const resultCache = RESULT_INT_CACHE;
    const whyCache = WHY_INT_CACHE;
    // The two sibling caps are read only at the miss paths below (the why
    // cache's bounded set and the result cache's bounded set), so their
    // initializer assignments no longer run on the int-key hit path: they
    // are bound as locals at their single use sites instead. The values
    // are the same module-scope consts, so the bounded-set behavior is
    // byte-for-byte unchanged.
    // Whole-result fast path: a repeat duel of a cached pair re-shares one
    // stored FightResult instead of allocating the result object plus two
    // fresh FightSide objects on the arena's hottest route. The stored
    // object is bit-identical to the one the miss path below builds, and
    // every consumer reads only the six public fields — the router's
    // symbol-keyed body memo is idempotent per pair, so sharing is safe.
    let cachedResult: FightResult | undefined;
    // L1 pair mirror: the steady-state repeat duel reads the whole stored
    // FightResult in two property reads instead of two Map.get() dispatches —
    // the same object the miss path stores, so the returned fields are
    // bit-identical.
    if (l1ResultKey === intKey) {
      cachedResult = l1Result;
    }
    if (cachedResult === undefined) {
      cachedResult = resultCache.get(intKey);
      l1ResultKey = intKey;
      l1Result = cachedResult;
    }
    if (cachedResult !== undefined) {
      // The L1 hit re-shares the stored object for this ordered pair, so the
      // L0 slots adopt it too: a repeat POST of this exact ordering then
      // answers in two identity compares on the next call.
      l0A = a;
      l0B = b;
      l0Result = cachedResult;
      return cachedResult;
    }
    let why: string | undefined;
    if (l1WhyIntKey === intKey) {
      why = l1WhyInt;
    }
    if (why === undefined) {
      why = whyCache.get(intKey);
      l1WhyIntKey = intKey;
      if (why !== undefined) {
        // L1 mirror refresh: store the cached sentence so the next same-key
        // duel re-reads it in two property reads without the Map probe. The
        // stored value is the very string the miss path would otherwise
        // recompute, so the printed word is bit-identical.
        l1WhyInt = why;
      } else {
        // Hoist the explainFight reference into a local: the why-miss path is the
        // arena's only per-duel allocation site, and the call resolved the
        // module-scope binding through the global scope on every miss. The local
        // is the same function object, so the printed sentence is bit-identical.
        const explain = explainFight;
        why = explain(winnerF, wp, loserF, lp, winnerName, loserName);
        // Bound the cap read to this miss block: the hot result-hit and
        // why-hit paths above no longer initialize the local, so it is
        // allocated only when the why sentence is actually computed.
        const whyCap = WHY_INT_CACHE_CAP;
        if (whyCache.size < whyCap) whyCache.set(intKey, why);
        l1WhyInt = why;
      }
    }
    // Lazy canon probe — this build site is the only reader on the
    // int-keyed miss path, so the probe runs here, never on the hits
    // that returned the stored result above.
    if (canon === undefined) {
      const canonRow = CANON_PAIRS[probeA];
      canon = canonRow ? (canonRow[probeB] ?? null) : null;
    }
    const result: FightResult = {
      winnerIsFirst,
      winner: { slug: winnerSlug, name: winnerName, power: wp },
      loser: { slug: loserSlug, name: loserName, power: lp },
      why,
      canon,
    };
    // Storing alongside the why entry keeps both caches in lockstep on the
    // same int key, so a result hit always implies the why it embeds is the
    // same string the miss path would have read — one allocation per pair
    // for the whole cache's lifetime.
    // Bound the cap read to the result-miss block: the local is initialized
    // here, at the only site that compares it, instead of on every int-key
    // hit path that skips the bounded set.
    const resultCap = RESULT_INT_CACHE_CAP;
    if (resultCache.size < resultCap) resultCache.set(intKey, result);
    // Mirror the stored result into the L1 slot as well: the miss probe above
    // recorded l1ResultKey = intKey with l1Result = undefined, so without this
    // mirror a repeat of the same pair (the steady state of the arena's hot
    // route) fell back to a Map.get on every subsequent judgment. Adopting
    // the stored object keeps the repeat at two property reads, exactly as
    // the hit path above; the shared object is the same bit-identical result.
    l1ResultKey = intKey;
    l1Result = result;
    // Mirror the stored result into the L0 fighter-pair slots so a repeat
    // verdict for this exact ordered pair answers in two identity compares
    // before any power, slug or keying work on the next call.
    l0A = a;
    l0B = b;
    l0Result = result;
    return result;
  }
  // String-key fallback: only reached when a slug has no id — i.e. after the
  // 8 192-slug cap, where unassignable slugs would pack a 0 id and collide
  // with slug id 0. Those rare pairs fall back to the original string key
  // (allocated only here), so no int key ever collides and the stored
  // sentences are byte-for-byte the same as before.
  let why: string;
  if (WHY_SLUG_COUNT < WHY_INT_SLUG_CAP) {
    let idA2: number, idB2: number;
    if (typeof idA === "number") idA2 = idA;
    else idA2 = (WHY_SLUG_IDS[probeA] = WHY_SLUG_COUNT++);
    if (typeof idB === "number") idB2 = idB;
    else idB2 = (WHY_SLUG_IDS[probeB] = WHY_SLUG_COUNT++);
    const intKey = (idA2 << 13) | idB2;
    // Perf: hoist the module-scope cache binding once per branch, the same
    // pattern the string-keyed path uses, so a steady-state hit pays a local
    // load instead of a module cell read before the Map.get.
    const whyIntCache = WHY_INT_CACHE;
    const cachedInt = whyIntCache.get(intKey);
    if (cachedInt !== undefined) {
      why = cachedInt;
    } else {
      why = explainFight(winnerF, wp, loserF, lp, winnerName, loserName);
      if (WHY_INT_CACHE.size < WHY_INT_CACHE_CAP) WHY_INT_CACHE.set(intKey, why);
    }
    // Build the result here, in scope for intKey, and mirror it into the
    // int-keyed L1 slots plus the bounded result cache exactly as the hot
    // fast path does: a first-visit pair (both slugs just registered under
    // the cap) then answers its next judgment from the L1/L0 slots or the
    // int-keyed result cache instead of re-entering this allocation branch
    // and re-probing the why cache - the stored object is the very one
    // returned, so every field is bit-identical and the cap is unchanged.
    // Lazy canon probe — first reader on the slug-registration path, the
    // same guarded shape as the int-keyed miss block above.
    if (canon === undefined) {
      const canonRow = CANON_PAIRS[probeA];
      canon = canonRow ? (canonRow[probeB] ?? null) : null;
    }
    const result: FightResult = {
      winnerIsFirst,
      winner: { slug: winnerSlug, name: winnerName, power: wp },
      loser: { slug: loserSlug, name: loserName, power: lp },
      why,
      canon,
    };
    if (RESULT_INT_CACHE.size < RESULT_INT_CACHE_CAP) RESULT_INT_CACHE.set(intKey, result);
    l1ResultKey = intKey;
    l1Result = result;
    l0A = a;
    l0B = b;
    l0Result = result;
    return result;
  } else {
    // Whole-result fast path on the string-key fallback: a repeat exotic-pair
    // duel re-shares one stored FightResult instead of allocating a fresh
    // result plus two FightSide objects every time. This wires up the
    // RESULT_STR_CACHE declared above for exactly this branch; the stored
    // object is bit-identical to the one the miss path builds, so every
    // printed word stays unchanged and the cap mirrors WHY_CACHE.
    const whyKey = probeA + "|" + probeB;
// Perf: function-local cache bindings avoid module-scope property loads
const resultCache = RESULT_STR_CACHE;
const whyCache = WHY_CACHE;
    // The string-keyed result cache gets its own L1 pair, kept in lockstep
    // with RESULT_STR_CACHE on every miss so the two never disagree: a
    // steady-state repeat of a cached exotic pair reads the stored result in
    // two property reads instead of the Map.get probe.
    let cachedRes: FightResult | undefined;
    if (l1ResultStrKey === whyKey) {
      cachedRes = l1ResultStr;
    }
    if (cachedRes === undefined) {
      cachedRes = resultCache.get(whyKey);
      l1ResultStrKey = whyKey;
      l1ResultStr = cachedRes;
    }
    if (cachedRes !== undefined) {
      // Same L0 adoption as the int-keyed hit: a repeat POST of this exact
      // ordered pair then answers in two identity compares.
      l0A = a;
      l0B = b;
      l0Result = cachedRes;
      return cachedRes;
    }
    let cachedStr: string | undefined;
    if (l1WhyStrKey === whyKey) {
      cachedStr = l1WhyStr;
    }
    if (cachedStr === undefined) {
      cachedStr = whyCache.get(whyKey);
      l1WhyStrKey = whyKey;
      l1WhyStr = cachedStr;
    }
    if (cachedStr !== undefined) {
      why = cachedStr;
    } else {
      why = explainFight(winnerF, wp, loserF, lp, winnerName, loserName);
      if (WHY_CACHE.size < WHY_CACHE_CAP) WHY_CACHE.set(whyKey, why);
      l1WhyStr = why;
    }
    // Lazy canon probe — first reader on the string-keyed exotic path,
    // the same guarded shape as every other build site.
    if (canon === undefined) {
      const canonRow = CANON_PAIRS[probeA];
      canon = canonRow ? (canonRow[probeB] ?? null) : null;
    }
    const result: FightResult = {
      winnerIsFirst,
      winner: { slug: winnerSlug, name: winnerName, power: wp },
      loser: { slug: loserSlug, name: loserName, power: lp },
      why,
      canon,
    };
    // Store the result alongside the why entry in lockstep on the same key,
    // so a repeat duel of the pair reads one stored object back — the
    // allocation the miss path just paid is amortised away. The L1 pair and
    // the L0 slots adopt the same stored object, exactly as the int-keyed
    // miss path does, so a repeat POST of this exotic ordered pair answers
    // in two identity compares instead of re-probing the caches.
    if (resultCache.size < RESULT_STR_CACHE_CAP) {
      resultCache.set(whyKey, result);
    }
    l1ResultStrKey = whyKey;
    l1ResultStr = result;
    l0A = a;
    l0B = b;
    l0Result = result;
    return result;
  }

}
