// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

// The same cut the server makes (QUERY_MAX in src/domain/matcher.ts): the
// scorer is O(length of query) per name, so a pasted paragraph would freeze
// the tab for as long as it takes. 80 is twice the longest name in the book.
const QUERY_MAX = 80;
const clampQuery = (q) => (q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q);

||||||| c6c48c4
// Optimized Levenshtein using two pre-allocated arrays to avoid allocations
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const prev = new Array(n + 1);
  const cur = new Array(n + 1);
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a[i - 1];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ai === b[j - 1] ? 0 : 1)
      );
    }
    // Swap arrays by reference
    for (let j = 0; j <= n; j++) prev[j] = cur[j];
  }
  return prev[n];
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
}

function scoreTokens(tokens, qn) {
||||||| c80437b
function scoreTokens(tokens, qn) {
function scoreTokens(tokens, cleanTokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  const cleanedTokens = getCleanedTokens(tokens);
  // Check whole-word match once, not per token
  const hasWholeWord = tokens.some(t => t.split(/[^a-z0-9]+/).includes(qn));
  for (const tc of cleanedTokens) {
||||||| c80437b
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc) continue;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const tc = cleanTokens[i];
    if (!tc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (hasWholeWord) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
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
export function searchRoster(q, excludeSlug) {
  const qn = normalize(clampQuery(q ?? ""));
  if (!qn) return [];
  
  // Return cached results if query hasn't changed
  if (qn === lastSearchQuery && excludeSlug === lastSearchExclude) {
    return lastSearchResults;
  }
  
  const results = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, c.cleanTokens, qn) }))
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

