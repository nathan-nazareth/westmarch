// ─── SQLite database handle & schema ────────────────────────────────────────
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { seedDatabase } from "./seed.js";

const ROOT = import.meta.dirname ?? process.cwd();
export const DB_PATH = join(ROOT, "..", "..", "db", "duels.db");
mkdirSync(join(ROOT, "..", "..", "db"), { recursive: true });

const rawDb = new DatabaseSync(DB_PATH);
// The committed db/duels.db artifact must stay sealed in rollback-journal
// (DELETE) mode: a WAL header flips on every open of the shared file, and a
// WAL-mode blob without its -wal/-shm sidecars breaks read-only mounts and
// the Cloudflare deploy. WAL is opt-in for heavy arena sessions via
// WESTMARCH_DB_WAL=1; concurrent writers on the sealed file are serialized
// by busy_timeout below.
if (process.env.WESTMARCH_DB_WAL === "1") {
  rawDb.exec("PRAGMA journal_mode = WAL;");
}
// NORMAL removes the extra directory sync from each rollback-journal commit
// (and the per-insert WAL sync in WAL mode), reducing chronicle write overhead
// while SQLite still provides atomic, crash-consistent transactions.
rawDb.exec("PRAGMA synchronous = NORMAL;");
// Chronicle entries are public match history, not private records. Avoid
// overwriting every deleted row when the bounded table is trimmed; this keeps
// trim writes proportional to the changed pages instead of the removed data.
rawDb.exec("PRAGMA secure_delete = OFF;");
// Wait for a held write lock (concurrent arena runs, watchdog sweeps) instead
// of failing mid-seed with SQLITE_BUSY.
rawDb.exec("PRAGMA busy_timeout = 30000;");
// Grow the page cache 2MB -> 8MB: characters/places/articles/dictionary are
// the hot read sets for guide and arena requests, so keeping the most recent
// DB pages in memory cuts repeated VFS reads on the hottest query paths.
rawDb.exec("PRAGMA cache_size = -8192;");
// Memory-map the read pages (characters, places, articles, dictionary are the
// hot read sets) so frequent guide/arena reads resolve from the mapped region
// instead of per-page VFS reads. Inert for write paths and safe in
// rollback-journal mode; the OS reclaims the mapping under memory pressure.
rawDb.exec("PRAGMA mmap_size = 268435456;");
// Cap the rollback journal at 4MB and keep temp tables in memory: a chronicle
// trim deletes thousands of bounded fights rows in one write transaction, so
// without a cap SQLite truncates and re-extends the journal around every such
// batch, paying the extra copy each time. Bounded trims then reuse one sized
// journal (write amplification down to ~1x), and temp_store=MEMORY keeps the
// delete's sort work off on-disk temp files. Both are inert for read paths.
rawDb.exec("PRAGMA journal_size_limit = 4194304;");
rawDb.exec("PRAGMA temp_store = MEMORY;");

function wrapStmt(stmt: any) {
  return {
    all(...params: any[]) {
      if (params.length === 1 && Array.isArray(params[0])) {
        return stmt.all(...params[0]);
      }
      return stmt.all(...params);
    },
    get(...params: any[]) {
      if (params.length === 1 && Array.isArray(params[0])) {
        return stmt.get(...params[0]);
      }
      return stmt.get(...params);
    },
    run(...params: any[]) {
      if (params.length === 1 && Array.isArray(params[0])) {
        return stmt.run(...params[0]);
      }
      return stmt.run(...params);
    },
    raw: stmt,
  };
}

export const db = {
  close() {
    return rawDb.close();
  },
  exec(sql: string) {
    return rawDb.exec(sql);
  },
  prepare(sql: string) {
    return wrapStmt(rawDb.prepare(sql));
  },
  query(sql: string) {
    return wrapStmt(rawDb.prepare(sql));
  },
  transaction<T extends (...args: any[]) => any>(fn: T): T {
    return ((...args: any[]) => {
      rawDb.exec("BEGIN");
      try {
        const res = fn(...args);
        rawDb.exec("COMMIT");
        return res;
      } catch (err) {
        try { rawDb.exec("ROLLBACK"); } catch {}
        throw err;
      }
    }) as T;
  },
};

export function createSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS characters (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL UNIQUE,
      slug        TEXT NOT NULL UNIQUE,
      aliases     TEXT NOT NULL DEFAULT '',
      name_norm   TEXT NOT NULL,
      aliases_norm TEXT NOT NULL DEFAULT '',
      species     TEXT NOT NULL,
      faction     TEXT NOT NULL DEFAULT '',
      strength    INTEGER NOT NULL,
      mental      INTEGER NOT NULL,
      weapon      INTEGER NOT NULL,
      agility     INTEGER NOT NULL,
      experience  INTEGER NOT NULL,
      age         INTEGER NOT NULL,
      max_age     INTEGER NOT NULL,
      vigor       TEXT NOT NULL,
      power       REAL NOT NULL,
      blurb       TEXT NOT NULL DEFAULT '',
      guide_desc  TEXT NOT NULL DEFAULT '',
      guide_deep  TEXT NOT NULL DEFAULT '',
      books       TEXT NOT NULL DEFAULT '',
      duellable   INTEGER NOT NULL DEFAULT 1
    );
    CREATE INDEX IF NOT EXISTS idx_characters_name ON characters(name_norm);
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS fights (
      id           INTEGER PRIMARY KEY,
      winner_id    INTEGER NOT NULL REFERENCES characters(id),
      loser_id     INTEGER NOT NULL REFERENCES characters(id),
      winner_power REAL NOT NULL,
      loser_power  REAL NOT NULL,
      fought_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS places (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      slug        TEXT NOT NULL UNIQUE,
      name        TEXT NOT NULL,
      type        TEXT NOT NULL DEFAULT '',
      books       TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      deep        TEXT NOT NULL DEFAULT '',
      region      TEXT NOT NULL DEFAULT ''
    );
  `);
  // Older databases may predate the region column (contents-page grouping).
  const placeCols = (db.query("PRAGMA table_info(places)").all() as { name: string }[]).map((c) => c.name);
  if (!placeCols.includes("region")) db.exec("ALTER TABLE places ADD COLUMN region TEXT NOT NULL DEFAULT ''");
  const charCols = db.prepare("PRAGMA table_info(characters)").all().map((c: any) => c.name);
  if (!charCols.includes("duellable")) db.exec("ALTER TABLE characters ADD COLUMN duellable INTEGER NOT NULL DEFAULT 1");
  db.exec(`
    CREATE TABLE IF NOT EXISTS relations (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      owner       TEXT NOT NULL,
      other       TEXT NOT NULL,
      relation    TEXT NOT NULL,
      note        TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_relations_owner ON relations(owner);
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS dictionary (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      word      TEXT NOT NULL UNIQUE,
      word_norm TEXT NOT NULL,
      gloss     TEXT NOT NULL,
      origin    TEXT NOT NULL DEFAULT '',
      books     TEXT NOT NULL DEFAULT '',
      source    TEXT NOT NULL DEFAULT 'book'
    );
    CREATE INDEX IF NOT EXISTS idx_dictionary_norm ON dictionary(word_norm);
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS requests (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      kind      TEXT NOT NULL,
      name      TEXT NOT NULL,
      meaning   TEXT NOT NULL,
      book      TEXT NOT NULL DEFAULT '',
      email     TEXT NOT NULL DEFAULT '',
      delivered TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      slug        TEXT NOT NULL UNIQUE,
      title       TEXT NOT NULL,
      kicker      TEXT NOT NULL DEFAULT '',
      body        TEXT NOT NULL
    );
  `);
}

/** Open-time bootstrap: create tables and seed if the roster is missing. */
export async function ensureSeeded() {
  createSchema();
  const row = db.query("SELECT COUNT(*) AS n FROM characters").get() as { n: number };
  if (row.n === 0) await seedDatabase();
}
