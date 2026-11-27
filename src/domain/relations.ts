// ─── Relations graph (runtime-agnostic) ────────────────────────────────────
export interface RelationRow { owner: string; other: string; relation: string; note: string }

const REVERSE: Record<string, string> = {
  father: "child", mother: "child", child: "parent", ancestor: "kin", uncle: "kin",
  nephew: "kin", grandfather: "kin", spouse: "spouse", sibling: "sibling", cousin: "kin",
  kin: "kin", mentor: "student", student: "mentor", servant: "master", master: "servant",
  companion: "companion", ally: "ally", enemy: "enemy", slayer: "slain-by",
};

/**
 * All relations for one character, including reverse edges and siblings
 * auto-derived from shared parents. `nameOf` maps a slug to a display name
 * (or null if unknown).
 */
export function relationsFor(
  slug: string,
  rows: RelationRow[],
  nameOf: (slug: string) => string | null,
): { other: string; name: string; relation: string; note: string }[] {
  // One pass over the rows builds the parent map. Filtering the whole table
  // for every candidate sibling made the page quadratic in the number of
  // relations, and each row paid a fresh name lookup in the caller.
  const parentsOf = new Map<string, string[]>();
  for (const r of rows) {
    if (r.relation !== "father" && r.relation !== "mother") continue;
    const list = parentsOf.get(r.owner);
    if (list) list.push(r.other);
    else parentsOf.set(r.owner, [r.other]);
  }
  const mine = new Set(parentsOf.get(slug) ?? []);

  const out: { other: string; name: string; relation: string; note: string }[] = [];
  const seen = new Set<string>();
  const push = (other: string, relation: string, note: string) => {
    // One row per person, ever. A warrior who rode with both the Fellowship
    // and Thorin's Company must not render twice — the first relation wins.
    const name = nameOf(other);
    if (!name || seen.has(other)) return;
    seen.add(other);
    out.push({ other, name, relation, note });
  };

  for (const r of rows) {
    if (r.owner === slug) push(r.other, r.relation, r.note);
    else if (r.other === slug) push(r.owner, REVERSE[r.relation] ?? r.relation, r.note);
  }
  // auto siblings: anyone sharing a parent with slug
  for (const r of rows) {
    if (r.owner !== slug && (r.relation === "father" || r.relation === "mother")
        && mine.has(r.other) && (parentsOf.get(r.owner)?.length ?? 0) > 0 && !seen.has(r.owner)) {
      push(r.owner, "sibling", "");
    }
  }
  return out;
}
