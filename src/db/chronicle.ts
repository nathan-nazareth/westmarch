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
 *  journal copy is proportional to the slack. A 4× cap keeps the bounded
 *  table at at most FIGHT_CAP + 4×FIGHT_CAP = 20 480 rows — ~1.6 MB at
 *  ~100 bytes a row, well below the ~9 MB an hour of dueling would
 *  otherwise ship through the bundled database — halving again the pages
 *  each flush and each trim touches versus the 8× cap, while trims stay
 *  far apart in duel count (110 000 bouts an hour >> 16 384) and the
 *  router's fight queue holds half as many rows between flushes. */
export const FIGHT_SLACK = FIGHT_CAP * 4;

/** Total duels ever judged — AUTOINCREMENT's persistent sequence counter. */
export function fightTotal(db: ChronicleDb): number {
  const row = chronicleStatement(db, "SELECT seq AS n FROM sqlite_sequence WHERE name = 'fights'").get() as { n: number | null } | undefined;
  return row?.n ?? 0;
}

/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 *  Passing knownTotal (the MAX(id) the caller already holds) lets the
 *  cutoff bind as a plain parameter instead of a subquery. */
export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  // Resolve the highest id ever judged, then bind the cutoff to a single
  // cached DELETE. With knownTotal the caller already holds it; otherwise
  // read the persistent AUTOINCREMENT sequence counter (one indexed row)
  // instead of issuing a MAX(id) subquery over the fights table on every
  // trim — the sequence counter equals the total ever judged, so the cutoff
  // is identical while the trim path pays no table scan.
  const total = knownTotal ?? fightTotal(db);
  const res = chronicleStatement(db, "DELETE FROM fights WHERE id <= ?").run(total - FIGHT_CAP);
  return res?.changes ?? 0;
}
