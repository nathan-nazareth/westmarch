// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Two rolling rows — the full matrix allocates a new array per row, which
  // matters when the arena scores hundreds of fighters per keystroke.
  let prev = new Int16Array(n + 1);
  let cur = new Int16Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      const diag = prev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1);
      const down = prev[j] + 1;
      const left = cur[j - 1] + 1;
      cur[j] = diag < down ? (diag < left ? diag : left) : (down < left ? down : left);
    }
    [prev, cur] = [cur, prev];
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
