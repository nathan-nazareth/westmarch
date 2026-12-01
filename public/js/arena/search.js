// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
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

function scoreTokens(tokens, ctokens, qn, query = qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const tc = ctokens[i];
    if (!tc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (t.split(/[^a-z0-9]+/).includes(qn)) s = 80;
    else if (qc.length >= 2 && tc.includes(qc)) s = 70;
    // A lone letter is too loose for substring tier: "g" would otherwise
    // match half the roster at 70 and drown out the exact/prefix hits.
    // Single-letter queries still rank by exact/prefix/whole-word, and the
    // near-miss fallback below keeps the box from ever reading blank.
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
  }

  // A multi-word query may draw from the name and one of its aliases.
  // Score each word independently, then keep the strongest signal.
  const words = String(query).split(/\s+/).map(clean).filter(Boolean);
  if (words.length > 1) {
    const scores = words.map((word) => scoreTokens(tokens, ctokens, word));
    if (scores.every((score) => score > 0)) {
      const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      best = Math.max(best, Math.round(average));
    } else {
      // Fall back to the strongest word so a partial multi-word query
      // (e.g. "sauron m") still shows candidates instead of nothing.
      best = Math.max(best, ...scores);
    }
  }
  return best;
}

// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
export function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  // The search box is usable before the roster fetch lands: guard against a
  // not-yet-loaded store so typing early never throws and blanks the page.
  if (!store.searchIndex) return [];
  if (!qn) {
    // Empty query: browse the full roster (strongest first) instead of a blank list.
    return store.searchIndex
      .filter((c) => c.slug !== excludeSlug)
      .sort((a, b) => b.power - a.power || a.name.localeCompare(b.name))
      .slice(0, 20);
  }
  const hits = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, c.ctokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power || a.c.name.localeCompare(b.c.name))
    .slice(0, 20)
    .map((x) => x.c);
  if (hits.length) return hits;
  // No match: surface near-miss candidates (stray typos) so the box never
  // reads blank. A query with no plausible near miss (e.g. pure gibberish)
  // falls back to the closest few names rather than showing far-off ones.
  const candidates = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => { const ts = c.ctokens.filter(Boolean); return { c, d: ts.length ? Math.min(...ts.map((t) => lev(t, qn))) : qn.length }; });
  const cap = qn.length >= 5 ? Math.max(3, Math.round(qn.length * 0.5)) : 2;
  const near = candidates
    .filter((x) => x.d <= cap)
    .sort((a, b) => a.d - b.d || b.c.power - a.c.power)
    .slice(0, 10);
  const picked = near.length
    ? near
    : candidates.sort((a, b) => a.d - b.d || b.c.power - a.c.power).slice(0, 10);
  return picked.map((x) => x.c);
}
