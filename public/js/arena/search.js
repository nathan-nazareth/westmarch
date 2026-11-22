// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Optimized: pooled arrays, early exits, debounced Levenshtein for long strings
||||||| 883dc17
// Exact > prefix > whole word > substring > Levenshtein similarity.
// Optimized: uses module-level cache to reduce allocations on hot path.
import { clean, normalize, store } from "./core.js";

// The same cut the server makes (QUERY_MAX in src/domain/matcher.ts): the
// scorer is O(length of query) per name, so a pasted paragraph would freeze
// the tab for as long as it takes. 80 is twice the longest name in the book.
const QUERY_MAX = 80;
const clampQuery = (q) => (q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q);

||||||| c6c48c4
// Optimized Levenshtein using two pre-allocated arrays to avoid allocations
||||||| 8f85c97
// Module-scope scratch arrays for Levenshtein (avoids allocations in hot loop)
let levPrev = null, levCur = null;
function getLevArrays(n) {
  if (!levPrev || levPrev.length < n + 1) {
    levPrev = new Array(n + 1);
    levCur = new Array(n + 1);
  }
  return { prev: levPrev, cur: levCur };
}

||||||| c80437b
// Optimized Levenshtein using single array and early exit
||||||| c06022e
// Levenshtein with early exit for very different lengths
||||||| fe9b581
// Pooled arrays for Levenshtein - reused across calls to avoid allocations
let levPrev = null;
let levCur = null;
let levPrevLen = 0;

function ensureLevBuffers(n) {
  if (!levPrev || levPrevLen < n + 1) {
    levPrevLen = n + 1;
    levPrev = new Array(levPrevLen).fill(0);
    levCur = new Array(levPrevLen).fill(0);
  }
}

||||||| c6c48c4
// Pre-allocated arrays for Levenshtein to avoid GC pressure
const LEV_PREV = new Array(64);
const LEV_CUR = new Array(64);

||||||| 883dc17
// Module-level scratch arrays to reduce allocations on repeated calls
let prev = null;
let cur = null;

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const prev = new Array(n + 1);
  const cur = new Array(n + 1);
  for (let i = 0; i <= n; i++) prev[i] = i;
||||||| 8f85c97
||||||| c06022e
  // Early exit: if length difference > 3, similarity can't reach 0.55 threshold
  if (Math.abs(m - n) > 3) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  const { prev, cur } = getLevArrays(Math.max(m, n));
  for (let i = 0; i <= n; i++) prev[i] = i;
||||||| 883dc17
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  // Two rolling rows — the full matrix allocates a new array per row, which
  // matters when the arena scores hundreds of fighters per keystroke.
  let prev = new Int16Array(n + 1);
  let cur = new Int16Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
||||||| c80437b
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  // Ensure a is the shorter string for less memory
  if (m > n) return lev(b, a);
  
  let prev = new Array(n + 1);
  for (let i = 0; i <= n; i++) prev[i] = i;
  
||||||| fe9b581
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  if (!m) return n;
  if (!n) return m;
  
  // Use shorter string for outer loop to minimize allocations
  if (m < n) return lev(b, a);
  
  ensureLevBuffers(n);
  
  // Initialize prev row
  for (let i = 0; i <= n; i++) levPrev[i] = i;
  
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a[i - 1];
||||||| 8f85c97
    const cur = [i];
    cur[0] = i;
||||||| 883dc17
    const cur = [i];
    cur[0] = i;
    const ai = a.charCodeAt(i - 1);
||||||| c80437b
    const cur = [i];
    let cur_i = i;
    let prev_diag = i - 1;
||||||| fe9b581
    const cur = [i];
    levCur[0] = i;
    const ai = a.charCodeAt(i - 1);
    let min;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ai === b[j - 1] ? 0 : 1)
      );
||||||| 883dc17
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      const diag = prev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1);
      const down = prev[j] + 1;
      const left = cur[j - 1] + 1;
      cur[j] = diag < down ? (diag < left ? diag : left) : (down < left ? down : left);
||||||| c80437b
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur_i = Math.min(temp + 1, cur_i + 1, prev_diag + cost);
      prev_diag = temp;
      prev[j] = cur_i;
||||||| fe9b581
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // Use char codes for faster comparison
      min = levPrev[j] + 1;
      const cost = ai === b.charCodeAt(j - 1) ? 0 : 1;
      const val = levCur[j - 1] + 1;
      const diag = levPrev[j - 1] + cost;
      if (val < min) min = val;
      if (diag < min) min = diag;
      levCur[j] = min;
    }
    // Swap arrays by reference
    for (let j = 0; j <= n; j++) prev[j] = cur[j];
||||||| 8f85c97
    prev = cur;
    for (let j = 0; j <= n; j++) prev[j] = cur[j];
||||||| 883dc17
    prev = cur;
    [prev, cur] = [cur, prev];
||||||| c80437b
    prev = cur;
||||||| fe9b581
    prev = cur;
    // Swap arrays
    const tmp = levPrev;
    levPrev = levCur;
    levCur = tmp;
||||||| c6c48c4
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
||||||| 883dc17
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  if (!m) return n;
  if (!n) return m;
  
  // Reuse arrays from module scope instead of allocating new ones each call
  if (!prev || prev.length !== n + 1) prev = new Array(n + 1);
  if (!cur || cur.length !== n + 1) cur = new Array(n + 1);
  
  for (let i = 0; i <= n; i++) prev[i] = i;
  
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    // Swap arrays
    const tmp = prev;
    prev = cur;
  // Use pre-allocated arrays (max token length is small)
  const maxLen = Math.max(m, n) + 1;
  if (maxLen > LEV_PREV.length) {
    LEV_PREV.length = maxLen;
    LEV_CUR.length = maxLen;
||||||| 883dc17
    cur = tmp;
  }
  return levPrev[n];
}

// Pre-clean tokens at build time to avoid repeated cleaning
let cleanedTokensCache = new Map();
function getCleanedTokens(tokens) {
  const key = tokens.join("|");
  let cached = cleanedTokensCache.get(key);
  if (!cached) {
    cached = tokens.map(t => clean(t)).filter(Boolean);
    cleanedTokensCache.set(key, cached);
  }
  return cached;
||||||| c6c48c4
  return prev[n];
  for (let i = 0; i <= n; i++) LEV_PREV[i] = i;
  for (let i = 1; i <= m; i++) {
    LEV_CUR[0] = i;
    const ai = a[i - 1];
    for (let j = 1; j <= n; j++) {
      const cost = ai === b[j - 1] ? 0 : 1;
      const del = LEV_PREV[j] + 1;
      const ins = LEV_CUR[j - 1] + 1;
      const sub = LEV_PREV[j - 1] + cost;
      LEV_CUR[j] = del < ins ? (del < sub ? del : sub) : (ins < sub ? ins : sub);
    }
    // Swap references instead of copying
    const tmp = LEV_PREV;
    LEV_PREV.length = 0;
    LEV_PREV.push(...LEV_CUR);
    LEV_CUR.length = 0;
    LEV_CUR.push(...tmp);
  }
  return LEV_PREV[n];
}

// Cache for cleaned tokens to avoid repeated clean() calls
const cleanCache = new Map();
function getClean(t) {
  let c = cleanCache.get(t);
  if (c === undefined) {
    c = clean(t);
    cleanCache.set(t, c);
  }
  return c;
}

// Pre-computed whole-word token arrays for each character
const wholeWordCache = new Map();
function getWholeWords(tokens) {
  const key = tokens.join("|");
  let ww = wholeWordCache.get(key);
  if (!ww) {
    ww = tokens.map(t => t.split(/[^a-z0-9]+/)).flat();
    wholeWordCache.set(key, ww);
  }
  return ww;
}

function scoreTokens(tokens, qn) {
||||||| c80437b
function scoreTokens(tokens, qn) {
function scoreTokens(tokens, cleanTokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
||||||| 8f85c97
function scoreTokens(tokens, qn) {
  const qc = clean(qn);
||||||| c06022e
function scoreTokens(tokens, qn) {
  const qc = clean(qn);
function scoreTokens(tokens, cleanTokens, tokenWords, qn, qc) {
  if (!qc) return 0;
function scoreTokens(tokens, qc, qcLen) {
||||||| fe9b581
  const ql = qc.length;
  let best = 0;
  const cleanedTokens = getCleanedTokens(tokens);
  // Check whole-word match once, not per token
  const hasWholeWord = tokens.some(t => t.split(/[^a-z0-9]+/).includes(qn));
  for (const tc of cleanedTokens) {
||||||| c80437b
||||||| c80437b
  
  // Fast path: check for exact/prefix/substring matches first (no Levenshtein needed)
  for (const t of tokens) {
||||||| 8f85c97
  for (const t of tokens) {
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const tc = clean(t);
||||||| c06022e
  for (const t of tokens) {
||||||| fe9b581
  for (const t of tokens) {
  
  for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
    const t = tokens[tIdx];
    const tc = clean(t);
  for (let i = 0; i < tokens.length; i++) {
    const tc = cleanTokens[i];
    if (!tc) continue;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const tc = cleanTokens[i];
    if (!tc) continue;
||||||| 8f85c97
    if (!tc) continue;
    const tcLen = tc.length;
    if (!tcLen) continue;
||||||| fe9b581
    const tl = tc.length;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (hasWholeWord) s = 80;
||||||| 8f85c97
    else if (t.split(/[^a-z0-9]+/).includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qcLen >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qcLen, tcLen);
      if (sim >= 0.55) s = Math.round(sim * 60);
||||||| c80437b
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (tokenWords[i] === qn) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      // Only compute Levenshtein for tokens of similar length (early exit in lev)
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    if (tc === qc) return 100;  // Early exit on exact match
    if (tc.startsWith(qc)) { best = Math.max(best, 85); continue; }
    if (tc.includes(qc)) { best = Math.max(best, 70); continue; }
    // Check whole word match without regex for speed
    let wordMatch = false;
    let start = 0;
    while (start < t.length) {
      const end = t.indexOf(qc, start);
      if (end === -1) break;
      const before = end === 0 || !/[a-z0-9]/.test(t[end - 1]);
      const after = end + qc.length === t.length || !/[a-z0-9]/.test(t[end + qc.length]);
      if (before && after) { wordMatch = true; break; }
      start = end + 1;
    }
    if (wordMatch) { best = Math.max(best, 80); continue; }
  }
  
  // Only compute Levenshtein if we didn't find a strong match and query is long enough
  if (best >= 70 || qc.length < 3) return best;
  
||||||| c6c48c4
  const wholeWords = getWholeWords(tokens);
  for (const t of tokens) {
    const tc = getClean(t);
    if (!tc) continue;
    // Quick length-based filter before expensive Levenshtein
    const maxLen = Math.max(qc.length, tc.length);
    const minLen = Math.min(qc.length, tc.length);
    // If length difference is too great, similarity can't reach 0.55
    if (maxLen > 0 && minLen / maxLen < 0.55) continue;
    
    const dist = lev(qc, tc);
    const sim = 1 - dist / maxLen;
    if (sim >= 0.55) {
      const s = Math.round(sim * 60);
      if (s > best) best = s;
||||||| fe9b581
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (wholeWords.includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    
    if (tc === qc) {
      s = 100;
    } else if (tl >= ql && tc.startsWith(qc)) {
      s = 85;
    } else if (t.split(/[^a-z0-9]+/).includes(qn)) {
      s = 80;
    } else if (tc.includes(qc)) {
      s = 70;
    } else if (ql >= 3) {
      // Only compute Levenshtein for longer queries
      const maxLen = Math.max(ql, tl);
      // Quick rejection: if strings are too different in length, skip
      if (Math.abs(ql - tl) <= maxLen * 0.7) {
        const sim = 1 - lev(qc, tc) / maxLen;
        if (sim >= 0.55) s = Math.round(sim * 60);
      }
    }
||||||| fe9b581
    if (s > best) best = s;
    
    if (s > best) best = s;
    // Early exit if we hit perfect score
    if (best >= 100) break;
  }
  return best;
}

// Debounced search to avoid excessive computation on rapid keystrokes
let searchDebounceTimer = null;
let lastSearchQuery = "";
let lastSearchExclude = null;
let lastSearchResults = [];
let searchResolver = null;

// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
||||||| fe9b581
// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
// Pre-computed powers for sorting by power (cached)
let cachedPowerValues = null;

||||||| 883dc17
// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
// Pre-compute normalized query once for better performance with short queries
export function searchRoster(q, excludeSlug) {
  const qn = normalize(clampQuery(q ?? ""));
  if (!qn) return [];
  
  // Return cached results if query hasn't changed
  if (qn === lastSearchQuery && excludeSlug === lastSearchExclude) {
    return lastSearchResults;
  }
  
  const results = store.searchIndex
||||||| 8f85c97
||||||| c06022e
  const qc = clean(qn);
  return store.searchIndex
  const qc = clean(qn);
  if (!qc) return [];
  const qcLen = qc.length;
  const results = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, c.cleanTokens, qn) }))
||||||| 8f85c97
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .map((c) => ({ c, score: scoreTokens(c.tokens, qc, qcLen) }))
||||||| c06022e
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .map((c) => ({ c, score: scoreTokens(c.tokens, c.cleanTokens, c.tokenWords, qn, qc) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
  
  lastSearchQuery = qn;
  lastSearchExclude = excludeSlug;
  lastSearchResults = results;
  return results;
}

// Debounced version for UI input
export function debouncedSearchRoster(q, excludeSlug, delay = 50) {
  return new Promise((resolve) => {
    if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      resolve(searchRoster(q, excludeSlug));
    }, delay);
  });
}

// Clear cache when roster is rebuilt
export function clearSearchCache() {
  cleanedTokensCache.clear();
  lastSearchQuery = "";
  lastSearchExclude = null;
  lastSearchResults = [];
}

||||||| 8f85c97
}
  return results;
}
||||||| fe9b581
  return store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}
  
  const index = store.searchIndex;
  const len = index.length;
  const results = [];
  const exclude = excludeSlug;
  
  for (let i = 0; i < len; i++) {
    const c = index[i];
    if (c.slug !== exclude) {
      const score = scoreTokens(c.tokens, qn);
      if (score > 0) {
        results.push({ c, score });
      }
    }
  }
  
  if (results.length === 0) return [];
  
  // Sort by score desc, then power desc
  results.sort((a, b) => b.score - a.score || b.c.power - a.c.power);
  
  // Return top 8
  return results.slice(0, 8).map((x) => x.c);
}
||||||| c6c48c4
  return store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}
  
  // Reuse a single array for results to avoid allocations
  const results = [];
  for (const c of store.searchIndex) {
    if (c.slug === excludeSlug) continue;
    const score = scoreTokens(c.tokens, qn);
    if (score > 0) results.push({ c, score });
  }
  
  // In-place sort to avoid extra allocations
  results.sort((a, b) => b.score - a.score || b.c.power - a.c.power);
  
  // Return top 8 directly
  return results.slice(0, 8).map(x => x.c);
}
||||||| 883dc17
  return store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}
  
  // Optimized: use a single pass with inline scoring instead of map/filter chains
  const results = [];
  const exclude = excludeSlug;
  
  for (let i = 0; i < store.searchIndex.length; i++) {
    const c = store.searchIndex[i];
    if (c.slug === exclude) continue;
    const score = scoreTokens(c.tokens, qn);
    if (score > 0) {
      results.push({ c, score: score, power: c.power });
    }
  }
  
  // Sort by score (desc), then power (desc)
  results.sort((a, b) => b.score - a.score || b.power - a.power);
  
  // Slice to top 8 results
  const len = Math.min(results.length, 8);
  const out = new Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = results[i].c;
  }
  return out;
}
