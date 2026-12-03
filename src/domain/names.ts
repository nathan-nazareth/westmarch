// ── One name-resolution rule for the whole app ─────────────────────────────
// A fighter can be named three ways: the slug that rides in a URL, the name on
// the card, or any alias the roster carries. The arena's search accepts all
// three, and so does the canon checker. This module is the rule they share,
// so a duel asked for by name and a duel asked for by slug are one fight.
//
// The rule:
//   1. a slug names exactly one fighter;
//   2. a fighter's own name names that fighter;
//   3. an alias names its fighter, and when two fighters claim the same
//      alias the stronger one wins (power, then slug alphabetically) so the
//      answer never depends on the order the rows arrived in;
//   4. a fighter's own name beats another fighter's alias.

/** Case-, accent- and punctuation-insensitive form of a name. */
export function normName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** The row shape the index needs. Any extra fields are ignored. */
export interface NamedFighter {
  slug: string;
  name: string;
  aliases?: string | null;
  power?: number | null;
}

/** Split an alias list on commas, dropping the blanks.
 *  Memoised by input so repeat callers in hot paths (fight-candidate
 *  building and name-index construction) do not pay allocations for the
 *  same string more than once. */
const aliasSplitCache = new Map<string, string[]>();
export function splitAliases(aliases: string | null | undefined): string[] {
  const src = String(aliases ?? "");
  let out = aliasSplitCache.get(src);
  if (!out) {
    out = src.split(",").map((a) => a.trim()).filter(Boolean);
    if (aliasSplitCache.size < 512) aliasSplitCache.set(src, out);
  }
  return out;
}

/**
 * Index every name and alias to the slug of the fighter it names.
 * The map holds normalized keys only — look them up with {@link resolveName}.
 */
export function buildNameIndex(rows: readonly NamedFighter[]): Map<string, string> {
  const index = new Map<string, string>();
  // Sort descending by power so stronger fighters win ties; ties break by
  // slug alphabetically via put(). Names must be inserted before aliases
  // so that a fighter's own name always beats another fighter's alias.
  const sorted = [...rows].sort((a, b) => (b.power ?? 0) - (a.power ?? 0) || (a.slug < b.slug ? -1 : 1));
  const power = new Map(rows.map((r) => [r.slug, r.power ?? 0] as const));

  const put = (key: string, slug: string, isAlias: boolean) => {
    if (!key) return;
    const held = index.get(key);
    if (held === undefined) {
      index.set(key, slug);
      return;
    }
    if (power.get(slug)! > power.get(held)!) index.set(key, slug);
  };

  for (const row of sorted) {
    const normNameKey = normName(row.name);
    put(normNameKey, row.slug, false);
    const aliases = String(row.aliases ?? "").split(",");
    for (let ai = 0; ai < aliases.length; ai++) {
      const a = aliases[ai].trim();
      if (a) put(normName(a), row.slug, true);
    }
  }
  return index;
}

/** The slug a name or alias points at, or null when nothing claims it. */
export function resolveName(index: Map<string, string>, name: string): string | null {
  const key = normName(name);
  if (!key) return null;
  return index.get(key) ?? null;
}
