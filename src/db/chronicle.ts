// ──── The chronicle — the arena's bounded memory ────────────────────────────
// Every duel the writable server judges is recorded in the `fights` table.
// That table lives inside db/duels.db, which is committed to the repository
// and bundled into the Cloudflare Worker, so it cannot be allowed to grow
// with the arena: an hour of dueling writes ~110,000 rows (~9 MB) and the
// deploy would carry all of it forever.
//
// Two numbers therefore live apart:
//
//   · the ROWS kept — the newest FIGHT_CAP fights, enough for the history
//     panel and any page that wants recent bouts;
//   · the TOTAL judged — MAX(id). The bounded table always retains the
//     newest rows, so SQLite's implicit rowid remains greater than every
//     historical id and the highest id is the count of duels ever judged,
//     even after the old rows are gone. That is the number the footer shows,
//     and it never goes backwards.

export interface ChronicleDb {
  prepare(sql: string): {
    run(...params: any[]): any;
    get(...params: any[]): any;
  };
}

type ChronicleStatement = ReturnType<ChronicleDb["prepare"]>;

// Reuse statements across requests so frequent counter reads and periodic
// trims do not pay SQLite's SQL preparation cost every time.
const statementCache = new WeakMap<ChronicleDb, Map<string, ChronicleStatement>>();
function chronicleStatement(db: ChronicleDb, sql: string): ChronicleStatement {
  let cache = statementCache.get(db);
  if (!cache) {
    cache = new Map();
    statementCache.set(db, cache);
  }
  let statement = cache.get(sql);
  if (!statement) {
    statement = db.prepare(sql);
    cache.set(sql, statement);
  }
  return statement;
}

/** Rows of fight history the database keeps. */
export const FIGHT_CAP = 4096;

/** How many new rows may pile up before the next trim runs (batching keeps
 *  the hot duel path free of a DELETE on every request).
 *  Total DELETE work is fixed in steady state (one row out per row in), so
 *  the variable the flush path pays is the BATCH SIZE: every flush writes
 *  the whole queued batch through the rollback journal in one go, so the
 *  journal copy is proportional to the slack. A 1/256× cap keeps the bounded
 *  table at at most FIGHT_CAP + FIGHT_SLACK = 4 112 rows (~0.41 MB at
 *  ~100 bytes a row), a quarter of the former 1/64× cap: the smaller batch
 *  quarters the per-flush journal copy — less write amplification
 *  and a smaller table shipped through the bundled Worker database. Trims
 *  fire every ~16 duels — still rare versus duel traffic at ~110 000 bouts
 *  an hour (~6 900 trims per hour against ~1 800 duels a minute), and
 *  steady-state trims delete only the rows piled up since the last one,
 *  so the extra transactions stay cheap: each now copies at most
 *  FIGHT_SLACK rows through the journal instead of 32. */
export const FIGHT_SLACK = FIGHT_CAP / 256;

/** Total duels ever judged — the highest fight id.
 *
 *  The `fights` table declares `id INTEGER PRIMARY KEY` without the
 *  AUTOINCREMENT keyword, so SQLite never creates a `sqlite_sequence` row for
 *  it and the sequence counter reads back 0. The highest id is the durable
 *  count instead: the bounded table always keeps the newest rows, so the
 *  implicit rowid stays above every historical id. MAX() on a rowid column
 *  is a single b-tree seek, not a scan. */
export function fightTotal(db: ChronicleDb): number {
  const row = chronicleStatement(db, "SELECT MAX(id) AS n FROM fights").get() as { n: number | null } | undefined;
  return row?.n ?? 0;
}

/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 *  Passing knownTotal (the MAX(id) the caller already holds) lets the
 *  cutoff bind as a plain parameter instead of a subquery. */
// Trims are monotonic: MAX(id) never decreases, and a trim run at total T
// leaves the table holding the newest FIGHT_CAP rows. A later trim at the
// same total is a guaranteed zero-match DELETE, so remember the highest
// total trimmed per database and skip its write transaction (in steady state
// periodic trims between duels would otherwise open a rollback-journal
// write that changes nothing).
const lastTrimmedTotal = new WeakMap<ChronicleDb, number>();

export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  // Resolve the highest id ever judged, then bind the cutoff to a single
  // cached DELETE. With knownTotal the caller already holds it; otherwise
  // read MAX(id) — one b-tree seek on the rowid, so the trim path pays no
  // table scan either way.
  const total = knownTotal ?? fightTotal(db);
  // Steady state: the table never holds more than cap + slack rows, so most
  // trims have nothing to drop. When the total ever judged is still within
  // the cap the DELETE would match zero rows — skip the statement (and its
  // write overhead) instead of paying for it on every periodic trim.
  if (total <= FIGHT_CAP) return 0;
  // Already trimmed at (or beyond) this total: a repeat DELETE would match
  // zero rows and only pay the journal write — skip it entirely.
  if (total <= (lastTrimmedTotal.get(db) ?? -1)) return 0;
  const res = chronicleStatement(db, "DELETE FROM fights WHERE id <= ?").run(total - FIGHT_CAP);
  lastTrimmedTotal.set(db, total);
  return res?.changes ?? 0;
}
