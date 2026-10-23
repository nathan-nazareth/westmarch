// ─── Seed the roster into SQLite ────────────────────────────────────────────
import { db, createSchema } from "./db";
import { ROSTER } from "./roster";
import { EXTRA_ALIASES } from "./aliases";
import { GUIDE } from "./guide-chars";
import { RELATIONS, GROUPS, PLACES, ARTICLES } from "./guide-world";
import { DEEP_PLACES } from "./guide-places-deep";
import { SPECIES, normalize, slugify } from "./species";
import { powerScore } from "./combat";
import type { Vigor } from "./species";

export function seedDatabase(force: boolean) {
  if (force) {
    db.exec("DROP TABLE IF EXISTS fights");
    db.exec("DROP TABLE IF EXISTS characters");
    db.exec("DROP TABLE IF EXISTS places");
    db.exec("DROP TABLE IF EXISTS relations");
    db.exec("DROP TABLE IF EXISTS articles");
  }
  createSchema();

  const insert = db.prepare(`
    INSERT INTO characters
      (name, slug, aliases, name_norm, aliases_norm, species, faction,
       strength, mental, weapon, agility, experience, age, max_age, vigor, power, blurb, guide_desc, guide_deep, books)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const rows = ROSTER.map((r) => {
    const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
    const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
    const maxAge = ov?.[0] ?? def.maxAge;
    const vigor = (ov?.[1] ?? def.vigor) as Vigor;
    // For mortals & tough-bred, max_age is a true lifespan. For immortals it
    // is only the vigour-curve reference — being older simply means full power.
    if (vigor !== "I" && age > maxAge) throw new Error(`${name}: age ${age} exceeds maxAge ${maxAge}`);
    const power = powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });
    const slug = slugify(name);
    const aliasStr = [aliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
    const guide = GUIDE[slug];
    return [
      name, slug, aliasStr, normalize(name), normalize(aliasStr),
      species, faction, s, m, w, a, e, age, maxAge, vigor, power, blurb,
      guide ? guide[1] : blurb, Array.isArray(guide) && guide[2] ? guide[2] : "", guide ? guide[0] : "",
    ];
  });

  // Fail fast if any extra-alias key doesn't correspond to a roster slug.
  const slugs = new Set(rows.map((r) => r[1]));
  const unknown = Object.keys(EXTRA_ALIASES).filter((k) => !slugs.has(k));
  if (unknown.length) throw new Error(`EXTRA_ALIASES has unknown slugs: ${unknown.join(", ")}`);

  const tx = db.transaction(() => rows.forEach((row) => insert.run(...row)));
  tx();

  const n = (db.query("SELECT COUNT(*) AS n FROM characters").get() as { n: number }).n;
  if (n !== ROSTER.length) throw new Error(`Expected ${ROSTER.length} characters, got ${n}`);

  // Guide content: places, relations (+ group companions), articles
  const insPlace = db.prepare("INSERT INTO places (slug, name, type, books, description, deep) VALUES (?,?,?,?,?,?)");
  for (const p of PLACES) insPlace.run(p[0], p[1], p[2], p[3], p[4], p[5] ?? DEEP_PLACES[p[0]] ?? "");

  const insRel = db.prepare("INSERT INTO relations (owner, other, relation, note) VALUES (?,?,?,?)");
  const slugSet = new Set(rows.map((r) => r[1]));
  for (const [owner, other, relation, note] of RELATIONS) {
    if (!slugSet.has(owner) || !slugSet.has(other)) throw new Error(`bad relation slugs: ${owner}/${other}`);
    insRel.run(owner, other, relation, note ?? "");
  }
  for (const g of GROUPS) {
    for (const a of g.members) for (const b of g.members) {
      if (a !== b) insRel.run(a, b, "companion", g.name);
    }
  }

  const insArt = db.prepare("INSERT INTO articles (slug, title, kicker, body) VALUES (?,?,?,?)");
  for (const a of ARTICLES) insArt.run(a.slug, a.title, a.kicker ?? "", a.body);

  console.log(`⚔️  Seeded ${n} warriors into db/duels.db`);
  const top = db.query("SELECT name, power FROM characters ORDER BY power DESC LIMIT 12").all() as any[];
  console.log("\nTop 12 by effective power:");
  top.forEach((t, i) => console.log(`  ${String(i + 1).padStart(2)}. ${t.name.padEnd(28)} ${t.power}`));
}

// `bun run seed` rebuilds the database from scratch.
if (import.meta.main) {
  seedDatabase(true);
  console.log("\nDone. Start the server with: bun start");
}
