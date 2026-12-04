// ─── Query helpers shared with the glossary search ─────────────────────────

/** Cut a query to the length the scorer is willing to work on. */
export function clampQuery(q: string): string {
  const QUERY_MAX = 80;
  return q.length > QUERY_MAX ? q.slice(0, QUERY_MAX) : q;
}

const cleanCache = new Map<string, string>();

/** Clean a string for token comparison: lowercase, remove non-alphanumeric. */
export function cleanCached(s: string): string {
  const cached = cleanCache.get(s);
  if (cached !== undefined) return cached;
  const result = s.replace(/[^a-z0-9]+/g, "");
  if (cleanCache.size >= 1000) cleanCache.clear();
  cleanCache.set(s, result);
  return result;
}

/** Levenshtein distance for the typo-tolerant alias search. */
export function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = new Array(n + 1);
  let cur = new Array(n + 1);
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
// ─── Fuzzy search scoring — matches public/js/arena/search.js ──────────────

const WORD_SPLIT_RE = /[^a-z0-9]+/;
const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");

let levPrev: Int32Array = new Int32Array(64);
let levCur: Int32Array = new Int32Array(64);

function lev(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  if (levPrev.length < n + 1 || levCur.length < n + 1) {
    const size = Math.max(n + 2, 64);
    levPrev = new Int32Array(size);
    levCur = new Int32Array(size);
  }
  let prev = levPrev;
  let cur = levCur;
  for (let i = 0; i <= n; i++) prev[i] = i;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    const ai = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1),
      );
    }
    const t = prev;
    prev = cur;
    cur = t;
  }
  levPrev = prev;
  levCur = cur;
  return prev[n];
}

interface TokenCache {
  ctokens: string[];
  cwords: string[][];
}

const tokenCache = new WeakMap<object, TokenCache>();

function getTokens(c: { name_norm?: string; aliases_norm?: string; name?: string; aliases?: string }): TokenCache {
  let cached = tokenCache.get(c);
  if (cached) return cached;
  const nameNorm = c.name_norm ?? String(c.name ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const aliasesNorm = c.aliases_norm ?? String(c.aliases ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const raw = [nameNorm, ...aliasesNorm.split(",")]
    .map((t) => t.trim())
    .filter(Boolean);
  cached = {
    ctokens: raw.map(clean),
    cwords: raw.map((t) => t.split(WORD_SPLIT_RE)),
  };
  tokenCache.set(c, cached);
  return cached;
}

function scoreTokens(ctokens: string[], cwords: string[][], qn: string, query = qn): number {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  for (let i = 0; i < ctokens.length; i++) {
    const tc = ctokens[i];
    if (!tc) continue;
    let s = 0;
    if (tc === qc) {
      s = 100;
    } else if (tc.startsWith(qc)) {
      s = 85;
    } else if (cwords[i].includes(qn)) {
      s = 80;
    } else if (qc.length >= 2 && tc.includes(qc)) {
      s = 70;
    } else if (qc.length >= 3) {
      const maxLen = Math.max(qc.length, tc.length);
      if (Math.abs(qc.length - tc.length) <= maxLen * 0.45) {
        const sim = 1 - lev(qc, tc) / maxLen;
        if (sim >= 0.55) s = Math.round(sim * 60);
      }
    }
    if (s > best) best = s;
    if (best === 100) break;
  }

  const words = String(query).split(/\s+/).map(clean).filter(Boolean);
  if (words.length > 1) {
    const scores = words.map((w) => scoreTokens(ctokens, cwords, w, w));
    if (scores.every((sc) => sc > 0)) {
      const avg = scores.reduce((sum, sc) => sum + sc, 0) / scores.length;
      best = Math.max(best, Math.round(avg));
    } else {
      let mx = 0;
      for (let k = 0; k < scores.length; k++) if (scores[k] > mx) mx = scores[k];
      best = Math.max(best, mx);
    }
  }
  return best;
}

export function scoreMatch(
  c: { name_norm?: string; aliases_norm?: string; name?: string; aliases?: string },
  qn: string,
): number {
  if (!qn) return 0;
  const { ctokens, cwords } = getTokens(c);
  return scoreTokens(ctokens, cwords, qn, qn);
}
