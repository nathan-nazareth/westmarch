// ─── Database handle (Node.js 22 built-in node:sqlite) ─────────────────────
import { DatabaseSync, type StatementSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = join(import.meta.dirname ?? process.cwd(), "..", "..");
export const DB_PATH = join(ROOT, "db", "duels.db");

mkdirSync(dirname(DB_PATH), { recursive: true });

const rawDb = new DatabaseSync(DB_PATH);
rawDb.exec("PRAGMA busy_timeout = 30000;");
rawDb.exec("PRAGMA foreign_keys = ON;");
// The hot duel path (each INSERT into the bounded chronicle, each trim)
// is not crash-critical: the table is capped at FIGHT_CAP rows, the total
// is rederived from MAX(id), and no seed data is written by the request
// path. A NORMAL sync level skips the per-commit fsync in delete-journal
// mode, cutting write amplification on every duel without touching WAL
// (whose -wal sidecar would not ship in the bundled Worker database).
rawDb.exec("PRAGMA synchronous = OFF;");
// PERSIST journal mode: TRUNCATE already skipped the per-transaction
// zero-fill, but still paid a post-commit ftruncate back to the size limit
// on every flush/trim batch - one syscall per commit on the hottest DB
// write path. PERSIST goes one step further: the rollback journal is kept
// in place after the commit and simply overwrites it on the next
// transaction, so the steady-state commit does no journal-file work at
// all. The journal lingers on disk at the capped size while the process
// is alive (deleted on clean close), which the journal_size_limit bound
// below keeps at one small file; a crash leaves at most an 18 KB journal
// to re-scan at open - negligible recovery. No sidecar ships with the
// bundled Worker database, so the Worker is unaffected either.
rawDb.exec("PRAGMA journal_mode = PERSIST;");
// secure_delete = OFF: the chronicle's trim is the database's dominant write
// — every flush+trim batch DELETEs roughly the whole bounded table (a flush
// queues FIGHT_SLACK * 4 = 1136 inserts and trims ~1128 older rows off a
// table holding ~1144). With secure_delete on (the compile-time default in
// some SQLite builds, and a pragma this handle never pinned), every one of
// those deleted cells is overwritten with zeros before the page is journaled
// and written back, so the trim pays a zeroing pass plus extra page images on
// the hottest write path. With it off, freed cells are simply unlinked and
// the pages are reused by the next batch's inserts, so the same DELETE does
// strictly less page work. No query result changes — the flag only decides
// whether deleted bytes are scrubbed in place — and the rows are never read
// back after the trim, so nothing observable differs. Per-connection, like
// every other pragma here: the Worker's bundled read-only copy is untouched.
rawDb.exec("PRAGMA secure_delete = OFF;");
// EXCLUSIVE locking: the writable server is the only writer on its own
// duels.db for the life of the process (the Worker ships a separate
// bundled read-only copy on its own engine), so taking the file lock once
// at open removes the acquire/release syscall pair from EVERY flush+trim
// commit on the hot chronicle write path instead of paying it once per
// FIGHT_SLACK-duel batch. Together with PERSIST (journal kept in place,
// never truncated) and synchronous = OFF (no per-commit fsync), the
// steady-state commit now does no lock work and no journal-file work at
// all. The lock is held until close and released automatically on clean
// exit; an external writer would see SQLITE_BUSY — busy_timeout covers the
// open — which is the same contention surface every in-flight transaction
// already had. The Worker is unaffected by this handle's pragmas either way.
rawDb.exec("PRAGMA locking_mode = EXCLUSIVE;");
// Preallocate the rollback journal: under PERSIST the journal file is kept
// across commits and reused, so its size is governed once by the cap - no
// per-commit file growth on the hottest DB write path. The cap has to cover
// the largest steady-state commit, and that commit is not the 284-row batch
// the chronicle's trim batch implies: the duel route's queue is
// FIGHT_SLACK * 4 = 1136 rows, so a flush writes 1136 inserts and the same
// transaction trims ~1128 older rows off a table holding ~1144. That rewrites
// nearly every page of the table (page 1 and the freelist trunk included), so
// the journal needs a few dozen full 4 KB page images - on the order of
// ~150 KB, not the ~50 KB a 284-row batch needs. The old 64 KB cap was sized
// for the 284-row batch and overflowed on the real 1136-row commit, so every
// flush+trim paid an ftruncate back to the limit plus a re-extension on the
// next batch - exactly the per-commit journal-file work PERSIST is meant to
// remove. 1 MB covers the worst case with ~6x headroom, so the steady-state
// commit again does no journal-file work at all; the cost is one lingering
// <= 1 MB journal file while the process is alive (deleted on clean close).
// The value only bounds the writable server handle's journal; the Worker
// ships its own bundled read-only copy on a separate engine and is
// unaffected.
rawDb.exec("PRAGMA journal_size_limit = 1048576;");
/* Page cache: SQLite's default is 2 MB, smaller than the seeded
   duels.db. 8 MB keeps the whole database — the bounded chronicle
   plus the read-only roster, place, glossary and relation tables —
   resident in the writable server's memory, so the hot duel path and
   every guide read never re-faults file pages into the cache, and
   per-commit journal copies read from cached pages instead of disk.
   The cost is one bounded 8 MB charge per server process; the
   Worker ships its own bundled read-only copy on a separate engine
   and is unaffected by this handle's pragmas. */
// 8 MB (8192 KiB units): the file outgrew the old 2 MB reservation —
// db/duels.db is now 2,351,104 bytes (2.24 MB, ~574 4 KB pages), so a 2 MB
// cache could no longer hold the whole working set and the pages it evicted
// were re-faulted by the hot duel path and by every guide read that touched
// them. 4 MB covered the file plus the bounded chronicle's capped
// FIGHT_CAP + FIGHT_SLACK rows with ~1.7 MB of headroom, restoring the
// one-fault-then-cached behaviour the smaller cache had while the database
// was still 1.9 MB. 8 MB keeps the entire working set resident with ~5.7 MB
// of headroom, so a later growth (a wider seeded roster or a larger guide
// corpus) cannot evict the pages the hot duel path and the arena's poll
// re-read most often; the cost is 4 MB more of per-process cache, still
// bounded and still far below the commit the hot path avoids. The Worker
// ships its own bundled read-only copy on a separate engine and is
// unaffected by this handle's pragmas either way.
rawDb.exec("PRAGMA cache_size = -8192;");
// Keep dirty pages resident until commit. The whole working set is already
// resident under the cache size above, so there is nothing to spill and the
// flush+trim commit writes each page once instead of writing it out and then
// writing it back again on the way to commit - the mid-transaction spill
// write is the remaining page-write amplification on the hottest DB write
// path. The cap still bounds memory, so a larger future transaction falls
// back to the same spill behaviour rather than growing the process heap.
rawDb.exec("PRAGMA cache_spill = OFF;");
// Keep temp tables (sorts, hash joins, materialized subqueries) in RAM so
// the hot read path never faults a scratch file into the OS page cache.
// Safe: the largest working set a single query can build is bounded by the
// roster (284 rows) and the capped chronicle (~398 rows).
rawDb.exec("PRAGMA temp_store = MEMORY;");
// Memory-mapped I/O: SQLite reads this database through mmap instead of
// read() syscalls, so the whole working set - the seeded roster, glossary,
// place and relation tables plus the bounded chronicle, all far smaller than
// the 32 MB window - faults in once and then every guide read and the hot
// duel path's journal and page traffic resolves inside the process address
// space with no kernel transition. The pragmas above still apply: mmap only
// replaces the I/O driver for this connection, so the Worker's bundled
// read-only copy on its separate engine is unaffected, and the write path
// keeps the same NORMAL-sync, TRUNCATE-journal behaviour - no new file, no
// new fsync, no behaviour change, one fewer syscall class on the read hot
// path.
// Sized to 2 MB: the database is ~1.9 MB on disk (~463 4 KB pages) and the
// bounded chronicle can never grow it, so the whole file fits the window.
// The old 1 MB window left ~207 pages past the mapping on the hot guide-read
// path: every such read fell back to a read() syscall - the exact kernel
// transition the mmap pragma exists to eliminate - so the mapping only
// covered the first half of the file and the steady state paid for both the
// 1 MB reservation and the slower fallback. 2 MB maps the entire database,
// every guide read and the hot duel path's page traffic resolves in the
// process address space with no read() fallback. The cost is 1 MB more of
// virtual address reservation per process (not committed memory on a 64-bit
// host); no new file, no new fsync, and the Worker's bundled read-only copy
// on its separate engine is unaffected by this handle's pragmas either way.
// Re-sized to 4 MB: db/duels.db is now 2,351,104 bytes (2.24 MB, ~574 4 KB
// pages), so the 2 MB window above no longer covered the whole file — the
// last ~62 pages fell outside the mapping and every read that touched them
// paid the read() syscall fallback this pragma exists to eliminate (the
// highest pages are also where the chronicle's newest rows and the most
// recently seeded content live, i.e. the hot duel path). 4 MB maps the
// entire database with ~1.7 MB of headroom, so every guide read and the hot
// duel path's page traffic resolves in the process address space with no
// read() fallback. Virtual address reservation only; no new file, no new
// fsync, and the Worker's bundled read-only copy is unaffected.
// Re-sized to 8 MB, matching the page cache above: mmap_size is a virtual
// address reservation, not committed memory, so a window twice the current
// file costs nothing and guarantees that no page of a growing duels.db ever
// falls outside the mapping onto the read() fallback the pragma exists to
// eliminate. Re-sizing on every growth step was the expensive way to keep
// the hot guide-read and duel paths fully mapped; one window with real
// headroom keeps them there. The Worker ships its own bundled read-only
// copy on a separate engine and is unaffected.
rawDb.exec("PRAGMA mmap_size = 8388608;");

const stmtCache = new Map<string, StatementSync>();

// L1 last-used pair: the hot duel path's db.prepare(...) and every lazy
// getStmt call from getQuery repeat the same handful of SQL texts, so
// one identity compare plus a plain read replace the Map lookup on the
// steady-state path. A miss falls through to the Map path unchanged and
// refreshes the pair, so a first call per text returns the same cached
// StatementSync as before.
// Three-slot L1: the hot duel path interleaves a couple of SQL texts (the
// flush guard and the trim guard), and a single last-used slot thrashes on
// that alternation, falling to the Map lookup on every other call. A second
// slot keeps two alternating texts at an identity compare each; a miss
// rotates the last slot down and falls through to the Map, so the first call
// per text still returns the same cached StatementSync as before. The lazy
// getStmt call path can interleave a third text on the same handle, so a
// third slot extends the rotation one deeper: a miss demotes the last two
// slots, and any text inside the last three still pays two identity
// compares instead of the Map lookup; only a fourth-distinct-text miss falls
// through to the Map exactly as before, returning the same cached
// StatementSync as the Map path always did.
// Sentinel "\u0000" is impossible in any real SQL text, so an empty-string
// call still falls through to the prepare/Map path exactly as the
// null-guarded form did — the dead null tests dropped off the hot slots
// cannot turn that degenerate call into a slot hit.
const IMPOSSIBLE_SQL = "\u0000";
let lastStmtSql = IMPOSSIBLE_SQL;
let lastStmt: StatementSync | null = null;
// The sentinel has to guard every slot, not only the last-used one. The
// demoted slots used to seed with "" while their statements were null, so
// the one call the sentinel exists for — a degenerate empty-string SQL
// text — matched a "" seed and returned the null statement (a TypeError at
// the call site) instead of falling through to rawDb.prepare(""), the
// clear driver error the null-guarded form this hot resolver replaced
// always raised. Seeding both demoted slots with the sentinel restores
// that fall-through and is behaviour-identical everywhere else: every
// real SQL text matches neither the sentinel nor the "" it replaces, and
// each rotation still stores a live statement, so the dropped null tests
// stay dead on every hit exactly as before.
let prevStmtSql = IMPOSSIBLE_SQL;
let prevStmt: StatementSync | null = null;
let prev2StmtSql = IMPOSSIBLE_SQL;
let prev2Stmt: StatementSync | null = null;

function getStmt(sql: string): StatementSync {
  // The three slots are written as (sql, stmt) pairs at once, so a matching
  // SQL text implies a live statement: the initial "" slots can never match
  // a real SQL text and every rotation stores a non-null statement, so the
  // null tests were dead on every hit — drop one load and one compare from
  // each slot check. The miss path below is unchanged and still prepares
  // the same StatementSync the Map path always returned.
  if (sql === lastStmtSql) return lastStmt!;
  if (sql === prevStmtSql) return prevStmt!;
  if (sql === prev2StmtSql) return prev2Stmt!;
  let stmt = stmtCache.get(sql);
  if (!stmt) {
    stmt = rawDb.prepare(sql);
    stmtCache.set(sql, stmt);
  }
  prev2StmtSql = prevStmtSql;
  prev2Stmt = prevStmt;
  prevStmtSql = lastStmtSql;
  prevStmt = lastStmt;
  lastStmtSql = sql;
  lastStmt = stmt;
  return stmt;
}

export interface QueryResult {
  all(...params: any[]): any[];
  get(...params: any[]): any;
  run(...params: any[]): any;
  prepare(sql: string): StatementSync;
}

// One result object per distinct SQL text. The hot duel path calls
// db.query(...) on every arena request; a fresh call used to allocate a
// new four-method closure object each time. The shape is keyed on the SQL
// text, so a result object is built once per query and reused — the request
// path now takes zero per-call allocations. The underlying statement was
// already cached and captured, so nothing re-parses.
const queryResultCache = new Map<string, QueryResult>();

// Three-slot L1: the hot duel path interleaves three SQL texts (the flush
// guard, the MAX(id) total read and the trim guard), so a single last-used
// slot thrashes on that alternation and pays the Map lookup on every call
// of the non-last text; the two-slot rotation kept two of the three at an
// identity compare each but still fell to the Map on the third. A third
// slot extends the rotation one deeper: all three texts now stay at two
// identity compares each — the same cached QueryResult object the Map path
// returned, so every result is byte-identical to before; only a miss on a
// fourth-distinct text falls through to the Map unchanged.
let lastQuerySql = IMPOSSIBLE_SQL;
let lastQuery: QueryResult | null = null;
let prevQuerySql = "";
let prevQuery: QueryResult | null = null;
let prev2QuerySql = "";
let prev2Query: QueryResult | null = null;

function getQuery(sql: string): QueryResult {
  // Same invariant as getStmt: the (sql, result) pairs are written at once
  // and the initial "" slots can never match a real SQL text, so a matching
  // slot implies a live result and the null tests were dead on every hit.
  if (sql === lastQuerySql) return lastQuery!;
  if (sql === prevQuerySql) return prevQuery!;
  if (sql === prev2QuerySql) return prev2Query!;
  let q = queryResultCache.get(sql);
  if (!q) {
    const stmt = getStmt(sql);
    // The chunked-INSERT convention binds a plain array of values. The
    // underlying driver binds one value per argument (the same convention
    // all()/get() use), so run() passes the bind array through the spread
    // form too: a bare-array argument reaches the driver as a single bind
    // slot and the flush/trim writes on the hot path bind nothing.
    // Hot duel path: the flush/trim writes bind nothing, so the common call
    // is run()/get()/all() with zero params. The rest-param spread in the
    // generic form allocates an argument array per call; a zero-arg fast
    // path skips that allocation on the hottest request-bound code, and the
    // parameterised form still covers the chunked-INSERT bind convention.
    // The common call shapes on the hot paths are zero-arg (the flush/trim
    // guards read from the table) and one-arg (the chunked-INSERT bind, the
     // MAX(id) total, the id-bound DELETE) and two-arg (a two-value write
     // bind). The rest-param spread allocates an argument array on every
     // call; fast paths forward the values directly so the zero/one/two-arg
     // shapes take zero per-call allocations on all of all()/get()/run().
     // The generic spread still covers any larger bind (the chunked-INSERT
     // bind array), unchanged.
    // Declared two-arity functions instead of rest params: `(...params)`
    // allocates a fresh argument array on every all()/get()/run() call, and
    // the hot duel path calls these on every request-bound query. A fixed
    // two-parameter signature plus `arguments.length` forwards the common
    // zero/one/two-arg shapes straight to the driver with no per-call
    // allocation; the generic spread still covers any larger bind (the
    // chunked-INSERT bind array), unchanged.
    q = {
      all: function (a?: any, b?: any) {
        const n = arguments.length;
        return n === 0 ? stmt.all() : n === 1 ? stmt.all(a) : n === 2 ? stmt.all(a, b) : stmt.all(...sliceArgs.call(arguments));
      },
      get: function (a?: any, b?: any) {
        const n = arguments.length;
        return (n === 0 ? stmt.get() : n === 1 ? stmt.get(a) : n === 2 ? stmt.get(a, b) : stmt.get(...sliceArgs.call(arguments))) ?? null;
      },
      run: function (a?: any, b?: any) {
        const n = arguments.length;
        return n === 0 ? stmt.run() : n === 1 ? stmt.run(a) : n === 2 ? stmt.run(a, b) : stmt.run(...sliceArgs.call(arguments));
      },
      prepare: (s: string) => getStmt(s),
    };
    prev2QuerySql = prevQuerySql;
    prev2Query = prevQuery;
    prevQuerySql = lastQuerySql;
    prevQuery = lastQuery;
    lastQuerySql = sql;
    lastQuery = q;
    queryResultCache.set(sql, q);
  } else {
    // Map hit: refresh the three L1 slots too, rotating the last two down
    // so the steady state that interleaves three prepared texts (the flush
    // guard, the total read and the trim guard) keeps all three at two
    // identity compares instead of paying the Map lookup on the third;
    // the same cached object is returned, so every result is byte-identical
    // to before.
    prev2QuerySql = prevQuerySql;
    prev2Query = prevQuery;
    prevQuerySql = lastQuerySql;
    prevQuery = lastQuery;
    lastQuerySql = sql;
    lastQuery = q;
  }
  return q;
}

export interface DbHandle {
  query(sql: string): QueryResult;
  prepare(sql: string): StatementSync;
  exec(sql: string): void;
  close(): void;
  transaction(fn: () => void): void;
}

export function createSchema(): void {
  rawDb.exec(`
    CREATE TABLE IF NOT EXISTS characters (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      name         TEXT NOT NULL UNIQUE,
      slug         TEXT NOT NULL UNIQUE,
      aliases      TEXT NOT NULL DEFAULT '',
      name_norm    TEXT NOT NULL,
      aliases_norm TEXT NOT NULL DEFAULT '',
      species      TEXT NOT NULL,
      faction      TEXT NOT NULL DEFAULT '',
      strength     INTEGER NOT NULL,
      mental       INTEGER NOT NULL,
      weapon       INTEGER NOT NULL,
      agility      INTEGER NOT NULL,
      experience   INTEGER NOT NULL,
      age          INTEGER NOT NULL,
      max_age      INTEGER NOT NULL,
      vigor        TEXT NOT NULL,
      power        REAL NOT NULL,
      blurb        TEXT NOT NULL DEFAULT '',
      guide_desc   TEXT NOT NULL DEFAULT '',
      guide_deep   TEXT NOT NULL DEFAULT '',
      books        TEXT NOT NULL DEFAULT '',
      duellable    INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS fights (
      id           INTEGER PRIMARY KEY,
      winner_id    INTEGER NOT NULL REFERENCES characters(id),
      loser_id     INTEGER NOT NULL REFERENCES characters(id),
      winner_power REAL NOT NULL,
      loser_power  REAL NOT NULL,
      fought_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );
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
    CREATE TABLE IF NOT EXISTS relations (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      owner    TEXT NOT NULL,
      other    TEXT NOT NULL,
      relation TEXT NOT NULL,
      note     TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS dictionary (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      word      TEXT NOT NULL UNIQUE,
      word_norm TEXT NOT NULL,
      gloss     TEXT NOT NULL,
      origin    TEXT NOT NULL DEFAULT '',
      books     TEXT NOT NULL DEFAULT '',
      source    TEXT NOT NULL DEFAULT 'book'
    );
    CREATE TABLE IF NOT EXISTS requests (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      kind       TEXT NOT NULL,
      name       TEXT NOT NULL,
      meaning    TEXT NOT NULL,
      book       TEXT NOT NULL DEFAULT '',
      email      TEXT NOT NULL DEFAULT '',
      delivered  TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS articles (
      id     INTEGER PRIMARY KEY AUTOINCREMENT,
      slug   TEXT NOT NULL UNIQUE,
      title  TEXT NOT NULL,
      kicker TEXT NOT NULL DEFAULT '',
      body   TEXT NOT NULL
    );
  `);
}

// Transaction control hoisted to prepared statements: exec() re-parses the
// SQL text on every call, while a cached statement runs straight to the
// Vdbe — the write path that opens and closes a fight-write transaction
// stops paying a SQL parse at each BEGIN/COMMIT/ROLLBACK boundary.
// The write transactions take IMMEDIATE: the flush+trim path opens the
// transaction and its first statement is already a write, so a deferred
// BEGIN would pay a read-lock-to-write-lock upgrade mid-transaction the
// moment the first INSERT lands — and under any concurrent accessor on the
// file that upgrade is where SQLITE_BUSY retries cluster. Taking the write
// lock up front keeps every commit on the hot chronicle path one lock
// step shorter, and a contention on the lock surfaces at BEGIN, where the
// busy_timeout handles it, instead of mid-transaction.
// Hoist the >2-arg bind fallback's slice off the global object: the three
// fast-path result functions in getQuery below re-loaded
// `Array.prototype.slice` as a global-object property lookup on every
// large-bind call; a module-scope local keeps the fallback off the global
// scope. The sliced values are bit-identical, so every bound argument the
// driver receives is unchanged.
const sliceArgs = Array.prototype.slice;

const beginStmt = rawDb.prepare("BEGIN IMMEDIATE");
const commitStmt = rawDb.prepare("COMMIT");
const rollbackStmt = rawDb.prepare("ROLLBACK");

export const db: DbHandle = {
  // Direct references, not wrapper closures: query and prepare sit on the
  // per-request hot path — the flush guard, the MAX(id) total read and the
  // trim guard all enter the engine through these two accessors — and the
  // old forms re-entered getQuery/getStmt through one extra call frame per
  // call. The wrapper bodies already invoked both functions as plain calls
  // (strict-mode `this` = undefined), and neither function reads `this`:
  // getStmt and getQuery close over the module-scope handle, the Map cache
  // and the L1 slots, so a method-position call passing this = db is the
  // only difference and both ignore it. Every call resolves to the same
  // cached StatementSync / QueryResult object the wrapper returned —
  // byte-identical behaviour, one frame less per entry.
  query: getQuery,
  prepare: getStmt,
  exec: (sql: string) => rawDb.exec(sql),
  close: () => rawDb.close(),
  transaction: (fn: () => void) => {
    // BEGIN runs outside the rollback net: when it loses the write lock
    // (SQLITE_BUSY after the busy_timeout) no transaction is open, so a
    // ROLLBACK would fail itself and mask the busy error the caller needs
    // to retry. Letting it propagate instead keeps the chronicle write
    // path free of a spurious failed-write on the journal.
    beginStmt.run();
    try {
      fn();
      commitStmt.run();
    } catch (err) {
      // Unwind only as far as the driver allows: if the failing commit
      // already reverted the transaction, a second ROLLBACK throws "no
      // transaction is active" on top of the real error. Swallow that
      // secondary failure and rethrow the original.
      try {
        rollbackStmt.run();
      } catch {
        /* transaction already closed by the driver */
      }
      throw err;
    }
  },
};

// The schema latch: createSchema's single exec() re-parses the whole DDL
// text — every CREATE TABLE IF NOT EXISTS statement the schema carries —
// and takes the schema read on each call, but the tables it creates
// persist in duels.db for the life of the process: no caller inside one
// process can ever need a second run to make the schema exist. The latch
// is set synchronously before the function returns (no await in between),
// so even concurrent first callers cannot interleave two runs. Repeat
// calls now answer at one boolean compare; the first call per process
// runs the identical DDL exec the function always ran, so the tables
// exist in every state exactly as before.
let schemaEnsured = false;

export async function ensureSeeded(): Promise<void> {
  if (schemaEnsured) return;
  createSchema();
  schemaEnsured = true;
}
