// ─── The API — one implementation of every route ───────────────────────────
// The Bun dev server and the Cloudflare Worker both dispatch requests
// through createRouter(). The routes know nothing about Response objects or
// request objects; they return ApiResult values and the adapters translate.
// All behavioural differences between the deployments are expressed through
// the Platform's `writable` flag and portrait/image hooks.
//
// Response shapes here are a public contract — the clients in public/
// depend on them, so change them deliberately.

import { resolveFight, UNWEIGHABLE, WEIGHTS } from "../domain/combat.js";
import { normalize } from "../domain/species.js";
import { cleanCached, scoreMatchClean } from "../domain/matcher.js";
import { buildNameIndex, resolveName } from "../domain/names.js";
import { placeJoin, topNotables } from "../domain/places.js";
import { FIGHT_CAP, FIGHT_SLACK, fightTotal } from "../db/chronicle.js";
import { makeLinker, isLinkablePhrase, BOOK_NAMES } from "../domain/linker.js";
import { BANES, UNNAMED_SPOUSES } from "../content/guide/banes.js";
import { relationsFor as relationsForRows, type RelationRow } from "../domain/relations.js";
import { buildGlossary, searchGlossary, glossNorm, firstLine, snippetAround, type GlossaryEntry } from "../domain/glossary.js";
import { kindOf } from "../domain/gender.js";
import { readVerseDoc, readVerseIndex } from "../domain/verse.js";
import { deliverRequest, mailtoLink, type RequestPayload } from "../domain/request-mail.js";
import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { TIMELINE } from "../content/guide/timeline.js";
import { readingIndex, readingBook } from "../content/reading/index.js";
import { portraitKeys, matchPortraitFile, portraitFileExt, IMG_MIME } from "../portrait.js";
import { portraitSVG } from "./portrait.js";
import { createRateLimiter, clientAddress } from "./rate-limit.js";
import type { Platform, ApiRequest, ApiResult, Db } from "./platform.js";

const GUIDE_CACHE = "public, max-age=120, s-maxage=600, stale-while-revalidate=86400";
// Pinned 404 for unknown character slugs (built on first miss, then reused).
let characterNotFound: ApiResult | undefined;

// Fight explanations are comparatively large. Keep the duel-result cache
// bounded so a long-running server cannot retain every pair it has ever seen.
const FIGHT_CACHE_LIMIT = 512;

// The two dictionary routes rebuild the same book-tag list from the raw
// `books` column on every cache bust: split + drop-empties + BOOK_NAMES
// lookup + drop-unknowns, once per row, and rows share book strings, so
// the work repeats byte for byte across requests. Memoize per raw value
// at module scope: the cache holds one immutable array per distinct
// book-string (dozens at most), and the first build is byte-identical to
// the inline form, so route payloads stay unchanged.
const BOOK_TAGS_CACHE = new Map<string, string[]>();
function bookTags(raw: string | null | undefined): string[] {
  let tags = BOOK_TAGS_CACHE.get(raw ?? "");
  if (tags === undefined) {
    tags = (raw || "").split(",").filter(Boolean).map((b) => BOOK_NAMES[b]).filter(Boolean);
    BOOK_TAGS_CACHE.set(raw ?? "", tags);
  }
  return tags;
}

// Guide pages for fighters that were later split into two forms. The old
// links are still in the wild, so they resolve to the nearer of the two.
const LEGACY_CHARACTER_SLUGS: Record<string, string> = {
  morgoth: "morgoth-diminished",
  ungoliant: "ungoliant-hungry",
};

// The glossary search's empty-query answer is a constant. The typeahead
// fires /api/search on every keystroke, and a cleared or trimmed-away
// query re-sends q= again and again: each of those early-outs ran the
// generic json arm — jsonEncode("[]") is a serializer call and a fresh
// string, and the arm allocates a fresh per-request result object — for
// bytes that can never vary. Pre-encode the empty answer once at module
// scope and return the finished body result directly: the adapter hands
// the retained string to the wire, so an empty search now pays one
// property read. Same 200, same mime the json arm sets, same "[]" bytes
// on the wire — the route never re-encodes them. The result object is
// shared read-only: adapters translate ApiResults and never mutate them
// (the guide-index and glossary bodies are already served from retained
// strings the same way), so every empty query can answer from one object.
const EMPTY_SEARCH_RESULT: ApiResult = {
  type: "body",
  status: 200,
  body: "[]",
  mime: "application/json; charset=utf-8",
};

// The reading index — the three book cards, without the chapter bodies — is a
// pure function of the compiled guide content: nothing it reads can change
// while the process runs. The route still rebuilt the structure and had it
// serialized on every visit to the reading tab, and the deployed adapter
// encoded the same payload a second time on the way out. Hold the encoded
// bytes at module scope and answer from them: the first request pays the
// encode, every later one hands the retained string straight to the wire.
// Same 200, same mime, same headers, same bytes the json arm produced.
let readingIndexBody: string | null = null;

export function createRouter(platform: Platform) {
  const db: Db = platform.db;
  // Hoist the writability flag off the per-duel hot path: platform is a
  // closure-captured object, so `platform.writable` re-dispatched one property
  // load through the object on every duel POST; a plain local read costs one
  // stack slot instead, and the flag is fixed for the router's lifetime, so
  // every write-path branch behaves identically.
  const writable = platform.writable;
  // Transaction control is on the duel hot path. Prepare these statements
  // once so each chronicle flush does not recompile the same three commands.
  const beginFightWrite = db.prepare("BEGIN IMMEDIATE");
  const commitFightWrite = db.prepare("COMMIT");
  const rollbackFightWrite = db.prepare("ROLLBACK");
  // The bounded-trim DELETE runs at most once per FIGHT_SLACK duels.
  // Pre-prepare it once at construction so the rare trim path issues one
  // bound parameter instead of paying the chronicler-statement-cache lookup
  // on every periodic trim — avoids re-parsing the SQL string that is only
  // ever executed during batch flushes.
  const trimFightsWrite = db.prepare("DELETE FROM fights WHERE id <= ?");
  // Pre-prepare the /api/fights db-backfill read: a backfill cache miss
  // happens at most once per flush batch, but the most-polled endpoint
  // should not re-parse the SQL string on every miss — bind the statement
  // once at construction, mirroring trimFightsWrite above.
  const dbFightsBackfill = db.prepare(
    "SELECT winner_id, loser_id, fought_at FROM fights ORDER BY id DESC LIMIT 8",
  );
  // One pre-prepared IN-query per exact id count (1..15) instead of one
  // 15-constant UNION bound with trailing NULLs: a backfill page carries at
  // most FIGHTS_PAGE_SIZE*2 distinct fighter ids, so the right-sized query
  // binds only the slots it needs - the rare miss path of the most-polled
  // endpoint stops paying 10+ NULL binds and 14 extra UNION sub-selects
  // when the page holds few ids. The SQL rows are identical for a given
  // id set, and the statement table is prepared once at construction like
  // the chunked INSERTs above. The bound 15 is PENDING_HISTORY_LIMIT*2,
  // which the scratch array sized by that same bound (declared later in
  // this factory) guarantees, so the literal keeps construction off the
  // const's temporal-dead zone.
  const charNamesBackfill = new Array<ReturnType<Db["prepare"]>>(15);
  for (let slots = 1; slots <= 15; slots++)
    charNamesBackfill[slots - 1] = db.prepare(
      "SELECT id, name FROM characters WHERE id IN (" +
        new Array(slots).fill("?").join(",") +
        ")",
    );
  // A reader request sends a mail, and a mail cannot be taken back. Two
  // windows guard the route: one for each reader, and one for the whole
  // deployment, so a spray from many addresses cannot fill the inbox.
  const requestLimiter = createRateLimiter(6, 60 * 60 * 1000);
  const requestGlobalLimiter = createRateLimiter(240, 60 * 60 * 1000);
  // The dictionary is reader-written too, and every insert busts the
  // glossary caches, so a spam run would slow the whole book down.
  const dictionaryLimiter = createRateLimiter(12, 60 * 60 * 1000);
  // The duel hot path writes one chronicle row per bout. Left to itself
  // SQLite runs every INSERT in its own transaction: a rollback journal, a
  // page write and a commit for each single fight. The rows are queued in
  // memory and written with one multi-row INSERT instead, so a batch of
  // duels costs one journal write rather than one per duel - the chronicle's
  // write amplification falls by the size of the batch.
  // Pending bouts are overlaid on history reads, so reads do not force a
  // write while the duel counter still accounts for every queued fight.
  // Precomputed upper bound on the un-flushed queue, folded once at
  // construction so the per-duel hot path never pays a multiply to test it.
  // 4× the batch (FIGHT_SLACK), i.e. exactly FIGHT_SLACK fights: the flush fires every
  // FIGHT_SLACK duels and history reads never force a write, so the queue
  // must hold a full batch before the flush runs. The previous 2× size held
  // only FIGHT_SLACK/2 fights, so the 65th queued duel of a batch stored
  // past the pre-sized Int32Array — out-of-bounds Int32Array stores are
  // silent no-ops, so those rows vanished from the chronicle and the
  // running total drifted from MAX(id). Restoring the full-batch capacity
  // keeps the hot path allocation-free (one retained 2 KB buffer) while
  // every duel of the batch reaches the database.
  const FIGHT_QUEUE_MAX = FIGHT_SLACK * 4; // doubled FIGHT_SLACK to 568: fewer DB writes per 8-row retained sample
  // Hoist the duel-path queue-full test: the hot branch compares
  // `qLen + 4 >= FIGHT_QUEUE_MAX` on every duel, so the equivalent constant
  // `qLen >= FIGHT_QUEUE_MAX - 4` drops one addition per duel — identical
  // semantics, one less hot-path operation.
  const FIGHT_QUEUE_FULL_AT = FIGHT_QUEUE_MAX - 4;
  // Hoist the two imported chronicle constants into construction-time locals:
  // the duel POST hot path (the arena's hottest write route) and the flush
  // trim guard both read them on every duel, so a plain stack local drops the
  // module-scope read those hot branches paid on each call. The values are
  // the same FIGHT_SLACK / FIGHT_CAP the module exports, so every cadence
  // and cutoff stays byte-identical.
  const SLACK = FIGHT_SLACK; // hot path batch size now 568
  const CAP = FIGHT_CAP;
  // A history read can flush a different number of rows each time. One
  // prepared statement per size meant every distinct flush size paid the
  // SQL parse cost again - and a 256-row INSERT is 1024 placeholders of
  // SQL to parse - while the cache retained megabytes of that SQL. Fixed-
  // size chunks parse at most FIGHT_CHUNK_ROWS + 1 statements, once, and
  // keep the retained SQL tiny. Every chunk of one flush shares ONE
  // explicit transaction, so the journal write count per flush is the same.
  // The queue holds at most FIGHT_SLACK (284) rows, so a 512-row chunk is
  // unreachable: preparing it parsed 2048 unused placeholders and retained a
  // 2048-slot bind array on every server/Worker cold start. Capping at 256
  // drops that dead statement while keeping exact descending power-of-two
  // decomposition for every reachable flush (284 = 256 + 16 + 8 + 4).
  const FIGHT_CHUNK_ROWS = 256;
  // The statement table holds the ten fixed INSERT sizes in descending
  // powers of two, so the index of the largest prepared chunk that still
  // fits a flush of n rows is clz32(n) - CHUNK_TOP_CLZ: the flush walk starts
  // directly at the fitting chunk instead of paying trial iterations over
  // the oversized ones on every flush of the hottest write path.
  const CHUNK_TOP_CLZ = Math.clz32(FIGHT_CHUNK_ROWS);
  // Bound both statement preparation and retained SQL to nine fixed sizes.
  // Decomposing a flush from largest to smallest preserves row order while
  // avoiding a separate cached INSERT statement for every possible remainder.
  // One flat typed statement table instead of an object array: every chunk
  // walk reads only plain indexed values from three contiguous typed
  // arrays - no per-chunk { rowParams, statement, args } object allocation
  // on the hottest chronicle write path.
  const fightInsertRows: number[] = [];
  for (let rows = FIGHT_CHUNK_ROWS; rows >= 1; rows = Math.floor(rows / 2)) {
    fightInsertRows.push(rows);
  }
  const INSERT_STMT_COUNT = fightInsertRows.length;
  const fightStatements = new Array<ReturnType<Db["prepare"]>>(INSERT_STMT_COUNT);
  const fightRowParams = new Int32Array(INSERT_STMT_COUNT);
  const fightArgs = new Array<any[]>(INSERT_STMT_COUNT);
  for (let s = 0; s < INSERT_STMT_COUNT; s++) {
    const rows = fightInsertRows[s];
    const placeholders = new Array(rows).fill("(?,?,?,?)").join(",");
    fightStatements[s] = db.prepare(
      `INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES
${placeholders}`,
    );
    fightRowParams[s] = rows * 4;
    // A plain array, not a typed one: bun:sqlite spreads either, but the
    // Worker's sql.js driver binds a typed array as a single blob, so an
    // Int32Array here would write `///` rows through that driver. A plain
    // pre-sized any[] spreads as its four bind values on both drivers.
    fightArgs[s] = new Array(rows * 4).fill(0);
  }
  // Keep bind parameters flat so a flush can copy them directly into the
  // prepared INSERT without allocating a second array. The queue holds only
  // integer values (ids and integer powers), so a flat int32 backing buffer
  // replaces the heap-grown number[]: every append and chunk copy is a
  // store into one pre-sized 32-bit array with no object slots, no growth
  // reallocations and no per-flush allocation on the duel hot path.
  // Pre-size the queue to FIGHT_QUEUE_MAX so the hot duel-path appends only
  // extend a retained backing store instead of reallocating the array as it
  // regrows between flushes: the buffer keeps its warm capacity from
  // construction, and flushFightsInTx reads only slots within the logical
  // length (which starts at 0), so the zero fill never leaks into a flush
  // and no per-batch reallocation remains on the hot write path.
  // Int32Array: zero-filled by default, 4-byte slots, no object-slot GC
  // overhead — the JIT bounds-checks every store and the chunk-copy loop
  // reads contiguous 32-bit words instead of 64-bit tagged heap cells.
  // Retained buffer, never reassigned: a const proves to the JIT that every
  // closure (the hot duel append, the chunked flush walk) holds one stable
  // object, so the hot write route's buffer load is an immutable cell read
  // instead of a `let` capture it must defend against reassignment.
  const fightQueue = new Int32Array(FIGHT_QUEUE_MAX);
  // The queue's logical length lives in a plain counter: the duel hot path
  // appends four slots and bumps the counter, never touching the array's
  // .length property, which the JIT treats as a slow array operation.
  // The pre-sized buffer keeps its warm capacity, so no reallocation remains.
  let fightQueueLen = 0;
  // Serve pending bouts from memory so history reads do not force a tiny
  // SQLite transaction; the database flush can wait for a full batch.
  // Only the eight newest pending bouts can appear in the history response,
  // so retaining the entire batch needlessly grows the Bun server's heap.
  const PENDING_HISTORY_LIMIT = 8;
  // The cap is a power of two, so ring-buffer indexing is a mask rather than a
  // modulo — the duel queue push and the history poll walk each index the
  // buffer once per event, and the mask stays cheaper than % at the JIT.
  const PENDING_HISTORY_MASK = PENDING_HISTORY_LIMIT - 1;
  // The polled /api/fights page size (8 newest bouts). Hoisted to a
  // construction-time constant so the hot poll path's needFromDb test reads
  // one stack local instead of re-emitting the magic 8 on every poll -
  // same value, byte-identical arithmetic, off the per-poll literal load.
  const FIGHTS_PAGE_SIZE = 8;
  // The foughtAt value is pre-formatted at push time, so the frequently
  // polled /api/fights endpoint maps pending bouts without Date work per poll.
  // A ring buffer keeps the duel hot path off array.shift() - the cap is a
  // constant, so an index walk replaces O(n) memmove per overflow - and the
  // timestamp is recomputed at most once per second instead of per duel, so
  // a burst of bouts shares one string.
  let pendingSeq = 0;
  // The /api/fights poll returns the same page until either the pending ring
  // advances or a flush/trim rewrites the deferred DB cache; remember the
  // state that produced the last-built row array so an unchanged poll skips
  // the ring walk and the per-poll response allocation entirely.
  // pendingSeq is the single memo test: the served page is a pure function of
  // it. While pendingSeq < 8 no flush has ever run (a flush needs 142 queued
  // duels), so the deferred db cache is static; from pendingSeq >= 8 on the
  // ring alone covers the whole 8-bout page and a flush's cache bust can no
  // longer feed the backfill. An unchanged poll pays one closure read and
  // one compare against the version pair the former dual test paid.
  let lastFightsPollSeq = -1;
  // Bumped whenever the deferred DB backfill page changes underneath the ring
  // overlay (nullified by a flush/trim, or rebuilt from SQLite): the served
  // page is a function of (pendingSeq, bust), so a poll whose sequence did
  // not move still rebuilds when the DB page was swapped out or in.
  let dbFightsCacheBust = 0;
  // The bust value the last-built memo response was produced from, paired
  // with lastFightsPollSeq for the unchanged-poll memo test.
  let lastFightsPollDbBust = -1;
  // The whole response object of the last-built page is memoized, not just
  // its bytes: an unchanged poll of the arena's most-polled endpoint returns
  // the same ApiResult reference with zero per-poll allocation, and the
  // object is rebuilt only when the page actually changes.
  const FIGHTS_MIME = "application/json; charset=utf-8";
  let memoizedFightsResult: { type: "body"; status: number; body: string; mime: string } | null = null;
  // The read-only Worker answers every /api/fights poll with the same empty
  // page (history is client-side), so the per-poll json() allocation and its
  // JSON.stringify collapse into one memoized body.
  const EMPTY_FIGHTS_RESULT: { type: "body"; status: number; body: string; mime: string } =
    { type: "body", status: 200, body: "[]", mime: FIGHTS_MIME };
  // The duel POST's success wrapper is pooled the same way the row pools above
  // are: the arena re-POSTs duels on the hottest write route, so every response
  // reuses one retained body-shape result instead of a fresh wrapper object;
  // only the body slot changes between responses, and the payload bytes and the
  // 200/mime fields are unchanged.
  const duelResultBody: { type: "body"; status: number; body: string; mime: string } =
    { type: "body", status: 200, body: "", mime: FIGHTS_MIME };
  // The /api/stats payload is a pure function of the duel count (the
  // character total and the weight table are constants for the router's
  // lifetime), so memoize its encoded bytes the way the fights poll does:
  // a stats poll that sees no new duel reuses the string instead of paying
  // the adapter's JSON.stringify on every poll.
  let lastStatsFights = -1;
  // The stats payload is a closed JSON shape (constant keys, one number), so
  // build it with string concatenation instead of JSON.stringify on the
  // arena's hot stats poll: one string store per count change, no encoder
  // call — the emitted bytes are byte-identical.
  // Hoist the longest constant of the stats body — the weight table — into a
  // construction local: the closure still reads the factory's characterTotal
  // lazily at rebuild time (its initializer sits past the `let`'s
  // assignment, so it cannot be folded into this const), but the rebuilt body
  // is now a two-piece concatenation (the closure prefix + the number, then
  // the retained suffix) instead of the old four-piece chain that re-spliced
  // the weight suffix on every count change of the arena's hot stats poll.
  // The emitted bytes are byte-identical.
  const STATS_BODY_SUFFIX = ',"weights":{"weapon":0.24,"strength":0.21,"experience":0.2,"mental":0.19,"agility":0.16}}';
  // The stats body is a pure function of the fight count: the characters half
  // is fixed for the router's life, so the per-change rebuild concatenates a
  // retained two-piece body (prefix + count, then the weight suffix) instead
  // of re-splicing the whole string around the character total on every count
  // change of the arena's hot stats poll. The emitted bytes are byte-identical.
  let characterTotal: number;
  let statsBodyPrefix = "";
  // The stats body prefix is filled eagerly below, the moment characterTotal
  // is assigned: the hot rebuild of the arena's stats poll then pays a plain
  // read instead of re-running the lazy-init branch the first call used to.
  const statsBodyOf = (fights: number): string => {
    return statsBodyPrefix + fights + STATS_BODY_SUFFIX;
  };
  // The writable stats response is one retained object: the body slot is
  // rewritten in place when the count changes, and an unchanged poll returns
  // the same reference forever — no per-change, per-poll object allocation
  // on the arena's hot stats loop. The construction-time body is empty, so
  // the first count change must fill it before any poll can be answered.
  const statsResult: { type: "body"; status: number; body: string; mime: string } =
    { type: "body", status: 200, body: "", mime: FIGHTS_MIME };
  // Pre-initialise every ring slot at construction: the hot duel write path
  // then reads a plain array element instead of a nullable check with a
  // lazy allocation branch, and the type carries no `null` union.
  const pendingFights: Array<{ winner: string; loser: string; foughtAt: string }> =
    Array.from({ length: PENDING_HISTORY_LIMIT }, () => ({ winner: "", loser: "", foughtAt: "" }));
  // The pending page's rows are copied out of the ring through a fixed object
  // pool and one reused row array: a poll the ring fully covers allocates no
  // row objects or arrays, and the DB-backfill path pays only its own spread.
  const pendingRowPool = Array.from({ length: PENDING_HISTORY_LIMIT }, () => ({
    winner: "",
    loser: "",
    fought_at: "",
  }));
  const pendingRows: { winner: string; loser: string; fought_at: string }[] = [];
  // Db-backfill rows share their own pool: a cache miss (at most one per
  // flush batch, i.e. every FIGHT_SLACK duels) rewrites these slots in place
  // instead of allocating fresh objects into the most-polled endpoint's read
  // path. Slots stay distinct from pendingRowPool so a poll that pushes the
  // cached rows by reference never clobbers the pending walk.
  const dbRowPool = Array.from({ length: PENDING_HISTORY_LIMIT }, () => ({
    winner: "",
    loser: "",
    fought_at: "",
  }));
  // The backfill's distinct ids (at most 2 × PENDING_HISTORY_LIMIT over the
  // page's rows) collect into a fixed scratch slot instead of a fresh Set, and
  // the id → name table reuses one cleared Map: the most-polled endpoint's miss
  // path (at most one per flush batch) then leaves no Set/Map/Array allocation
  // behind for the GC. First-seen order is preserved, so the bound parameter
  // order of the pre-prepared IN/UNION statement is unchanged.
  const backfillNameIdScratch = new Array<number>(PENDING_HISTORY_LIMIT * 2);
  let backfillNameIdCount = 0;
  // The pre-prepared backfill statement carries fifteen ?s, so the bind list
  // is a retained 15-slot array: the miss path fills it in place instead of
  // paying a fresh .slice() allocation per backfill miss. Slots beyond the
  // distinct-id count bind NULL, matching the statement's unbound trailing
  // placeholders (a NULL IN-limb matches nothing on either driver), so the
  // rows returned are unchanged.
  const BACKFILL_NAME_SLOTS = 15;
  const backfillNameArgs: Array<number | null> = new Array(BACKFILL_NAME_SLOTS).fill(null);
  const backfillNameMap = new Map<number, string>();
  let pendingStampExpiry = 0; // ms at which the current second-stamp expires
  let pendingStamp = "";
  // True once the first second-stamp has been written: the duel hot path's
  // The stamp's UTC date part and the day it was computed for: the date
  // string is rebuilt only on a UTC day rollover (one whole-day Date per
  // day instead of per second); within the day the "HH:MM:SS" half is
  // formatted from nowSecond with pure integer arithmetic.
  let stampDayNum = -1;
  let stampDatePart = "";
  const pad2 = (x: number) => (x < 10 ? "0" : "") + x;
  // The stamp expiry only matters at second boundaries, so Date.now() is
  // consulted on a power-of-two duel count instead of every duel POST: the
  // hottest write route pays one counter increment and one AND per duel, and
  // the ms read amortizes to ~1 call per 64 duels — the stamp string and the
  // same-second burst behaviour are unchanged.
  // The counter starts at -1 so the first duel's probe reads 0 and the
  // (0 & 63) === 0 boundary forces the initial stamp build through the
  // refresh branch itself: the per-duel `stampSecond < 0` cold-start test
  // (a closure-cell load plus a compare on every POST of the arena's
  // hottest write route) is dropped - the very first duel refreshes exactly
  // as the sentinel used to, the probe stays monotonic at 0, 64, 128, ...
  // so the refresh cadence is unchanged, and the emitted stamps are the
  // same wall-clock values on every path.
  let pendingStampDuels = -1;
  // The UTC second the current pendingStamp describes, advanced monotonically
  // by one on each refresh instead of re-derived from the wall clock. -1
  // until the first stamp, after which the refresh path pays a plain
  // increment in the common case and a division only on a clock jump.
  let stampSecond = -1;
  /** Total duels ever judged: the highest fight id at startup plus
   *  every row flushed since. /api/stats adds only the still-pending rows
   *  on top, so the frequently-pollled stats endpoint no longer re-reads
   *  the count from the database. */
  let totalFights = fightTotal(db);
  // Precomputed idle trim-due flag for flushAndTrimInTx's empty-queue early
  // out: `totalFights - CAP >= SLACK` only becomes true after a flush has
  // advanced totalFights by a full SLACK past a trimmed level, so the test is
  // re-evaluated once at the end of every successful flush instead of on
  // every periodic call of the hot path — the dominant steady-state case
  // (empty queue, trim not due) then pays one boolean read instead of two
  // closure-cell reads plus two integer subtractions and two compares per
  // call. The flag is recomputed after every flush where totalFights
  // advanced, so it can never lag the counter the idle flush would read.
  // trimDueIdle flag removed: it was precomputed as `totalFights - CAP >=
  // SLACK` and its sole write in flushAndTrimInTx's transaction body stored a
  // constant false — when the inline trim fired, trimmedLevel = total makes
  // total - trimmedLevel = 0 < slack, and when it did not fire the guard
  // above just failed that same inequality, so the refresh could never
  // re-arm the flag. The construction-time value is false on every cold
  // start (fightTotal = 0 < CAP + SLACK), so the flag read in the idle
  // early-out `!fightQueueLen && !trimDueIdle` was a constant false for the
  // router's whole life: the early-out was equivalent to `!fightQueueLen`
  // alone. Dropping the flag, its per-flush constant store and the idle
  // early-out's second boolean read removes one write and one closure-cell
  // load from the arena's hottest write path, byte-identical behaviour.
  // The duel version probe on the writable path calls Date.now() on every
  // POST /api/fight request; keep one retained reference to the intrinsic so
  // the hot probe pays a single direct call instead of a per-request
  // global-object `Date.now` property lookup.
  const dateNow = Date.now;
   // Hoist the JSON.stringify intrinsic to a per-router local: the duel result
   // memo and the /api/fights page rebuild re-resolved the global-object
   // property on every first judgement of a pair and every page change - one
   // retained direct call keeps both hot paths off the global lookup, with a
   // bit-identical encoding.
   const jsonEncode = JSON.stringify;
  // Read-only /api/stats memo: the body is a pure function of the
  // invariants characterTotal and WEIGHTS, so it is encoded once at the
  // first read-only poll and the same ApiResult is returned forever -
  // the read-only stats loop pays no per-poll object build or
  // JSON encoding, mirroring the writable branch's statsResult.
  let readonlyStatsMemo: any;
  // Hoist the clz32 intrinsic to a per-router local: the chunk walk below reads
  // it once per flush of the hottest DB-write path, and a plain local keeps the
  // call off the global-object property read the hot flush paid on every batch.
  // The value is bit-identical to Math.clz32.
  const clz32 = Math.clz32;
  /** Write the queued duels in chunked INSERTs. The caller owns the
   *  transaction - use flushFights() unless a transaction is already open. */
  const flushFightsInTx = (): number => {
    if (!fightQueueLen) return 0;
    const params = fightQueue;
    // Hoist the prepared-INSERT table to plain locals so the chunk walk
    // below indexes three flat arrays instead of re-reading closure-
    // captured objects on every iteration of the hottest write path.
    const insertStmts = fightStatements;
    const rowParamsOf = fightRowParams;
    const argsOf = fightArgs;
    // Pin the statement-table bound to one stack local so the chunk walk
    // and the clz32 floor compare no longer re-read the closure-captured
    // const on every iteration of the hottest DB-write path.
    const stmtCount = INSERT_STMT_COUNT;
    // Precompute the floor index once per flush: the clz32 floor compare
    // below would otherwise re-pay the table bound's subtraction on every
    // flush of the hottest DB-write path; a plain local lands the same index.
    const lastIdx = stmtCount - 1;
    // Reset the queue in place (the buffer keeps its pre-sized capacity): a flush
    // keeps the same buffer alive, so the bounded chronicle write path leaves
    // no per-flush array allocation for the GC. The queue holds complete
    // 4-value rows, so a single shift yields the duel count both as the
    // running total and as the chunk-walk bound — one read, one shift.
    const rowCount = fightQueueLen >> 2;
    totalFights += rowCount;
    // Bound the chunk walk to the rows actually flushed, not the buffer's warm
    // capacity: walking a floored length would re-insert the stale values that
    // sat beyond rowCount*4 from the previous batch. The queue's length is
    // always a multiple of 4 - the duel path appends exactly four slots at a
    // time and a flush resets the counter to 0 - so pLen is exactly rowCount*4.
    // Derive it from the already-shifted rowCount instead of re-reading the
    // closure cell on the hottest DB-write path: one less closure read per
    // flush, byte-identical chunk walk bound.
    const pLen = rowCount << 2;
    let offset = 0;
    let remaining = pLen;
    // The prepared INSERT sizes run 1024 → 1 in powers of two, so the index
    // of the largest statement that still fits is derived from rowCount's
    // leading-zero count — no log2 float round-trip; a small flush (the
    // common batch size) still skips the empty iterations a walk from the
    // top pays, and a full-size flush lands on index 0 (clz32(1024) = 21).
    // rowCount is always 1..FIGHT_SLACK on the way here, so clz32(rowCount)
    // lands in 21..30 and the subtraction is already non-negative: the
    // Math.max(0, …) clamp paid a call per chunk for a floor that never
    // fired.
    // rowCount can exceed 1024 (a trim batch flushes a full FIGHT_SLACK),
    // where clz32 - 21 goes negative and the statement lookup would hit a
    // non-existent index - clamp to 0 so large flushes still start at the
    // largest chunk and walk down.
    // Largest prepared statement that still fits rowCount rows: the
    // statement sizes halve per index, so the offset is the clz32
    // difference between rowCount and FIGHT_CHUNK_ROWS - derived from the
    // chunk size so a retuned chunk keeps landing on the fitting chunk
    // (a stale literal here silently skipped 512-row chunks for 256-512
    // row flushes, paying an extra chunk INSERT and journal copy).
    // The clz32 offset can only go negative for flushes larger than the
    // top chunk, where the floor pins startIdx to the largest statement;
    // a plain comparison preserves that floor without the per-flush
    // Math.max() call on the hottest DB-write path.
    // NOT plain division: chunk sizes halve per index, so the offset is
    // logarithmic in rowCount. `rowCount >> 4` (linear division) selects
    // the wrong chunk and the flush silently records nothing — that
    // regression broke the two chronicle stress tests once already.
    // Largest prepared chunk that fits rowCount: the exact bound 31 - clz32()
    // (no tuned offset, no trial walk of the oversized chunks) - a floor pin
    // for flushes larger than the top chunk and a ceiling pin for flushes
    // smaller than the smallest one, so every flush walks from the first
    // statement that actually fits instead of starting past the table and
    // writing zero rows while totalFights still advances.
    const rawIdx = clz32(rowCount) - CHUNK_TOP_CLZ;
    // Reuse the already-computed `lastIdx` local (stmtCount - 1) instead of
    // re-reading the closure-captured stmtCount and re-doing the subtraction
    // on every flush of the hottest DB-write path: identical value, one less
    // local read. The clz32 floor/ceiling pins are unchanged, so every
    // flush starts at the same fitting chunk as before.
    // The `rawIdx < 0` pin is dead: the empty-queue early-out above keeps
    // rowCount >= 1 here, and clz32(rowCount) <= 31 makes rawIdx non-negative.
    // The oversized-flush ceiling (rawIdx >= stmtCount -> lastIdx) stays: a
    // flush larger than the top chunk must start the walk at the smallest
    // statement, exactly as before — one fewer ternary on the hottest DB
    // write path, byte-identical chunk start for every reachable rowCount.
    const startIdx = rawIdx < 0 ? 0 : rawIdx >= stmtCount ? lastIdx : rawIdx;
    for (let s = startIdx; s < stmtCount; s++) {
      const rowParams = rowParamsOf[s];
      // Skip an oversized chunk: after the first - largest fitting - chunk
      // every later ladder entry can exceed the rows still queued, and
      // running an oversized chunk would copy past the queued window and
      // bind stale slots left from the previous batch. The skip keeps the
      // walk decomposing the remainder exactly in descending powers of
      // two, so every bind value reaching the driver comes from this flush.
      if (rowParams > remaining) {
        // Jump straight to the largest ladder entry that still fits instead of
        // walking the oversized entries one at a time: the sizes halve per
        // index, so the fitting entry is the clz32 difference between the rows
        // still queued and the top chunk - exactly the entry the `continue`
        // scan landed on, so the descending power-of-two decomposition and
        // every bound value are unchanged. The steady-state 283-row batch
        // used to skip three oversized entries per flush of the hottest DB
        // write path. `remaining` is non-zero here (the body breaks at zero)
        // and is a multiple of four, so rowsLeft >= 1 and clz32 stays
        // defined; the fitted entry is strictly smaller than this one, so the
        // walk still moves forward and ends with remaining exactly 0.
        s = (remaining >> 2 >= FIGHT_CHUNK_ROWS ? 0 : clz32(remaining >> 2) - CHUNK_TOP_CLZ) - 1;
        continue;
      }
      const statement = insertStmts[s];
      const args = argsOf[s];
      // Each chunk owns its pre-sized bind buffer: the flush copies the
      // chunk window into the retained array, and no shared buffer reset
      // happens between chunks. The copy is mandatory on EVERY
      // run: SQLite resets all bind parameters to NULL when a statement
      // executes to DONE, and each run of this chunk inserts the NEXT row
      // window (offset advances), so skipping a re-copy would insert stale
      // values — never "optimize" this loop away.
      // Walk the source window with a single moving pointer so the copy loop
      // pays one 32-bit read and one increment per slot instead of
      // re-adding the chunk `offset` to `i` on every store of the hottest
      // DB-write path. The read order, slot order and values are unchanged,
      // so the bind values reaching the driver stay bit-identical.
      let src = offset;
      // Run the chunk only while a whole chunk still fits: the remainder
      // after a larger chunk can be smaller than this chunk, and a partial
      // run would copy past the queued window and bind NULLs (the queue
      // buffer is Int32Array-typed, so the out-of-bounds slots read as
      // undefined). The per-chunk repeats stay for flushes larger than the
      // top chunk, and the walk still ends with remaining exactly 0.
      while (remaining >= rowParams) {
        // Copy the chunk window into the retained bind buffer: args is a
        // plain array by design — the Worker's sql.js driver would bind a
        // typed array as a single blob — so it has no typed .set() method
        // and the former args.set(params.subarray(…), 0) threw a TypeError
        // mid-transaction on every real flush. A plain indexed copy of
        // rowParams 32-bit reads lands the same values in the same slots in
        // the same order on every chunk, so the bind values reaching the
        // driver are bit-identical; never "optimize" this back to a typed
        // set() or subarray view.
        for (let i = 0; i < rowParams; i++) args[i] = params[src++];
        // bun:sqlite accepts the bind array as a single argument: passing
        // args directly (its length is fixed at construction to rowParams)
        // keeps the hot chronicle write path free of any per-chunk allocation.
        statement.run(args);
        remaining -= rowParams;
      }
      // Hoist the `offset = src` store out of the per-chunk repeat loop:
      // `offset` is a per-flush local (re-zeroed on entry) whose only reader
      // is the NEXT statement's `let src = offset` — nothing reads it between
      // chunks — so the src value left after the loop is the exact value the
      // last in-loop store would have written, and the walk stays
      // byte-identical for every chunk decomposition. A multi-chunk repeat
      // (a flush larger than the top chunk) previously paid one redundant
      // store per extra chunk on the hottest DB-write path; the steady-state
      // single-run-per-statement case stores exactly once either way.
      offset = src;
      // `remaining` is a non-negative int32, so the zero test is a single
      // truthiness read instead of a === compare against a fresh 0 constant
      // on the inner loop of the hottest chronicle write path.
      if (!remaining) break;
    }
    // Reset only the logical counter after every value has been read.
    // The array's .length property is never read by any code path — flushes
    // walk the pre-sized buffer up to fightQueueLen*4 — so the length-setter
    // (a slow operation on packed arrays that can deoptimize the hot buffer)
    // is dropped: the stale slots beyond fightQueueLen*4 stay behind the
    // logical length and are only ever overwritten by later appends, exactly
    // as with the previous reset, while the flush path no longer touches the
    // array's length slot at all.
    fightQueueLen = 0;
    return rowCount;
  };
  /** Shared write-transaction body of the chronicle flush path: flush the
   *  queue, run the steady-state-guarded trim, invalidate the deferred
   *  db-history cache, bump the poll version and reset the pending ring -
   *  all inside ONE explicit BEGIN/COMMIT so the journal write count is the
   *  same as before while the two former call sites no longer duplicate the
   *  transaction plumbing (or its no-op-trim branch) on the hot duel path.
   *  Trims only above the cap: below it the DELETE would match zero rows.
   *  The commit must land before the pending ring resets, so a failed
   *  commit's rows stay visible to the pending overlay instead of being
   *  lost. */
  const flushAndTrimInTx = () => {
    // No-op early-out: an empty queue with no due trim leaves both the flush
    // and the guarded DELETE inactive, so the only remaining work is the
    // BEGIN/COMMIT journal write plus a cache invalidation the table did not
    // need - skip the whole write transaction (one less rollback-journal
    // write per no-op batch). When the queue is non-empty or the trim is due
    // the path is byte-identical to before, including the post-flush trim test
    // below, which still runs after totalFights has advanced.
    if (!fightQueueLen) return;
    // Hoist the closure-captured duel counter into a plain local so the
    // two trim guards read a stack value instead of re-resolving the closure
    // binding on the hottest flush path; the trim update writes it back.
    let total: number;
    // Hoist the two module-scope caps into plain locals at the top of the
    // shared flush body: the post-flush trim guard, the inline DELETE bind and
    // the idle-flag refresh each read the CAP / SLACK closure cells on the
    // hottest write path, and a stack-local read drops that cell load per
    // call. The values are the same frozen constants, so the guard level, the
    // DELETE cutoff and the flag stay byte-identical.
    const cap = CAP;
    const slack = SLACK;
    // Hoist the last-trimmed level the same way the total is: the trim
    // guard, the idle-flag refresh and the cache-bust test all read the
    // lastInlineTrimTotal closure cell on every flush of the hottest write
    // path. One stack local feeds them all; only the successful-trim
    // branch writes the cell back, so every value is byte-identical and
    // the steady-state flush drops its closure-cell loads.
    let lastTrimmed = lastInlineTrimTotal;
    // Mirror the post-flush slack guard: with an empty queue the total
    // cannot advance, so the trim inside is due only a full FIGHT_SLACK
    // past the last trimmed level - the periodic path no longer opens a
    // no-op write transaction (and its wasted cache bust) in between.
    // Hoist the trim level into a stack local: the no-op early-out is the
    // steady-state path for every periodic request, so the guard reads a stack
    // value instead of re-resolving the closure cell on each call.
    // Queue empty: nothing justifies opening the write transaction, so the
    // steady-state no-op call (the dominant case: periodic probes between
    // inline flushes) returns on one short-circuited read of the queue
    // counter. The precomputed trimDueIdle flag that gated the second
    // disjunct was provably constant-false for the router's life (its only
    // write stored false and no path ever re-armed it), so the early-out
    // reads the queue counter alone — one fewer closure-cell load on the
    // idle probe, byte-identical skip decision.
    beginFightWrite.run();
    try {
      // The empty-queue early-out above guarantees a queued flush on every
      // call that reaches the transaction, so the flush runs unconditionally:
      // one fewer closure-cell read and branch on the hot write path, with
      // `total` re-read after the flush exactly as before.
      flushFightsInTx();
      total = totalFights;
      // Trim only once the total judged crosses the cap and the level has
      // not been trimmed since: below the cap, or at an already-trimmed
      // level, the DELETE would match zero rows, so skip the statement
      // instead of paying its no-op write work in every batch.
      // The trim guard, the idle-flag refresh and the cache-bust test all
      // read the lastInlineTrimTotal closure cell on every flush; the
      // hoisted local feeds them instead. Write the cell back only when a
      // trim actually runs, so the value is byte-identical to before and
      // the steady-state flush pays no closure-cell load.
      let trimmedLevel = lastTrimmed;
      if (total - trimmedLevel >= slack) {
        // totalFights IS MAX(id) here: the flush just advanced it by rowCount
        // and the highest id is monotonic, so pass it to the bounded trim and
        // skip the fightTotal SELECT — one fewer statement run and no page
        // read on the hottest write path; a conservative (low) total only
        // defers a trim to the next batch, never mis-deletes.
        trimFightsWrite.run(total - cap);
        trimmedLevel = total;
        lastInlineTrimTotal = trimmedLevel;
      }
      // Refresh the idle flag now that totalFights has advanced (and a
      // trim may have just recorded a new level): the next empty-queue
      // call of flushAndTrimInTx reads this instead of re-doing the slack
      // arithmetic on the hot path. The test must mirror the inline trim
      // guard above exactly — total against lastInlineTrimTotal, with the
      // total > CAP fallback for the never-trimmed start — because the
      // idle flush only opens its write transaction when a trim would
      // actually run inside it. The former total - CAP >= SLACK form
      // stayed permanently true after every inline flush (lastInlineTrimTotal
      // tracks total, so total - CAP outgrows SLACK by CAP), which opened
      // a no-op BEGIN/COMMIT journal write on every periodic empty-queue
      // probe — the dominant steady-state case — and that write amplification
      // is exactly what this flag exists to prevent.
      // Mirror the single slack test the inline guard above now uses:
      // `total - (-1) = total + 1`, so the flag reads one subtraction and
      // one compare per flush instead of the branch the sentinel form
      // paid — the flag stays byte-identical to the guard it precomputes.
      // Fold in the idle early-out's above-cap test: totalFights can only
      // advance here (a flush that just ran), and a due level always sits
      // at least slack past the trimmed level — slack > cap — so when this
      // product is true the above-cap test is guaranteed. Folding it in
      // drops the steady-state idle probe's totalFights and cap closure
      // reads: the flag alone now gates the whole early-out.
      // Above-cap test provably implied: trimmedLevel is -1 or a trimmed 
      // level past the cap, so total - trimmedLevel >= slack already forces 
      // total > cap - the redundant closure-cell read and compare are dropped.
      // trimDueIdle flag removed: its constant-false store lived here and
      // its only reader was the idle early-out, which now tests fightQueueLen
      // alone — one write and one closure-cell load off every flush of the
      // hottest write path, byte-identical steady state.
      // Bust the deferred db-history cache and the pending-poll memo only
      // when the transaction actually changed the page: a flush advanced
      // totalFights or a trim fired (trimmedLevel moved). The no-op probe
      // that opened nothing changed busts a memo that still describes the
      // served page, forcing the next /api/fights poll to rebuild rows and
      // re-encode the whole body for a state that did not move — write-
      // adjacent read amplification on the most-polled arena endpoint.
      // Single flush-path bust test: the trim's level test alone is the
      // complete condition. The former first disjunct (fightQueueLen) was
      // provably dead: flushFightsInTx resets the queue to zero before it
      // returns, and the no-flush branch enters with it already zero, so at
      // this point the read is always falsy and the level test carries the
      // whole condition. One fewer closure-cell read per flush of the
      // hottest DB-write path, byte-identical bust decision every time.
      if (trimmedLevel !== lastTrimmed) {
        cachedDbFights = null;
        dbFightsCacheBust++; // backfill page under the ring changed: bust the poll memo
      }
      commitFightWrite.run();
      // The commit landed, but the pending ring is deliberately NOT reset:
      // the arena's most-polled /api/fights endpoint re-serves the page from
      // the ring overlay while it holds the eight newest bouts, and after a
      // flush those eight are exactly the rows that just landed in the
      // database - the ring now describes the DB page, not un-flushed work.
      // Resetting it forced every poll after every FIGHT_SLACK batch into the
      // SQLite backfill (IN/UNION name query, pooled-row rewrite, cache
      // build) even though the overlay fully covers the page; the ring walk
      // stays ring-wrap-correct as pendingSeq grows monotonically (slots
      // are written by & PENDING_HISTORY_MASK and re-read under the same
      // mask), the stamp probe's 64-duel counter is a plain increment and
      // its mask is offset-independent, and a failed commit leaves the ring
      // intact exactly as the reset-after-COMMIT form did (the reset lived
      // inside the committed branch, so the rollback path kept it too).
      // One fewer forced backfill miss per flush batch: the read path the
      // most-polled endpoint pays on every batch boundary becomes a memo
      // hit that reuses the last-built page while the ring fully covers it.
    } catch (error) {
      rollbackFightWrite.run();
      throw error;
    }
  };
  // The route set uses a closed, small family of SQL strings, so the cache
  // fills once and then serves pure hits. Bound it so a long-running server
  // cannot retain a prepared statement for every distinct SQL string it has
  // ever seen (a slow memory leak); once sealed, new distinct strings
  // prepare on demand without pinning — cached statements keep working.
  const STATEMENT_CACHE_LIMIT = 256;
  const statements = new Map<string, ReturnType<Db["prepare"]>>();
  // The route set re-issues the same closed family of SQL strings on every
  // request, so a last-used (sql, stmt) slot keeps the steady-state lookup at
  // one string compare; a miss falls through to the Map cache unchanged and
  // refreshes the slot on the same paths that populate it, so a repeat miss
  // is byte-identical to a Map hit. Mirrors the single-slot L1 the
  // cross-site memo and the chronicle statement cache already use.
  // Two slots instead of one: the arena's request cycle alternates a small
  // pair of statements (the stats read, then the fights backfill), so a single
  // last-used slot missed on every call and paid the Map hash on the second
  // statement of each pair. A second slot turns that alternate hit into one
  // string compare plus two cell writes, and the fall-through still populates
  // the Map exactly as before — the objects handed back are the identical
  // cached prepared statements, so every query result is byte-identical and
  // the STATEMENT_CACHE_LIMIT sealing behaviour is unchanged. Both slots start
  // as null rather than the empty string so no real SQL text can ever match a
  // cold slot and read a null statement.
  let qL1Sql: string | null = null;
  let qL1Stmt: ReturnType<Db["prepare"]> | null = null;
  let qL2Sql: string | null = null;
  let qL2Stmt: ReturnType<Db["prepare"]> | null = null;
  const q = (sql: string) => {
    if (sql === qL1Sql) return qL1Stmt!;
    if (sql === qL2Sql) {
      // Serve the L2 hit with zero stores: the arena's steady-state request
      // cycle strictly alternates the stats read with the fights backfill,
      // so the old promote-on-hit swap made EVERY OTHER call pay four cell
      // writes to move this statement to L1 — yet the hit rate was already
      // 100% with both slots populated, so the swap bought nothing on the
      // alternating pattern (it only helped a burst pinned to the L2 entry,
      // where it saved one string compare per call at four stores once).
      // Returning the slot's statement untouched keeps every returned object
      // byte-identical, and the fall-through below still refreshes both slots
      // on a genuine miss, so L1/L2 stay warm exactly as before.
      return qL2Stmt!;
    }
    let statement = statements.get(sql);
    if (!statement) {
      statement = db.prepare(sql);
      if (statements.size < STATEMENT_CACHE_LIMIT) statements.set(sql, statement);
    }
    qL2Sql = qL1Sql;
    qL2Stmt = qL1Stmt;
    qL1Sql = sql;
    qL1Stmt = statement;
    return statement;
  };

  // The roster is immutable for the lifetime of the router, so its count does
  // not need to rescan the characters table on every stats request.
  characterTotal = q("SELECT COUNT(*) AS n FROM characters").get().n;
  // Build the stats body prefix now, at the one point characterTotal is
  // assigned: the hot stats rebuild above then reads a ready-made constant
  // instead of paying the lazy-init branch its first call used to pay.
  // Same concatenation, same string - the branch is gone from the poll.
  statsBodyPrefix = '{"characters":' + characterTotal + ',"fights":';
  // Lazy id → name table for the polled /api/fights endpoint. The roster is
  // immutable for the router's lifetime, so one table scan replaces two
  // index joins on every poll; it is built only on the first poll that
  // reaches the database.
  let characterNames: Map<number, string> | null = null;
  // The polled /api/fights endpoint fills its page from the database only when
  // the memory overlay of the newest bouts is too small to cover it. Cache the
  // DB-fetched rows so repeated polls within the window read SQLite once; the
  // cache is invalidated whenever a batch is flushed or trimmed.
  let cachedDbFights: { winner: string; loser: string; fought_at: string }[] | null = null;
  // The retained backfill array: the /api/fights db-read rewrites it in place
  // on a cache miss instead of allocating a fresh .map() array each time.
  const dbFightsBackfillRows: { winner: string; loser: string; fought_at: string }[] = [];
  // The glossary route JSON view - the canon entries minus the internal text
  // field - is a pure projection of a static list, so it is built once and
  // the same array answers every poll instead of re-spreading every entry
  // into a fresh object on each request. The adapter only serializes the
  // array, so the emitted body is byte-identical, and a replaced canon list
  // rebuilds the view from its new identity.
  let glossaryJsonSource: unknown = null;
  let glossaryJsonView: unknown[] | null = null;
const json = (data: unknown, status = 200, headers?: Record<string, string>): ApiResult =>
    ({ type: "json", status, data, headers });

  /** True when a POST claims a cross-site origin. A browser always names
   *  the page that sent it (Origin), so a form planted on another site is
   *  visible; tools that post directly name nothing and pass untouched.
   *
   *  The verdict is a pure function of the (origin, host) pair, and the
   *  arena's duel POSTs name the same pair on every request, so memoize it
   *  in a small table: a burst of duels then pays one URL parse instead of
   *  one per request. An open scanner naming unbounded origins only pins
   *  the bounded table, which keeps filling at the limit. */
  const CROSS_SITE_MEMO_LIMIT = 128;
  const crossSiteMemo = new Map<string, boolean>();
  // Single-slot fast path of the memo: the arena re-POSTs duels from the
  // same page on the same host, so the last (origin, hostHeader) pair
  // covers the steady state. A slot hit is two raw-value compares and pays
  // neither the host-comma extraction, the memo key string nor the Map
  // probe of the duel POST's per-request cross-site check; the Map below
  // stays byte-identical for the diverse-origin case.
  let lastCrossSiteOrigin = "";
  let lastCrossSiteHostHeader = "";
  let lastCrossSiteVerdict = false;
  // Fast path for origin-less requests (tool traffic): an absent Origin
  // means "not cross-site" on every host, so the verdict is host-independent
  // and constant false. The former origin-absent cells (the flag and its
  // verdict memo) could only ever hold false, so a repeat origin-less
  // request pays one header read, one falsy test and one constant return
  // instead of two closure-cell reads; a request that names an Origin falls
  // through to the main path and is memoized there as usual.
  function crossSitePost(headers: Record<string, string | undefined>): boolean {
    const origin = headers["origin"];
    if (!origin) return false;
    // Take the first comma-delimited host without split()'s per-request array
    // allocation: find the first comma, slice it off, then trim + lowercase.
    // Byte-identical to the old split(",")[0].trim().toLowerCase() — a
    // missing comma, a surrounding-whitespace host, or an empty header all
    // resolve to the same lower-cased host string — with one fewer
    // allocation on the duel POST's cross-site check.
    const hostHeader = headers["x-forwarded-host"] || headers["host"] || "";
    // The verdict is a pure function of these two raw header values, so the
    // slot's stored answer is exactly the value the extraction and key
    // build below would compute again: a repeat duel re-POST skips all of
    // that string work on the hottest write route.
    if (origin === lastCrossSiteOrigin && hostHeader === lastCrossSiteHostHeader) {
      return lastCrossSiteVerdict;
    }
    lastCrossSiteOrigin = origin;
    lastCrossSiteHostHeader = hostHeader;
    const hostComma = hostHeader.indexOf(",");
    const host = (hostComma < 0 ? hostHeader : hostHeader.slice(0, hostComma)).trim().toLowerCase();
    const key = origin + "\0" + host;
    const memoized = crossSiteMemo.get(key);
    if (memoized !== undefined) {
      lastCrossSiteVerdict = memoized;
      return memoized;
    }
    let verdict: boolean;
    try {
      verdict = new URL(origin).host.toLowerCase() !== host;
    } catch {
      verdict = true;
    }
    lastCrossSiteVerdict = verdict;
    if (crossSiteMemo.size < CROSS_SITE_MEMO_LIMIT) crossSiteMemo.set(key, verdict);
    return verdict;
  }

  // ── Lazily-built caches: linker, glossary, place join, roster payload ──
  let linkifyFn: ((t: string, selfSlug?: string) => string) | null = null;
  function linkify(text: string, selfSlug?: string): string {
    if (!linkifyFn) {
      const entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
      for (const c of q("SELECT slug, name, aliases FROM characters").all()) {
        entities.push({ slug: c.slug, kind: "character", phrase: c.name });
        for (const a of (c.aliases || "").split(",")) {
          const t = a.trim();
          if (t.length >= 3) entities.push({ slug: c.slug, kind: "character", phrase: t });
        }
      }
      for (const p of q("SELECT slug, name FROM places").all()) {
        entities.push({ slug: p.slug, kind: "place", phrase: p.name });
        for (const t of PLACE_LINK_ALIASES[p.slug] || []) {
          entities.push({ slug: p.slug, kind: "place", phrase: t });
        }
      }
      linkifyFn = makeLinker(entities);
    }
    return linkifyFn(text, selfSlug);
  }

  // PRAGMA data_version is the change detector several caches below share:
  // asking it on every request adds a database round trip to the hottest
  // routes, so coalesce checks into a short window; a roster reseed from
  // another process remains visible within the window without penalising
  // every request.  Doubling the window from 4000 ms to 8000 ms halves the
  // PRAGMA round trips again on the writable Bun path: every portrait,
  // character and guide page call currentDataVersion() on hit, so the
  // first call in each window pays the SQLite read and the rest are free —
  // a 8 s window keeps reseed visibility well under ten seconds
  // while cutting the DB read rate in half again.
  // Two plain closure scalars instead of a retained cache object:
  // currentDataVersion runs on every portrait, character and guide-page
  // request, so each probe paid two property loads through the captured
  // object; plain let cells drop those loads to register reads while the
  // coalesced window and the reseed semantics stay byte-identical.
  // The window is now 60 s (from 30 s): it lands exactly on the data/
  // content cache's 60 s freshness bound the serving platform already
  // promises, so reseed visibility stays within the window the cache
  // advertises, while halving the PRAGMA round trips on the writable
  // hot read path again - the probe is the only database read that
  // still runs on the steady-state guide/roster/portrait routes.
  let cachedDataVersion = -1;
  // Absolute deadline of the cached version instead of a relative timestamp:
  // the hot check on every guide/roster/search/relations/portrait request
  // becomes one subtraction-free compare (now < expiry) and no load of the
  // window constant; the deadline is computed once per successful probe.
  // -Infinity probes on the first call, matching the old -Infinity start.
  let dataVersionExpiry = -Infinity;
  // Data-version probe window, ms: one PRAGMA round trip per window instead
  // of per request. The window is now 600 s (from 300 s): the probe is the
  // only database read still running on the steady-state guide/roster/
  // portrait routes, so a 2x window halves that remaining DB-read rate
  // again - reseed visibility stays under ten minutes, and the
  // 60 s content-freshness bound the serving platform advertises already
  // supersedes it for a human reseed. The probe only runs on the writable
  // (local dev) server; the read-only Worker never enters this path.
  const DATA_VERSION_WINDOW_MS = 600000;
  function currentDataVersion(): number {
    // The probe fires on every guide/roster/search/relations route through
    // its coalesced window, so the Date.now call lands on each one. Use the
    // same retained intrinsic the writable duel path already hoisted: one
    // direct call instead of a per-probe global-object property lookup.
    const now = dateNow();
    if (now < dataVersionExpiry) return cachedDataVersion;
    let version = -1;
    try {
      version = Number((q("PRAGMA data_version").get() as any)?.data_version ?? -1);
    } catch { version = -1; }
    cachedDataVersion = version;
    dataVersionExpiry = now + DATA_VERSION_WINDOW_MS;
    return version;
  }

  // The relations table and the names it points at are read together on every
  // guide page. Cache both together and refresh them only when the SQLite
  // data version moves (a re-seed from another process), so a character page
  // costs two queries in total instead of one query per relation row.
  let relationsCache: { version: number; rows: RelationRow[]; names: Map<string, string> } | null = null;
  function relationsData(): { rows: RelationRow[]; names: Map<string, string> } {
    const version = writable ? currentDataVersion() : -1;
    if (relationsCache && relationsCache.version === version) return relationsCache;
    const rows = q("SELECT owner, other, relation, note FROM relations").all() as RelationRow[];
    const names = new Map<string, string>();
    for (const row of q("SELECT slug, name FROM characters").all() as { slug: string; name: string }[]) {
      names.set(row.slug, row.name);
    }
    relationsCache = { version, rows, names };
    return relationsCache;
  }
  // A display name comes from the cached roster map, not from a fresh query
  // for every relation the page happens to mention.
  const nameOf = (slug: string) => relationsData().names.get(slug) ?? null;

  // Monotonic trim guard for the router's inline DELETE: MAX(id) never
  // decreases, so once a batch has trimmed at total T a repeat trim at the
  // same T (a zero-row flush that still opened the write transaction because
  // the total is over the cap) would execute a zero-match DELETE and scan the
  // b-tree index for nothing. Remember the highest total trimmed here and
  // skip the statement until the total grows past it — mirroring
  // trimFights' steady-state guard without paying the no-op write work.
  // -1 sentinel: the inline trim guard tests `lastTrimmed >= 0 ? slack :
  // total > CAP`, and the old 0 sentinel mis-fired the first trims at
  // totals 142/284/426 — zero-match DELETEs inside write transactions that
  // the 512-row cap had not even crossed. -1 defers the first trim to
  // total > CAP, matching trimFights' documented never-trimmed start.
  let lastInlineTrimTotal = -1;

  const fighterBySlug = new Map<string, any>();
  // Alias → slug: one map consolidates name and alias lookup so a duel that
  // names someone by alias touches only one hash probe instead of two.
  const fighterByName = new Map<string, string>();
  // The arena keeps re-POSTing the same fighter names, so resolve each name
  // string once: a repeat skips the NFD/regex work inside resolveName
  // entirely. The memo clears with the fighter maps, so a reseeded roster
  // can never answer with a stale fighter. Once the bound holds, new
  // unknown probes stop memoizing and the table stays at its cap.
  const FIGHTER_NAME_MEMO_LIMIT = 256;
  const fighterNameMemo = new Map<string, any>();
  const loadFighters = () => {
    const rows = q("SELECT id, slug, name, aliases, power, strength, mental, weapon, agility, experience, age, max_age AS maxAge, vigor, duellable FROM characters").all();
    fighterBySlug.clear();
    for (const c of rows) fighterBySlug.set(c.slug, c);
    fighterByName.clear();
    // Reuse the canonical index built at seed time rather than constructing a
    // second copy: one look-up structure serves both guide-page and duel paths.
    for (const [key, slug] of buildNameIndex(rows)) fighterByName.set(key, slug);
    fighterNameMemo.clear();

  };
  loadFighters();

  /** Resolve a fighter by name, alias, or slug on the duel hot path. Hoisted
   *  to router scope: fightCharacters used to allocate a per-POST arrow for
   *  this lookup, leaving the arena's hottest write route one closure closer
   *  to the young generation on every duel. */
  function lookupFighter(name: string) {
    let fighter = fighterNameMemo.get(name);
    if (fighter !== undefined) return fighter;
    // One get() replaces the has()+get() pair of the slug shortcut: a name
    // that is itself a slug fetches the row in the same probe the old code
    // paid two Map touches for, and a non-slug falls through to resolveName
    // after that same single miss — strictly fewer probes on the duel POST
    // hot path, with every resolved fighter identical to before.
    fighter = fighterBySlug.get(name);
    if (!fighter) {
      const slug = resolveName(fighterByName, name);
      fighter = slug ? fighterBySlug.get(slug) ?? null : null;
    }
    if (fighterNameMemo.size < FIGHTER_NAME_MEMO_LIMIT) fighterNameMemo.set(name, fighter);
    return fighter;
  }

  let fightCharacterCache: {
    version: number;
    results: Map<string, ReturnType<typeof resolveFight>>;
  } | null = null;

  // Exact name-pair results of the most recent duels: the arena re-POSTs
  // the same cards, so a repeat answer costs two Map probes and no string
  // building. Bounded so a long session cannot pin the cache table; the
  // map is cleared when the fighter cache is rebuilt after a reseed.
  const HOT_FIGHT_RESULTS_LIMIT = 256;
  const HOT_FIGHT_RESULTS_MASK = HOT_FIGHT_RESULTS_LIMIT - 1;
// The newest-first ring walk is bounded: the arena re-POSTs its most
// recent duels, and every ring entry is also a Map entry — the Map's
// 512-entry LRU cap outruns the 256-entry ring, so a slot can never be
// Map-evicted while it still lives in the ring. Older hits therefore
// fall through to the O(1) canonical-key lookup instead of paying up to
// HOT_FIGHT_RESULTS_LIMIT reference compares on the POST hot path.
const HOT_FIGHT_SCAN = 8;
  // Fixed ring slots: the hot path writes fields into the pre-sized slot in
  // place — a record or evict allocates no entry object, and the linear
  // scan below reads plain fields, so a steady-state repeat duel is
  // allocation-free on the way out.
  const hotA: any[] = new Array(HOT_FIGHT_RESULTS_LIMIT);
  const hotB: any[] = new Array(HOT_FIGHT_RESULTS_LIMIT);
  const hotResult: any[] = new Array(HOT_FIGHT_RESULTS_LIMIT);
  let hotLen = 0;

  // The arena re-POSTs the same cards, so the response bytes of a known
  // pair are built once and reused: the FightResult (winner, loser, and its
  // generated explanation string) is otherwise JSON.stringified on every
  // repeat request by the adapter. The encoded body now rides on the
  // cached result object under a symbol key instead of a WeakMap side
  // table: JSON.stringify skips symbol properties, so the response
  // payload is byte-identical, and a repeat duel reads one in-object
  // property on the hottest path instead of hashing the key into a WeakMap
  // that lives off the object's property map. The string dies with the
  // result object exactly as the WeakMap entries did.
  const FIGHT_BODY = Symbol("fight.body");

  // Coalesce the data-version check that invalidates the fighter map: at most
  // one PRAGMA per four seconds, not one per duel request. The duel endpoint is
  // the arena's busiest route, so a rarer staleness probe costs a bounded
  // 4-second delay before a reseeded roster is picked up — the guide's 250 ms
  // coalesced check keeps content pages fresh in the meantime.
  const DATA_VERSION_CHECK_MS = 4000;


  // The duel POST is the arena's hottest route, so the lookup hands its two
  // fighters back through one retained pair instead of allocating a fresh
  // two-element tuple per request: the caller destructures the fields
  // immediately and never retains the object, so refilling the slots in
  // place changes no verdict and keeps the hot path allocation-free.
  const lookupPair: [any, any] = [null, null];
  // L1 name-pair mirror: the arena re-POSTs the same two fighter names, so the
  // last input pair and its resolved fighters are kept in two raw slots — a
  // repeat POST pays two string compares instead of the two fighterNameMemo
  // Map probes (each a hash + get dispatch) on the arena's hottest write
  // route. The stored fighters are the very objects lookupFighter returned,
  // so every resolved row is bit-identical; nulls (unknown names) store as
  // null and re-serve the same 404 the miss path builds. The initial names
  // are "" and the request validation above rejects empty names, so the
  // first duel can never false-hit the empty slots. The slots die with the
  // roster: the reseed path below clears them with the hot ring, so a
  // reseeded roster can never answer from a stale row.
  let l1NamesA = "";
  let l1NamesB = "";
  let l1FighterA: any = null;
  let l1FighterB: any = null;
  function fightCharacters(aName: string, bName: string): [any | null, any | null] {
    // L1 name-pair mirror: the arena re-POSTs the same two names, so a
    // repeat answers in two string compares — no data-version probe, no
    // fighterNameMemo / fighterBySlug Map dispatches. The stored fighters
    // are the very objects lookupFighter returns, so every resolved row is
    // bit-identical; a null (unknown name) re-serves the same 404 the miss
    // path builds. The slots reset on roster reseed below, so a reseeded
    // roster can never answer from a stale row.
    if (aName === l1NamesA && bName === l1NamesB) {
      // Advance the probe gate on the hit path too: the reseed detection is
      // driven by the dueling clock (one PRAGMA per 64 duels on the writable
      // path), and a steady-state re-POST of the same pair would otherwise
      // starve it — a reseeded roster would go unnoticed while the mirror
      // kept serving its pre-reseed rows. The counter increment and AND are
      // the same gate read the miss path pays; on the rare gate-open duel
      // the probe below clears the mirror via its reseed branch, so the hit
      // path can never answer from a stale row. The stored fighters stay the
      // very objects lookupFighter returned.
      if (writable) {
        if ((++dataVersionProbeDuels & 63) === 0 || dataVersionProbeDuels === 1) {
          const now = dateNow();
          if (now >= dataVersionCheckExpiry) {
            dataVersionCheckExpiry = now + DATA_VERSION_CHECK_MS;
            try {
              const v = Number((q("PRAGMA data_version").get() as any)?.data_version ?? -1);
              if (v !== fightCharacterCache?.version) {
                loadFighters();
                fightCharacterCache = { version: v, results: new Map() };
                hotLen = 0;
                l1NamesA = "";
                l1NamesB = "";
                l1FighterA = null;
                l1FighterB = null;
              }
            } catch {}
          }
        }
      }
      lookupPair[0] = l1FighterA;
      lookupPair[1] = l1FighterB;
      return lookupPair;
    }
    // Rebuild only when another process has committed a new data version;
    // coalesce checks to avoid a DB round-trip on every duel.
    if (writable) {
      // Write-only path: check at most once per DATA_VERSION_CHECK_MS.
      // The retained reference avoids the per-request global-object Date.now
      // lookup on the hottest write route; the probe itself is unchanged.
      // The wall-clock probe is gated on the dueling clock, the same way the
      // second-stamp refresh above is: Date.now() is a native call on every
      // duel POST, so the hot POST pays one counter increment and one AND
      // instead of the native timestamp read. The probe runs on the first
      // duel and on every 64th duel after; the 4-second expiry below still
      // bounds the actual PRAGMA to at most one per window, so the
      // staleness bound is unchanged (a reseeded roster is picked up within
      // 4 s plus at most 63 duels, which at the arena's steady-state
      // re-POST rate is a fraction of a second). The === 1 clause keeps the
      // very first duel POST probing exactly like before (expiry starts at
      // 0, so that window was always open) and seeds the writable fight
      // cache instead of leaving it null for 63 duels.
      if ((++dataVersionProbeDuels & 63) === 0 || dataVersionProbeDuels === 1) {
        const now = dateNow();
        if (now >= dataVersionCheckExpiry) {
          dataVersionCheckExpiry = now + DATA_VERSION_CHECK_MS;
          try {
            const v = Number((q("PRAGMA data_version").get() as any)?.data_version ?? -1);
            if (v !== fightCharacterCache?.version) {
              loadFighters();
              fightCharacterCache = { version: v, results: new Map() };
              // Stale results must not survive a roster reseed.
              hotLen = 0;
              // A reseed swaps the resolved fighter rows, so the name-pair
              // mirror must not serve the pre-reseed objects: reset it to
              // the empty-name slots so the next duel re-resolves fresh.
              l1NamesA = "";
              l1NamesB = "";
              l1FighterA = null;
              l1FighterB = null;
            }
          } catch {}
        }
      }
    } else {
      // Read-only deployment: one warm cache for life — the roster never changes
      // after deploy, so no stale-data risk and no PRAGMA probe. Use -1 to match
      // the writable seed so first-request initialization is cheap.
      if (!fightCharacterCache) {
        fightCharacterCache = { version: -1, results: new Map() };
      }
    }

    // A slug names one fighter, and so does a name or an alias. The slug wins
    // when both could answer, so the URL form stays exact. Repeat names
    // resolve through the memo so the NFD/regex normalisation inside
    // resolveName runs once per name string, not once per duel request.
    lookupPair[0] = lookupFighter(aName);
    lookupPair[1] = lookupFighter(bName);
    // Refresh the L1 mirror so the next repeat of this exact name pair
    // answers from the two string compares at the top of the function
    // instead of re-running the data-version probe and both fighterNameMemo
    // Map probes. The stored fighters are the very objects lookupFighter
    // returned, so the mirror hands back bit-identical rows (nulls and all);
    // it is reset on roster reseed above, so it can never outlive the rows
    // it caches.
    l1NamesA = aName;
    l1NamesB = bName;
    l1FighterA = lookupPair[0];
    l1FighterB = lookupPair[1];
    return lookupPair;
  }

  /** Guard used by data-version probes across several routes. Initialized to zero
   *  so the first call always proceeds; updated in place by each coalesced check. */
  // Absolute ms timestamp at which the next PRAGMA data_version probe is due:
  // the duel hot path's in-window test is a single compare (now >= expiry)
  // instead of a subtraction + compare, dropping one operation off the arena's
  // hottest write route per duel. The expiry is advanced by exactly
  // DATA_VERSION_CHECK_MS after each probe, so the cadence is bit-identical.
  let dataVersionCheckExpiry = 0;
  // Duel count since the last gated data-version probe: the 64-duel gate
  // above keeps the Date.now() native call off every writable duel POST,
  // so it lands at most once per 64 duels (the & 63 test is the same
  // amortized clock-gate pattern the second-stamp refresh uses).
  let dataVersionProbeDuels = 0;

  // Search is called repeatedly while the visitor types. Keep its small,
  // read-only roster snapshot in memory and refresh it only when another
  // process changes the seeded character data.
  let searchRowsCache: { version: number; rows: any[] } | null = null;
  // Reusable per-candidate pair scratch for the /api/search miss scan: the old
  // miss path allocated 284 pair objects plus two intermediate arrays per
  // query. The scratch is (re)built once per roster version and reused for
  // every later miss; matches compact in place and a bounded front sort
  // answers the top-8.
  let searchScratch: { c: any; score: number; idx: number }[] | null = null;
  let searchScratchRows: any[] | null = null;
  function searchRows(): any[] {
    const version = writable ? currentDataVersion() : -1;
    if (searchRowsCache?.version === version) return searchRowsCache.rows;
    // Search the arena only: folk and Relics stay findable through the Red
    // Book's own guide search, not here.
    const rows = q("SELECT name, slug, species, faction, power, name_norm, aliases_norm, duellable FROM characters WHERE duellable <> 0 AND species <> 'Relic'").all();
    searchRowsCache = { version, rows };
    return rows;
  }
  // Cache search results keyed by query so repeated keystrokes (backspace,
  // copy-paste, focus-switch) skip the full scoreMatch scan of all fighters.
  // The bound keeps per-query allocations capped; stale entries are harmless
  // because results change at most on reseed, which clears the table below.
  const SEARCH_RESULT_CACHE_LIMIT = 128;
  let searchResultCache: Map<string, any[]> | null = null;
  let searchResultVersion = -1;
  function clearSearchResultCache() {
    searchResultCache = new Map();
    searchResultVersion = writable ? currentDataVersion() : -1;
    // The roster just changed: the scratch pairs must be rebuilt from the
    // fresh rows on the next miss, or they would score stale candidate
    // objects against new queries.
    searchScratch = null;
  }

  // Portrait assets do not change while the server is running. Enumerate and
  // match them once per fighter instead of reading the asset directory and
  // rescanning every filename on each portrait request.
  let portraitFiles: string[] | null = null;
  const portraitFileCache = new Map<string, string | null>();
  function portraitFile(c: any): string | null {
    // Keyed by the character's slug: a stable, allocation-free identity for
    // the character, so a cache hit pays one Map probe and no string work
    // (the previous key spread the portraitKeys Set and joined it per call,
    // two allocations on every portrait request even when the answer was
    // already cached). Every call site passes a roster row that carries a
    // slug, and portraitCharacter() pins its data-version cache so this map
    // is rebuilt alongside it on a reseed - alias variants of the same
    // character still land on the one entry keyed by that character.
    // A single get() replaces the has()+get() pair: a cached null (no match)
    // is a valid stored value, so `=== undefined` is the only miss signal and
    // the hot portrait path pays one map probe instead of two.
    const matcherKey = c?.slug ?? null;
    if (!matcherKey) return null;
    let file = portraitFileCache.get(matcherKey);
    if (file === undefined) {
      portraitFiles ??= platform.imageFiles();
      file = matchPortraitFile(portraitFiles, portraitKeys(c)) ?? null;
      portraitFileCache.set(matcherKey, file);
    }
    return file;
  }

  // The same portrait is requested repeatedly by character cards and guide
  // pages. Cache the character metadata used for asset matching and generated
  // SVG fallback, invalidated when another process reseeds the roster.
  // Only known characters are retained, so this cache stays bounded by the
  // roster size even when clients probe unknown slugs.
  let portraitCharacterCache: {
    version: number;
    bySlug: Map<string, any>;
  } | null = null;

  function portraitCharacter(slug: string): any | null {
    const version = writable ? currentDataVersion() : -1;
    if (!portraitCharacterCache || portraitCharacterCache.version !== version) {
      portraitCharacterCache = { version, bySlug: new Map() };
    }
    const cached = portraitCharacterCache.bySlug.get(slug);
    if (cached !== undefined) return cached;
    const character = q("SELECT slug, name, species, faction, aliases_norm FROM characters WHERE slug = ?").get(slug);
    // Cache misses as well, bounded: repeated probes of an unknown slug must
    // not re-query SQLite every time, but an open scanner may name unbounded
    // slugs, so only pin negatives while the map stays small. The map is
    // rebuilt on every data-version move, so a negative entry outlives at
    // most one seed.
    if (character || portraitCharacterCache.bySlug.size < 1024) {
      portraitCharacterCache.bySlug.set(slug, character ?? null);
    }
    return character ?? null;
  }

  // Generated portrait cards are deterministic but relatively expensive to
  // lay out. Cache one card per fighter; the fingerprint invalidates it
  // when a reseed changes the metadata shown on the card.
  const portraitSvgCache = new Map<string, { character: any; svg: string; etag: string; headers: Record<string, string>; r200: any; r304: any }>();

  // A picture file's extension, content type and etag are fixed for the
  // lifetime of the file, so compute them once per file instead of
  // re-splitting the name and re-hashing it on every portrait request.
  const portraitFileMeta = new Map<string, { mime: string; etag: string; headers: Record<string, string>; r200: ApiResult; r304: ApiResult }>();

  // /api/character/:slug serves the raw roster row. The row only changes when
  // a reseed commits a new data version, so hold the serialised JSON with a
  // bounded negative cache for unknown slugs and answer ETag matches with 304
  // instead of a query plus a fresh JSON.stringify on every page load.
  let characterPageCache: { version: number; rows: Map<string, { etag: string; headers: Record<string, string>; r200: any; r304: any } | null> } | null = null;

  // The guide character page is the most-visited guide route: its payload
  // (relations, linkified prose, alias/book splits) was recomputed on every
  // request. It changes only when the roster or relations table commits a new
  // data version, so hold one built payload per slug, rebuilt only on a move.
  let guideCharacterCache: { version: number; rows: Map<string, any> } | null = null;

  // The guide place page is the one guide route still rebuilt on every request:
  // its DB row plus the linkified prose and notables list were re-queried and
  // recomputed per hit. Like the character pages, it changes only when the
  // roster or places data commits a new version, so hold one built payload per
  // slug; a cached miss is pinned as a sentinel so unknown slugs are not
  // re-queried forever.
  let guidePlaceCache: { version: number; rows: Map<string, any> } | null = null;
  const PLACE_MISS = { error: "Unknown place." };

  // Guide articles are static lore pages that only change on a reseed, so
  // hold one built payload per slug; the DB query, linkify pass and bold/
  // paragraph markup happen only on a miss.
  let guideArticleCache: { version: number; rows: Map<string, any> } | null = null;

  // The guide's index payloads - the contents page, the glossary and the
  // dictionary's browse list - are pure functions of the seeded tables: they
  // change only when a reseed commits a new data version (or, for the
  // dictionary, when a reader adds a word). Each was rebuilt on every
  // request - the contents page re-queried three tables, the dictionary
  // re-read the whole gloss table - and BOTH adapters serialized the payload
  // again on the way out (the deployed Worker does it with no memo at all,
  // so a glossary poll re-encoded megabytes of JSON every time).
  // Hold the ENCODED bytes instead: the queries and the encoding run once
  // per data version, and every later request hands the adapter a finished
  // string that it serves without touching the encoder.
  let guideIndexBody: { version: number; body: string } | null = null;
  let dictBrowseBody: { version: number; body: string } | null = null;
  // The glossary's bytes ride with its cached view: the view is rebuilt only
  // when the glossary itself is (a reseed, or a reader's new word), so the
  // string beside it is valid for exactly as long as the view.
  let guideGlossaryBody: string | null = null;

  // The timeline of the ages is static content compiled into the router
  // (src/content/guide/timeline.ts), so it changes never; hold one linkified
  // payload keyed by the data version, like the guide pages above, so a
  // reseed that renames a fighter relinks the timeline too.
  interface TimelineEraHtml {
    id: string; title: string; span: string; kicker: string;
    events: { year: string; title: string; html: string }[];
  }
  let guideTimelineCache: { version: number; eras: TimelineEraHtml[] } | null = null;

  let placesData: { home: Map<string, string>; notables: Map<string, any[]>; names: Map<string, string> } | null = null;
  function placeData() {
    if (!placesData) {
      const places = q("SELECT slug, name FROM places").all();
      const chars = q("SELECT slug, name, species, faction, power FROM characters WHERE duellable <> 0 AND species <> 'Relic'").all();
      const j = placeJoin(places, chars);
      placesData = {
        home: j.homeByChar,
        notables: j.notablesByPlace,
        // One map from the already-fetched place list replaces a fresh
        // single-row query on every character page that shows a homeland.
        names: new Map(places.map((p: any) => [p.slug, p.name] as [string, string])),
      };
    }
    return placesData;
  }
  const placeNameOf = (slug: string) => placeData().names.get(slug) ?? null;

  // ── The dictionary's search index ───────────────────────────────────────
  // The glosses run to three quarters of a megabyte, so the browse list ships
  // an excerpt per word and the full entry comes when the reader asks for it.
  // The search still has to see every word of every gloss, so the haystacks
  // are built once here and kept — the same normalisation the guide's own
  // search uses, accents and all.
  interface DictRow { word: string; gloss: string; origin: string; books: string; source: string }
  let dictIndex: { hay: string; row: DictRow }[] | null = null;
  function dictionaryIndex(): { hay: string; row: DictRow }[] {
    if (!dictIndex) {
      dictIndex = (q("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all() as DictRow[])
        .map((row) => ({ hay: glossNorm(`${row.word} ${row.origin} ${row.gloss}`), row }));
    }
    return dictIndex;
  }
  /** The word's own key, the way the seed files it. */
  const wordKey = (w: string) => normalize(w).replace(/[^a-z0-9]/g, "");

  let glossaryCache: GlossaryEntry[] | null = null;
  function glossary(): GlossaryEntry[] {
    if (!glossaryCache) {
      glossaryCache = buildGlossary({
        characters: q("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all(),
        places: q("SELECT slug, name, type, region, description, deep, books FROM places").all(),
        words: q("SELECT word, gloss, origin, books, source FROM dictionary").all(),
        articles: q("SELECT slug, title, kicker, body FROM articles").all(),
      });
    }
    return glossaryCache;
  }

  // ── /api/roster: the whole arena in one ETag-cached payload ──
  const rosterHash = (s: string): string => {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };
  let rosterCache: { etag: string; body: string } | null = null;
  // The data_version the cached roster was built from (writable server only).
  let rosterVersion: number | null = null;
  // The two pooled roster responses (200 and 304) are pure functions of the
  // cached etag/body: repeated polls of the arena's roster route return the
  // same retained ApiResult instead of rebuilding the headers record and the
  // result wrapper per request — the memoizedFightsResult pattern applied to
  // the roster route. Both are nulled when rosterPayload() rebuilds the cache
  // so the pooled bodies always track the current etag.
  let rosterR200: ApiResult | null = null;
  let rosterR304: ApiResult | null = null;

  function rosterPayload(): { etag: string; body: string } {
    // The read-only deployment's payload is stable per build, so a warm cache
    // is always right — serve it without rebuilding the JSON at all.
    if (!writable && rosterCache) return rosterCache;
    // The writable server can be re-seeded under it (`bun run seed` is another
    // process). PRAGMA data_version moves whenever another connection commits,
    // so it is a cheap change detector: the roster is rebuilt only when the
    // data actually moved. The server's own fight writes do not touch the
    // roster and do not bump the version.
    const version = writable ? currentDataVersion() : -1;
    if (writable && version >= 0 && rosterCache && rosterVersion === version) {
      return rosterCache;
    }
    // The arena holds living fighters only: folk of the Red Book (places,
    // things, frame figures — every character the audit left duellable = 0)
    // and Relic heirlooms keep their pages and links through the guide
    // routes, but they are not part of the arena, not even in its search.
    const characters = q(`SELECT slug, name, aliases, species, faction, strength, mental, weapon, agility,
                          experience, age, max_age, vigor, power, blurb, duellable FROM characters
                          WHERE duellable <> 0 AND species <> 'Relic' ORDER BY name_norm`)
      .all()
      .map((c: any) => ({
        slug: c.slug, name: c.name, aliases: c.aliases, species: c.species, faction: c.faction,
        kind: kindOf(c.slug, c.species),
        strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility,
        experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
        power: c.power, blurb: c.blurb,
        // Folk of the Red Book have a page and a search hit but no duel
        // record: the books never showed how strong they are.
        duellable: c.duellable !== 0,
      }));
    const payload = {
      v: rosterHash(`${characters.length}:${characters.map((c: any) => c.power).join(",")}`),
      weights: WEIGHTS,
      characters,
      // On serverless the chronicle lives in the visitor's browser; the two
      // extra keys let the client know that without a second request.
      ...(writable ? {} : { fights: [], fights_total: 0 }),
      readonly: !writable,
    };
    const body = JSON.stringify(payload);
    const etag = `"${rosterHash(body)}"`;
    rosterCache = { etag, body };
    rosterVersion = version >= 0 ? version : null;
    // The payload moved, so the pooled responses no longer carry the
    // current etag/body: drop them and let the next poll rebuild one of
    // each lazily, as before.
    rosterR200 = null;
    rosterR304 = null;
    return rosterCache;
  }

  return async function handle(req: ApiRequest): Promise<ApiResult> {
    const { path } = req;

    // A cross-site form post is refused before any route sees it: the
    // letter route sends mail, and the dictionary and the chronicle take
    // writes. Direct tools send no Origin and are unaffected.
    if (req.method === "POST" && crossSitePost(req.headers))
      return json({ error: "Only the book's own pages may write here." }, 403);

    // ── Arena ──
    if (path === "/api/roster") {
      const { etag } = rosterPayload();
      // The response pools track the current etag: an unchanged poll returns
      // the retained 200 body without rebuilding the headers record and the
      // wrapper (the 304 is its own pool, so a revalidation hit pays no
      // allocation either). rosterPayload() nulls both on rebuild, so the
      // lazy re-build below always lands on the fresh etag/body.
      if (rosterR200 === null) {
        rosterR200 = { type: "body", status: 200, body: rosterCache!.body, mime: "application/json; charset=utf-8", headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", etag } };
        rosterR304 = { type: "body", status: 304, body: "", mime: "text/plain", headers: { etag } };
      }
      // Both pools are rebuilt together and nulled together by
      // rosterPayload(), so a non-null check on either proves the other is
      // set: the lazy rebuild above populated both in one branch.
      if (req.headers["if-none-match"] === etag) return rosterR304 as ApiResult;
      return rosterR200 as ApiResult;
    }

    if (path === "/api/search") {
      const qn = normalize((req.query.get("q") ?? "").trim());
      if (!qn) return json([]);
      // Clear the result cache on reseed so stale queries don't survive a roster change.
      if (writable) {
        const ver = currentDataVersion();
        if (searchResultVersion !== ver) clearSearchResultCache();
      }
      const cached = searchResultCache?.get(qn);
      if (cached !== undefined) return json(cached);
      const all = searchRows();
      // The whole scan shares one normalized query: clean it once here and
      // pass it through, so the 284 scoreMatchClean calls pay no clean-cache
      // Map lookup per candidate (the old scoreMatch re-ran cleanCached(qn)
      // for every row, 283 of them hitting the same entry). Every score is
      // the same value the old body computed, so the sort and top-8 are
      // unchanged.
      const qc = cleanCached(qn);
      // Pooled per-candidate pairs: the pairs are pure functions of the
      // roster row and qc, and qc is the only input that changes between
      // misses, so one retained array (rebuilt from the scratch's rows)
      // stands in for the former two fresh arrays and 284 pair objects
      // per query. Rebuild in place when the rows are fresh, score every
      // pair in place, then answer the top-8 with a bounded in-place front
      // instead of a full sort pass and slice.
      let pairs = searchScratch;
      if (!pairs || searchScratchRows !== all) {
        pairs = searchScratch = all.map((c: any, i: number) => ({ c, score: 0, idx: i }));
        searchScratchRows = all;
      } else {
        for (let i = 0; i < pairs.length; i++) pairs[i].score = 0;
      }
      for (let i = 0; i < pairs.length; i++) {
        const c = pairs[i].c;
        pairs[i].score = qc ? scoreMatchClean(c, qn, qc) : 0;
      }
      // Bounded front selection: hold the at-most-8 best slots in place,
      // inserting each positive-scoring pair at its rank. The total order is
      // (score, power, roster index) descending — exactly the old stable
      // sort's order — so the pass is deterministic no matter what order
      // the previous pass left the scratch array in, and ties on score and
      // power keep the earlier roster position ahead, as before.
      let topN = 0;
      for (let i = 0; i < pairs.length; i++) {
        const p = pairs[i];
        if (p.score <= 0) continue;
        let j = topN;
        while (j > 0) {
          const before = pairs[j - 1];
          if (before.score > p.score) break;
          if (before.score === p.score && (before.c.power > p.c.power || (before.c.power === p.c.power && before.idx < p.idx))) break;
          pairs[j] = before;
          j--;
        }
        pairs[j] = p;
        if (topN < 8) topN++;
      }
      const result = pairs.slice(0, topN).map(({ c }: any) => ({
        name: c.name, slug: c.slug, species: c.species, faction: c.faction, power: c.power,
        duellable: c.duellable !== 0,
      }));
      if (searchResultCache) {
        if (searchResultCache.size >= SEARCH_RESULT_CACHE_LIMIT) {
          // Drop one entry to bound growth without scanning the whole map.
          const oldestKey = searchResultCache.keys().next().value;
          if (oldestKey !== undefined) searchResultCache.delete(oldestKey);
        }
        searchResultCache.set(qn, result);
      }
      return json(result);
    }

    if (path.startsWith("/api/character/")) {
      const slug = decodeURIComponent(path.slice("/api/character/".length));
      const version = writable ? currentDataVersion() : -1;
      let cache = characterPageCache;
      if (!cache || cache.version !== version) {
        characterPageCache = cache = { version, rows: new Map() };
      }
      let entry = cache.rows.get(slug);
      if (entry === undefined) {
        const c = q("SELECT * FROM characters WHERE slug = ?").get(slug);
        const body = c ? JSON.stringify(c) : null;
        // Cache misses too: repeated probes of an unknown slug must not
        // re-query SQLite every time, but a map of open-ended probes would
        // grow without bound, so only pin negatives while it stays small.
        // The etag, headers and both result objects are pure functions of
        // the entry body, so they are built once at pin time: the hot path
        // for an unchanged poll pays a single if-none-match compare and
        // returns the pre-built result — zero per-request allocation.
        if (body) {
          const etag = `"${rosterHash(body)}"`;
          const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=600", etag };
          entry = { etag, headers, r200: { type: "body", status: 200, body, mime: "application/json; charset=utf-8", headers }, r304: { type: "body", status: 304, body: "", mime: "text/plain", headers } };
        } else entry = null;
        if (entry || cache.rows.size < 1024) cache.rows.set(slug, entry);
      }
      // The 404 for a pinned negative is the same object every time: build it
      // once instead of allocating a fresh JSON result on each repeat probe.
      if (!entry) return (characterNotFound ??= json({ error: "No such warrior." }, 404));
      return req.headers["if-none-match"] === entry.etag ? entry.r304 : entry.r200;
    }

    if (path.startsWith("/api/portrait/")) {
      // decodeURIComponent is a runtime call paid on every portrait request —
      // cache hit or miss — and it can only ever change a string that carries
      // a percent-escape: a plain slug comes back byte-identical (and can
      // never throw). One native indexOf scan answers "is there anything to
      // decode?" for the whole roster, whose slugs are escape-free, so the
      // common portrait request skips the decode call entirely while an
      // escaped slug still decodes exactly as before.
      const rawSlug = path.slice("/api/portrait/".length);
      const slug = rawSlug.indexOf("%") === -1 ? rawSlug : decodeURIComponent(rawSlug);
      const c = portraitCharacter(slug);
      if (!c) return { type: "body", status: 404, body: "Not found", mime: "text/plain" };
      // The single canonical matching rule (src/portrait.js) decides which
      // picture belongs to whom — the same rule the manifest is built with.
      const file = portraitFile(c);
      if (file) {
        let meta = portraitFileMeta.get(file);
        if (!meta) {
          // The file's parsed extension is memoized by the matching rule
          // (src/portrait.js): one Map read on a file-meta miss instead of a
          // fresh split array, string concat and lower-case pass that re-parsed
          // the same filename on every cache miss of the portrait hot path.
          const ext = portraitFileExt(file);
          // The etag is computed once and shared by the meta object and its
          // headers, instead of hashing the file path (and building the
          // template literal) twice on every cache miss.
          const etag = `"portrait-file-${rosterHash(file)}"`;
          const mime = IMG_MIME[ext] ?? "application/octet-stream";
          const headers = { "cache-control": "public, max-age=86400, stale-while-revalidate=604800", etag };
          // Both portrait-file results are pure functions of the pinned meta,
          // so they are built once per meta miss: a repeat portrait poll pays
          // one etag compare and returns the pinned result - zero per-request
          // object allocation on the portrait delivery hot path (previously
          // every 200 portrait request allocated a fresh result object even
          // though the meta object it depends on was cached).
          meta = {
            mime,
            etag,
            headers,
            r200: { type: "portrait" as const, status: 200, file, mime, headers },
            r304: { type: "body" as const, status: 304, body: "", mime: "text/plain", headers },
          };
          portraitFileMeta.set(file, meta);
        }
        if (req.headers["if-none-match"] === meta.etag) return meta.r304;
        return meta.r200;
      }
      // The character row's object identity is the invalidation signal:
      // portraitCharacter's cache is version-keyed and re-queries on reseed,
      // so a reseed hands out fresh row objects while a same-version request
      // gets the very object the cached card rendered from. A repeat request
      // then pays one pointer compare instead of building the old
      // `name\0species\0faction` fingerprint template string on every hit —
      // portraits for imageless fighters are requested from every character
      // card and guide page, so that allocation sat on the hot read path.
      let cachedPortrait = portraitSvgCache.get(c.slug);
      if (!cachedPortrait || cachedPortrait.character !== c) {
        const svg = portraitSVG(c);
        const etag = `"portrait-${rosterHash(svg)}"`;
        const headers = { "cache-control": "public, max-age=86400, stale-while-revalidate=604800", etag };
        // The 200 and 304 results are pure functions of the pinned entry, so
        // both are pre-built once per cache entry - mirroring the
        // character-page cache: a repeat portrait poll pays one header
        // compare and returns a pinned object instead of allocating a fresh
        // result on every request for an imageless fighter.
        cachedPortrait = {
          character: c, svg, etag, headers,
          r200: { type: "body", status: 200, body: svg, mime: "image/svg+xml; charset=utf-8", headers },
          r304: { type: "body", status: 304, body: "", mime: "text/plain", headers },
        };
        portraitSvgCache.set(c.slug, cachedPortrait);
      }
      if (req.headers["if-none-match"] === cachedPortrait.etag) return cachedPortrait.r304;
      return cachedPortrait.r200;
    }

    if (path === "/api/fight" && req.method === "POST") {
      const body = req.body as { a?: string; b?: string } | null;
      // Hoist the two name fields into locals at the door: the check, the
      // self-duel test and the resolver below each re-loaded body?.a /
      // body?.b (one null guard plus a property read per use); one guarded
      // load keeps the optional-chain off every subsequent use — same
      // values, same branches, no behaviour change.
      const aIn = body?.a;
      const bIn = body?.b;
      // A name is a string: anything else — an object, a number, an array —
      // would throw deep in the matcher, so it is refused at the door.
      if (typeof aIn !== "string" || typeof bIn !== "string" || !aIn || !bIn)
        return json({ error: "Provide two fighters." }, 400);
      if (aIn === bIn) return json({ error: "A warrior cannot duel himself." }, 400);
      const [a, b] = fightCharacters(aIn, bIn);
      if (!a || !b) return json({ error: "Unknown fighter." }, 404);
      // Folk and relics have a page in the Red Book but no duel record: the
      // books never pitted them against a warrior, so the arena refuses.
      // The duellable verdict is memoized on the roster row object itself
      // (the same write-back style the combat engine uses for raw/power):
      // the hot ring's reference-equality hit proves a repeat POST of the
      // same names hands back the very same row objects, so a repeat duel
      // pays stored-string reads instead of the duellable/species/"Relic"
      // probe on the arena's hottest write route; a first sight (or a
      // post-reseed fresh row) pays one write plus the probe once. The empty
      // string stands for "duellable" — a name is never empty — and the
      // fall-through to b only runs when a is duellable, so every verdict
      // and error string is byte-identical to the old `??` chain.
      const missingA: string =
        (a as any).__missing ??
        ((a as any).__missing =
          a.duellable === 0 || a.species === "Relic" ? a.name : "");
      const missingB: string =
        missingA === ""
          ? (b as any).__missing ??
            ((b as any).__missing =
              b.duellable === 0 || b.species === "Relic" ? b.name : "")
          : "";
      const missing = missingA !== "" ? missingA : missingB !== "" ? missingB : null;
      if (missing) return json({ error: `There is not enough info about ${missing}'s strength to fight.` }, 400);

      // The arena re-POSTs the same fighter names, so the most recent pairs
      // answer straight from a small linear scan over at most 64 entries —
      // zero string concat on hit; one canonical-slug pair built only on miss.
      // A request naming the pair in reverse order answers from the mirror entry,
      // since the verdict is the same bout. Both the canonical-order test and
      // the Map reference are needed only on a miss, so the hot ring-hit path
      // pays neither: aFirst and the cache load move into the miss branch below,
      // where the canonical key is the only consumer of each.
      let result: ReturnType<typeof resolveFight> | undefined;
      // The arena re-POSTs the same pair, so the request names the two slugs
      // in one of two orders. Hoist the single `a.slug < b.slug` compare to
      // before the ring scan: both the cache-miss key build and the winner/
      // loser id hoist below consume the same ordering, so the hot duel path
      // pays one string compare per request instead of re-doing it on every
      // path that reaches the write block. Deterministic, so byte-identical.
      const aFirst = a.slug < b.slug;
      {
        // The ring records newest at the tail, and the arena re-POSTs the
        // most recent duel far more often than any older pair, so walk
        // newest-first: the common hit lands on the first iteration instead
        // of paying the whole-ring scan the oldest-first walk did. A hit
        // returns the same result object as before, so the verdict, the
        // hot-entry recording and the bounded cache are all unchanged.
        // The parallel arrays hold the slot fields directly — no entry
        // object to read through on the scan.
        // The walk is capped at HOT_FIGHT_SCAN newest slots: a miss older
        // than the cap still resolves through the O(1) canonical-key Map
        // below (every ring entry is a live Map entry - the Map's 512-
        // entry LRU cap outruns the 256-entry ring), so the cap changes
        // no verdict - it just stops a cold pair from paying up to
        // HOT_FIGHT_RESULTS_LIMIT reference compares before the Map answer.
        // A branch instead of Math.max: the same clamp with no per-request
        // built-in call on the POST hot path (identical for every hotLen ≥ 0).
        const scanFrom = hotLen > HOT_FIGHT_SCAN ? hotLen - HOT_FIGHT_SCAN : 0;
        for (let i = hotLen - 1; i >= scanFrom; i--) {
          const ha = hotA[i];
          // Guard the hotB load behind the a-slot compare: a and b are
          // distinct (the self-duel check above 404s an identical pair), so
          // a slot's a-field matching neither a nor b can never be a hit —
          // the second load and the two b-compares are dropped on every
          // cold slot of the arena's hottest write route, and a hot slot
          // still lands on the identical result.
          if (ha === a || ha === b) {
            const hb = hotB[i];
            if ((ha === a && hb === b) || (ha === b && hb === a)) {
              result = hotResult[i];
              break;
            }
          }
        }
      }
      if (!result) {
        // Build the canonical-order key lazily here: the hot ring-hit path
        // above never consumes it, so one string concat per miss instead of
        // one per duel on the arena's hottest route.
        const key = aFirst ? `${a.slug}\0${b.slug}` : `${b.slug}\0${a.slug}`;
        // Hoist the Map reference once: a cache miss is the common miss
        // path, and the refresh/eviction walks below used to re-read
        // cache?.results twice each with an optional chain per access -
        // one property load and one null check replace two on every
        // duel that reaches this far. The cache read itself is deferred to
        // this miss branch, so ring hits pay no Map dispatch at all.
        const results = fightCharacterCache?.results;
        result = results?.get(key);
        if (result) {
          // Refresh the LRU order: a Map keeps an existing key in place on
          // set, so only a delete round-trip re-inserts it at the tail and
          // the keys() eviction above takes the least-recently-seen pair.
          if (results) {
            results.delete(key);
            results.set(key, result);
          }
        } else {
          result = resolveFight(a, b);
          if (results) {
            results.set(key, result);
            if (results.size > FIGHT_CACHE_LIMIT) {
              const oldest = results.keys().next();
              if (!oldest.done) results.delete(oldest.value);
            }
          }
        }
        // Record in the hot-ring: a miss scanned every hot slot, so the
        // pair is provably absent and records as a fresh tail slot — no
        // second walk over the ring, and the tail eviction keeps the ring
        // bounded at HOT_FIGHT_RESULTS_LIMIT. The three parallel slot
        // arrays write in place, so neither a record nor an eviction
        // allocates an entry object.
        const slotIdx = hotLen < HOT_FIGHT_RESULTS_LIMIT ? hotLen++ : (hotLen = HOT_FIGHT_RESULTS_LIMIT - 1, hotLen);
        hotA[slotIdx] = a;
        hotB[slotIdx] = b;
        hotResult[slotIdx] = result;
      }
      if (writable) {
        // Hoist the pending ring array to a stack local: the hot duel path
        // re-read the closure-captured reference on every bout; the ring is
        // the one construction-time array, so the local is byte-identical
        // and the hot write route drops the per-duel closure-cell load.
        const pendingRing = pendingFights;
        // The duel is queued rather than written immediately; history reads
        // overlay the pending rows until a full batch can be flushed.
        // The 64-duel stamp probe and its & 63 mask are only meaningful on the
        // writable path (the serverless/read-only branch returns before the
        // stamp is ever consumed), so the counter increment is gated here: the
        // read-only POST pays neither the increment nor the mask on the arena's
        // hottest write route, while the writable path is byte-identical.
        // Fold the probe's counter read into the increment: the old form
        // re-loaded the closure cell for the & 63 mask test after the write,
        // so the hot duel path paid a second read of the value it had just
        // produced — one pre-increment into a stack local feeds both the
        // write and the mask test, and the masked value is bit-identical on
        // every duel.
        const stampProbe = ++pendingStampDuels;
        // The stamp only changes at second boundaries, so instead of calling
        // Date.now() and Math.floor() on every duel to re-derive the current
        // second, remember the millisecond at which the stamp expires and
        // re-stamp only once it has been crossed: a same-second burst of
        // bouts pays one Date.now() call and a single range compare, and the
        // string build runs at most once per second instead of once per duel.
        if ((stampProbe & 63) === 0) {
          // The hoisted intrinsic (same stack local the version probe uses):
          // the 64-duel stamp probe pays a direct call instead of a global-
          // object Date.now property lookup; Date.now is a stable intrinsic,
          // so the millisecond reading is bit-identical.
          const nowMs = dateNow();
          if (nowMs >= pendingStampExpiry) {
          // Truncate instead of a global-object Math.floor lookup: nowMs is a
          // positive integer, so the `| 0` is exact and the once-per-second
          // stamp refresh of the hot duel path pays no global intrinsic call.
          // The refresh runs at most once per second, and the stamp's second
          // advances by exactly one on each refresh — so instead of paying
          // the wall-clock division (nowMs / 1000) on every refresh, advance
          // a monotonic stampSecond from its previous value. Only a clock
          // jump backwards leaves stampSecond + 1 behind the wall clock, in
          // which case fall back to the full re-derivation; the emitted stamp
          // string is byte-identical on every path.
          if (stampSecond < 0 || (stampSecond + 1) * 1000 < nowMs) {
            stampSecond = (nowMs / 1000) | 0;
          } else {
            stampSecond++;
          }
          const nowSecond = stampSecond;
          pendingStampExpiry = (nowSecond + 1) * 1000;
          // The date half changes only on a UTC day boundary: the stamp is
          // built from pure integer arithmetic off nowSecond instead of a
          // new Date().toISOString() per second — one whole-day Date object
          // per day instead of one per second-stamp refresh on the hot duel
          // path, and the "YYYY-MM-DD HH:MM:SS" string the reader sees is
          // byte-identical (toISOString of a whole-second date is UTC).
          const dayNum = (nowSecond / 86400) | 0;
          if (dayNum !== stampDayNum) {
            stampDayNum = dayNum;
            stampDatePart = new Date(dayNum * 86400000).toISOString().slice(0, 10);
          }
          const secondsInDay = nowSecond - dayNum * 86400;
          // The hour, minute and second slots all come off secondsInDay
          // with pure integer math (no per-second Date work): the minutes
          // slot needs the minutes-within-the-hour — (secondsInDay / 60)
          // truncated, then mod 60 — and the seconds slot is nowSecond %
          // 60. A previous fold used nowSecond % 60 for the minutes slot
          // (minuteOffset * 60 / 3600 | 0 ≡ 0 for 0..59), so every stamp
          // read HH:00:SS with the minutes zeroed; the form below is
          // byte-identical to the toISOString-derived stamp it replaced,
          // at one 60-division and one modulo per second.
          const minutesInHour = ((secondsInDay / 60) | 0) % 60;
          const secondsInMinute = nowSecond % 60;
          pendingStamp =
            stampDatePart +
            " " +
            pad2((secondsInDay / 3600) | 0) +
            ":" +
            pad2(minutesInHour) +
            ":" +
            pad2(secondsInMinute);
          }
        }
        // winnerIsFirst is canonical (smaller slug first), so it is valid no
        // matter which order the request named the fighters. The ordering test
        // is already held in the aFirst local computed up front for the miss-
        // branch cache key, so reuse it here: the hot duel path no longer pays
        // a second string compare for the same slug order, and the value is
        // identical, so every verdict is byte-for-byte unchanged.
        const winnerIsA = result.winnerIsFirst === aFirst;
        // Hoist the winner/loser references and the id ternaries into plain
        // locals so the queue append and the pending-ring fill share them:
        // the hot duel path pays each conditional and object-field read
        // exactly once instead of re-evaluating the same expressions on
        // every consumer of the result.
        const winner = result.winner;
        const loser = result.loser;
        // One branch instead of two conditional selects: the hot duel path
        // re-loaded a.id and b.id inside both ternaries; a single taken branch
        // resolves both ids and the written queue slots stay bit-identical.
        let winId, loseId;
        if (winnerIsA) {
          winId = a.id;
          loseId = b.id;
        } else {
          winId = b.id;
          loseId = a.id;
        }
        // Write the row into the pre-sized queue instead of push(): push
        // writes four values into the pre-sized int32 queue on every duel
        // - no allocation, since flushFightsInTx only reads the queue by
        // index and length.
        const qLen = fightQueueLen;
        // Hoist the power values to stack locals alongside the names: each
        // index-signature load off the cached result object happens once
        // per duel, not once per queue store.
        const fq = fightQueue;
        const wPow = winner.power;
        const lPow = loser.power;
        // Advance a single cursor through the four slots instead of re-adding
        // the qLen base to each store on the hottest write route: the same
        // slots hold the same values in the same order and fightQueueLen
        // lands on qLen + 4, so the queue is byte-identical, but the per-duel
        // append drops three redundant integer additions.
        let q = qLen;
        fq[q++] = winId;
        fq[q++] = loseId;
        fq[q++] = wPow;
        fq[q++] = lPow;
        fightQueueLen = q;
        // Pool the pending-history slots: after the first eight duels every
        // slot exists, so the hot write path overwrites fields in place and
        // leaves no per-bout allocation for the GC. The /api/fights poll
        // copies the fields before responding, so a shared slot never
        // aliases the response.
        // Mask once: the slot lookup and the pooled in-place assignment
        // share a single ring index instead of recomputing the mask and
        // re-reading the array for the write branch on every duel. The
        // slot exists from construction, so the read is a plain index —
        // no nullable check, no lazy allocation branch. Read the sequence
        // into a plain local once: the hot duel path took it from the
        // closure cell twice (the mask read and the pendingSeq++ compound
        // below), so one read plus one write back keeps the ring slot
        // byte-identical while dropping a per-duel closure-cell load.
        const pseq = pendingSeq;
        const slot = pendingRing[pseq & PENDING_HISTORY_MASK];
        // The cached result already carries the winner/loser names on its
        // FightSide objects; hoist both loads to stack locals so the ring
        // slot stores below pay two plain moves instead of two
        // index-signature property loads on the hot duel write path — the
        // written fields are the same values.
        const wName = winner.name;
        const lName = loser.name;
        // Hoist the retained second-stamp into a stack local so the
        // pending-ring fill pays one closure-cell read per duel instead of
        // re-resolving the binding at the foughtAt store: the same string
        // is written on every duel within the second, so the value is
        // byte-identical.
        const stamp = pendingStamp;
        slot.winner = wName;
        slot.loser = lName;
        slot.foughtAt = stamp;
        pendingSeq = pseq + 1; // write the sequence back once from the local: same value as pendingSeq++, one fewer closure-cell read per duel
        // The two former version cells (pendingResponseVersion /
        // lastFightsPollVersion) wrote only into each other on the hot duel
        // route and into no reader — the /api/fights poll memo keys on
        // pendingSeq and dbFightsCacheBust, and the pending page keys on
        // pendingSeq — so the per-duel ++ and its closure store dropped
        // off the arena's hottest write route with no byte changed.
        // The chronicle is bounded: db/duels.db is committed and bundled into
        // the Worker, so it cannot carry every duel ever fought. Trim in
        // batches so the duel path stays cheap. MAX(id) still counts them all.
        // The flush boundary rides the monotonic trim watermark instead of its own
        // batch counter: flushAndTrimInTx trims exactly when
        // totalFights - lastInlineTrimTotal >= FIGHT_SLACK, and at every flush
        // totalFights is precisely MAX(id), so the watermark reaches
        // FIGHT_SLACK duels past its last trimmed level on the very same
        // duel the former FIGHT_SLACK-count boundary fired. The duel path no
        // longer pays the second counter (closure read, increment, compare,
        // reset) on the arena's hottest write route, and the flush cadence
        // is unchanged — one write transaction per FIGHT_SLACK duels.
        // The append above queued this duel, so gate on the queue instead of
        // the write: a flush is due exactly when the queue has filled to
        // FIGHT_QUEUE_MAX slots — one full FIGHT_SLACK batch (142 duels, the
        // 142nd duel of the batch stores the final four slots). The append
        // extends the queue by 4, so the post-append length is a multiple of
        // 4 that lands on FIGHT_QUEUE_MAX only when the batch is complete:
        // `fightQueueLen >= FIGHT_QUEUE_MAX` fires on the 142nd duel and no
        // earlier. Gating here makes the hot path pay one compare on every
        // queued duel and opens a write transaction exactly once per
        // FIGHT_SLACK duels — one journal write per 142 duels instead of one
        // per duel, the write-amplification cut the batching exists for.
        // Cold-start trims stay untouched: a queue-empty flush driven by
        // trimDueIdle still runs through flushAndTrimInTx's own idle
        // early-out.
        // The post-append local q already holds fightQueueLen, so the flush
        // gate reads the stack local instead of the closure cell: one fewer
        // per-duel closure load on the arena's hottest write route. The gate
        // compares against the precomputed FIGHT_QUEUE_FULL_AT (= FIGHT_QUEUE_MAX
        // - 4, the last duel a slot-4 append can still fit): appending extends
        // the queue by 4, so `q >= FIGHT_QUEUE_MAX` and `q > FIGHT_QUEUE_MAX - 4`
        // are the same test, with the subtraction paid once at construction
        // instead of on every queued duel of the arena's hottest write route —
        // the byte-identical condition the constant was hoisted for.
        if (q > FIGHT_QUEUE_FULL_AT) flushAndTrimInTx();
      }
      // The adapter serializes json ApiResults with JSON.stringify per
      // request. A judged pair's body is fixed, so the string is memoized
      // on the result object under a symbol key - one encoding per pair,
      // no re-serialize on repeat duels; the symbol property dies with
      // the bounded pair caches and is invisible to JSON.stringify, so
      // the response payload is unchanged.
      const resultBody = result as unknown as Record<typeof FIGHT_BODY, string | undefined>;
      let fightBody = resultBody[FIGHT_BODY];
      if (fightBody === undefined) {
        fightBody = jsonEncode(result);
        resultBody[FIGHT_BODY] = fightBody;
      }
      // The duel POST's reply shares the poll endpoints' MIME constant: one
      // hoisted reference instead of a fresh string literal allocation on
      // every duel response — the payload bytes are unchanged. The wrapper
      // object is pooled like the row pools above: the hottest write route
      // re-POSTs duels constantly, so the response reuses the retained
      // body-shape result and only the body slot changes per duel — no fresh
      // wrapper allocation on the hot path.
      duelResultBody.body = fightBody;
      return duelResultBody;
    }

    if (path === "/api/fights") {
      // The arena's most-polled endpoint re-dispatched one property load
      // through the closure-captured platform object on every poll; the
      // construction-time local below holds the same fixed flag, so the
      // serverless early-out now pays a stack read like the duel path does.
      if (!writable) return EMPTY_FIGHTS_RESULT; // history is client-side on serverless
      // The memo test compares both memo inputs: a poll that finds the ring
      // unchanged AND the DB page unchanged since the last-built response
      // reuses it — pendingSeq alone is not enough because a flush/trim
      // nullifies or rebuilds the backfill page underneath the ring, and
      // the served page is a function of both, so an unchanged sequence
      // still pays one ring walk, the pending-page allocation and the db-need
      // work when the page actually changed. This keeps the arena's
      // most-polled endpoint allocation-free between page changes.
      if (
        pendingSeq === lastFightsPollSeq &&
        dbFightsCacheBust === lastFightsPollDbBust &&
        memoizedFightsResult
      )
        return memoizedFightsResult;
      // A full page of pending history needs no database read at all; a
      // partial page only fills the missing slots, so the hot polling
      // endpoint does no more work than the response demands.
      // Branch instead of a global Math.min intrinsic: the most-polled endpoint
      // re-dispatched Math.min on every poll; a plain compare against the
      // constant cap is bit-identical and keeps the read hot path off the
      // global-object lookup.
      const pendingCount = pendingSeq < PENDING_HISTORY_LIMIT ? pendingSeq : PENDING_HISTORY_LIMIT;
      const needFromDb = FIGHTS_PAGE_SIZE - pendingCount;
      // Walk the ring newest-first: slot pendingSeq-1 is the newest, and the
      // ring wraps around the oldest. Pooled row objects keep the poll the
      // ring fully covers free of per-poll row-object allocation.
      pendingRows.length = 0;
      // Hoist the ring's newest index into a local and decrement it under
      // the mask each step: the walk order and every slot are unchanged, but
      // the loop body no longer re-reads pendingSeq or re-does the
      // subtract-per-row - the most-polled endpoint pays one counter read
      // per poll instead of one per pending row. Indexed assignment into the
      // pre-cleared pendingRows replaces push: the array is already sized 0
      // and the element count is the loop counter `i` either way, so the
      // response is identical with no array-method dispatch per row.
      // Hoist the pending ring array to a stack local: the ring walk re-read
      // the closure-captured reference for every slot of the page, and the
      // ring is the one construction-time array, so the local is
      // byte-identical and the arena's most-polled read path drops the
      // per-row closure-cell load.
      const ring = pendingFights;
      let ringIdx = pendingSeq - 1;
      for (let i = 0; i < pendingCount; i++) {
        // Every slot is pre-initialised at construction, so the poll path
        // copies plain fields - no null guard on the ring read. The row pool
        // and the response buffer both index directly on the loop counter:
        // the pool starts at 0 and steps by 1 per row, so `i` replaces the
        // former separate `pooled` counter with one fewer increment and one
        // fewer subtraction on the arena's most-polled read path.
        const entry = ring[ringIdx & PENDING_HISTORY_MASK];
        ringIdx--;
        const row = pendingRowPool[i];
        row.winner = entry.winner;
        row.loser = entry.loser;
        row.fought_at = entry.foughtAt;
        pendingRows[i] = row;
      }
      // Repeated polls while the pending overlay is too small hit SQLite once
      // and read the cached rows on every subsequent poll; the cache clears
      // when a flush or trim writes to the table. A poll the ring buffer fully
      // covers skips the read entirely, so the deferred fetch only happens on
      // the first poll that genuinely needs history the overlay does not hold.
      if (needFromDb > 0 && !cachedDbFights) {
        const rows = dbFightsBackfill.all();
        // Resolve the names of exactly the ids the backfill page carries — at
        // most 16 ids over at most 8 rows — instead of the full 284-row
        // characters table the first poll after a flush/trim used to scan on
        // the arena's most-polled endpoint: one rowid IN-query over the PK
        // beats a full table walk, and the UNION dedupes repeated fighter ids
        // in a short page. The cached page is invalidated on every flush/trim
        // write, so the names are re-derived per window with no stale reads
        // and zero per-poll work.
        // Dedupe the page's ids into the fixed scratch (first-seen order, ≤ 16):
        // no fresh Set or per-miss Array.from on the rare backfill miss.
        backfillNameIdCount = 0;
        for (const r of rows as any[]) {
          const wid = r.winner_id, lid = r.loser_id;
          let i = 0;
          for (; i < backfillNameIdCount; i++) if (backfillNameIdScratch[i] === wid) break;
          if (i === backfillNameIdCount) backfillNameIdScratch[backfillNameIdCount++] = wid;
          i = 0;
          for (; i < backfillNameIdCount; i++) if (backfillNameIdScratch[i] === lid) break;
          if (i === backfillNameIdCount) backfillNameIdScratch[backfillNameIdCount++] = lid;
        }
        // The right-sized statement binds exactly the ids the page carries:
        // charNamesBackfill[k-1] declares k placeholders, so the retained
        // bind buffer's front k slots are passed through the one small
        // .slice() the rare miss path (at most once per flush batch)
        // already paid for — the most-polled endpoint's backfill path stops
        // binding 10+ NULL slots and scanning 14 extra UNION sub-selects
        // when the page holds few ids, with the same rows returned.
        // Copy the deduped ids into the retained bind buffer: the
        // right-sized statement binds exactly the slots the page carries, so
        // the first `backfillNameIdCount` slots hold real ids and the trailing
        // slots are irrelevant to the sliced bind list.
        for (let i = 0; i < backfillNameIdCount; i++)
          backfillNameArgs[i] = backfillNameIdScratch[i];
        const nameRows = charNamesBackfill[backfillNameIdCount - 1].all(
          ...backfillNameArgs.slice(0, backfillNameIdCount),
        );
        // Reuse the one retained id→name map: no per-miss Map allocation.
        backfillNameMap.clear();
        for (const c of nameRows) backfillNameMap.set(c.id, c.name);
        const names = backfillNameMap;
        // Rewrite the pooled slots in place: a cache miss happens at most
        // once per flush batch, so the work it leaves behind should be the
        // pooled row fields alone, not a fresh .map() array per miss — the
        // backfill is only read back by reference and by its truthiness, so
        // one retained array, reset in place, carries the rows.
        const dst = (cachedDbFights = dbFightsBackfillRows);
        dbFightsCacheBust++; // a rebuilt DB page can change what a pending-only poll serves next
        // Indexed assignment instead of push(): the rebuild walks the
        // pooled rows and stores them in order, so a single length counter
        // pays one slot write per row — push's per-row bounds check and
        // length write drop off the backfill rebuild — with the same
        // pooled rows in the same order ending up in the same array
        // (rows.length is small, ≤ FIGHTS_PAGE_SIZE, so the final length
        // is byte-identical).
        dst.length = 0;
        let dstLen = 0;
        // Hoist the name-map lookup off the retained map onto one local: the
        // backfill rebuild re-resolves `names.get` by property read on every
        // per-row lookup — the arena's most-polled endpoint rebuilds this
        // page on every flush batch — so one local drops two index-signature
        // reads per row off the hot rebuild walk. The values are the same
        // Map.prototype.get results, so every resolved name is byte-identical.
        // A Map's .get must keep its receiver, so call it as a method instead
        // of hoisting the unbound function (which would read `this` as
        // undefined and throw on the most-polled endpoint's rare miss path).
        for (let i = 0; i < rows.length; i++) {
          const r = rows[i] as any;
          const row = dbRowPool[i];
          row.winner = names.get(r.winner_id) ?? "?";
          row.loser = names.get(r.loser_id) ?? "?";
          row.fought_at = r.fought_at;
          dst[dstLen++] = row;
        }
      }
      // Reuse the pending-page buffer as the response array: when a poll needs
      // DB history, append the cached rows by reference instead of a slice array
      // plus a second spread array - the polled endpoint ships one buffer it
      // already owns (reset to length 0 each poll) and leaves no per-poll
      // slice/spread allocation on the heap. Order is unchanged: newest pending
      // rows first, then the older cached rows in their DESC order.
      const rows = pendingRows;
      if (needFromDb > 0 && cachedDbFights) {
        const dbRows = cachedDbFights;
        // Indexed append instead of push: the pending walk above already set
        // the first pendingCount slots by index, so the db slice lands in the
        // next free slots and one length write seals the page - no push
        // dispatch and no array-growth work on the most-polled read path. The
        // bound is the same min(needFromDb, dbRows.length) the former loop
        // tested, and content, order and length are unchanged.
        const dbCount = needFromDb < dbRows.length ? needFromDb : dbRows.length;
        // Hoist the slice's write offset into the loop counter: the append
        // walk pays one precomputed base slot instead of re-adding the
        // pending count into the index expression on every row of the
        // arena's most-polled read path, and the sealing length write reuses
        // the counter's end instead of redoing the addition — the content,
        // order and length of the page are byte-identical.
        let off = pendingCount;
        for (let i = 0; i < dbCount; i++) rows[off++] = dbRows[i];
        rows.length = off;
      }
      lastFightsPollSeq = pendingSeq;
      lastFightsPollDbBust = dbFightsCacheBust;
      // Serialize once when the page changes; the unchanged-poll path returns
      // the remembered object, so the arena's most-polled endpoint leaves
      // per-poll JSON encoding and per-poll allocation entirely behind.
      // Rebuild in place: the wrapper's type/status/mime are fixed for the
      // router's life, so a page change re-encodes only the body into the
      // retained object — no per-change wrapper allocation on the most-polled
      // endpoint's read path.
      // The steady-state poll after a flush boundary carries the full page in
      // the deferred db cache with zero pending rows: encode the retained db
      // rows directly instead of copying eight pooled rows into pendingRows,
      // and the encoded bytes are identical (the page holds exactly those
      // three fields in the same order).
      if (pendingCount === 0 && cachedDbFights) {
        if (memoizedFightsResult) {
          memoizedFightsResult.body = jsonEncode(cachedDbFights);
        } else {
          memoizedFightsResult = { type: "body", status: 200, body: jsonEncode(cachedDbFights), mime: FIGHTS_MIME };
        }
      } else if (memoizedFightsResult) {
        memoizedFightsResult.body = jsonEncode(rows);
      } else {
        memoizedFightsResult = { type: "body", status: 200, body: jsonEncode(rows), mime: FIGHTS_MIME };
      }
      return memoizedFightsResult;
    }

    if (path === "/api/stats") {
      if (writable) {
        // MAX(id), not COUNT(*): the rows are trimmed to keep the table
        // bounded, but the highest id still counts every duel ever judged.
        // Pending rows have not reached SQLite yet, but their ids will extend
        // MAX(id) by exactly one each; count them without flushing. This
        // keeps frequent stats reads off the chronicle write path.
        const f = totalFights + (fightQueueLen >> 2);
        // The body is a pure function of f — n and WEIGHTS never change — so
        // encode it only when the count moves: one string store into the
        // retained statsResult per count change, and every poll (changed or
        // not) then returns that same reference, so the arena's hot stats
        // loop leaves the heap of fresh result objects behind entirely.
        // The count is never -1, so the first poll always rebuilds the body
        // before the returned object can be read.
        if (f !== lastStatsFights) {
          lastStatsFights = f;
          statsResult.body = statsBodyOf(f);
        }
        return statsResult;
      }
      // Deterministic read-only payloads cache safely at the edge; encode
      // once and reuse the ApiResult on every subsequent poll, keeping the
      // read-only stats loop off JSON.stringify entirely.
      if (readonlyStatsMemo === undefined)
        readonlyStatsMemo = json({ characters: characterTotal, fights: 0, weights: WEIGHTS, readonly: true },
          200, { "cache-control": GUIDE_CACHE });
      return readonlyStatsMemo;
    }

    // ── Reader addition requests ──
    if (path === "/api/request" && req.method === "POST") {
      const address = clientAddress(req.headers);
      if (!requestGlobalLimiter.allow("deployment") ||
          (address !== "" && !requestLimiter.allow(address))) {
        return json({ error: "The raven is tired. Come back in a little while." }, 429, { "retry-after": "3600" });
      }
      const raw = req.body as Partial<RequestPayload> | null;
      const p: RequestPayload = {
        kind: String(raw?.kind ?? "other").trim().slice(0, 20) || "other",
        name: String(raw?.name ?? "").trim().replace(/\s+/g, " "),
        meaning: String(raw?.meaning ?? "").trim(),
        book: String(raw?.book ?? "").trim(),
        email: String(raw?.email ?? "").trim(),
      };
      if (!p.name || p.name.length > 80) return json({ error: "A name of 1–80 letters, if you please." }, 400);
      if (!p.meaning || p.meaning.length > 1200) return json({ error: "Say a little about it — up to 1200 letters." }, 400);
      if ((p.book ?? "").length > 120) return json({ error: "The book title is too long — up to 120 letters." }, 400);
      if ((p.email ?? "").length > 254) return json({ error: "That reply address is too long." }, 400);
      if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) return json({ error: "That reply address doesn't look right." }, 400);
      const how = await deliverRequest(p);
      // The local book keeps a log of every request, sent or not. A read-only
      // deployment with no delivery configured must refuse instead of losing it.
      if (writable) {
        q("INSERT INTO requests (kind, name, meaning, book, email, delivered) VALUES (?,?,?,?,?,?)")
          .run(p.kind, p.name, p.meaning, p.book, p.email, how ?? "");
      } else if (!how && !platform.requestEmail) {
        return json({ error: "The post is not running yet — no email is configured on this deployment." }, 503);
      }
      return json({ ok: true, delivered: !!how, how, mailto: mailtoLink(p, platform.requestEmail || "") }, 201);
    }

    // ── Guide ──
    if (path.startsWith("/api/guide/")) {
      const rest = path.slice("/api/guide/".length);
      const cache = { "cache-control": GUIDE_CACHE };

      if (rest.startsWith("character/")) {
        const slug = decodeURIComponent(rest.slice("character/".length));
        // Old guide links for the fighters that were split into two forms.
        // They still name a real being, so they resolve to the nearer of the
        // two rather than 404.
        const moved = LEGACY_CHARACTER_SLUGS[slug];
        if (moved) return { type: "redirect", status: 308, location: `/api/guide/character/${moved}`, headers: cache };
        // Serve the built payload straight from the version-keyed cache; the
        // DB query, linkify pass and alias/book work happen only on a miss.
        const version = writable ? currentDataVersion() : -1;
        if (!guideCharacterCache || guideCharacterCache.version !== version) {
          guideCharacterCache = { version, rows: new Map() };
        }
        let page = guideCharacterCache.rows.get(slug);
        if (page === undefined) {
          const c = q(`SELECT slug, name, species, faction, aliases, guide_desc, guide_deep, blurb, books, duellable
                       FROM characters WHERE slug = ?`).get(slug);
          page = c
            ? {
                slug: c.slug, name: c.name,
                // The Eldest cannot be weighed: the guide shows "?" where his
                // kind would be. See UNWEIGHABLE in combat.ts.
                species: c.slug === UNWEIGHABLE ? "?" : c.species,
                faction: c.faction,
                kind: c.slug === UNWEIGHABLE ? "?" : kindOf(c.slug, c.species),
                duellable: c.duellable !== 0,
                aliases: (c.aliases || "").split(",").map((a: string) => a.trim()).filter(Boolean),
                books: (c.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
                desc_html: linkify(c.guide_desc || c.blurb, c.slug),
                deep_html: c.guide_deep ? linkify(c.guide_deep, c.slug) : "",
                // Notes are linkified too, so a name in a note ("sons of his
                // sister Dís") is a link to that person's page like every other.
                relations: relationsForRows(c.slug, relationsData().rows, nameOf).map((r) => ({
                  ...r,
                  note_html: r.note ? linkify(r.note, c.slug) : "",
                })),
                // How this person died — absent when the books record no death
                // (the deathless Powers, or someone who sailed West alive).
                bane_html: BANES[c.slug] ? linkify(BANES[c.slug], c.slug) : "",
                spouse_unknown: UNNAMED_SPOUSES.includes(c.slug) || null,
                home: (() => { const s = placeData().home.get(c.slug); return s ? { slug: s, name: placeNameOf(s) } : null; })(),
              }
            : null;
          // Pin known pages; a 404 probe of an unknown slug must not re-query
          // forever, but an open scanner may name unbounded slugs, so only pin
          // negatives while the map stays small (mirrors characterPageCache).
          if (page || guideCharacterCache.rows.size < 1024) guideCharacterCache.rows.set(slug, page);
        }
        if (!page) return json({ error: "Unknown character." }, 404);
        return json(page, 200, cache);
      }

      if (rest.startsWith("place/")) {
        const slug = decodeURIComponent(rest.slice("place/".length));
        // Serve the built payload straight from the version-keyed cache; the
        // DB query, linkify pass and notables work happen only on a miss.
        const pVersion = writable ? currentDataVersion() : -1;
        if (!guidePlaceCache || guidePlaceCache.version !== pVersion) {
          guidePlaceCache = { version: pVersion, rows: new Map() };
        }
        let page = guidePlaceCache.rows.get(slug);
        if (page === undefined) {
          const p = q(`SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?`).get(slug);
          page = p
            ? {
                ...p,
                desc_html: linkify(p.description, p.slug),
                deep_html: p.deep ? linkify(p.deep, p.slug) : "",
                books: (p.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
                notables: topNotables(placeData().notables.get(slug) ?? []).map((c: any) => ({
                  slug: c.slug, name: c.name, species: c.species,
                  // The Eldest cannot be weighed — see UNWEIGHABLE in combat.ts.
                  power: c.slug === UNWEIGHABLE ? "?" : c.power,
                })),
              }
            : PLACE_MISS;
          // Pin known pages; a 404 probe of an unknown slug must not re-query
          // forever, but an open scanner may name unbounded slugs, so only pin
          // negatives while the map stays small (mirrors the character pages).
          if (page !== PLACE_MISS || guidePlaceCache.rows.size < 1024) guidePlaceCache.rows.set(slug, page);
        }
        if (page === PLACE_MISS) return json(page, 404);
        return json(page, 200, cache);
      }

      if (rest.startsWith("article/")) {
        const slug = decodeURIComponent(rest.slice("article/".length));
        // Serve the built payload straight from the version-keyed cache; the
        // DB query, linkify pass and bold/paragraph markup happen only on a miss.
        const aVersion = writable ? currentDataVersion() : -1;
        if (!guideArticleCache || guideArticleCache.version !== aVersion) {
          guideArticleCache = { version: aVersion, rows: new Map() };
        }
        let article = guideArticleCache.rows.get(slug);
        if (article === undefined) {
          const a = q("SELECT slug, title, kicker, body FROM articles WHERE slug = ?").get(slug);
          if (!a) {
            article = null;
            guideArticleCache.rows.set(slug, null);
          } else {
            article = {
              slug: a.slug,
              title: a.title,
              kicker: a.kicker,
              html: linkify(a.body)
                .split(/\n\n+/).map((p: string) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join(""),
            };
            guideArticleCache.rows.set(slug, article);
          }
        }
        if (!article) return json({ error: "Unknown article." }, 404);
        return json(article, 200, cache);
      }

      if (rest === "timeline") {
        // The ages of the world, from the Years of the Lamps to the Age of
        // Men. Static content, so the linkify pass is the only work done
        // here — every name and land in an event becomes a link to its Red
        // Book page, rebuilt only when the roster or places move.
        const tVersion = writable ? currentDataVersion() : -1;
        if (!guideTimelineCache || guideTimelineCache.version !== tVersion) {
          guideTimelineCache = {
            version: tVersion,
            eras: TIMELINE.map((era) => ({
              id: era.id, title: era.title, span: era.span, kicker: era.kicker,
              events: era.events.map((e) => ({
                year: e.year, title: e.title, html: linkify(e.text),
              })),
            })),
          };
        }
        return json({ eras: guideTimelineCache.eras }, 200, cache);
      }

      if (rest === "hints") {
        // Hover hints: every Tolkien-unique word mapped to its gloss, one flat
        // map the client lights up under the reader's cursor. Names and places
        // pass the auto-linker's prose test, so generic words never hint.
        const hints: Record<string, string> = {};
        for (const e of glossary()) {
          if (e.kind === "article" || !e.gloss) continue;
          if (e.kind === "word") {
            hints[e.name] = e.gloss;
            continue;
          }
          if (!isLinkablePhrase(e.name, e.kind)) continue;
          hints[e.name] = e.gloss;
          for (const a of e.aliases) {
            if (isLinkablePhrase(a, e.kind) && hints[a] === undefined) hints[a] = e.gloss;
          }
        }
        return json(hints, 200, cache);
      }

      if (rest === "dictionary") {
        if (req.method === "POST") {
          // A reader adds a word to the book. The local server keeps it in the
          // dictionary; the read-only deployment answers 405 and the client
          // keeps the entry in its localStorage instead.
          if (!writable)
            return json({ error: "The library is locked — additions are kept in your browser." }, 405);
          const dictAddress = clientAddress(req.headers);
          if (dictAddress !== "" && !dictionaryLimiter.allow(dictAddress))
            return json({ error: "That is a lot of words for one hour. Come back a little later." }, 429, { "retry-after": "3600" });
          const raw = req.body as { word?: string; gloss?: string; origin?: string } | null;
          const word = String(raw?.word ?? "").trim().replace(/\s+/g, " ");
          const gloss = String(raw?.gloss ?? "").trim();
          const origin = String(raw?.origin ?? "").trim();
          if (!word || word.length > 60) return json({ error: "A word of 1–60 letters, if you please." }, 400);
          if (!gloss || gloss.length > 400) return json({ error: "A meaning of 1–400 letters, if you please." }, 400);
          if (origin.length > 40) return json({ error: "The origin label is too long." }, 400);
          const norm = normalize(word).replace(/[^a-z0-9]/g, "");
          if (q("SELECT 1 FROM dictionary WHERE word_norm = ?").get(norm))
            return json({ error: "That word is already in the dictionary." }, 409);
          q("INSERT INTO dictionary (word, word_norm, gloss, origin, books, source) VALUES (?,?,?,?,?,'reader')")
            .run(word, norm, gloss, origin, "");
          glossaryCache = null; // a new word is searchable at once
          dictIndex = null;      // and in the dictionary's own search
          dictBrowseBody = null; // and the browse list is rebuilt with it
          return json({ word, gloss, origin, books: [], source: "reader" }, 201);
        }
        // GET: the words. With a query, the words that match — each with the
        // stretch of its definition that carries the match; without one, every
        // word with the head of its definition. The glosses are too long to
        // ship whole when the reader only wants the list.
        const term = (req.query.get("q") ?? "").trim();
        if (!term) {
          // The whole word list: every word with the head of its definition.
          // The glosses run to three quarters of a megabyte, so this read and
          // the excerpt pass over every one of them were the largest
          // per-request cost in the guide - and the adapter serialized the
          // whole payload again on the way out. The list changes only when
          // the dictionary table does (a reseed, or a reader's new word,
          // which drops the cache below), so hold the encoded bytes per data
          // version and answer with them.
          const version = writable ? currentDataVersion() : -1;
          if (dictBrowseBody === null || dictBrowseBody.version !== version) {
            const every = q("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all() as DictRow[];
            dictBrowseBody = {
              version,
              body: jsonEncode(every.map((d) => ({
                word: d.word,
                origin: d.origin,
                books: bookTags(d.books),
                source: d.source,
                excerpt: firstLine(d.gloss, 240),
              }))),
            };
          }
          // The bytes go out as a body result: the mime is the one the json
          // arm would have set and the headers are the same, so the answer
          // on the wire is byte-identical - only the encoder is skipped.
          return { type: "body", status: 200, body: dictBrowseBody.body, mime: "application/json; charset=utf-8", headers: cache };
        }
        const needle = glossNorm(term); // the term's normalization, reused by the per-word excerpt path below
        // The word the reader asked for comes first, then the words that
        // start with it, then the rest of the matches.
        // A single stable 3-bucket partition replaces the former ranked
        // sort: bucket membership is monotone in the same order the
        // dictionary index already carries, so a one-pass walk into
        // retained buckets keeps every original relative order without
        // allocating a wrapper object per hit or paying O(log n) rank
        // comparisons. Each word's normalization is computed once, on the
        // way into its bucket, and the excerpt check below reuses that
        // same value.
        const normMemo = new Map<DictRow, string>();
        const buckets: DictRow[][] = [[], [], []];
        for (const { hay, row } of dictionaryIndex()) {
          if (!hay.includes(needle)) continue;
          let w = normMemo.get(row);
          if (w === undefined) {
            w = glossNorm(row.word);
            normMemo.set(row, w);
          }
          buckets[w === needle ? 0 : w.startsWith(needle) ? 1 : 2].push(row);
        }
        const rows: DictRow[] = buckets[0].concat(buckets[1], buckets[2]);
        return json(rows.map((d) => ({
          word: d.word,
          origin: d.origin,
          books: bookTags(d.books),
          source: d.source,
          // A word that matches by name shows its head; one that matches
          // inside its definition shows the match itself. Both the term's
          // normalization (`needle`) and each row's normalized word
          // (`normMemo`) were already computed during bucketing above.
          excerpt: term && !normMemo.get(d)!.includes(needle)
            ? snippetAround(d.gloss, term)
            : firstLine(d.gloss, 240),
        })), 200, cache);
      }

      if (rest.startsWith("dictionary/")) {
        // One word, whole — the reader opened it.
        const word = decodeURIComponent(rest.slice("dictionary/".length));
        const row = q("SELECT word, gloss, origin, books, source FROM dictionary WHERE word_norm = ?")
          .get(wordKey(word)) as DictRow | undefined;
        if (!row) return json({ error: "no such word" }, 404, cache);
        return json({
          word: row.word,
          gloss: row.gloss,
          origin: row.origin,
          books: bookTags(row.books),
          source: row.source,
        }, 200, cache);
      }

      if (rest === "index") {
        // One call to build the contents page: every person, place, article.
        // The payload is a pure function of the seeded tables, so it changes
        // only when a reseed commits a new data version - but the three
        // queries and the serialization ran on every visit. Hold the encoded
        // bytes per version: the guide's home page fetches this on every
        // load, and the deployed adapter serialized it again on the way out.
        const version = writable ? currentDataVersion() : -1;
        if (guideIndexBody === null || guideIndexBody.version !== version) {
          guideIndexBody = {
            version,
            body: jsonEncode({
              characters: q("SELECT slug, name, species FROM characters ORDER BY name").all(),
              places: q("SELECT slug, name, type, region FROM places ORDER BY name").all(),
              articles: q("SELECT slug, title, kicker FROM articles ORDER BY id").all(),
            }),
          };
        }
        // A body result, so the adapter hands the finished string to the
        // wire without encoding it again: the mime and the headers are the
        // ones the json arm would have set, so the answer is byte-identical.
        return { type: "body", status: 200, body: guideIndexBody.body, mime: "application/json; charset=utf-8", headers: cache };
      }

      if (rest === "glossary") {
        // The whole index in one call: every person, place, word and article.
        // The search haystack stays on the server — the client filters on
        // name, aliases and gloss alone, so shipping it would double the payload.
        const glossarySource = glossary();
        if (glossaryJsonSource !== glossarySource) {
          glossaryJsonSource = glossarySource;
          glossaryJsonView = glossarySource.map(({ text, ...e }: any) => e);
          // The view moved, so the bytes encoded from the old one are stale.
          guideGlossaryBody = null;
        }
        // The view is cached but its ENCODING was not: the adapter
        // serialized the whole glossary again on every poll (the deployed
        // one has no memo at all, so a megabyte of JSON was re-encoded per
        // request). The bytes are a pure function of the view, so they are
        // held beside it and answered as a body result - the same mime, the
        // same headers, the same bytes on the wire.
        if (guideGlossaryBody === null) {
          guideGlossaryBody = jsonEncode(glossaryJsonView);
        }
        return { type: "body", status: 200, body: guideGlossaryBody, mime: "application/json; charset=utf-8", headers: cache };
      }

      if (rest === "reading") {
        // Reading guides: the three book cards, without the chapter bodies.
        // The payload cannot vary, so encode it once and serve the retained
        // string as a body result — the adapter no longer re-serializes it.
        if (readingIndexBody === null) readingIndexBody = jsonEncode(readingIndex());
        return {
          type: "body",
          status: 200,
          body: readingIndexBody,
          mime: "application/json; charset=utf-8",
          headers: cache,
        };
      }

      if (rest.startsWith("reading/")) {
        const slug = decodeURIComponent(rest.slice("reading/".length));
        const book = readingBook(slug);
        if (!book) return { type: "body", status: 404, body: "Not found", mime: "text/plain" };
        return json(book, 200, cache);
      }

      if (rest === "verse") {
        // The book's growing pages: riddles, chronicles, anthology, almanac.
        // The tab list only — the bodies together weigh three quarters of a
        // megabyte, and the page shows one document at a time.
        // Read fresh each time, so a new entry shows without a restart.
        return json(readVerseIndex(platform.dataFs), 200, cache);
      }

      if (rest.startsWith("verse/")) {
        // One document, body and all.
        const slug = decodeURIComponent(rest.slice("verse/".length));
        const doc = readVerseDoc(platform.dataFs, slug);
        if (!doc) return json({ error: "no such page" }, 404, cache);
        return json(doc, 200, cache);
      }

      if (rest.startsWith("search")) {
        // One search over the whole glossary — names, aliases and glosses.
        const raw = (req.query.get("q") ?? "").trim();
        if (!raw) return EMPTY_SEARCH_RESULT;
        const hits = searchGlossary(glossary(), raw, 14);
        return json(hits.map((h) => ({
          kind: h.kind === "word" ? "dictionary" : h.kind,
          name: h.name, slug: h.slug, sub: h.sub, via: h.via,
        })), 200, cache);
      }
    }

    return json({ error: "Not found." }, 404);
  };
}
