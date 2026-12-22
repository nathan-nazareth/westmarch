// ─── Query helpers shared with the glossary search ─────────────────────────

/** Cut a query to the length the scorer is willing to work on. */
export function clampQuery(q: string): string {
  const QUERY_MAX = 80;
  return q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q;
}

const cleanCache = new Map<string, string>();

// Hoisted module-scope regex: the miss path of /api/search re-cleans the
// same recurring queries across every candidate, and an inline literal would
// allocate a fresh RegExp on each miss. String.replace is lastIndex-insensitive
// for global regexes, so the output is bit-identical.
const CLEAN_RE = /[^a-z0-9]+/g;

/** Clean a string for token comparison: lowercase, remove non-alphanumeric. */
export function cleanCached(s: string): string {
  const cached = cleanCache.get(s);
  if (cached !== undefined) return cached;
  const result = s.replace(CLEAN_RE, "");
  // Cap at 8192 entries with a single FIFO eviction instead of a whole-table
  // clear: /api/search re-cleans the same recurring query across every
  // candidate, so the old clear() wiped those hot memos on the first
  // overflow and forced a recompute pass on every candidate of the next
  // search. Evicting only the oldest entry keeps the recurring queries
  // resident while memory still caps at one map of 8192 strings. A miss
  // never changes cleanCached's output, so this is a pure hot-path win.
  if (cleanCache.size >= 8192) {
    const oldest = cleanCache.keys().next().value;
    if (oldest !== undefined) cleanCache.delete(oldest);
  }
  cleanCache.set(s, result);
  return result;
}

// ─── Fuzzy search scoring — matches public/js/arena/search.js ──────────────

const WORD_SPLIT_RE = /[^a-z0-9]+/;
// Reuse the hoisted CLEAN_RE (identical pattern + /g flag) instead of a fresh
// inline global RegExp on every call: with the /g flag, String.prototype
// replace always starts at 0 and ignores lastIndex, so sharing the module-
// scope regex is bit-identical to the inline literal. getTokens maps over
// clean once per candidate, so this removes a per-token RegExp allocation on
// the /api/search hot path (matching the CLEAN_RE hoist cleanCached already uses).
const clean = (s: string) => s.replace(CLEAN_RE, "");

// Hoist Math.min to a module-scope local: the lev inner loop is the hottest
// code in the search hot path (one call per candidate token per fuzzy
// branch), and re-reading Math.min off the global object three times per
// cell costs a global-scope dispatch the weighted-sum hot path in combat.ts
// already avoids. The local is bit-identical, so every distance and fuzzy
// verdict is unchanged.
const min = Math.min;
// Same treatment for scoreTokens' fuzzy branch: Math.max / Math.abs /
// Math.round are re-read off the global object on every candidate-token cell
// of every /api/search; the module-scope locals are bit-identical, so every
// distance, score and verdict is unchanged.
const abs = Math.abs;
const max = Math.max;
const round = Math.round;
let levPrev: Int32Array = new Int32Array(64);
let levCur: Int32Array = new Int32Array(64);
// One shared grow-only buffer for b's code points: lev is not reentrant
// (it swaps the module-scope levPrev/levCur scratch), so a single shared
// array costs nothing on the common path — the hot search loop pays no
// Int32Array allocation per call. The pre-pass writes the identical cells,
// so every distance (and every fuzzy verdict) stays bit-for-bit unchanged.
let bCharsBuf: Int32Array = new Int32Array(64);

// Band-bounded distance for the fuzzy branch only: levWithin returns the
// EXACT Levenshtein distance when it is at most `bound`, and some value
// strictly greater than `bound` when it is not. The early bail is sound
// because a DP row's minimum never decreases - the diag step carries
// prev[j-1] forward and up+1 / left+1 only add - so once a row's minimum
// passes `bound` the answer cell, which lives in a later row, cannot be at
// or under `bound` either, and the scan stops without finishing the matrix.
// scoreMatchClean passes maxLen * 0.45 + 1: every distance that could still
// pass its `sim >= 0.55` verdict (d <= maxLen * 0.45) is strictly below the
// bound and comes back exact, while a bail means d > maxLen * 0.45 + 1, so
// sim < 0.55 and the score stays 0 - the same score the full scan produced.
// lev() is untouched and keeps serving its exact-distance callers; this
// copy of the DP mirrors lev's strip + scratch buffers + rolled locals and
// is not reentrant for the same reason lev is not (shared module scratch).
function levWithin(a: string, b: string, bound: number): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const minLen = m < n ? m : n;
  let lo = 0;
  while (lo < minLen && a.charCodeAt(lo) === b.charCodeAt(lo)) lo++;
  let endA = m;
  let endB = n;
  while (endA > lo && endB > lo && a.charCodeAt(endA - 1) === b.charCodeAt(endB - 1)) {
    endA--;
    endB--;
  }
  const mm = endA - lo;
  const nn = endB - lo;
  if (!mm) return nn;
  if (!nn) return mm;
  if (levPrev.length < nn + 1) {
    const size = Math.max(nn + 2, 64);
    levPrev = new Int32Array(size);
    levCur = new Int32Array(size);
  }
  if (bCharsBuf.length < nn) bCharsBuf = new Int32Array(Math.max(nn + 1, 64));
  let prev = levPrev;
  let cur = levCur;
  const bChars = bCharsBuf;
  for (let j = 0; j < nn; j++) bChars[j] = b.charCodeAt(lo + j);
  for (let i = 0; i <= nn; i++) prev[i] = i;
  for (let i = 1; i <= mm; i++) {
    cur[0] = i;
    let rowMin = i;
    const ai = a.charCodeAt(lo + i - 1);
    let diag = prev[0];
    let left = i;
    for (let j = 1; j <= nn; j++) {
      const up = prev[j];
      const v = min(diag + (ai === bChars[j - 1] ? 0 : 1), up + 1, left + 1);
      if (v < rowMin) rowMin = v;
      cur[j] = v;
      diag = up;
      left = v;
    }
    if (rowMin > bound) return rowMin;
    const t = prev;
    prev = cur;
    cur = t;
  }
  return prev[nn];
}

export function lev(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  // Strip the shared prefix and suffix before building the matrix: the
  // Levenshtein distance is invariant under removing a common prefix and a
  // common suffix, so the DP then spans only the differing middle. Fuzzy
  // search tokens share long runs at both ends ("morgoth" / "morgul",
  // "gandalf" / "gandalf-the-grey"), and the strip is plain integer compares
  // over the code units — no substring is allocated, so a pair that shares
  // nothing pays two compares and the full matrix as before. Every distance,
  // and therefore every fuzzy verdict, is bit-for-bit unchanged.
  const minLen = m < n ? m : n;
  let lo = 0;
  while (lo < minLen && a.charCodeAt(lo) === b.charCodeAt(lo)) lo++;
  let endA = m;
  let endB = n;
  while (endA > lo && endB > lo && a.charCodeAt(endA - 1) === b.charCodeAt(endB - 1)) {
    endA--;
    endB--;
  }
  const mm = endA - lo;
  const nn = endB - lo;
  if (!mm) return nn;
  if (!nn) return mm;
  // levPrev and levCur are sized together — the initial 64-cell allocation and
  // the grow path below build both buffers from the same size — and they are
  // only ever swapped with each other, so their lengths stay equal for the
  // module's lifetime. The hot lev call therefore pays one bounds test
  // instead of the redundant pair it used to run on every candidate-token
  // fuzzy cell of a /api/search; the grow branch is bit-identical.
  if (levPrev.length < nn + 1) {
    const size = Math.max(nn + 2, 64);
    levPrev = new Int32Array(size);
    levCur = new Int32Array(size);
  }
  if (bCharsBuf.length < nn) bCharsBuf = new Int32Array(Math.max(nn + 1, 64));
  let prev = levPrev;
  let cur = levCur;
  // Hoist b's code points into one flat array: the old inner loop re-ran
  // b.charCodeAt(j - 1) m×n times, re-decoding the same byte on every row —
  // a single n-length pre-pass turns the cell test into a plain Int32Array
  // read. The distance is bit-for-bit identical, so fuzzy verdicts don't move.
  const bChars = bCharsBuf;
  for (let j = 0; j < nn; j++) bChars[j] = b.charCodeAt(lo + j);
  for (let i = 0; i <= nn; i++) prev[i] = i;
  for (let i = 1; i <= mm; i++) {
    cur[0] = i;
    const ai = a.charCodeAt(lo + i - 1);
    // Roll the two neighbour cells the inner loop re-reads into locals: `diag`
    // carries prev[j - 1] and `left` carries cur[j - 1] across the row, so a
    // cell pays one prev read and one bChars read instead of three typed-array
    // loads on top of the write. Every candidate is the same integer the old
    // expression produced (up, diag, left are exactly prev[j], prev[j - 1],
    // cur[j - 1] at that cell), so every distance — and every fuzzy verdict —
    // stays bit-for-bit identical. lev is the hottest code in the search path:
    // one call per candidate token per fuzzy branch of a 284-fighter scan.
    // The row spans only the stripped middle: nn columns, not b's full n.
    // Columns past nn read stale cells from the shared buffers (undefined
    // outside them, so NaN cells) and could never feed column nn — the
    // distance lives at prev[nn] and the DP only carries left-to-right — so
    // those iterations were pure waste on every row, and they were most of
    // the work exactly when a token shared a long suffix. Every distance,
    // and every fuzzy verdict, is bit-for-bit unchanged.
    let diag = prev[0];
    let left = i;
    for (let j = 1; j <= nn; j++) {
      const up = prev[j];
      const v = min(diag + (ai === bChars[j - 1] ? 0 : 1), up + 1, left + 1);
      cur[j] = v;
      diag = up;
      left = v;
    }
    const t = prev;
    prev = cur;
    cur = t;
  }
  levPrev = prev;
  levCur = cur;
  return prev[nn];
}

interface TokenCache {
  ctokens: string[];
  cwords: string[][];
}

const tokenCache = new WeakMap<object, TokenCache>();

function getTokens(c: { name_norm?: string; aliases_norm?: string; name?: string; aliases?: string }): TokenCache {
  let cached = tokenCache.get(c);
  if (cached) return cached;
  const nameNorm = c.name_norm ?? String(c.name ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const aliasesNorm = c.aliases_norm ?? String(c.aliases ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const raw = [nameNorm, ...aliasesNorm.split(",")]
    .map((t) => t.trim())
    .filter(Boolean);
  cached = {
    ctokens: raw.map(clean),
    cwords: raw.map((t) => t.split(WORD_SPLIT_RE)),
  };
  tokenCache.set(c, cached);
  return cached;
}

// The search hot path scores every roster candidate against the SAME
// normalized query (284 calls per /api/search), so route the query through
// the shared clean cache ONCE per search, not once per candidate: the
// previous per-candidate cleanCached() call re-hit the same Map entry 284
// times for one immutable input. Output is identical — cleanCached and
// clean apply the same substitution — but the hot loop now pays no Map
// lookup and no helper call per candidate.
export function scoreMatch(
  c: { name_norm?: string; aliases_norm?: string; name?: string; aliases?: string },
  qn: string,
): number {
  const qc = cleanCached(qn);
  if (!qc) return 0;
  return scoreMatchClean(c, qn, qc);
}

// The /api/search hot path scores every roster candidate (284 calls per
// request) against the SAME normalized query, so the search loop cleans the
// query ONCE and passes it through: scoreMatchClean pays no Map lookup and no
// helper call per candidate - the previous body re-ran cleanCached(qn) 284
// times for one immutable input (283 of them hitting the same cache entry
// and the empty-query early-out). The body is the original one minus the
// clean step, so every score and verdict stays bit-identical.
export function scoreMatchClean(
  c: { name_norm?: string; aliases_norm?: string; name?: string; aliases?: string },
  qn: string,
  qc: string,
): number {
  const { ctokens, cwords } = getTokens(c);
  // Hoist the token arrays and the loop bound to locals: the arena search
  // re-reads `ctokens.length` (an array property load) on every iteration and
  // re-loads the `ctokens`/`cwords` identifier on each index. getTokens
  // caches the exact same array objects in a WeakMap and never mutates them
  // during the call, so plain locals are bit-identical - the 284-candidate
  // scan drops those repeated property loads off the inner loop while every
  // distance, score and verdict stays unchanged.
  const ct = ctokens;
  const cw = cwords;
  const ctLen = ct.length;
  // qc is fixed for the whole call, so read its length once: the fuzzy
  // branch below consulted qc.length up to four times per token (two
  // threshold tests plus the max/abs pair). A string's length is
  // immutable, so the hoisted local is bit-identical and the arena's
  // 284-candidate search scan drops those repeated property reads off the
  // inner loop - every distance, score and verdict stays unchanged.
  const qcLen = qc.length;
  let best = 0;
  for (let i = 0; i < ctLen; i++) {
    const tc = ct[i];
    if (!tc) continue;
    if (tc === qc) return 100;
    // Skip checks whose maximum possible score cannot beat `best`: once a
    // candidate matches as a prefix (85), word (80), substring (70) or max
    // fuzzy match (60), remaining aliases only need to test for a strictly
    // higher tier (exact 100 is always checked first).
    if (best >= 85) continue;
    if (tc.startsWith(qc)) {
      best = 85;
    } else if (best < 80) {
      if (cw[i].includes(qn)) {
        best = 80;
      } else if (best < 70) {
        if (qcLen >= 2 && tc.length >= qcLen && tc.includes(qc)) {
          best = 70;
        } else if (best < 60 && qcLen >= 3) {
          // Hoist tc.length to a local: the fuzzy branch read it twice (max and
          // the abs-difference test), and a string's length is immutable, so one
          // read is bit-identical and drops two property loads off the arena's
          // 284-candidate scan. Every distance and verdict is unchanged.
          const tcLen = tc.length;
          const maxLen = max(qcLen, tcLen);
          if (abs(qcLen - tcLen) <= maxLen * 0.45) {
            // Band-bounded scan: only a distance at or under 0.45 * maxLen can
            // pass the verdict below, and levWithin returns those exactly (its
            // bound adds one unit of slack), so a bail's greater distance makes
            // sim < 0.55 and the score stays 0 - the score the full lev() scan
            // produced for the same pair. The arena's 284-candidate scan now
            // abandons a hopeless pair after ~0.45 * maxLen rows instead of
            // walking the whole matrix.
            const sim = 1 - levWithin(qc, tc, maxLen * 0.45 + 1) / maxLen;
            if (sim >= 0.55) {
              const s = round(sim * 60);
              if (s > best) best = s;
            }
          }
        }
      }
    }
  }

  return best;
}
