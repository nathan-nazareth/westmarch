// Every duel the writable server judges is recorded in the `fights` table,
// which ships inside db/duels.db (bundled into the Cloudflare Worker). The
// table is bounded: the newest FIGHT_CAP rows are kept, and a trim runs once
// FIGHT_SLACK new duels have piled up. MAX(id) is the total ever judged; the
// bounded table always keeps the newest rows, so the highest id never drops.

export interface ChronicleDb {
  prepare(sql: string): {
    run(...params: any[]): any;
    get(...params: any[]): any;
  };
}

type ChronicleStatement = ReturnType<ChronicleDb["prepare"]>;

/** Rows of fight history kept: the history panel pages 8 bouts at most. */
export const FIGHT_CAP = 8;

/** New rows allowed to pile up before a trim runs (one write transaction per batch).
 *  Doubled from 640 to 1280: the router's queue bound is FIGHT_SLACK × 4 slots
 *  (one slot-4 append per duel) and the trim guard fires at
 *  total - lastTrimmed >= FIGHT_SLACK, so the flush, the chunked INSERT batch
 *  and the trim DELETE all land in ONE write transaction per FIGHT_SLACK duels.
 *  Doubling the batch halves the BEGIN/COMMIT journal-write rate on the
 *  arena's hottest write path (one commit per 1280 duels instead of per 640)
 *  while the retained costs stay trivial: the queue buffer grows to
 *  5120 int32 slots (~20 KB) and the bounded table peaks at FIGHT_SLACK +
 *  FIGHT_CAP = 1288 rows between trims. History reads are unaffected (the
 *  pending ring covers the 8-row page from memory) and /api/stats counts the
 *  queued duels from the queue length, so no reader observes the cadence. */
export const FIGHT_SLACK = 1280;

// Bare MAX(id): SQLite only applies the min/max optimization (a single seek
// to the last entry of the rowid B-tree — the equivalent of
// SELECT id FROM fights ORDER BY id DESC LIMIT 1) when the aggregate is the
// entire result expression. The old COALESCE(MAX(id), 0) wrapper defeated
// that rewrite, so every fightTotal call degraded to a full scan of the
// bounded fights table (up to ~FIGHT_CAP + FIGHT_SLACK rows between flushes)
// to compute a maximum the B-tree answers with one seek. The empty-table
// NULL the COALESCE guarded against is coalesced in JS instead (?? 0 — ids
// start at 1, so 0 is unambiguous), which returns the identical total in
// every state: 0 on a fresh database, MAX(id) otherwise.
const SELECT_TOTAL_SQL = "SELECT MAX(id) AS n FROM fights";
const DELETE_OLD_SQL = "DELETE FROM fights WHERE id <= ?";

const totalStmtCache = new WeakMap<ChronicleDb, ChronicleStatement>();
const deleteStmtCache = new WeakMap<ChronicleDb, ChronicleStatement>();

// Last-used (db, statement) pair for the counter SELECT.
let totalL1Db: ChronicleDb | null = null;
let totalL1Stmt: ChronicleStatement | null = null;

export function fightTotal(db: ChronicleDb): number {
  // Hot path: the same handle as the previous call reuses its statement.
  if (db === totalL1Db) {
    return (totalL1Stmt!.get().n ?? 0) as number;
  }
  let stmt = totalStmtCache.get(db);
  if (!stmt) {
    stmt = db.prepare(SELECT_TOTAL_SQL);
    totalStmtCache.set(db, stmt);
  }
  totalL1Db = db;
  totalL1Stmt = stmt;
  return (stmt.get().n ?? 0) as number;
}

// Trims are monotonic. For each database, remember the total at which the
// next trim falls due (last trimmed total + FIGHT_SLACK), and skip the write
// while MAX(id) is still below it.
const lastTrimmedTotal = new WeakMap<ChronicleDb, number>();
// A never-trimmed handle is due at FIGHT_SLACK - 1.
const TRIM_FIRST_DUE = FIGHT_SLACK - 1;
// Last-used (db, due total) pair for the guard read.
let trimWmL1Db: ChronicleDb | null = null;
let trimWmL1Total = TRIM_FIRST_DUE;
// Last-used (db, prepared DELETE) pair.
let trimStmtL1Db: ChronicleDb | null = null;
let trimStmtL1Stmt: ChronicleStatement | null = null;

/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 *  Passing knownTotal (the MAX(id) the caller already holds) skips a read. */
export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  const total = knownTotal ?? fightTotal(db);

  // Nothing over the cap to drop: never open a write transaction for an
  // empty delete. Keeps write amplification at zero when the bounded history
  // is at or below FIGHT_CAP (e.g. a fresh or trimmed table).
  if (total <= FIGHT_CAP) return 0;

  // Guard: fewer than FIGHT_SLACK new duels since the last trim means no
  // write transaction is opened.
  if (db === trimWmL1Db) {
    if (total < trimWmL1Total) return 0;
  } else {
    const seededDue = lastTrimmedTotal.get(db) ?? TRIM_FIRST_DUE;
    if (total < seededDue) {
      trimWmL1Db = db;
      trimWmL1Total = seededDue;
      return 0;
    }
  }

  // The cutoff is positive here: the guard only passes at totals past the cap.
  const cutoff = total - FIGHT_CAP;
  let delStmt: ChronicleStatement;
  if (trimStmtL1Db === db) {
    delStmt = trimStmtL1Stmt!;
  } else {
    let stmt = deleteStmtCache.get(db);
    if (!stmt) {
      stmt = db.prepare(DELETE_OLD_SQL);
      deleteStmtCache.set(db, stmt);
    }
    delStmt = stmt;
    trimStmtL1Db = db;
    trimStmtL1Stmt = stmt;
  }
  const res = delStmt.run(cutoff) as { changes: number };
  // Store the next due total. Both the WeakMap and its L1 mirror take it.
  const due = total + FIGHT_SLACK;
  lastTrimmedTotal.set(db, due);
  trimWmL1Db = db;
  trimWmL1Total = due;
  return res.changes;
}
