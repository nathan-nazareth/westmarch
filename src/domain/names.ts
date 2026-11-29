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

/** Split an alias list on commas, dropping the blanks. */
export function splitAliases(aliases: string | null | undefined): string[] {
  return String(aliases ?? "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
}

/**
 * Index every name and alias to the slug of the fighter it names.
 * The map holds normalized keys only — look them up with {@link resolveName}.
 */
export function buildNameIndex(rows: readonly NamedFighter[]): Map<string, string> {
  const index = new Map<string, string>();
  // A name outranks an alias; between equals the stronger fighter wins, and
  // an exact tie falls to the alphabetically first slug.
  const kind = new Map<string, "name" | "alias">();

  const power = new Map(rows.map((r) => [r.slug, r.power ?? 0] as const));

  const better = (a: string, b: string) => {
    const pa = power.get(a) ?? 0;
    const pb = power.get(b) ?? 0;
    if (pa !== pb) return pa > pb;
    return a < b;
  };

  const put = (key: string, slug: string, isAlias: boolean) => {
    if (!key) return;
    const held = index.get(key);
    if (held === undefined) {
      index.set(key, slug);
      kind.set(key, isAlias ? "alias" : "name");
      return;
    }
    const heldKind = kind.get(key);
    if (heldKind === "name" && isAlias) return;
    if (heldKind === "alias" && !isAlias) {
      index.set(key, slug);
      kind.set(key, "name");
      return;
    }
    if (better(slug, held)) index.set(key, slug);
  };

  for (const row of rows) put(normName(row.name), row.slug, false);
  for (const row of rows) {
    for (const alias of splitAliases(row.aliases)) put(normName(alias), row.slug, true);
  }
  return index;
}

/** The slug a name or alias points at, or null when nothing claims it. */
export function resolveName(index: Map<string, string>, name: string): string | null {
  const key = normName(name);
  if (!key) return null;
  return index.get(key) ?? null;
}
