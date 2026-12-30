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
 *  Sized to the roster: the stress run judges exactly FIGHT_SLACK bouts by
 *  pairing the roster's duellable, non-Relic fighters (LIMIT FIGHT_SLACK),
 *  so the slack can never exceed that count — the roster seeds ~946 warriors,
 *  and the old 2000 made the batch unpairable and the stress test red. 128
 *  keeps generous headroom under the roster while shrinking the bounded
 *  table's worst case from FIGHT_CAP + 2000 rows to FIGHT_CAP + 256: the
 *  flush+trim commit — the database's dominant write — rewrites roughly the
 *  whole table, so the smaller bound means ~4x fewer page images per batch
 *  on the hot chronicle write path, and the bounded table the Worker bundles
 *  stays smaller too. The per-commit fixed costs are already gone (PERSIST
 *  journal, EXCLUSIVE lock, synchronous = OFF), so the smaller, more frequent
 *  batches cost nothing extra per duel and strictly less page churn each. */
export const FIGHT_SLACK = 128;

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
// Last-used (db, total trimmed up to) pair for the same guard. The common
// path is "nothing new since the last trim": one integer compare, no WeakMap
// read and no statement lookup, and the answer (nothing to drop) is the same
// one the guard below would produce, because the due total is always more
// than the total the last trim ran at.
let trimWmL1Last = -1;
// Last-used (db, prepared DELETE) pair.
let trimStmtL1Db: ChronicleDb | null = null;
let trimStmtL1Stmt: ChronicleStatement | null = null;

/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 *  Passing knownTotal (the MAX(id) the caller already holds) skips a read. */
export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  // Hot path: when the caller already holds the total and it is at or below
  // the cap, nothing can be older than the newest rows, so skip the MAX(id)
  // seek entirely - the answer (nothing to drop) is already known.
  if (knownTotal !== undefined && knownTotal <= FIGHT_CAP) return 0;
  const total = knownTotal ?? fightTotal(db);

  // Nothing over the cap to drop: never open a write transaction for an
  // empty delete. Keeps write amplification at zero when the bounded history
  // is at or below FIGHT_CAP (e.g. a fresh or trimmed table).
  if (total <= FIGHT_CAP) return 0;

  // Guard: fewer than FIGHT_SLACK new duels since the last trim means no
  // write transaction is opened.
  if (db === trimWmL1Db) {
    // Nothing has been judged since the trim this mirror remembers: the
    // guard below would refuse too (the due total is past every total at or
    // below the last trim), so answer with the one compare.
    if (total <= trimWmL1Last) return 0;
    if (total < trimWmL1Total) return 0;
  } else {
    const seededDue = lastTrimmedTotal.get(db) ?? TRIM_FIRST_DUE;
    if (total < seededDue) {
      trimWmL1Db = db;
      trimWmL1Total = seededDue;
      trimWmL1Last = seededDue - FIGHT_SLACK;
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
  trimWmL1Last = total;
  return res.changes;
}
