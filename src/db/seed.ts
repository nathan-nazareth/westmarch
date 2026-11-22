// ─── Seed the roster into SQLite ────────────────────────────────────────────
import { db, createSchema } from "./index.js";
import { mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
||||||| 9d77792
import { mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
||||||| 883dc17
import { mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
||||||| fe9b581
import { mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { ROSTER } from "../content/roster.js";
import { EXTRA_ALIASES } from "../content/aliases.js";
import { GUIDE } from "../content/guide/characters.js";
import { RELATIONS, GROUPS, PLACES, ARTICLES, PLACE_REGIONS, PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { DEEP_PLACES } from "../content/guide/places-deep.js";
import { DICTIONARY } from "../content/guide/dictionary.js";
import { CANON_DUELS } from "../content/canon-duels.js";
import { SPECIES, normalize, slugify } from "../domain/species.js";
import { powerScore } from "../domain/combat.js";
import { type Vigor } from "../domain/species.js";
import { mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

export async function seedDatabase() {
  // The reseed is IDEMPOTENT and NON-DESTRUCTIVE.
  //
  // It used to DROP every table and rebuild it. That had three bad effects:
  //
  //   1. The fight chronicle (the `fights` table) was wiped on every reseed —
  //      an hour of arena duels (~110,000 rows) vanished under a parallel
  //      session's `bun run seed`, taking the audit trail with it.
  //   2. `characters.id` was reassigned, so any surviving fight row could
  //      name the wrong fighter.
  //   3. While the tables were dropped, a live dev server saw
  //      "no such table: characters" and answered 500 (SQLITE_SCHEMA).
  //
  // Now the roster is UPSERTED, keyed by slug, so every fighter keeps its id
  // and the chronicle stays attached to the right names. The content tables
  // (places, relations, articles, dictionary) are rebuilt in place — nothing
  // references them by id.
  createSchema();

  const update = db.prepare(`
    UPDATE characters SET
      name = ?, aliases = ?, name_norm = ?, aliases_norm = ?, species = ?,
      faction = ?, strength = ?, mental = ?, weapon = ?, agility = ?,
      experience = ?, age = ?, max_age = ?, vigor = ?, power = ?, blurb = ?,
      guide_desc = ?, guide_deep = ?, books = ?
    WHERE id = ?
  `);
  const insert = db.prepare(`
    INSERT INTO characters
      (name, slug, aliases, name_norm, aliases_norm, species, faction,
       strength, mental, weapon, agility, experience, age, max_age, vigor, power, blurb, guide_desc, guide_deep, books)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // One character row, in the column order of the INSERT above:
  //   name, slug, aliases, name_norm, aliases_norm, species, faction,
  //   strength, mental, weapon, agility, experience, age, max_age, vigor,
  //   power, blurb, guide_desc, guide_deep, books
  type CharacterRow = [
    string, string, string, string, string, string, string,
    number, number, number, number, number, number, number,
    string, number, string, string, string, string,
  ];

  const rows: CharacterRow[] = ROSTER.map((r) => {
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
    ] as CharacterRow;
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

  // UPSERT the roster, keyed by slug, so every fighter KEEPS its row id.
  // The `fights` chronicle points at characters(id); if ids moved, old fight
  // rows would name the wrong fighter.
  const existing = new Map<string, number>();
  for (const row of db.query("SELECT id, slug FROM characters").all() as { id: number; slug: string }[]) {
    existing.set(row.slug, row.id);
  }

  const tx = db.transaction(() => {
    // A fighter removed from the roster takes its rows with it — but its
    // fight history would then point at a missing fighter, so drop that too.
    // Done FIRST, so a fighter that has taken over another's name does not
    // collide with the row it is replacing.
    for (const [slug, id] of existing) {
      if (slugs.has(slug)) continue;
      db.query("DELETE FROM fights WHERE winner_id = ? OR loser_id = ?").run(id, id);
      db.query("DELETE FROM characters WHERE id = ?").run(id);
    }
    for (const row of rows) {
      const slug = row[1];
      const id = existing.get(slug);
      if (id === undefined) {
        insert.run(...row);
      } else {
        // name, slug and the norms are keyed by identity; the rest is data.
        update.run(row[0], row[2], row[3], row[4], row[5], row[6], row[7], row[8], row[9], row[10],
                   row[11], row[12], row[13], row[14], row[15], row[16], row[17], row[18], row[19], id);
      }
    }
  });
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

  // Deduplicate places by slug — packs override earlier base entries.
  const placesBySlug = new Map<string, [string, string, string, string, string]>();
  for (const p of PLACES) placesBySlug.set(p[0], p);
  const dedupedPlaces = [...placesBySlug.values()];

  // The content tables are rebuilt from source on every seed (nothing
  // references them by id), so clear them first — they are no longer dropped.
  const clearContent = db.transaction(() => {
    db.query("DELETE FROM places").run();
    db.query("DELETE FROM relations").run();
    db.query("DELETE FROM articles").run();
  });
  clearContent();

  const insPlace = db.prepare("INSERT INTO places (slug, name, type, books, description, deep, region) VALUES (?,?,?,?,?,?,?)");
  for (const p of dedupedPlaces) insPlace.run(p[0], p[1], p[2], p[3], p[4], DEEP_PLACES[p[0]] ?? "", regionOf[p[0]] ?? "");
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

  // Dictionary of Middle-earth: the books' own words (readers add more at
  // /guide/dictionary). Only the book entries are rebuilt — a reader's own
  // word is theirs, and the old DROP TABLE used to throw it away.
  const seenWords = new Set();
  const insWord = db.prepare("INSERT INTO dictionary (word, word_norm, gloss, origin, books, source) VALUES (?,?,?,?,?,'book')");
  const updWord = db.prepare("UPDATE dictionary SET word = ?, gloss = ?, origin = ?, books = ? WHERE word_norm = ?");
  db.query("DELETE FROM dictionary WHERE source = 'book'").run();
  for (const [word, gloss, origin, books] of DICTIONARY) {
    const norm = normalize(word).replace(/[^a-z0z9]/g, "");
    if (seenWords.has(norm)) throw new Error(`duplicate dictionary word: ${word}`);
    if (!gloss || gloss.length < 10) throw new Error(`dictionary word "${word}" needs a proper gloss`);
    if (/[^hls,]/.test(books)) throw new Error(`dictionary word "${word}": bad books tag "${books}"`);
    seenWords.add(norm);
    // A reader may have submitted this word first; the books' own gloss is
    // the better one, so refresh that row rather than failing on the UNIQUE
    // constraint.
    const existing = db.query("SELECT id FROM dictionary WHERE word_norm = ?").get(norm);
    if (existing) updWord.run(word, gloss, origin, books, norm);
    else insWord.run(word, norm, gloss, origin, books);
  }

  // Checkpoint WAL frames into the main db file so the committed artifact is
  // self-contained (the Worker bundles only db/duels.db, not the *-wal/*-shm).
  // Switch to the rollback journal (DELETE) mode: the deployment opens the
  // database read-only, so the DB can't create -wal/-shm files.
  // DELETE mode is the only mode that opens cleanly from a read-only path.
  // Both steps need exclusive access — a running dev server (or any other
  // open connection) makes them fail with SQLITE_BUSY, so retry briefly and
  // then fail LOUDLY: silently leaving db/duels.db in WAL mode gets committed
  // and breaks the deploy (scripts/prepare-cloudflare.mjs) for everyone
  // downstream.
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
          "   a WAL-mode or un-checkpointed database breaks the deploy.\n"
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
// `bun run seed --backup` additionally snapshots the sealed database into
// data/backups/duels.db, so a committed artifact always tracks the roster.
// The backup is taken AFTER the journal is sealed into DELETE mode — a
// read-only mount (the Cloudflare Worker) opens the committed file cleanly,
// and VACUUM INTO writes a self-contained copy with no -wal/-shm sidecars.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  console.log(`💾  Backup written to data/backups/duels.db`);
}

||||||| c06022e
// `bun run seed --backup` additionally snapshots the sealed db into data/backups/.
||||||| c06022e
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| 8f85c97
// `bun run seed --backup` also creates a backup in data/backups/duels.db.
||||||| c6c48c4
// `bun run seed --backup` additionally snapshots the sealed database into
// data/backups/duels.db, so a committed artifact always tracks the roster.
// The backup is taken AFTER the journal is sealed into DELETE mode — a
// read-only mount (the Cloudflare Worker) opens the committed file cleanly,
// and VACUUM INTO writes a self-contained copy with no -wal/-shm sidecars.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  console.log(`💾  Backup written to data/backups/duels.db`);
}

||||||| c6c48c4
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| c06022e
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| c80437b
// `bun run seed --backup` additionally snapshots the sealed database into
// data/backups/duels.db, so a committed artifact always tracks the roster.
// The backup is taken AFTER the journal is sealed into DELETE mode — a
// read-only mount (the Cloudflare Worker) opens the committed file cleanly,
// and VACUUM INTO writes a self-contained copy with no -wal/-shm sidecars.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  console.log(`💾  Backup written to data/backups/duels.db`);
}

||||||| c06022e
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| e2331f5
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| 9d77792
//
//   bun run seed            — reseed db/duels.db in place (non-destructive)
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO writes a complete, checkpointed copy of the live database into
  // a single file — the same guarantee the deploy needs (scripts/prepare-cloudflare.mjs).
  db.exec("VACUUM INTO ?", dest);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

||||||| 883dc17
// `bun run seed --backup` additionally snapshots the sealed database into
// data/backups/duels.db, so a committed artifact always tracks the roster.
// The backup is taken AFTER the journal is sealed into DELETE mode — a
// read-only mount (the Cloudflare Worker) opens the committed file cleanly,
// and VACUUM INTO writes a self-contained copy with no -wal/-shm sidecars.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  console.log(`💾  Backup written to data/backups/duels.db`);
}

||||||| fe9b581
// `bun run seed` rebuilds the database from scratch.
// `bun run seed` rebuilds the database in place (non-destructive).
//
//   bun run seed            — reseed db/duels.db in place
//   bun run seed --backup  — reseed, then snapshot the sealed db into
//                            data/backups/duels.db (the backup routine)
//
// The backup is a fresh, self-contained copy produced by VACUUM INTO, so it
// carries no -wal/-shm sidecars and opens read-only on the Worker.
async function backupDatabase() {
  const dir = join(import.meta.dir, "..", "..", "data", "backups");
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, "duels.db");
  // VACUUM INTO refuses to overwrite an existing file, so remove the old
  // artifact first. The seed just sealed the journal into DELETE mode, so
  // the copy is a clean, self-contained rollback-journal database — no
  // -wal/-shm sidecars, and a read-only mount (the Cloudflare Worker)
  // opens it without complaint.
  try { unlinkSync(dest); } catch { /* not there yet — first backup */ }
  db.exec(`VACUUM INTO '${dest}'`);
  const { size } = await Bun.file(dest);
  console.log(`💾  Backed up db/duels.db → data/backups/duels.db (${size} bytes)`);
}

if (import.meta.main) {
  const argv = process.argv.slice(2);
||||||| c06022e
  const backup = process.argv.includes("--backup");
||||||| c6c48c4
  const argv = process.argv.slice(2);
||||||| c6c48c4
  const shouldBackup = process.argv.includes("--backup");
||||||| c80437b
  const argv = process.argv.slice(2);
||||||| 883dc17
  const argv = process.argv.slice(2);
  await seedDatabase();
  if (argv.includes("--backup")) await backupDatabase();
||||||| c06022e
  if (backup) {
    const { copyFileSync, mkdirSync, readdirSync, unlinkSync } = await import("node:fs");
    const { join } = await import("node:path");
    const dir = join(import.meta.dir, "..", "..", "data", "backups");
    mkdirSync(dir, { recursive: true });
    const src = join(import.meta.dir, "..", "..", "db", "duels.db");
    const dst = join(dir, `duels.db.${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`);
    copyFileSync(src, dst);
    console.log(`💾  Backup written to data/backups/${dst.split("/").pop()}`);
    // Clean up old backups, keeping only the 1 most recent.
    const files = readdirSync(dir).filter((f) => f.startsWith("duels.db.")).sort();
    for (let i = 0; i < files.length - 1; i++) {
      unlinkSync(join(dir, files[i]));
    }
    if (files.length > 1) {
      console.log(`🧹  Cleaned up ${files.length - 1} old backup(s)`);
    }
  }
||||||| c06022e
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| 8f85c97
  const args = process.argv.slice(2);
  if (args.includes("--backup")) {
    const { backupDatabase } = await import("./backup.js");
    await backupDatabase();
  }
||||||| c6c48c4
  if (argv.includes("--backup")) await backupDatabase();
||||||| c6c48c4
  if (shouldBackup) {
    const { backupDatabase } = await import("../../scripts/backup-db.ts");
    await backupDatabase();
  }
||||||| c6c48c4
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| c06022e
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| c80437b
  if (argv.includes("--backup")) await backupDatabase();
||||||| c06022e
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| e2331f5
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| 9d77792
  if (process.argv.includes("--backup")) await backupDatabase();
||||||| 883dc17
  if (argv.includes("--backup")) await backupDatabase();
||||||| fe9b581
  if (process.argv.includes("--backup")) await backupDatabase();
  console.log("\nDone. Start the server with: bun start");
}