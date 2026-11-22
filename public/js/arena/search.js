// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Optimized: pooled arrays, early exits, debounced Levenshtein for long strings
import { clean, normalize, store } from "./core.js";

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

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  
  // Use shorter string for outer loop to minimize allocations
  if (m < n) return lev(b, a);
  
  ensureLevBuffers(n);
  
  // Initialize prev row
  for (let i = 0; i <= n; i++) levPrev[i] = i;
  
  for (let i = 1; i <= m; i++) {
    levCur[0] = i;
    const ai = a.charCodeAt(i - 1);
    let min;
    for (let j = 1; j <= n; j++) {
      // Use char codes for faster comparison
      min = levPrev[j] + 1;
      const cost = ai === b.charCodeAt(j - 1) ? 0 : 1;
      const val = levCur[j - 1] + 1;
      const diag = levPrev[j - 1] + cost;
      if (val < min) min = val;
      if (diag < min) min = diag;
      levCur[j] = min;
    }
    // Swap arrays
    const tmp = levPrev;
    levPrev = levCur;
    levCur = tmp;
  }
  return levPrev[n];
}

function scoreTokens(tokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  const ql = qc.length;
  let best = 0;
  
  for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
    const t = tokens[tIdx];
    const tc = clean(t);
    if (!tc) continue;
    const tl = tc.length;
    let s = 0;
    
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
    
    if (s > best) best = s;
    // Early exit if we hit perfect score
    if (best >= 100) break;
  }
  return best;
}

// Pre-computed powers for sorting by power (cached)
let cachedPowerValues = null;

export function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  if (!qn) return [];
  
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