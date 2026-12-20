// ─── Canonical name & alias resolution ─────────────────────────────────────

// Cache NFD normalization results to avoid expensive Unicode processing on
// repeated fighter lookups in the arena hot path.
const normCache = new Map<string, string>();

export function normName(s: string): string {
  const cached = normCache.get(s);
  if (cached !== undefined) return cached;
  const result = String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  // Bound cache size to prevent memory leak from adversarial inputs.
  if (normCache.size < 4096) normCache.set(s, result);
  return result;
}

export function buildNameIndex(
  characters: Array<{ slug: string; name: string; aliases?: string; power?: number }>,
): Map<string, string> {
  const index = new Map<string, string>();
  const kind = new Map<string, "name" | "alias">();
  // The slug → power index is only consulted by `better`, which runs solely
  // when two fighters collide on the same normalized key. Building it up front
  // cost a Map plus one tuple array per fighter on every index build, so it is
  // now built on the first collision instead: the common build pays neither.
  // The lazy build fills the whole roster in order (later duplicates win,
  // exactly as the old `new Map(characters.map(...))` did), so every `better`
  // answer is unchanged.
  let powerIndex: Map<string, number> | null = null;

  const better = (a: string, b: string) => {
    let power = powerIndex;
    if (power === null) {
      power = powerIndex = new Map<string, number>();
      for (const c of characters) power.set(c.slug, c.power ?? 0);
    }
    const pa = power.get(a) ?? 0;
    const pb = power.get(b) ?? 0;
    return pa !== pb ? pa > pb : a < b;
  };

  const put = (key: string, slug: string, isAlias: boolean) => {
    if (!key) return;
    const held = index.get(key);
    if (held === undefined) {
      index.set(key, slug);
      kind.set(key, isAlias ? "alias" : "name");
      return;
    }
    if (kind.get(key) === "name" && isAlias) return;
    if (kind.get(key) === "alias" && !isAlias) {
      index.set(key, slug);
      kind.set(key, "name");
      return;
    }
    if (better(slug, held)) index.set(key, slug);
  };

  for (const c of characters) put(normName(c.name), c.slug, false);
  for (const c of characters) {
    for (const alias of String(c.aliases || "").split(",")) {
      put(normName(alias.trim()), c.slug, true);
    }
  }
  return index;
}

export function resolveName(index: Map<string, string>, name: string): string | null {
  const key = normName(name);
  if (!key) return null;
  return index.get(key) ?? null;
}
