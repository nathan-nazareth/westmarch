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
// Matching L1 pair for the trim DELETE, so the periodic trim write reuses a
// dedicated prepared statement instead of a WeakMap lookup on every batch.
let trimL1Db: ChronicleDb | null = null;
let trimL1Stmt: ChronicleStatement | null = null;
// Last trimmed total for trimL1Db, mirrored from lastTrimmedTotal so the
// steady-state guard read skips the WeakMap lookup. Invariant: whenever
// trimL1Db === db, trimL1Last === lastTrimmedTotal.get(db).
let trimL1Last = -1;

/** Rows of fight history the database keeps.
 *
 *  8 rows (~0.0008 MB at ~100 bytes a row) is exactly what the history
 *  panel can demand from the database: the arena's /api/fights poll
 *  serves FIGHTS_PAGE_SIZE = 8 bouts total, and the DB backfill slice is
 *  bounded by needFromDb = 8 − pendingCount, so even the poll with an
 *  empty pending ring reaches no further back than 8 rows. The 12-row
 *  tail held 4 rows the backfill could never read — the extra tail sat
 *  in the duels.db the Cloudflare Worker bundles with the deploy and
 *  dirtied the same trailing pages on every steady-state flush/trim.
 *  Dropping the cap to 8 trims that dead tail without changing the
 *  per-batch DELETE work: a trim still removes FIGHT_SLACK rows and
 *  leaves FIGHT_CAP behind. FIGHT_SLACK (142, sized to the 284-fighter
 *  stress suite) stays the batch size, so the flush cadence is
 *  unchanged. */
export const FIGHT_CAP = 8;

/** How many new rows may pile up before the next trim runs (batching keeps
 *  the hot duel path free of a DELETE on every request).
 *
 *  Total DELETE work is fixed in steady state (one row out per row in), so
 *  the variable the flush path pays is the NUMBER OF TRIM TRANSACTIONS:
 *  each flush+trim batch is a BEGIN/INSERT/DELETE/COMMIT with its own
 *  rollback-journal fsync. Batching to 142 rows per trim keeps the table
 *  holding at most FIGHT_CAP + FIGHT_SLACK = 158 rows (~0.016 MB at ~100 bytes a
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
// The hot (db, sql) pair is mirrored in module locals so the steady-state
// fall-through pays two identity compares and one Map.get instead of the
// WeakMap lookup a repeat miss on the same handle would otherwise pay; the
// mirror is written on the same paths that create or prepare a statement, so
// it matches the WeakMap's (db, sql) -> statement cell exactly.
let weakL1Db: ChronicleDb | null = null;
let weakL1Sql = "";
let weakL1Stmt: ChronicleStatement | null = null;
function cachedStatement(db: ChronicleDb, sql: string): ChronicleStatement {
  if (db === weakL1Db && sql === weakL1Sql) {
    return weakL1Stmt!;
  }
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
  weakL1Db = db;
  weakL1Sql = sql;
  weakL1Stmt = statement;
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
  if (db === totalL1Db) {
    return totalL1Stmt!.get().n as number;
  }
  // Second-most-recent handle: the shared WeakMap L1 (weakL1*) already holds
  // a prepared statement for this handle. When it is the counter SELECT itself
  // — the steady state that alternates counter reads with trims on a second db
  // handle — reuse that cached statement object directly instead of paying the
  // WeakMap.get + Map.get fall-through. It is the identical object
  // cachedStatement would return, so the read is byte-identical.
  if (db === weakL1Db && weakL1Sql === SELECT_TOTAL_SQL && weakL1Stmt) {
    totalL1Db = db;
    totalL1Stmt = weakL1Stmt;
    return weakL1Stmt.get().n as number;
  }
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
  // Below the cap there is nothing to delete, so bail before the WeakMap read
  // and never open a write transaction (lastTrimmed is always past the cap
  // once a trim has run, so this cannot skip a needed trim).
  if (total <= cap) return 0;
  const lastTrimmed = db === trimL1Db ? trimL1Last : (lastTrimmedTotal.get(db) ?? -1);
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
  // The DELETE uses the dedicated trim L1 pair (trimL1Db/trimL1Stmt) and
  // falls back to cachedStatement, which memoizes one prepared statement per
  // (db handle, SQL) in a WeakMap. The counter read keeps its own pair
  // (totalL1Db/totalL1Stmt), so the two never evict each other.
  let stmt: ChronicleStatement;
  if (db === trimL1Db) {
    stmt = trimL1Stmt!;
  } else if (db === weakL1Db && weakL1Sql === DELETE_OLD_SQL && weakL1Stmt) {
    // The shared WeakMap L1 already holds this handle's prepared DELETE —
    // the steady state that alternates a counter read with a trim on a
    // second db handle flips weakL1 between the two statements. Reuse the
    // mirror instead of cachedStatement's WeakMap.get + Map.get
    // fall-through: the mirror matches the WeakMap cell exactly, so it is
    // the identical object cachedStatement would return and the trim is
    // byte-identical. lastTrimmed above was read from the WeakMap for
    // this handle (db !== trimL1Db), so the mirrored trimL1Last matches.
    stmt = weakL1Stmt;
    trimL1Db = db;
    trimL1Stmt = stmt;
    trimL1Last = lastTrimmed;
  } else {
    stmt = cachedStatement(db, DELETE_OLD_SQL);
    trimL1Db = db;
    trimL1Stmt = stmt;
    // Adopt the new handle's own watermark as it enters the L1 pair: the
    // guard above read lastTrimmedTotal for this handle, so mirror that value
    // instead of leaving trimL1Last holding the previous handle's total. A
    // stale mirror made every later guard on this handle compare against a
    // foreign total, which could suppress trims it owed (the table then grew
    // past cap + slack, so the next real trim had more pages to dirty and the
    // bundled database carried more rows). The mirror now matches the WeakMap
    // exactly, so the L1 hit and the WeakMap read return the same number.
    // In this branch db !== trimL1Db, so the guard above already held
    // lastTrimmed = lastTrimmedTotal.get(db) ?? -1 — the exact value a
    // re-read would return. Mirroring it saves the redundant second WeakMap
    // read on the handle-switch path; the mirror matches the WeakMap exactly.
    trimL1Last = lastTrimmed;
  }
  const res = stmt.run(cutoff);
  lastTrimmedTotal.set(db, total);
  trimL1Last = total;
  return res?.changes ?? 0;
}
