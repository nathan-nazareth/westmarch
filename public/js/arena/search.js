// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

// Module-scope scratch arrays for Levenshtein (avoids allocations in hot loop)
let levPrev = null, levCur = null;
function getLevArrays(n) {
  if (!levPrev || levPrev.length < n + 1) {
    levPrev = new Array(n + 1);
    levCur = new Array(n + 1);
  }
  return { prev: levPrev, cur: levCur };
}

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  const { prev, cur } = getLevArrays(Math.max(m, n));
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    for (let j = 0; j <= n; j++) prev[j] = cur[j];
  }
  return prev[n];
}

function scoreTokens(tokens, qc, qcLen) {
  let best = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const tc = clean(t);
    const tcLen = tc.length;
    if (!tcLen) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (tc.includes(qc)) s = 70;
    else if (qcLen >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qcLen, tcLen);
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
  if (!qc) return [];
  const qcLen = qc.length;
  const results = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qc, qcLen) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
  return results;
}