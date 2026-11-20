// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Optimized: uses module-level cache to reduce allocations on hot path.
import { clean, normalize, store } from "./core.js";

// Module-level scratch arrays to reduce allocations on repeated calls
let prev = null;
let cur = null;

function lev(a, b) {
  const m = a.length, n = b.length;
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
    cur = tmp;
  }
  return prev[n];
}

function scoreTokens(tokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc) continue;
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

// Pre-compute normalized query once for better performance with short queries
export function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  if (!qn) return [];
  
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