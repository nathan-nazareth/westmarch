// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

// Optimized Levenshtein using single array and early exit
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Ensure a is the shorter string for less memory
  if (m > n) return lev(b, a);
  
  let prev = new Array(n + 1);
  for (let i = 0; i <= n; i++) prev[i] = i;
  
  for (let i = 1; i <= m; i++) {
    let cur_i = i;
    let prev_diag = i - 1;
    for (let j = 1; j <= n; j++) {
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur_i = Math.min(temp + 1, cur_i + 1, prev_diag + cost);
      prev_diag = temp;
      prev[j] = cur_i;
    }
  }
  return prev[n];
}

function scoreTokens(tokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  
  // Fast path: check for exact/prefix/substring matches first (no Levenshtein needed)
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc) continue;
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
  
  for (const t of tokens) {
    const tc = clean(t);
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
    }
  }
  return best;
}

// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
export function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  if (!qn) return [];
  return store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}
