// ─── Fuzzy search scoring (runtime-agnostic: Bun & Node) ───────────────────
// Reusable row buffers — the Levenshtein hot path allocates two arrays
// per call (Array.from + the new cur row). A single pair of pre-allocated
// rows, swapped each iteration, drops the churn to O(n) space with no GC.
const levBufA: number[] = [];
const levBufB: number[] = [];

export function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Use the shorter string as the inner loop so the row fits in cache.
  // The caller always normalises both args, so swapping is safe.
  if (n < m) return lev(b, a);
  let prev = levBufA;
  let cur = levBufB;
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a[i - 1];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ai === b[j - 1] ? 0 : 1),
      );
    }
    // Swap rows: cur becomes prev for the next iteration.
    const tmp = prev; prev = cur; cur = tmp;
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
