// ─── Fuzzy search scoring (runtime-agnostic: Bun & Node) ───────────────────
//
// Every query that arrives here is a reader's typing, and a reader is not the
// only one who types: /api/search?q=… is open to anyone, and the cost of
// scoring a query grows with its length — `lev` is O(len(query) × len(name)),
// run once per token per fighter. An 8 KB `q` therefore costs ~6 s of CPU for
// a single request, which on a Worker is an instant 1102 and on the dev server
// a wedged event loop. A query longer than anything on the page can match is
// not a search, so it is cut to QUERY_MAX before any work is done.
//
// QUERY_MAX is deliberately generous: the longest indexed phrase in the whole
// book ("Mountain-troll of Gorgoroth" as a place alias) is 43 characters.
export const QUERY_MAX = 80;

/** Cut a query to the length the scorer is willing to work on. */
export function clampQuery(q: string): string {
  return q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q;
}

||||||| c6c48c4
// Scratch arrays for Levenshtein - reused across calls to avoid allocation
const LEV_SCRATCH: number[][] = [];

||||||| e2331f5
// Reusable row buffers — the Levenshtein hot path allocates two arrays
// per call (Array.from + the new cur row). A single pair of pre-allocated
// rows, swapped each iteration, drops the churn to O(n) space with no GC.
const levBufA: number[] = [];
const levBufB: number[] = [];

export function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;

  // Reuse scratch arrays (max 2 for prev/cur)
  let prev = LEV_SCRATCH[0];
  let cur = LEV_SCRATCH[1];
  if (!prev || prev.length < n + 1) {
    prev = Array.from({ length: n + 1 }, (_, i) => i);
    cur = Array(n + 1);
    LEV_SCRATCH[0] = prev;
    LEV_SCRATCH[1] = cur;
  } else {
    // Reset prev array
    for (let i = 0; i <= n; i++) prev[i] = i;
  }

||||||| 883dc17
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  // Two rolling rows — the full matrix allocates a new array per row, which
  // matters when the glossary scores hundreds of names per keystroke.
  let prev = new Int16Array(n + 1);
  let cur = new Int16Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
||||||| e2331f5
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  // Use the shorter string as the inner loop so the row fits in cache.
  // The caller always normalises both args, so swapping is safe.
  if (n < m) return lev(b, a);
  let prev = levBufA;
  let cur = levBufB;
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a[i - 1];
||||||| 883dc17
    const cur = [i];
    cur[0] = i;
    const ai = a.charCodeAt(i - 1);
||||||| e2331f5
    const cur = [i];
    cur[0] = i;
    const ai = a[i - 1];
    for (let j = 1; j <= n; j++) {
      const cost = ai === b[j - 1] ? 0 : 1;
      const del = prev[j] + 1;
      const ins = cur[j - 1] + 1;
      const sub = prev[j - 1] + cost;
      cur[j] = del < ins ? (del < sub ? del : sub) : (ins < sub ? ins : sub);
||||||| 883dc17
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      const diag = prev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1);
      const down = prev[j] + 1;
      const left = cur[j - 1] + 1;
      cur[j] = diag < down ? (diag < left ? diag : left) : (down < left ? down : left);
||||||| e2331f5
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ai === b[j - 1] ? 0 : 1),
      );
    }
    // Swap prev and cur
    [prev, cur] = [cur, prev];
    LEV_SCRATCH[0] = prev;
    LEV_SCRATCH[1] = cur;
||||||| 883dc17
    prev = cur;
    [prev, cur] = [cur, prev];
||||||| e2331f5
    prev = cur;
    // Swap rows: cur becomes prev for the next iteration.
    const tmp = prev; prev = cur; cur = tmp;
  }
  return prev[n];
}

// Exact > prefix > whole word > substring > Levenshtein similarity.
// Pre-computed maps for O(1) exact and fast prefix lookups
let exactMap: Map<string, { name_norm: string; slug: string; aliases_norm: string; power: number }> | null = null;
let prefixMap: Map<string, { name_norm: string; slug: string; aliases_norm: string; power: number }[]> | null = null;

export function buildSearchIndex(entries: { name_norm: string; slug: string; aliases_norm: string; power: number }[]): void {
  exactMap = new Map();
  prefixMap = new Map();

  for (const c of entries) {
    // Exact match map (normalized name)
    exactMap.set(c.name_norm, c);

    // Prefix map - only up to 4 chars for name, 3 for aliases (faster, less memory)
    // Most queries are 3+ chars anyway
    const tokens = [c.name_norm, ...(c.aliases_norm || "").split(",")]
      .map((t) => t.trim()).filter(Boolean);

    // Track which prefixes we've already added this character to
    const addedPrefixes = new Set<string>();

    for (const token of tokens) {
      const cleanToken = token.replace(/[^a-z0-9]+/g, "");
      const maxPrefixLen = token === c.name_norm ? 4 : 3;
      for (let len = 1; len <= Math.min(maxPrefixLen, cleanToken.length); len++) {
        const prefix = cleanToken.slice(0, len);
        if (addedPrefixes.has(prefix)) continue;
        addedPrefixes.add(prefix);
        const arr = prefixMap.get(prefix);
        if (arr) arr.push(c);
        else prefixMap.set(prefix, [c]);
      }
    }
  }

  // Pre-sort all prefix arrays by power descending (done once)
  for (const arr of prefixMap.values()) {
    arr.sort((a, b) => b.power - a.power);
  }
}

// Exact > prefix > whole word > substring > Levenshtein similarity.
export function scoreMatch(c: { name_norm: string; aliases_norm: string }, qn: string): number {
  const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
  qn = clampQuery(qn);
  const qc = clean(qn);
  const tokens = [c.name_norm, ...(c.aliases_norm || "").split(",")]
    .map((t) => t.trim()).filter(Boolean);
  let best = 0;
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc || !qc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (t.split(/[^a-z0-9]+/).includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
  }
  return best;
}

// Fast search using pre-built index - returns top N candidates for exact/prefix matches
export function fastSearchCandidates(qn: string, limit = 50): { name_norm: string; slug: string; aliases_norm: string; power: number }[] {
  if (!prefixMap || !exactMap) return [];

  const qc = qn.replace(/[^a-z0-9]+/g, "");
  if (!qc) return [];

  // Exact match first
  const exact = exactMap.get(qc);
  if (exact) return [{ name_norm: exact.name_norm, slug: exact.slug, aliases_norm: exact.aliases_norm, power: exact.power }];

  // Prefix matches (for queries up to 4 chars)
  if (qc.length <= 4) {
    const candidates = prefixMap.get(qc);
    if (candidates && candidates.length) {
      return candidates.slice(0, limit);
    }
  }

  // For longer queries, check if any prefix matches
  for (let len = 4; len >= 1; len--) {
    const prefix = qc.slice(0, len);
    const candidates = prefixMap.get(prefix);
    if (candidates && candidates.length) {
      return candidates.slice(0, limit);
    }
  }

  return [];
}