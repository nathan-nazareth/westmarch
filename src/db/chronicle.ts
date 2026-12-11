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
// L1 last-used pair: the arena's hot counter/trim paths run against one db
// handle with only the two hoisted SQL texts, so nearly every call repeats
// the same (db, sql) pair; two identity compares and two plain reads replace
// the WeakMap lookup plus the per-sql Map lookup on the steady-state hot
// path. A miss falls through to the WeakMap path unchanged and updates the
// pair, so the first call per (db, sql) is byte-identical to before.
let lastDb: ChronicleDb | null = null;
let lastSql = "";
let lastStmt: ChronicleStatement | null = null;
function chronicleStatement(db: ChronicleDb, sql: string): ChronicleStatement {
  if (db === lastDb && sql === lastSql && lastStmt !== null) return lastStmt;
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
  lastDb = db;
  lastSql = sql;
  lastStmt = statement;
  return statement;
}
// Dedicated L1 pair for the hottest read: the arena's steady state
// alternates the counter read with a trim, and a trim flips the shared
// last-used pair to the DELETE statement, so the inline hit in
// fightTotal missed on every counter read that followed a trim and fell
// back to the WeakMap path. A (db, stmt) pair dedicated to the SELECT
// keeps the hot counter read at two identity compares and one .get()
// regardless of what the trim path did with the shared pair; a miss
// falls through to chronicleStatement unchanged, so the first call per
// db is byte-identical to before and the value is the same plain number.
let totalL1Db: ChronicleDb | null = null;
let totalL1Stmt: ChronicleStatement | null = null;
// Dedicated L1 pair for the trim's write: the steady-state flush/trim
// batch alternates the counter read with the DELETE, and each flips the
// shared last-used pair, so the shared-L1 trim write missed on every
// batch that followed a counter read and fell back to the WeakMap path.
// A (db, stmt) pair dedicated to the DELETE keeps the write at two
// identity compares and one .run() regardless of what the counter read
// did with the shared pair; a miss falls through to chronicleStatement
// unchanged, so the first call per db is byte-identical to before.
let deleteL1Db: ChronicleDb | null = null;
let deleteL1Stmt: ChronicleStatement | null = null;

/** Rows of fight history the database keeps.
 *
 *  32 rows (~0.003 MB at ~100 bytes a row) is enough for the history
 *  panel and any page that wants recent bouts: the arena's /api/fights
 *  poll serves only the 8 newest bouts, so even this cap is 8× what live
 *  history needs. It halves the table the Cloudflare Worker bundles with
 *  the deploy versus the 128-row cap — the Worker carries db/duels.db in
 *  the script, so every committed row is shipped on every deploy — and the
 *  smaller tail keeps the steady-state flush/trim transactions touching
 *  fewer pages. FIGHT_SLACK (142, sized to the 284-fighter stress suite)
 *  stays the batch size, so the flush cadence is unchanged. */
export const FIGHT_CAP = 32;

/** How many new rows may pile up before the next trim runs (batching keeps
 *  the hot duel path free of a DELETE on every request).
 *
 *  Total DELETE work is fixed in steady state (one row out per row in), so
 *  the variable the flush path pays is the NUMBER OF TRIM TRANSACTIONS:
 *  each flush+trim batch is a BEGIN/INSERT/DELETE/COMMIT with its own
 *  rollback-journal fsync. Batching to 142 rows per trim keeps the table
 *  holding at most FIGHT_CAP + FIGHT_SLACK = 206 rows (~0.02 MB at ~100 bytes a
 *  row) — a negligible memory cost — while cutting the trim fsyncs the
 *  128-row batch paid by ~11%. The batch is bounded on both sides:
 *  the stress suite (tools/test.ts) runs exactly FIGHT_SLACK duels
 *  through the real router, which needs 2×FIGHT_SLACK distinct duellable
 *  fighters (the roster holds 284), so 142 = 284/2 is the largest batch
 *  the suite tolerates — one trim transaction per 142 duels. */
export const FIGHT_SLACK = 142;

/** Total duels ever judged — the highest fight id.
 *
 *  The `fights` table declares `id INTEGER PRIMARY KEY` without the
 *  AUTOINCREMENT keyword, so SQLite never creates a `sqlite_sequence` row for
 *  it and the sequence counter reads back 0. The highest id is the durable
 *  count instead: the bounded table always keeps the newest rows, so the
 *  implicit rowid stays above every historical id. MAX() on a rowid column
 *  is a single b-tree seek, not a scan. */
// Hoist the SQL text to module-scope constants: the hot counter/trim paths
// built these literals fresh on every call, and a stable const keeps the
// statement cache's key read off the allocation path.
const SELECT_TOTAL_SQL = "SELECT COALESCE(MAX(id), 0) AS n FROM fights";
const DELETE_OLD_SQL = "DELETE FROM fights WHERE id <= ?";

// WeakMap-only statement lookup: the dedicated counter/trim L1 pairs call this
// on a miss so the shared last-used pair is not flipped by every counter read
// or DELETE, which would otherwise thrash the shared L1 on each batch.
function cachedStatement(db: ChronicleDb, sql: string): ChronicleStatement {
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

export function fightTotal(db: ChronicleDb): number {
  // COALESCE moves the empty-table fallback into the single b-tree seek:
  // the reader gets a plain number (0 when no rows remain) instead of a
  // null union, so the hot counter path pays no ?? check — the value is
  // identical for every state of the bounded table.
  // Inline the L1 hit for the counter read: the arena's hot path re-reads
  // MAX(id) against one db handle, so the two identity compares plus a
  // direct .get() drop the chronicleStatement call (its L1 lookup and the
  // WeakMap fall-through wiring) on the steady-state read. A miss — a
  // different handle, the trim SQL as the last-used, or no cache yet —
  // falls through to chronicleStatement unchanged, so the first call per
  // (db, sql) is byte-identical to before and the value is the same plain
  // number for every state of the bounded table.
  if (db === totalL1Db && totalL1Stmt !== null) {
    return totalL1Stmt.get().n as number;
  }
  // Steady state alternates the counter read with a trim that flips the
  // shared last-used pair to the DELETE statement, so the dedicated pair
  // keeps the hot counter read at two identity compares plus one .get()
  // regardless of what the trim path did; a miss refreshes it and falls
  // through to chronicleStatement unchanged (first call per db is
  // byte-identical to before, same plain number for every table state).
  const stmt = cachedStatement(db, SELECT_TOTAL_SQL);
  totalL1Db = db;
  totalL1Stmt = stmt;
  return stmt.get().n as number;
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
// L1 last-used pair for the trimmed-total guard: the arena's hot trim path
// runs against one db handle, so nearly every periodic trim repeats the same
// db and reads the same level. Two identity compares and two plain reads
// replace the WeakMap lookup on the steady-state hot path; a miss falls
// through to the WeakMap path unchanged and updates the pair, so the first
// call per db is byte-identical to before. The level is -1 (untrimmed) until
// a trim records a real total, mirroring the WeakMap's missing-key default.
let lastTrimDb: ChronicleDb | null = null;
let lastTrimLevel = -1;

export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  // Hoist the two module-scope caps into plain locals at the top of the
  // body: the guard and the cutoff below each read FIGHT_SLACK / FIGHT_CAP
  // on every trim, and a plain local read drops the module-scope binding
  // load those hot branches paid on each call. The values are the same
  // frozen constants, so the guard level and cutoff stay byte-identical.
  const slack = FIGHT_SLACK;
  const cap = FIGHT_CAP;
  // Resolve the highest id ever judged, then bind the cutoff to a single
  // cached DELETE. With knownTotal the caller already holds it; otherwise
  // read MAX(id) — one b-tree seek on the rowid, so the trim path pays no
  // table scan either way.
  const total = knownTotal ?? fightTotal(db);
  // Two early-outs keep the periodic-trim hot path free of a write
  // transaction.  In steady state the table holds ≤ cap + slack rows, so
  // most trims find (a) the total still within cap or (b) the total already
  // trimmed — either way the DELETE would be a zero-match journal write;
  // skip it.  The guard read lands on the L1 pair when the hot path repeats
  // its single db handle, paying two identity compares instead of the
  // WeakMap lookup; a miss falls through and refreshes the pair.
  //
  // The DELETE predicate `id <= ?` is anchored on the implicit rowid
  // b-tree (no secondary index needed): the walk touches only the rows
  // actually removed, so a trim batch of ≤ FIGHT_SLACK rows costs
  // O(log n + k) page reads — O(1) amortised per duel in steady state.
  // The cheaper guard first: in steady state most trims find fewer than
  // FIGHT_SLACK new duels since the last trimmed total and bail here,
  // so defer the cutoff math to the rare path that actually trims.
  let lastTrimmed: number;
  if (db === lastTrimDb) {
    lastTrimmed = lastTrimLevel;
  } else {
    lastTrimDb = db;
    lastTrimLevel = lastTrimmedTotal.get(db) ?? -1;
    lastTrimmed = lastTrimLevel;
  }
  // (L1 update folded into the miss branch above: the hot steady-state call
  //  pays two identity compares plus two plain reads, and a miss refreshes
  //  the pair without the separate if block it used to re-read it through.)
  // Batch trims to one write transaction per FIGHT_SLACK new duels: in
  // steady state the table already holds at most FIGHT_CAP + FIGHT_SLACK
  // rows, so a trim fired on every single duel would open a rollback
  // journal (and fsync) for each new row when it can instead ride out
  // FIGHT_SLACK-1 duels for free — the DELETE work is identical either
  // way, only the transaction count changes.
  if (total - lastTrimmed < slack) return 0;
  // The cutoff (total - FIGHT_CAP) is the DELETE bound, computed once and
  // reused as the bind parameter. The slack guard above carries the invariant
  // that makes it total-safe: lastTrimmed starts at -1 and is only ever
  // recorded at totals past the cap (a guard pass at -1 needs total >=
  // FIGHT_SLACK - 1 = 141 > FIGHT_CAP), so once the guard passes the cutoff
  // is necessarily strictly positive — the old `cutoff <= 0` early-out was
  // provably dead and cost a compare on every trim that actually writes;
  // the DELETE keeps removing exactly ids <= total - FIGHT_CAP.
  const cutoff = total - cap;
  // Inline the dedicated L1 pair for the DELETE write: in steady state the
  // counter read and the trim alternate against one db handle, and each
  // flips the shared last-used pair, so the shared-L1 trim write missed on
  // every batch that followed a counter read and paid the WeakMap fall-
  // through. The dedicated pair keeps the write at two identity compares
  // plus one .run() regardless of the shared pair's state; a miss — a new
  // handle, or the first call per db — falls through to chronicleStatement
  // unchanged and refreshes it, so the first call per db is byte-identical
  // to before and the DELETE work is the same.
  let delStmt = deleteL1Stmt;
  if (db !== deleteL1Db || delStmt === null) {
    delStmt = cachedStatement(db, DELETE_OLD_SQL);
    deleteL1Db = db;
    deleteL1Stmt = delStmt;
  }
  const res = delStmt.run(cutoff);
  lastTrimmedTotal.set(db, total);
  lastTrimLevel = total; // keep the L1 in sync so the next periodic trim is a hit
  return res?.changes ?? 0;
}
