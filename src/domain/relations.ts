export interface RelationRow {
  owner: string;
  other: string;
  relation: string;
  note: string;
}

export interface ResolvedRelation {
  other: string;
  name: string;
  relation: string;
  note: string;
}

const REVERSE_RELATION: Record<string, string> = {
  father: "child",
  mother: "child",
  child: "kin",
  ancestor: "kin",
  grandfather: "kin",
  uncle: "kin",
  mentor: "student",
  student: "mentor",
  servant: "master",
  master: "servant",
  slayer: "slain-by",
  "slain-by": "slayer",
  spouse: "spouse",
  sibling: "sibling",
  cousin: "cousin",
  kin: "kin",
  companion: "companion",
  ally: "ally",
  enemy: "enemy",
  "same being": "same being",
};

export function relationsFor(
  slug: string,
  rows: RelationRow[],
  nameOf: (slug: string) => string | null,
): ResolvedRelation[] {
  const out: ResolvedRelation[] = [];
  const seen = new Set<string>();

  for (const r of rows) {
    let target: string | null = null;
    let rel = r.relation;
    let note = r.note || "";

    if (r.owner === slug) {
      target = r.other;
    } else if (r.other === slug) {
      target = r.owner;
      rel = REVERSE_RELATION[r.relation] ?? r.relation;
      // Keep notes on symmetric/meaningful reverse edges; clear pronoun-biased
      // notes only where needed or keep them readable as written.
    }

    if (!target || target === slug) continue;
    const targetName = nameOf(target);
    if (!targetName) continue;

    // Normalize grandfather into ancestor for the UI's relation group buckets.
    if (rel === "grandfather") rel = "ancestor";

    const key = `${target}\0${rel}`;
    if (seen.has(key)) continue;
    seen.add(key);

    out.push({
      other: target,
      name: targetName,
      relation: rel,
      note,
    });
  }

  return out;
}
