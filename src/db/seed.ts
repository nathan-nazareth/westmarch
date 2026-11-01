// ─── Seed the roster into SQLite ────────────────────────────────────────────
import { db, createSchema } from "./index.js";
import { ROSTER } from "../content/roster.js";
import { EXTRA_ALIASES } from "../content/aliases.js";
import { GUIDE } from "../content/guide/characters.js";
import { RELATIONS, GROUPS, PLACES, ARTICLES, PLACE_REGIONS, PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { DEEP_PLACES } from "../content/guide/places-deep.js";
import { DICTIONARY } from "../content/guide/dictionary.js";
import { CANON_DUELS } from "../content/canon-duels.js";
import { SPECIES, normalize, slugify } from "../domain/species.js";
import { powerScore } from "../domain/combat.js";
import type { Vigor } from "../domain/species.js";

export async function seedDatabase(force: boolean) {
  if (force) {
    db.exec("DROP TABLE IF EXISTS fights");
    db.exec("DROP TABLE IF EXISTS characters");
    db.exec("DROP TABLE IF EXISTS places");
    db.exec("DROP TABLE IF EXISTS relations");
    db.exec("DROP TABLE IF EXISTS articles");
    db.exec("DROP TABLE IF EXISTS dictionary");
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
    // Merge roster aliases with extra aliases, deduplicating case-insensitively.
    const allAliases = [aliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
    const seen = new Set();
    const uniqueAliases = allAliases.split(",").map((t) => t.trim()).filter((t) => {
      const key = t.toLowerCase();
      if (seen.has(key) || !t) return false;
      seen.add(key);
      return true;
    });
    const aliasStr = uniqueAliases.join(",");
    const guide = GUIDE[slug];
    // Book tags must be a clean subset of h/l/s — they become the badges.
    const bookTag = guide ? guide[0] : "";
    if (bookTag && /[^hls,]/.test(bookTag)) throw new Error(`${name}: bad books tag "${bookTag}"`);
    return [
      name, slug, aliasStr, normalize(name), normalize(aliasStr),
      species, faction, s, m, w, a, e, age, maxAge, vigor, power, blurb,
      guide ? guide[1] : blurb, Array.isArray(guide) && guide[2] ? guide[2] : "", bookTag,
    ];
  });

  // Fail fast if any extra-alias key doesn't correspond to a roster slug.
  const slugs = new Set(rows.map((r) => r[1]));
  const unknown = Object.keys(EXTRA_ALIASES).filter((k) => !slugs.has(k));
  if (unknown.length) throw new Error(`EXTRA_ALIASES has unknown slugs: ${unknown.join(", ")}`);

  // Fail fast if guide or place-deep text references an unknown slug —
  // otherwise a typo silently falls back to the blurb.
  const unknownGuide = Object.keys(GUIDE).filter((k) => !slugs.has(k));
  if (unknownGuide.length) throw new Error(`GUIDE has unknown slugs: ${unknownGuide.join(", ")}`);
  const placeSlugSet = new Set(PLACES.map((p) => p[0]));
  const unknownDeep = Object.keys(DEEP_PLACES).filter((k) => !placeSlugSet.has(k));
  if (unknownDeep.length) throw new Error(`DEEP_PLACES has unknown slugs: ${unknownDeep.join(", ")}`);
  const unknownCanon = [...new Set(Object.keys(CANON_DUELS).flatMap((k) => k.split("|")))].filter((s) => !slugs.has(s));
  if (unknownCanon.length) throw new Error(`CANON_DUELS references unknown slugs: ${unknownCanon.join(", ")}`);

  const tx = db.transaction(() => rows.forEach((row) => insert.run(...row)));
  tx();

  const n = (db.query("SELECT COUNT(*) AS n FROM characters").get() as { n: number }).n;
  if (n !== ROSTER.length) throw new Error(`Expected ${ROSTER.length} characters, got ${n}`);

  // Guide content: places, relations (+ group companions), articles
  // Every place must be filed under a contents-page region — fail fast if not.
  const regionOf: Record<string, string> = {};
  for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
    for (const s of slugs) {
      if (regionOf[s]) throw new Error(`place ${s} filed under two regions`);
      regionOf[s] = region;
    }
  }
  const unfiled = PLACES.map((p) => p[0]).filter((s) => !regionOf[s]);
  if (unfiled.length) throw new Error(`places missing from PLACE_REGIONS: ${unfiled.join(", ")}`);

  const insPlace = db.prepare("INSERT INTO places (slug, name, type, books, description, deep, region) VALUES (?,?,?,?,?,?,?)");
  for (const p of PLACES) insPlace.run(p[0], p[1], p[2], p[3], p[4], DEEP_PLACES[p[0]] ?? "", regionOf[p[0]] ?? "");
  // Fail fast if a link-alias points at a slug that isn't a place.
  const placeSet = new Set(PLACES.map((p) => p[0]));
  const unknownAliasSlugs = Object.keys(PLACE_LINK_ALIASES).filter((k) => !placeSet.has(k));
  if (unknownAliasSlugs.length) throw new Error(`PLACE_LINK_ALIASES has unknown slugs: ${unknownAliasSlugs.join(", ")}`);

  const insRel = db.prepare("INSERT INTO relations (owner, other, relation, note) VALUES (?,?,?,?)");
  const slugSet = new Set(rows.map((r) => r[1]));
  for (const [owner, other, relation, note] of RELATIONS) {
    if (!slugSet.has(owner) || !slugSet.has(other)) throw new Error(`bad relation slugs: ${owner}/${other}`);
    insRel.run(owner, other, relation, note ?? "");
  }
  for (const g of GROUPS) {
    // Store each symmetric companion edge once; `relationsFor` reverses
    // companion ↔ companion, so storing both a→b and b→a would double them.
    for (let i = 0; i < g.members.length; i++) {
      for (let j = i + 1; j < g.members.length; j++) {
        insRel.run(g.members[i], g.members[j], "companion", g.name);
      }
    }
  }

  const insArt = db.prepare("INSERT INTO articles (slug, title, kicker, body) VALUES (?,?,?,?)");
  for (const a of ARTICLES) insArt.run(a.slug, a.title, a.kicker ?? "", a.body);

  // Dictionary of Middle-earth: the books' own words (readers add more at /guide/dictionary).
  const seenWords = new Set();
  const insWord = db.prepare("INSERT INTO dictionary (word, word_norm, gloss, origin, books, source) VALUES (?,?,?,?,?,'book')");
  for (const [word, gloss, origin, books] of DICTIONARY) {
    const norm = normalize(word).replace(/[^a-z0-9]/g, "");
    if (seenWords.has(norm)) throw new Error(`duplicate dictionary word: ${word}`);
    if (!gloss || gloss.length < 10) throw new Error(`dictionary word "${word}" needs a proper gloss`);
    if (/[^hls,]/.test(books)) throw new Error(`dictionary word "${word}": bad books tag "${books}"`);
    seenWords.add(norm);
    insWord.run(word, norm, gloss, origin, books);
  }

  // Checkpoint WAL frames into the main db file so the committed artifact is
  // self-contained (Vercel ships only db/duels.db, not the *-wal/*-shm).
  // Switch to the rollback journal (DELETE) mode: Vercel's serverless runtime
  // mounts the deployment read-only, so the DB can't create -wal/-shm files.
  // DELETE mode is the only mode that opens cleanly from a read-only path.
  // Both steps need exclusive access — a running dev server (or any other
  // open connection) makes them fail with SQLITE_BUSY, so retry briefly and
  // then fail LOUDLY: silently leaving db/duels.db in WAL mode gets committed
  // and breaks the Vercel build (prepare-vercel.mjs) for everyone downstream.
  let sealed = false;
  for (let attempt = 1; attempt <= 40 && !sealed; attempt++) {
    try {
      db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
      db.exec("PRAGMA journal_mode = DELETE;");
      sealed = true;
    } catch (err) {
      if (attempt === 40) {
        console.error(
          "\n⚠️  Could not seal db/duels.db (database is locked): " + (err instanceof Error ? err.message : String(err)) + "\n" +
          "   Another process holds the database open (stop dev servers: `pkill -f 'bun server.ts'`)\n" +
          "   and re-run `bun run seed`. DO NOT commit db/duels.db in this state —\n" +
          "   a WAL-mode or un-checkpointed database breaks the Vercel build.\n"
        );
        process.exit(1);
      }
      await new Promise((r) => setTimeout(r, Math.min(1000 * attempt, 5000)));
    }
  }

  console.log(`⚔️  Seeded ${n} warriors into db/duels.db`);
  const top = db.query("SELECT name, power FROM characters ORDER BY power DESC LIMIT 12").all() as any[];
  console.log("\nTop 12 by effective power:");
  top.forEach((t, i) => console.log(`  ${String(i + 1).padStart(2)}. ${t.name.padEnd(28)} ${t.power}`));
}

// `bun run seed` rebuilds the database from scratch.
if (import.meta.main) {
  await seedDatabase(true);
  // Keep the portrait manifest in sync with the freshly-seeded roster.
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync("node", ["scripts/gen-manifest.mjs"], { stdio: "inherit", cwd: import.meta.dir + "/../.." });
  if (r.status !== 0) throw new Error(`gen-manifest failed (exit ${r.status})`);
  console.log("\nDone. Start the server with: bun start");
}
