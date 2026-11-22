// ─── Fuzzy search scoring (runtime-agnostic: Bun & Node) ───────────────────

/** Cut a query to the length the scorer is willing to work on. */
export function clampQuery(q: string): string {
  const QUERY_MAX = 80;
  return q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q;
}

export function lev(a: string, b: string): number {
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

// Exact > prefix > whole word > substring > Levenshtein similarity.
export function scoreMatch(c: { name_norm: string; aliases_norm: string }, qn: string): number {
  const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
  const qc = clean(qn);
  const tokens = [c.name_norm, ...(c.aliases_norm || "").split(",")]
    .map((t) => t.trim()).filter(Boolean);
  let best = 0;
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc || !qc) continue;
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
