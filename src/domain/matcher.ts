// ─── Fuzzy search scoring (runtime-agnostic: Bun & Node) ───────────────────
export function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Two rolling rows — the full matrix allocates a new array per row, which
  // matters when the glossary scores hundreds of names per keystroke.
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
