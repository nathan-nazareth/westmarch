// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

// Levenshtein with early exit for very different lengths
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Early exit: if length difference > 3, similarity can't reach 0.55 threshold
  if (Math.abs(m - n) > 3) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function scoreTokens(tokens, cleanTokens, tokenWords, qn, qc) {
  if (!qc) return 0;
  let best = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tc = cleanTokens[i];
    if (!tc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (tokenWords[i] === qn) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      // Only compute Levenshtein for tokens of similar length (early exit in lev)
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
  const qc = clean(qn);
  return store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, c.cleanTokens, c.tokenWords, qn, qc) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}
