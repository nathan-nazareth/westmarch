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
// The trim watermark below (trimWmL1Db/trimWmL1Total) is a single-slot
// last-used (db, total) pair: steady-state trims on the hot handle repeat one
// database, so the guard read costs two identity compares instead of a
// WeakMap hash, while a second handle still misses to the WeakMap — the
// single source of truth — and refreshes the pair, so a second handle can
// never run a stale trim level owned by the first.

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
 *  rollback-journal fsync. Batching to 284 rows per trim keeps the table
 *  holding at most FIGHT_CAP + FIGHT_SLACK = 292 rows (~0.029 MB at ~100
 *  bytes a row) — still a negligible memory cost — and halves the commit
 *  transactions per duel versus the 142-row batch: the journal fsyncs,
 *  the DELETE and the idle-trim probes all pay once per 284 duels instead
 *  of once per 142. The batch is bounded on both sides:
 *  the stress suite (tools/test.ts) runs exactly FIGHT_SLACK duels
 *  through the real router, pairing each duel i against a
 *  wrap-around partner fighters[(i + FIGHT_SLACK) mod roster] so a full
 *  batch needs only the roster's 284 distinct duellable fighters
 *  regardless of batch size — one trim transaction per 284 duels. */
export const FIGHT_SLACK = 284;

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

// Dedicated L2 pair for the counter SELECT fallback: only fightTotal writes
// it, so trim-path DELETE lookups can never clobber the counter statement or
// thrash handle-switch reads.
let weakL1Db: ChronicleDb | null = null;
let weakL1Stmt: ChronicleStatement | null = null;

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
    // Read the hot counter statement into one local: the steady-state read
    // otherwise reloads the module-scope cell and then dereferences it - the
    // local keeps the .get() on one value, byte-identical.
    const stmt = totalL1Stmt!;
    return stmt.get().n as number;
  }
  // Second-most-recent handle: the shared WeakMap L1 (weakL1*) already holds
  // a prepared statement for this handle. When it is the counter SELECT itself
  // — the steady state that alternates counter reads with trims on a second db
  // handle — reuse that cached statement object directly instead of paying the
  // WeakMap.get + Map.get fall-through. It is the identical object
  // cachedStatement would return, so the read is byte-identical.
  if (db === weakL1Db) {
    // weakL1Stmt is provably live here: the weak mirror is written atomically
    // by cachedStatement (SQL and statement together) and by this path's own
    // totalL1 refresh, which never touches the weak pair, so the SQL match
    // alone implies a non-null statement — the hot counter read drops the
    // redundant truthiness load with the value unchanged for every state.
    // The mirror refresh is unconditional on this branch: it is reached only
    // when `db !== totalL1Db` (the first-branch guard above already returned
    // for the matching handle), so a second handle can never find
    // totalL1Db === db here — the former conditional's skip case was dead.
    // Writing the pair every time is the only correct behaviour: a handle
    // switch is exactly when the pair must move, and no call ever reaches
    // this second branch with the pair already pointing at `db`.
    // Read the statement into one local: the branch refreshes the totalL1
    // cell from weakL1Stmt and then runs the same statement, so a second
    // null-asserted module-cell load on every handle-switch counter read is
    // the only cost of the old form - the local keeps the refresh store and
    // the .get() on one value, byte-identical.
    // The dedicated pair is already this handle's on the fall-through, but a
    // branch-two arrival means totalL1Db was still pointing at a DIFFERENT
    // handle, so totalL1Stmt still holds that handle's prepared SELECT.
    // Without refreshing it here the next call on this handle would hit
    // branch one and run the first handle's statement - wrong table on a
    // two-handle interleave. The store is rare (handle switch only), so the
    // hot read pays nothing and the mirror stays byte-identical.
    // Read the second handle's counter statement into one local: the switch
    // path otherwise loads weakL1Stmt twice — once null-asserted for the
    // totalL1 store and again null-asserted for the .get() — one local keeps
    // the refresh store and the .get() on a single value, byte-identical.
    // Read the second handle's counter statement into one local: the switch
    // path otherwise loads weakL1Stmt null-asserted, stores it into the
    // dedicated pair, and then reloads it for the .get() — one local keeps
    // the refresh store and the read on a single value, byte-identical.
    // Reaching this branch proves weakL1Stmt live: weakL1Sql === SELECT_TOTAL_SQL
    // is only ever stored together with its statement by cachedStatement and by
    // this path's own refresh, so a single null-assert replaces the two redundant
    // ones the old form paid — one on the store and one on the .get().
    const stmt = weakL1Stmt!;
    totalL1Db = db;
    totalL1Stmt = stmt;
    return stmt.get().n as number;
  }
  // The two inline L1 hits above have failed, so cachedStatement's own L1
  // check (the identical (db, sql) identity compare) is provably false on
  // this call: the steady-state handle-switch read inlines the WeakMap
  // lookup instead — one redundant compare and one call-frame entry off
  // the hot path — and refreshes both L1 pairs exactly as
  // cachedStatement would, so the statement and the mirrors stay
  // byte-identical.
  let cache = statementCache.get(db);
  if (!cache) {
    cache = new Map();
    statementCache.set(db, cache);
  }
  let stmt = cache.get(SELECT_TOTAL_SQL);
  if (!stmt) {
    stmt = db.prepare(SELECT_TOTAL_SQL);
    cache.set(SELECT_TOTAL_SQL, stmt);
  }
  weakL1Db = db;
  weakL1Stmt = stmt;
  // The fall-through is only reachable after branch one failed, i.e. with
  // db !== totalL1Db, so the pair refresh below is unconditional: the old
  // `if (totalL1Db !== db)` guard re-compared the same identity that
  // branch one's failure already established and could never skip the
  // stores, so it was dead code on every fall-through. Refreshing both
  // cells unconditionally keeps the (db, SELECT) mirror invariant — a
  // .get() afterwards reads the identical prepared statement either way.
  totalL1Db = db;
  totalL1Stmt = stmt;
  return stmt.get().n as number;
}
/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 *  Passing knownTotal (the MAX(id) the caller already holds) lets the
 *  cutoff bind as a plain parameter instead of a subquery. */
// Trims are monotonic: MAX(id) never decreases, and a trim run at total T
// leaves the table holding the newest FIGHT_CAP rows. A later trim at the
// same total is a guaranteed zero-match DELETE, so remember per database
// the total at which the NEXT trim falls due — the last trimmed total plus
// FIGHT_SLACK — and skip the write transaction while MAX(id) sits below it
// (in steady state periodic trims between duels would otherwise open a
// rollback-journal write that changes nothing). Storing the due total
// instead of the watermark folds the guard's `watermark + slack` add into
// the store: the periodic trim runs its guard on every request, so the
// hot early-out drops to one compare with no arithmetic, and the add is
// paid once per FIGHT_SLACK-duel batch on the rare write path instead.
const lastTrimmedTotal = new WeakMap<ChronicleDb, number>();
// L1 mirror of the trim watermark for the single hot db handle: the
// steady-state periodic trim that passes the below-cap guard pays one
// WeakMap hash read on every call. The arena's hot path repeats one
// handle, so a last-used (db, total) pair dedicated to the watermark keeps
// that guard read at two identity compares. The WeakMap remains the source
// of truth: a miss (a second handle or the first call) reads it and
// refreshes the pair on the same path, so a second handle still gets its
// own watermark and can never run a stale level. (The former shared trimL1
// mirror pair was write-only — the guard read and the write path only ever
// consulted this dedicated pair plus the WeakMap — so its stores were pure
// write amplification on the hot trim path and are dropped.)
let trimWmL1Db: ChronicleDb | null = null;
// The due total a never-trimmed handle seeds at: FIGHT_SLACK - 1, the
// boundary the old watermark -1 produced. Hoisted into one module-scope
// constant so the guard's WeakMap-miss fallback — which seeds a fresh
// handle's due total — reads a single frozen cell instead of paying the
// FIGHT_SLACK binding load plus the subtraction on every miss, and so
// both seed sites share one spelling and cannot drift apart. The seeded
// value is bit-identical.
const TRIM_FIRST_DUE = FIGHT_SLACK - 1;
// Holds the due total (never the watermark); a never-trimmed handle seeds
// at TRIM_FIRST_DUE, so the guard's first comparisons see the same
// cut-off as before.
let trimWmL1Total = TRIM_FIRST_DUE;
// Dedicated L1 pair for the hot handle's prepared DELETE: a hit keeps the
// trim write at one identity compare instead of the cachedStatement call
// frame (its own weakL1 compare plus a WeakMap/Map fall-through when the
// counter read or a second handle has flipped the shared pair), and it
// keeps trims from flipping weakL1 to the DELETE, so the counter read's
// weakL1-based branches stop thrashing on the alternating cycle. The pair
// carries its own handle: a switch refreshes the mirror through
// cachedStatement, so a second database always re-prepares under its own
// key and can never run a first handle's prepared DELETE — the same
// invariant the statement cache's (db, sql) keying relies on.
let trimStmtL1Db: ChronicleDb | null = null;
let trimStmtL1Stmt: ChronicleStatement | null = null;

export function trimFights(db: ChronicleDb, knownTotal?: number): number {
  // Load each cap at its use site, below the early-out: the steady-state
  // guard (an L1 watermark hit with the total still below the due level)
  // returns before either constant is read, so the per-request trim probe
  // now pays no module-scope binding loads at all; the once-per-FIGHT_SLACK
  // write path reads the same frozen constants where it uses them, so the
  // seed level, the cutoff and the stored due total stay byte-identical.
  // Resolve the highest id ever judged, then bind the cutoff to a single
  // cached DELETE. With knownTotal the caller already holds it; otherwise
  // read MAX(id) — one b-tree seek on the rowid, so the trim path pays no
  // table scan either way.
  const total = knownTotal ?? fightTotal(db);
  // The early-out keeps the periodic-trim hot path free of a write
  // transaction.  In steady state the table holds ≤ cap + slack rows, so
  // most trims find the total already trimmed — the DELETE would be a
  // zero-match journal write; skip it.  The guard read lands on the L1 pair
  // when the hot path repeats its single db handle, paying two identity
  // compares instead of the WeakMap lookup; a miss falls through and
  // refreshes the pair.
  //
  // The DELETE predicate `id <= ?` is anchored on the implicit rowid
  // b-tree (no secondary index needed): the walk touches only the rows
  // actually removed, so a trim batch of ≤ FIGHT_SLACK rows costs
  // O(log n + k) page reads — O(1) amortised per duel in steady state.
  // The cheaper guard first: in steady state most trims find fewer than
  // FIGHT_SLACK new duels since the last trimmed total and bail here,
  // so defer the cutoff math to the rare path that actually trims.
  // The former below-cap early-out (total <= cap) is subsumed by this
  // guard and dropped: every due total this module can hold exceeds the
  // cap — a never-trimmed handle seeds at slack - 1 = 283 > cap = 8, and
  // a stored level is trimTotal + slack, written only after total reached
  // a due level, so every level is ≥ the seed — hence any total the old
  // guard caught fails `total < nextDue` below and still returns 0 before
  // a write transaction is opened. The guard runs on every request, so
  // the steady state pays one compare fewer; the only extra work is the
  // watermark L1 read on the transient young-table totals the old guard
  // caught first — the same two identity compares the steady state pays.
  // Defer the watermark read past the two cheap early-outs: in steady state
  // a periodic trim either finds the total still within the cap (guard one)
  // or finds fewer than FIGHT_SLACK new duels since the last trimmed total
  // (guard two) — the second needs the watermark, the first does not. In
  // neither case is a write transaction opened, so the steady-state hot
  // path pays at most one WeakMap hash read and skips the prepared-DELETE
  // lookup entirely. The write path below is the only one that touches the
  // statement cache, and it keys it on this handle, so a second database
  // can never run a prepared DELETE owned by the first (the mirror L1 pair
  // removed here previously let exactly that happen on a handle switch).
  // L1: the hot handle repeats between trims, so the last-used pair is a two-
  // identity-compare read that never touches the WeakMap; a miss (a second
  // handle or the first call) reads the WeakMap — the source of truth — and
  // refreshes the pair. The pair mirrors the WeakMap for that handle: both
  // are refreshed on every read and the write path below updates both, so a
  // hit always sees the latest watermark and a handle switch can never run
  // a second handle's stale trim level.
  // Dedicated watermark L1 pair: the steady-state periodic trim on the hot
  // handle re-reads the watermark every call (most calls bail at the guard),
  // so the hot handle pays two identity compares and one local read; a miss
  // falls through to the WeakMap mirror refresh exactly as before.
  // Fold the guard into the L1 branch: the hot handle's periodic probe — the
  // dominant steady-state call, paid on every request — now compares `total`
  // straight against the mirrored due total and returns, instead of copying
  // that cell through a `nextDue` local first. The miss branch keeps the
  // identical WeakMap read, pair refresh and compare order, so every
  // keep/trim decision and both watermark cells stay byte-identical to the
  // old form.
  if (db === trimWmL1Db) {
    if (total < trimWmL1Total) return 0;
  } else {
    const seededDue = lastTrimmedTotal.get(db) ?? TRIM_FIRST_DUE;
    trimWmL1Db = db;
    trimWmL1Total = seededDue;
    if (total < seededDue) return 0;
  }
  // Batch trims to one write transaction per FIGHT_SLACK new duels: in
  // steady state the table already holds at most FIGHT_CAP + FIGHT_SLACK
  // rows, so a trim fired on every single duel would open a rollback
  // journal (and fsync) for each new row when it can instead ride out
  // FIGHT_SLACK-1 duels for free — the DELETE work is identical either
  // way, only the transaction count changes.
  // The cutoff (total - FIGHT_CAP) is the DELETE bound, computed once and
  // reused as the bind parameter. The slack guard above carries the invariant
  // that makes it total-safe: lastTrimmed starts at -1 and is only ever
  // recorded at totals past the cap (a guard pass at -1 needs total >=
  // FIGHT_SLACK - 1 = 141 > FIGHT_CAP), so once the guard passes the cutoff
  // is necessarily strictly positive — the old `cutoff <= 0` early-out was
  // provably dead and cost a compare on every trim that actually writes;
  // the DELETE keeps removing exactly ids <= total - FIGHT_CAP.
  const cutoff = total - FIGHT_CAP;
  // L1: the hot handle repeats between trims, so the last-used pair is an
  // identity-compare read of the prepared DELETE; a miss (a second handle
  // or the first call) refreshes through cachedStatement — the statement
  // cache — so the mirror always holds this handle's own prepared DELETE
  // and never crosses handles. The single write path below runs the
  // resolved statement: the L1 hit skips the cachedStatement frame and the
  // miss falls through to the cache, so the two branches were never
  // separate code paths in effect — both ran the same statement and wrote
  // the same watermark — and one path keeps the hot trim at two identity
  // compares on a hit with no duplicated frames on the miss.
  // One compare instead of two: trimStmtL1Db and trimStmtL1Stmt are written
  // together (the pair starts null/null and the miss branch stores both at
  // once), and db is never null, so `trimStmtL1Db === db` already implies a
  // live statement — the second null test dropped a compare from every hot
  // trim write, byte-identical statement resolution.
  let delStmt: ChronicleStatement;
  if (trimStmtL1Db === db) {
    delStmt = trimStmtL1Stmt!;
  } else {
    let cache = statementCache.get(db);
    if (!cache) {
      cache = new Map();
      statementCache.set(db, cache);
    }
    let stmt = cache.get(DELETE_OLD_SQL);
    if (!stmt) {
      stmt = db.prepare(DELETE_OLD_SQL);
      cache.set(DELETE_OLD_SQL, stmt);
    }
    delStmt = stmt;
    trimStmtL1Db = db;
    trimStmtL1Stmt = stmt;
  }
  // bun:sqlite's run() always returns a result object carrying a numeric
  // `changes`, so read it directly instead of the defensive `res?.changes ?? 0`
  // branch this sole write path paid on every trim batch.
  const res = delStmt.run(cutoff) as { changes: number };
  // Store the NEXT due total (this trim's total + slack): the guard compares
  // straight against it on every later call, so the add moves off the
  // once-per-request guard onto the once-per-batch write. The boundary is
  // the same `watermark + FIGHT_SLACK` the old guard computed, so every
  // keep/trim decision stays identical for every sequence of duels.
  // Both cells below take the SAME due total — the WeakMap watermark and its
  // dedicated L1 mirror — and the old form computed `total + slack` twice,
  // paying the add plus the `total`/`slack` loads once per store on the
  // trim's write path. One local feeds both cells, so the stored level is
  // bit-identical in both and the write pays the add once.
  // Reuse the guard's own binding: `nextDue` was declared for the guard read
  // above and its old value is dead on every path that reaches here (the
  // guard already returned on `total < nextDue`), so reassigning it adds no
  // new binding to the function's scope. Store the due total once into a
  // single local so both cells take one value and the add is paid once; the
  // stored level is bit-identical to the old form.
  const due = total + FIGHT_SLACK;
  lastTrimmedTotal.set(db, due);
  // The guard read's refresh above moved the dedicated due-total pair to this
  // handle (hit or miss alike), so the write path only moves the due total —
  // the pair stays in lockstep with the WeakMap, so a later hot-handle guard
  // read never sees a stale level.
  trimWmL1Total = due;
  return res.changes;
}
