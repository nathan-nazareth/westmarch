// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

// Pre-allocated arrays for Levenshtein to avoid GC pressure
const LEV_PREV = new Array(64);
const LEV_CUR = new Array(64);

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Use pre-allocated arrays (max token length is small)
  const maxLen = Math.max(m, n) + 1;
  if (maxLen > LEV_PREV.length) {
    LEV_PREV.length = maxLen;
    LEV_CUR.length = maxLen;
  }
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
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  const wholeWords = getWholeWords(tokens);
  for (const t of tokens) {
    const tc = getClean(t);
    if (!tc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (wholeWords.includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
  }
  return best;
}

// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
export function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  if (!qn) return [];
  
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