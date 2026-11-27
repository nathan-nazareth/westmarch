// ─── Fuzzy search scoring (runtime-agnostic: Bun & Node) ───────────────────
// Performance optimized: pre-allocated scratch arrays, cached regex, fast-path exits

/** Cut a query to the length the scorer is willing to work on. */
export function clampQuery(q: string): string {
  const QUERY_MAX = 80;
  return q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q;
}

/** Pre-allocated scratch arrays for Levenshtein distance computation.
 * Using module-level arrays avoids per-call allocations in hot search paths.
 * Note: This is single-threaded usage, so sharing is safe.
 */
let levPrev: Int32Array | null = null;
let levCur: Int32Array | null = null;

/** Clean a string for token comparison: lowercase, remove non-alphanumeric.
 * Uses a Map cache to avoid repeated regex compilation for the same input.
 */
const cleanCache = new Map<string, string>();
const CLEAN_CACHE_SIZE = 1000;

export function cleanCached(s: string): string {
  const cached = cleanCache.get(s);
  if (cached !== undefined) return cached;

  const result = s.replace(/[^a-z0-9]+/g, "");
  
  // Cache management: when full, clear oldest entries (simple LRU approximation)
  if (cleanCache.size >= CLEAN_CACHE_SIZE) {
    cleanCache.clear();
  }
  cleanCache.set(s, result);
  return result;
}

export function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;

  // Allocate scratch arrays if needed (only grows, never shrinks)
  if (!levPrev || levPrev.length < n + 1) {
    levPrev = new Int32Array(n + 2);
    levCur = new Int32Array(n + 2);
  }

  // Initialize first row
  for (let i = 0; i <= n; i++) {
    levPrev![i] = i;
  }

  for (let i = 1; i <= m; i++) {
    levCur![0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      levCur![j] = Math.min(
        levPrev![j] + 1,      // deletion
        levCur![j - 1] + 1,   // insertion
        levPrev![j - 1] + cost // substitution
      );
    }
    // Swap pointers instead of copying
    [levPrev, levCur] = [levCur, levPrev];
  }
  return levPrev![n];
}

// Search rows are stable snapshots in the Bun router. Cache tokenization on
// the row identity so each keystroke reuses the split name and aliases instead
// of allocating and splitting them again for every fighter.
type MatchCandidate = { name_norm: string; aliases_norm: string };
type CandidateToken = { normalized: string; words: readonly string[] };
const candidateTokenCache = new WeakMap<MatchCandidate, readonly CandidateToken[]>();

function candidateTokens(c: MatchCandidate): readonly CandidateToken[] {
  const cached = candidateTokenCache.get(c);
  if (cached) return cached;

  const tokens = [c.name_norm, ...(c.aliases_norm || "").split(",")]
    .map((t) => t.trim()).filter(Boolean)
    .map((t) => ({
      normalized: cleanCached(t),
      words: t.split(/[^a-z0-9]+/),
    }));
  candidateTokenCache.set(c, tokens);
  return tokens;
}

// Exact > prefix > whole word > substring > Levenshtein similarity.
export function scoreMatch(c: MatchCandidate, qn: string): number {
  // Fast path: empty query
  if (!qn) return 0;

  const qc = cleanCached(qn);
  if (!qc) return 0;

  const tokens = candidateTokens(c);

  let best = 0;
  for (const token of tokens) {
    const tc = token.normalized;
    if (!tc) continue;

    let s = 0;
    // Fast paths before expensive fuzzy matching
    if (tc === qc) {
      s = 100;
    } else if (tc.startsWith(qc)) {
      s = 85;
    } else if (token.words.includes(qn)) {
      s = 80;
    } else if (tc.includes(qc)) {
      s = 70;
    } else if (qc.length >= 3) {
      // Only compute Levenshtein for reasonably long queries
      const maxLen = Math.max(qc.length, tc.length);
      // The length difference is a lower bound on edit distance. Skip
      // candidates that cannot reach the fuzzy-match threshold.
      if (Math.abs(qc.length - tc.length) > maxLen * 0.45) continue;
      const distance = lev(qc, tc);
      const sim = 1 - distance / maxLen;
      if (sim >= 0.55) {
        s = Math.round(sim * 60);
      }
    }

    if (s > best) best = s;
    // Early exit if we hit perfect score
    if (best === 100) break;
  }
  return best;
}