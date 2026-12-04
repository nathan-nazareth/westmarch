export interface RelationRow {
  owner: string;
  other: string;
  relation: string;
  note: string;
}

import type { RelationRow } from "./relations.js";

export interface ResolvedRelation {
  other: string;
  name: string;
  relation: string;
  note: string;
}

const REVERSE_RELATION: Record<string, string> = {
  father: "child",
  mother: "child",
  child: "parent",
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

  // Siblings from shared parents: anyone else named as a child of the same
  // father or mother is a sibling (or half-sibling), even without explicit
  // sibling rows. The books record most genealogies through the parents, so
  // this fills the Brothers & sisters section without more data.
  const parents = new Set<string>();
  for (const r of rows) {
    if (r.owner === slug && (r.relation === "father" || r.relation === "mother")) {
      if (nameOf(r.other)) parents.add(r.other);
    }
  }
  for (const r of rows) {
    if (
      r.owner !== slug &&
      (r.relation === "father" || r.relation === "mother") &&
      parents.has(r.other) &&
      nameOf(r.owner)
    ) {
      const key = `${r.owner}\0sibling`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ other: r.owner, name: nameOf(r.owner)!, relation: "sibling", note: "" });
    }
  }

  return out;
}
