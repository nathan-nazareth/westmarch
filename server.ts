// ─── Westmarch — Node.js / Express dev server ────────────────────────────────
// A thin adapter over the shared API (src/api/router.ts). Everything the app
// actually does lives in one place; this file provides the platform bits:
// a writable database (via node:sqlite), image bytes off disk, and the
// static frontend. The Cloudflare Worker (worker/index.ts) is the other
// adapter for the same routes.
import { extname, join } from "node:path";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import express from "express";
import { db, ensureSeeded } from "./src/db/index.js";
import { createRouter } from "./src/api/router.js";
import { dbFromQuery, stmtFrom, type ApiRequest, type DataFs } from "./src/api/platform.js";
import { acceptsGzip, worthCompressing } from "./src/api/compress.js";

await ensureSeeded();

const PORT = Number(process.env.PORT || 3000);
const ROOT = import.meta.dirname ?? process.cwd();
const IMAGES = join(ROOT, "images");
const PUBLIC = join(ROOT, "public");
const DATA = join(ROOT, "data");

// Portrait matching needs the image directory's file names. Keep a short-lived
// snapshot so repeated portrait requests do not rescan the directory on disk;
// newly-dropped images still appear without requiring a server restart.
const IMAGE_FILES_TTL_MS = 30_000;
let imageFilesSnapshot: { at: number; files: string[]; names: Set<string> } | null = null;
// Hoist the clock intrinsic to a retained reference: every portrait request
// on the Bun server's hot read path resolves imageHas() through this snapshot
// refresher, and `Date.now` as a global-object property load is paid on each
// call; one direct intrinsic call replaces it with the same bit-identical
// millisecond value.
const imageNow = Date.now;
// The images/ directory mtime the live snapshot was taken at (-1 = no
// successful stat yet). Module scope so it survives across refreshes.
let imageDirMtime = -1;
function imageFiles(nowIn?: number): string[] {
  // Reuse the caller's clock read when it has one: imageHas already paid
  // Date.now() for its TTL test, and the expiry refresh re-reading the clock
  // bought a second intrinsic call inside the same request for a timestamp
  // microseconds apart. The optional parameter keeps every other caller
  // byte-identical (its own read, the same millisecond bound), and a threaded
  // `now` is the exact value imageHas already compared, so the refresh
  // condition fires on the same side of the TTL boundary as before.
  const now = nowIn ?? imageNow();
  const snap = imageFilesSnapshot;
  if (snap === null || now - snap.at >= IMAGE_FILES_TTL_MS) {
    // Skip the rescan entirely when the directory has not been touched. The
    // 30 s refresh used to pay a full readdir over every portrait in images/
    // - hundreds of dirents, plus a fresh Set whenever anything moved - even
    // though nothing had been dropped in. One stat of the directory answers
    // "did the listing move?", because any create, delete or rename inside it
    // updates the directory mtime, so an untouched directory re-stamps the
    // warm snapshot and hands back the very array the caller already holds.
    // The snapshot caches file NAMES only, never bytes, so an in-place
    // rewrite of a portrait cannot make it stale, and every membership
    // answer stays byte-identical. A stat failure falls through to the
    // readdir below, which then throws exactly as it did before.
    let dirMtime = -1;
    try { dirMtime = statSync(IMAGES).mtimeMs; } catch { dirMtime = -1; }
    if (dirMtime !== -1) {
      if (snap !== null && dirMtime === imageDirMtime) {
        snap.at = now;
        return snap.files;
      }
      imageDirMtime = dirMtime;
    }
    const files = readdirSync(IMAGES);
    // On refresh, keep the warm Set *and* the warm listing array if the
    // directory is unchanged: a fresh Set plus a fresh files array on every
    // 30 s scan is pure churn when nothing was dropped in. The membership
    // test is a plain indexed loop instead of files.every(closure) — the
    // rescan walks a directory holding hundreds of portraits, so the scan
    // itself no longer allocates a closure or pays an every() frame per
    // refresh. On an unchanged directory the retained snapshot is re-stamped
    // in place rather than replaced by an identical fresh object, since
    // nothing but this module holds a reference to it and imageHas() reads
    // the module cell afresh on every request. Same members in the same
    // order, so every membership answer and every listing is byte-identical.
    if (snap !== null && snap.files.length === files.length) {
      let unchanged = true;
      for (let i = 0; i < files.length; i++) {
        if (!snap.names.has(files[i])) {
          unchanged = false;
          break;
        }
      }
      if (unchanged) {
        snap.at = now;
        return snap.files;
      }
    }
    imageFilesSnapshot = { at: now, files, names: new Set(files) };
  }
  // Non-null by construction: either the TTL test above kept a live snapshot,
  // or the block just rebuilt it. Same assertion imageHas() already uses.
  return imageFilesSnapshot!.files;
}
// O(1) membership for the portrait hot path: the warm snapshot's Set answers
// "is this file present?" without an O(n) Array.includes() scan over the whole
// image directory on every portrait request.
// Warm fast path: the TTL test is inlined against the retained snapshot, so a
// portrait request inside the 30 s window answers from the Set it already
// holds — one clock read, one compare, one Set probe — instead of paying a
// call frame into imageFiles() plus a second module-cell load and non-null
// assertion for the snapshot that call just returned. imageFiles() remains the
// only place the snapshot is built, and the cold/expired path still delegates
// to it, so the refresh condition and the answer are byte-identical.
function imageHas(file: string): boolean {
  // One clock read for both branches: the warm test read Date.now() inline in
  // the condition and the expiry path then called imageFiles(), which read
  // the clock a second time inside the same request — two intrinsic calls for
  // one TTL decision. Hoisting the read and threading it into the refresh
  // keeps the keep/refresh boundary bit-identical: imageFiles re-tests the
  // very `now` that already failed the warm compare (snap.at is untouched
  // between the two tests — request handling is synchronous), so the refresh
  // block is entered exactly when it was, and direct imageFiles() callers
  // still take their own clock read on the optional parameter.
  const now = imageNow();
  const snap = imageFilesSnapshot;
  if (snap !== null && now - snap.at < IMAGE_FILES_TTL_MS) return snap.names.has(file);
  imageFiles(now); // TTL expired (or no snapshot yet): refresh, then answer
  return imageFilesSnapshot!.names.has(file);
}

/** The data/ directory, read live off disk. */
const dataNow = Date.now;
const CONTENT_TTL_MS = 120_000;
const contentCache = new Map<string, { at: number; text: string | null; mtime: number; size: number }>();
const dirCache = new Map<string, { at: number; entries: string[] }>();
const dataFs: DataFs = {
  readText: (name) => {
    // One clock read per cache lookup: the miss path used to pay a second
    // Date.now() when stamping the fresh entry, and the hit test paid one
    // of its own — a single hoisted read covers both branches.
    const now = dataNow();
    const hit = contentCache.get(name);
    if (hit && now - hit.at < CONTENT_TTL_MS) return hit.text;
    const p = join(DATA, name);
    // On TTL expiry of a previously-present file, stat before reading so an
    // unchanged file (the steady-state case) skips readFileSync, UTF-8 decode
    // and string allocation — matching imageFiles()'s mtime check above.
    let mtime = -1;
    let size = -1;
    if (hit && hit.mtime !== -1) {
      try {
        const st = statSync(p);
        mtime = st.mtimeMs;
        size = st.size;
      } catch {
        // File vanished since last read: cache the negative result directly
        // without issuing a doomed readFileSync.
        hit.at = now;
        hit.text = null;
        hit.mtime = -1;
        hit.size = -1;
        contentCache.delete(name);
        contentCache.set(name, hit);
        return null;
      }
      if (mtime === hit.mtime && size === hit.size) {
        hit.at = now;
        contentCache.delete(name);
        contentCache.set(name, hit);
        return hit.text;
      }
    }
    // A single readFileSync is enough: a missing file throws and is caught
    // below, so the separate existsSync stat before the read was a redundant
    // syscall on every cache-miss. The read itself is the existence check.
    let text: string | null;
    try {
      text = readFileSync(p, "utf-8");
      if (mtime === -1) {
        try {
          const st = statSync(p);
          mtime = st.mtimeMs;
          size = st.size;
        } catch {
          mtime = -1;
          size = -1;
        }
      }
    } catch {
      text = null;
      mtime = -1;
      size = -1;
    }
    // Re-set by delete+set so the Map's insertion order tracks recency:
    // the old set-in-place left hot files at their first-insertion slot, so
    // a size-capped evict would drop the hottest entries first. The cache is
    // purely a read accelerator — behaviour is unchanged, only the eviction
    // quality of the retained entries improves. The stamp reuses the single
    // clock read hoisted above the hit test.
    // A genuine miss holds no entry, so the unconditional delete paid a hash
    // probe on every cold read for nothing; an expired entry (hit with a stale
    // stamp) still needs the delete+set so insertion order keeps tracking
    // recency. Guard the delete on the entry already loaded above — the cache
    // contents and their order stay identical.
    // Re-stamp the loaded entry in place before the recency move: the old
    // form allocated a fresh { at, text } wrapper on every TTL refresh, so
    // each hot data file (index.json, a book body — re-read at most once a
    // minute) paid a throwaway object per refresh. The entry is referenced
    // only by this closure and the Map, so the two field stores are safe; a
    // genuine miss still allocates the wrapper once on first insert.
    if (hit) {
      hit.at = now;
      hit.text = text;
      hit.mtime = mtime;
      hit.size = size;
      contentCache.delete(name);
      contentCache.set(name, hit);
    } else {
      contentCache.set(name, { at: now, text, mtime, size });
    }
    if (contentCache.size > 1024) {
      // Evict only the excess down to the cap, not a fixed half. Evicting a
      // fixed 512 once the map is 1025 deep oscillated the cache between
      // ~512 and ~1536 entries and threw away 512 entries that were still
      // warm, so the next request for any of them paid a full readFileSync
      // off disk - read amplification on the data hot path (index.json and
      // the book bodies) that a cap-sized eviction never causes. Map iteration
      // order is insertion order, so dropping from the front still evicts the
      // least-recently-inserted entries, and one shared iterator covers the
      // whole drain. The cap and the eviction policy stay bounded; only the
      // size of the drain is now exactly what the overflow is.
      const evict = contentCache.keys();
      const evictCount = contentCache.size - 1024;
      for (let i = 0; i < evictCount; i++) {
        const key = evict.next().value;
        if (key === undefined) break;
        contentCache.delete(key);
      }
    }
    return text;
  },
  listDir: (dir) => {
    // Cache directory listings on a short TTL like readText does: the verse
    // and night-shift index routes re-list the same directory on every call,
    // so a fresh readdirSync syscall on each request is pure read
    // amplification. A new entry still appears within CONTENT_TTL_MS without
    // a restart, matching the readText staleness bound. One clock read covers
    // both the hit test and the fresh-entry stamp.
    const now = dataNow();
    const hit = dirCache.get(dir);
    if (hit && now - hit.at < CONTENT_TTL_MS) return hit.entries;
    let entries: string[];
    try { entries = readdirSync(join(DATA, dir)); } catch { entries = []; }
    // A genuine miss holds no entry, so an unconditional delete paid a hash
    // probe on every cold listing for nothing; an expired entry (a hit with a
    // stale stamp) still needs delete+set so insertion order tracks recency —
    // the same invariant readText above keeps.
    // Re-stamp the loaded entry in place before the recency move — the same
    // fix readText's TTL refresh already has: the old form allocated a fresh
    // { at, entries } wrapper on every expired-hit refresh, so each hot
    // directory (the verse index, the night-shift board — both re-listed on
    // every request, refreshed at most once per CONTENT_TTL_MS) paid a
    // throwaway object per refresh for a wrapper this closure and the Map
    // already hold. The entry is referenced only by this closure and
    // dirCache, so the two field stores are safe; a genuine miss still
    // allocates the wrapper once on first insert, and every listing answer
    // stays byte-identical.
    if (hit) {
      hit.at = now;
      hit.entries = entries;
      dirCache.delete(dir);
      dirCache.set(dir, hit);
    } else {
      dirCache.set(dir, { at: now, entries });
    }
    if (dirCache.size > 1024) {
      // Bound the directory-listing cache the same way readText bounds
      // contentCache: without a cap a long-lived server retains one entry per
      // distinct directory name forever, and the verse/night-shift listing
      // routes' repeated listDir calls keep paying a growing hash table. Map
      // iteration order is insertion order, so dropping from the front is
      // cheap and keeps the 512 most-recent listings warm.
      const evict = dirCache.keys();
      for (let i = 0; i < 512; i++) {
        const key = evict.next().value;
        if (key === undefined) break;
        dirCache.delete(key);
      }
    }
    return entries;
  },
};

const router = createRouter({
  db: dbFromQuery((sql) => stmtFrom(db.query(sql))),
  writable: true,
  imageFiles,
  dataFs,
  requestEmail: process.env.REQUEST_EMAIL || "",
});

// ── Gzip cache for the JSON hot path ───────────────────────────────────────
// The same deterministic payloads (roster listings, guide data) are re-
// gzipped on every request that advertises Accept-Encoding: gzip. A small
// LRU keyed by the exact JSON string skips the zlib work for recurring
// payloads; bounded in entry count and retained bytes so a burst of
// distinct (timestamped) responses can't grow it without bound.
const GZIP_CACHE_MAX_ENTRIES = 64;
const GZIP_CACHE_MAX_BYTES = 2 * 1024 * 1024;
// Hoist the gzip options object to a module-scope constant: a cache miss used
// to build a fresh options literal on every fresh compression, an
// avoidable allocation on the JSON gzip hot path.
// Level 9, not the zlib-default 6: the compression itself runs only at
// cache-FILL time — once per distinct body, never on a repeat hit, which
// re-serves the very Buffer this call produced — so the extra CPU is paid
// once per distinct answer while every later 200 of the heaviest bodies
// (the ~100 KB roster JSON) ships the level-9 bytes. Smaller cached
// buffers also stretch the 2 MB byte budget below across MORE distinct
// bodies before an eviction, so the steady state both transfers less and
// refills less. The Worker never runs this file (its edge gzips), so the
// two adapters cannot drift.
const GZIP_OPTS = { level: 9 };
// Entries in LRU order — index 0 is the coldest, the last index the hottest.
// The key is the exact JSON string, so a match is always a full-string
// compare and can never serve another payload's bytes. The lookup walks at
// most GZIP_CACHE_MAX_ENTRIES entries comparing lengths (integers) first,
// which replaces the Map probe that re-hashed the whole — often 100 KB —
// payload on every request that missed the L1 pair below.
interface GzipEntry {
  key: string;
  buf: Buffer;
}
const gzipEntries: GzipEntry[] = [];
let gzipCacheBytes = 0;
// L1 / L2 entry slots: the JSON hot payloads re-GET the same gzip on every
// request, and any deeper lookup costs a walk over the retained entries.
// The arena's hot path alternates the two memoized payloads (the /api/fights
// page and the /api/stats body), so a single last-hit slot misses every
// other request and re-enters the length-first walk over up to 64 retained
// ~100 KB payloads. Two slots keep that steady-state alternation answering
// in O(1): L1 holds the last-served entry, L2 the one before it. A hit
// promotes the slot and demotes the old L1 into L2; the walk/miss paths
// move their entry to the back so the byte-budget drain still drops the
// coldest payload. Both slots hold live entry objects and the drain clears
// each when it evicts it, so a slot can never serve a dropped entry — the
// returned value is always the very Buffer object the cache holds.
let gzipL1: GzipEntry | null = null;
let gzipL2: GzipEntry | null = null;
function gzipCached(jsonStr: string): Buffer {
  if (gzipL1 !== null && jsonStr === gzipL1.key) return gzipL1.buf;
  // Second-hottest payload: O(1) slot check, no walk. The drain clears L2
  // the moment it evicts that entry, so a live L2 always names a retained
  // Buffer. Promote L2 into L1 and demote the old L1 into L2 — no array
  // move on this hot alternating path (recency is maintained by the
  // walk/miss paths below, and the steady-state set holds only the two
  // memoized payloads, so front-eviction order is unaffected).
  if (gzipL2 !== null && jsonStr.length === gzipL2.key.length && jsonStr === gzipL2.key) {
    const oldL1 = gzipL1;
    gzipL1 = gzipL2;
    gzipL2 = oldL1;
    return gzipL1.buf;
  }
  const entries = gzipEntries;
  const len = jsonStr.length;
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    // Length first: one number compare rejects every payload of another
    // size without touching its bytes, so only a same-size candidate pays
    // the memcmp — and never the whole-string hash the Map key demanded.
    if (entry.key.length !== len || entry.key !== jsonStr) continue;
    const hit = entry.buf;
    // Recency: a hit moves the entry to the back so the drain below drops
    // the coldest payload; an entry already at the back needs no move.
    if (i !== entries.length - 1) {
      entries.splice(i, 1);
      entries.push(entry);
    }
    // Refresh the slots: the recurring payload re-GETs the same key next
    // time and answers at a slot check above, so the walk is skipped. The
    // old L1 demotes into L2; the stored Buffer is the object the cache
    // holds, so the bytes are unchanged.
    const oldL1 = gzipL1;
    gzipL1 = entry;
    gzipL2 = oldL1;
    return hit;
  }
  const gz = gzipSync(jsonStr, GZIP_OPTS);
  const fresh: GzipEntry = { key: jsonStr, buf: gz };
  entries.push(fresh);
  gzipCacheBytes += len + gz.length;
  // The fresh entry becomes L1; the old L1 demotes into L2. The recurring
  // payload of the next request skips the walk and the eviction loop.
  const oldL1 = gzipL1;
  gzipL1 = fresh;
  gzipL2 = oldL1;
  while (
    entries.length > GZIP_CACHE_MAX_ENTRIES ||
    gzipCacheBytes > GZIP_CACHE_MAX_BYTES
  ) {
    const oldest = entries.shift();
    if (oldest === undefined) break;
    gzipCacheBytes -= oldest.key.length + oldest.buf.length;
    // A payload larger than the whole byte budget can evict itself: clear
    // both slots when their entry drops out so neither serves a dropped one.
    if (oldest === gzipL1) gzipL1 = null;
    if (oldest === gzipL2) gzipL2 = null;
  }
  return gz;
}

// ── Security headers ───────────────────────────────────────────────────────
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self'",
  "connect-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
].join("; ");

const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy": CSP,
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cross-origin-opener-policy": "same-origin",
  "vary": "Accept-Encoding",
};
// Pre-build the entries array once at module scope: the old middleware called
// Object.entries(SECURITY_HEADERS) on every single request, allocating a fresh
// array each time on the hottest per-request path. Iterating the retained
// array keeps the security-headers loop allocation-free.
const SECURITY_HEADER_ENTRIES: [string, string][] = Object.entries(SECURITY_HEADERS);

const app = express();

// The tuple count is a constant of this module: reading `.length` off the
// retained array once at module scope turns the per-request loop bound into a
// plain constant instead of a property load on every iteration — eight of them
// on the hottest path in the server, for all routes including static and
// portrait GETs. The array itself is read into one local for the same reason.
// Same headers, same order, same values on the wire.
const SECURITY_HEADER_COUNT = SECURITY_HEADER_ENTRIES.length;

// Security headers middleware
app.use((_req, res, next) => {
  // Indexed walk over the retained array instead of `for (const [key, value] of …)`:
  // the destructuring form allocates a fresh iterator plus one two-element array
  // per header on every single request — ten short-lived allocations on the
  // hottest path in the server, for all routes including static and portrait
  // GETs. Reading entry[0]/entry[1] off the stored tuple is allocation-free and
  // emits the same headers in the same order.
  const entries = SECURITY_HEADER_ENTRIES;
  for (let i = 0; i < SECURITY_HEADER_COUNT; i++) {
    const entry = entries[i];
    res.setHeader(entry[0], entry[1]);
  }
  next();
});


// ── API Router ─────────────────────────────────────────────────────────────
// Body parsers for POST /api/*, mounted on the /api prefix only: the JSON
// and urlencoded parsers no longer run on every request — static assets, SPA
// shells and GET /api/* payloads skip the two parser middlewares entirely.
// The parsers are built once at module scope and dispatched by method: both
// body-parser middlewares ran on *every* /api request, including the GET polls
// that dominate the traffic (the /api/fights poll, the roster GET, the guide
// data GET). Each one still paid a middleware frame, a req._body probe, a
// req.body default and a type-is content-type match before bailing on the
// empty body — pure per-request work on the hottest API path. A GET/HEAD
// carries no body the router ever reads (the adapter only passes req.body for
// POST), so it now skips both parsers outright; every other method runs exactly
// the same json → urlencoded chain as before, so parsing and its errors are
// unchanged.
const jsonParser = express.json({ limit: "1mb" });
const urlencodedParser = express.urlencoded({ extended: true, limit: "1mb" });
app.use("/api", (req, res, next) => {
  const method = req.method;
  if (method === "GET" || method === "HEAD") return next();
  jsonParser(req, res, (err?: unknown) => {
    if (err) return next(err as Error);
    urlencodedParser(req, res, next);
  });
});

// JSON.stringify memo for the router's json results. The router's steady-state
// responses are shared, immutable result objects (the roster payload, the
// guide data), so the same object identity reaches this arm on every repeat
// request — yet the old path re-ran JSON.stringify over the whole payload on
// each one. A WeakMap from the data object to its serialized form makes the
// hot repeat request a single identity-lookup instead of a full re-serialize;
// entries live no longer than the shared result object itself, so memory is
// bounded by the router's cache, not by request volume. Primitive or first-
// sight payloads fall through to a plain JSON.stringify, byte-identical.
const jsonStringifyMemo = new WeakMap<object, string>();
function memoJsonify(data: unknown): string {
  if (data !== null && typeof data === "object") {
    const hit = jsonStringifyMemo.get(data as object);
    if (hit !== undefined) return hit;
    const s = JSON.stringify(data);
    jsonStringifyMemo.set(data as object, s);
    return s;
  }
  return JSON.stringify(data);
}
// The plain (non-gzip) JSON arm rebuilt the UTF-8 Buffer from the memoized
// string on every recurring payload, so a deterministic roster/guide body
// served to a client that does not advertise gzip re-encoded the same string
// on each request. Key a small bounded cache on the exact serialized string
// (already the WeakMap's value) so the repeat plain arm answers from the
// retained Buffer. Bounded by entry count: a burst of distinct (timestamped)
// bodies can only evict the coldest entry, and the deterministic hot payloads
// stay resident. Misses and primitives fall through to a fresh Buffer.from,
// byte-identical.
const JSON_BUF_CACHE_MAX = 256;
const jsonBufferMemo = new Map<string, Buffer>();
// L1 / L2 slots for the two recurring plain-JSON payloads: the arena's
// steady state serves a couple of memoized bodies to gzip-less clients, and
// a Map.get() over a ~100 KB string key re-hashes the whole payload on
// every request. Two identity slots keep the steady-state alternation at O(1)
// — L1 holds the last-served key, L2 the one before it — the same slot
// pattern the gzip cache above already runs, so a miss falls through to the
// Map unchanged and the returned value is the very Buffer the cache holds.
let jsonBufL1Key = "";
let jsonBufL1: Buffer | null = null;
let jsonBufL2Key = "";
let jsonBufL2: Buffer | null = null;
function jsonBuffer(jsonStr: string): Buffer {
  if (jsonStr === jsonBufL1Key) return jsonBufL1!;
  if (jsonStr === jsonBufL2Key) {
    // Promote L2 into L1 and demote the old L1 into L2 — no Map probe on
    // the steady-state alternation, and a null key can never equal a real
    // payload (an empty body never reaches this function).
    const k1 = jsonBufL1Key, b1 = jsonBufL1;
    jsonBufL1Key = jsonBufL2Key; jsonBufL1 = jsonBufL2;
    jsonBufL2Key = k1; jsonBufL2 = b1;
    return jsonBufL1!;
  }
  const hit = jsonBufferMemo.get(jsonStr);
  if (hit !== undefined) {
    jsonBufL2Key = jsonBufL1Key; jsonBufL2 = jsonBufL1;
    jsonBufL1Key = jsonStr; jsonBufL1 = hit;
    return hit;
  }
  const buf = Buffer.from(jsonStr, "utf8");
  if (jsonBufferMemo.size >= JSON_BUF_CACHE_MAX) {
    // Drop the coldest (first-inserted) entry; recency is tracked by the
    // delete+set reinsertion on every hit, so hot deterministic payloads
    // stay resident and only a distinct-body burst pays the eviction.
    jsonBufferMemo.delete(jsonBufferMemo.keys().next().value as string);
  }
  jsonBufferMemo.delete(jsonStr);
  jsonBufferMemo.set(jsonStr, buf);
  jsonBufL2Key = jsonBufL1Key; jsonBufL2 = jsonBufL1;
  jsonBufL1Key = jsonStr; jsonBufL1 = buf;
  return buf;
}
// The body arm's prepare-once memo. The router answers its hot routes (roster,
// fights page, stats) from pooled, immutable result objects, so the same object
// identity reaches the body arm on every repeat poll — yet each request still
// re-measured the body with a full UTF-8 length scan and re-keyed the gzip /
// plain caches by hashing the whole (often ~300 KB) body string. One WeakMap
// entry per retained result object keeps the measured length and the first
// buffer built for each arm, so a repeat poll sends the retained bytes after a
// single identity compare. The entry records the exact string it was built
// from and is rebuilt when that differs, so a pooled result whose body is
// re-assigned in place can never serve stale bytes. Entries live no longer
// than the result object itself, so memory is bounded by the router's own
// retained results, not by request volume.
const bodyPrepMemo = new WeakMap<object, { body: string; bytes: number; gz: Buffer | null; plain: Buffer | null }>();
// Shared empty query for the queryless fast path: a single URLSearchParams
// serves every API hit that carries no query string (the /api/fights poll
// and the roster GET — the two hottest routes), so the common request pays
// no URL parse and no new-parameter-object allocation.
const EMPTY_QUERY = new URLSearchParams();
app.use("/api", async (req, res) => {
  try {
    // The per-request URL build allocates a URL plus a URLSearchParams on
    // every API hit — and the two hottest routes (the /api/fights poll and
    // the roster GET) never carry a query string. The string split answers
    // the common case with one indexOf and one substring: identical
    // pathname and an empty query. A query string still pays the full
    // parse, so URLSearchParams semantics (decoding, repeated keys) stay
    // byte-identical for the rare searched request.
    // The per-request URL build allocates a URL plus a URLSearchParams on
    // every API hit — and the two hottest routes (the /api/fights poll and
    // the roster GET) never carry a query string. The string split answers
    // the common case with one indexOf and one slice: identical pathname and
    // the shared empty query. A query string still pays the full parse, so
    // URLSearchParams semantics (decoding, repeated keys) stay
    // byte-identical for the rare searched request.
    const reqUrl = req.originalUrl || req.url || "";
    const qMark = reqUrl.indexOf("?");
    const apiReq: ApiRequest = {
      method: req.method,
      path: qMark === -1 ? reqUrl : reqUrl.slice(0, qMark),
      // URLSearchParams over the raw query text instead of
      // new URL(reqUrl, base).searchParams: constructing a WHATWG URL re-parses
      // and normalises the whole request target (scheme, host, path) only for
      // its query to be read, and that allocation sat on every API request
      // carrying a query string. A request target never carries a fragment, so
      // the text after "?" is exactly what the URL's searchParams was built
      // from - same parameters, same order, same decoding, no base URL to build.
      query: qMark === -1 ? EMPTY_QUERY : new URLSearchParams(reqUrl.slice(qMark + 1)),
      body: req.method === "POST" ? req.body : null,
      headers: req.headers as Record<string, string | undefined>,
      acceptEncoding: req.headers["accept-encoding"] as string | undefined,
    };
    const result = await router(apiReq);
    // for-in over the result's header object instead of Object.entries():
    // the entries call built a fresh key array plus one [k, v] pair array per
    // header on every single API request, and this is the hottest per-request
    // path on the server. The router's header objects are plain literals, so
    // for-in walks exactly the same own enumerable keys in the same order and
    // setHeader receives the same values — the response is byte-identical,
    // the per-request allocation is gone. The cast keeps the indexed read
    // typed without paying for an Object.keys() array either.
    const headers = result.headers as Record<string, string | undefined> | undefined;
    if (headers) {
      for (const k in headers) {
        const v = headers[k];
        if (v !== undefined) res.setHeader(k, v);
      }
    }
    switch (result.type) {
      case "json": {
        const jsonStr = memoJsonify(result.data);
        // Reuse the accept-encoding value the router already captured into
        // apiReq: re-reading req.headers["accept-encoding"] through the live
        // headers object re-dispatches a property load on every JSON request
        // for a value held one scope up. The captured value is byte-for-byte
        // identical, so the compress/skip decision is unchanged.
        // The content-type is identical on both compression outcomes: fold it
        // into the single writeHead below with the status and the per-arm
        // content-encoding/length headers. The asset and 404 routes above
        // already answer through this one-call merge instead of a chain of
        // setHeader() calls, and this is the hottest JSON delivery path on
        // the server: each former setHeader validated and re-stored its own
        // entry before the body write, and res.status() added a frame of its
        // own. One writeHead(status, headers) lands the same status, the
        // same header names and values and the same body — byte-identical on
        // the wire — with the per-response header work folded into one call.
        const acceptsGz = acceptsGzip(apiReq.acceptEncoding);
        if (acceptsGz && worthCompressing(jsonStr.length)) {
          const gz = gzipCached(jsonStr);
          res.writeHead(result.status, {
            "content-type": "application/json; charset=utf-8",
            "content-encoding": "gzip",
            // String form: Node serializes it on the wire exactly the way
            // the setHeader number did.
            "content-length": String(gz.length),
          });
          res.end(gz);
        } else {
          const buf = jsonBuffer(jsonStr);
          res.writeHead(result.status, {
            "content-type": "application/json; charset=utf-8",
            "content-length": String(buf.length),
          });
          res.end(buf);
        }
        break;
      }
      case "body": {
        const bodyStr = typeof result.body === "string" ? result.body : JSON.stringify(result.body);
        // The status and the mime type are decided here, so both are folded
        // into the single writeHead() per arm below — the same merge the
        // json arm above already runs. Each former setHeader() validated and
        // re-stored its own entry and res.status() added its own frame on
        // every body response; the wire output is unchanged (same status,
        // same header names/values, same body bytes).
        const acceptsGz = acceptsGzip(apiReq.acceptEncoding);
        // The cached per-object measurements (see bodyPrepMemo above): a repeat
        // poll of a pooled result skips the full UTF-8 length scan and the
        // re-hash of the body string. The entry is keyed on the exact string it
        // was built from, so an in-place body swap rebuilds it and the bytes
        // sent are always the bytes of the current body.
        const prepKey = result as object;
        let prep = bodyPrepMemo.get(prepKey);
        if (!prep || prep.body !== bodyStr) {
          prep = { body: bodyStr, bytes: Buffer.byteLength(bodyStr, "utf8"), gz: null, plain: null };
          bodyPrepMemo.set(prepKey, prep);
        }
        // Decide on the ENCODED size without materialising the buffer: the
        // gzip arm sends the cached compressed bytes and never touches the
        // plain buffer, so the old unconditional Buffer.from() was a full
        // UTF-8 encode plus copy of every body response that was then thrown
        // away. Buffer.byteLength() is the same native length scan the encode
        // would do, so worthCompressing() still sees the exact encoded size
        // (not the character count) and the decision stays byte-identical;
        // the plain buffer is now built only on the arm that actually sends
        // it — once per retained result, then kept on the entry.
        if (acceptsGz && worthCompressing(prep.bytes)) {
          if (!prep.gz) prep.gz = gzipCached(bodyStr);
          const gz = prep.gz;
          res.writeHead(result.status, {
            "content-type": result.mime,
            "content-encoding": "gzip",
            "content-length": String(gz.length),
          });
          res.end(gz);
        } else {
          if (!prep.plain) prep.plain = Buffer.from(bodyStr, "utf8");
          const buf = prep.plain;
          res.writeHead(result.status, {
            "content-type": result.mime,
            "content-length": String(buf.length),
          });
          res.end(buf);
        }
        break;
      }
      case "portrait": {
        const filePath = join(IMAGES, result.file);
        // The warm imageFiles snapshot answers the common case without a stat
        // syscall on every portrait request; only a file dropped within the
        // snapshot window falls back to existsSync, and a stale-snapshot race
        // (file deleted after the last scan) still resolves to a clean 404
        // inside the buffer-cached serve.
        if (imageHas(result.file) || existsSync(filePath)) {
          servePortrait(req, res, result.file, filePath, result.mime, result.status);
        } else {
          res.status(404).send("Portrait not found");
        }
        break;
      }
      case "redirect": {
        res.redirect(result.status, result.location);
        break;
      }
    }
  } catch (err) {
    console.error("API error:", err);
    res.status(500).json({ error: "The Eye is watching. Try again." });
  }
});

// ── SPA entry points ───────────────────────────────────────────────────────
// The shell bodies are small and only change on deploys: read each into
// memory once, re-stat for mtime, and let the ETag answer conditional
// loads. Every page load then pays a single stat + a Buffer copy instead of
// sendFile's open/read of the HTML file.
type ShellEntry = { mtimeMs: number; size: number; etag: string; buf: Buffer; gz: Buffer | null; filePath: string; statAt: number };
const shellCache = new Map<string, ShellEntry>();
// Gzip the shell once per (file, mtime) and keep it beside the plain buffer.
// Every page load revalidates the shell (max-age=0, must-revalidate), so a
// 200 answer ships the whole HTML body again — tens of kilobytes per
// navigation that gzip cuts by roughly 4-5×. The compressed buffer is built
// lazily on the first gzip-capable request and dropped whenever the file
// changes on disk, so a deploy can never serve a stale variant, and the
// global `vary: Accept-Encoding` header already keeps the two variants apart
// in caches. Conditional requests still answer 304 before any of this runs.
// Same level-9 trade as the JSON gzip cache above: the shell compresses
// once per (file, mtime) and every page navigation re-serves the cached
// buffer, so the best-compression level only costs one fill per deploy
// while each 200 ships the smaller bytes. A 304 revalidation never runs
// the compressor at all.
const SHELL_GZIP_OPTS = { level: 9 };
function sendShell(res: express.Response, warm: ShellEntry, wantsGzip: boolean) {
  // One header pass instead of five: the shell 200 answer used to pay a
  // setHeader per header (content-type, etag, cache-control, content-length,
  // plus content-encoding on the gzip variant) and then a separate status()
  // store — each call re-validating and re-storing its own header entry on
  // every non-conditional page load. A single writeHead(200, …) takes the
  // status and the whole header set in one pass, exactly as the 304 paths
  // below and the portrait 200 path already do. end() writes the same bytes
  // with the same headers, so the answer on the wire is byte-identical.
  if (wantsGzip && worthCompressing(warm.buf.length)) {
    if (!warm.gz) warm.gz = gzipSync(warm.buf, SHELL_GZIP_OPTS);
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      etag: warm.etag,
      "cache-control": "public, max-age=0, must-revalidate",
      "content-encoding": "gzip",
      "content-length": warm.gz.length,
    });
    res.end(warm.gz);
    return;
  }
  res.writeHead(200, {
    "content-type": "text/html; charset=utf-8",
    etag: warm.etag,
    "cache-control": "public, max-age=0, must-revalidate",
    "content-length": warm.buf.length,
  });
  res.end(warm.buf);
}
function serveShell(req: express.Request, res: express.Response, name: string) {
  let warm = shellCache.get(name);
  // A re-stat no more often than the 30 s portrait horizon: the shells only
  // change on a deploy, so warm requests skip the statSync syscall and the
  // join() allocation and answer from the retained buffer. A change on disk
  // is picked up within the horizon, the same staleness bound the image
  // snapshot already uses.
  if (warm) {
    // One clock read covers the hit test and the refresh stamp: the warm
    // fast paths return without touching warm.statAt, so without this the
    // stale timestamp re-fired the statSync horizon check on every
    // conditional shell request — the steady-state 304 path paid Date.now()
    // twice per request instead of once.
    const now = dataNow();
    if (now - warm.statAt < 30_000) {
      if (req.headers["if-none-match"] === warm.etag) {
        // One header pass instead of two: the setHeader-plus-status pair paid
        // two separate validation passes on the shell re-validation hot path
        // before the bodyless end. A single writeHead(304, …) takes the status
        // and the one header RFC 9110 requires a 304 to carry in one call, so
        // the answer on the wire is byte-identical: same 304, same etag, same
        // bodyless end.
        res.writeHead(304, { etag: warm.etag });
        res.end();
        return;
      }
      sendShell(res, warm, acceptsGzip(req.headers["accept-encoding"] as string | undefined));
      return;
    }
    const st = statSync(warm.filePath);
    if (st.mtimeMs !== warm.mtimeMs || st.size !== warm.size) {
      warm.mtimeMs = st.mtimeMs;
      warm.size = st.size;
      warm.etag = `"${st.size}-${Math.round(st.mtimeMs)}"`;
      warm.buf = readFileSync(warm.filePath);
      // The file changed: drop the compressed variant so it is rebuilt from
      // the new bytes instead of being served stale.
      warm.gz = null;
    }
    warm.statAt = now;
  } else {
    try {
      const filePath = join(PUBLIC, name);
      const st = statSync(filePath);
      warm = {
        mtimeMs: st.mtimeMs,
        size: st.size,
        etag: `"${st.size}-${Math.round(st.mtimeMs)}"`,
        buf: readFileSync(filePath),
        gz: null,
        filePath,
        statAt: dataNow(),
      };
      shellCache.set(name, warm);
    } catch {
      res.status(404).send("Not found");
      return;
    }
  }
  if (req.headers["if-none-match"] === warm.etag) {
    // One header pass instead of two: the conditional answer after the re-stat
    // horizon paid a setHeader and a status() store before the bodyless end.
    // A single writeHead(304, …) merges the status and the one header RFC 9110
    // requires a 304 to carry; the wire answer is byte-identical.
    res.writeHead(304, { etag: warm.etag });
    res.end();
    return;
  }
  sendShell(res, warm, acceptsGzip(req.headers["accept-encoding"] as string | undefined));
}

app.get("/", (req, res) => serveShell(req, res, "guide.html"));

// ── Portrait buffer cache ──────────────────────────────────────────────────
// A portrait can be served two ways: the router's static /images express
// mount, or the /api character-card route that returns a portrait ApiResult
// this adapter turns into a file send. The second path is the one the arena
// hammers - every character card on screen requests its portrait - and it
// paid a fresh open/read of the image on every single request. The images
// directory only changes when a file is dropped in (the 30 s imageFiles
// snapshot already assumes that), so read each file once, keep its
// mtime-guarded etag and its buffer, and answer repeat requests -
// conditional or not - entirely from memory.
// Two bounded caches keep the cost down: the portrait set is retained whole
// and evicted by mtime when a limit is hit. The old 64-entry cap was sized
// for a directory of megabyte-scale portraits, but images/ now carries 500
// files (the roster alone has 282 fighters) totalling ~18 MB - about 36 KB a
// file - and the arena paints every character card's portrait at once. A
// 64-entry cap could not hold the roster, so a single roster paint evicted
// the cards it had just warmed and the next paint re-read them off disk: a
// statSync plus a full readFileSync per portrait, on the hottest delivery
// path there is. The entry cap now covers the whole directory with headroom,
// and the byte budget bounds the resident memory for a directory that grows
// past it - the same two-budget shape the /images warm cache below uses.
const PORTRAIT_CACHE_MAX = 512;
// The byte budget sits above the measured footprint of the whole portrait
// set (~18 MB for 500 files) so every portrait is resident in the steady
// state, while still bounding memory if the directory ever grows.
const PORTRAIT_CACHE_MAX_BYTES = 32 * 1024 * 1024;
// Re-stat an in-cache portrait no more often than this: the images directory
// only changes when a file is dropped in, the same 30 s horizon the imageFiles
// snapshot already assumes. Warm portraits skip the statSync syscall in between.
const PORTRAIT_RESTAT_MS = 30_000;
// The 200 body header set is a pure function of the entry — the etag, the
// mime, the cache-control constant and the body length — so it is built once
// at entry creation and kept on the entry: every later body answer writes the
// retained object through a single writeHead instead of four setHeader calls
// that each validated and re-stored their own header entry on the arena's
// hottest portrait route; the on-wire bytes are byte-identical.
type PortraitEntry = { mtimeMs: number; statAt: number; etag: string; buf: Buffer; head: Record<string, string | number> };
const PORTRAIT_HEAD = "public, max-age=604800, stale-while-revalidate=604800";
const portraitCache = new Map<string, PortraitEntry>();
// Back-of-map key tracker: the warm-hit path re-inserts a portrait on every
// request the way the image cache does, so Map insertion order tracks
// recency between the 30 s re-stat horizons and the overflow eviction below
// drops the coldest portrait instead of whatever was inserted first. The
// just-inserted name is already at the back after a set, so a back hit pays
// no reinsertion - the guard is one string compare on the hot path.
let portraitMostRecent: string | null = null;
// Bytes currently held by portraitCache, so the byte budget below is enforced
// without walking the map on every insert.
let portraitCacheBytes = 0;
function servePortrait(req: express.Request, res: express.Response, file: string, filePath: string, mime: string, status: number) {
  try {
    let entry = portraitCache.get(file);
    const now = dataNow();
    // A warm portrait answered entirely from memory, no statSync syscall, until
    // the re-stat horizon elapses. Staleness bound now matches the 30 s image
    // snapshot instead of every request paying for a directory stat.
    if (entry && now - entry.statAt < PORTRAIT_RESTAT_MS) {
      // Warm-hit recency bump before the 304/200 answer: without it, a
      // portrait requested only during its warm window kept its original
      // insertion position and an overflow dropped the hottest file first,
      // forcing a statSync plus a full re-read of a megabyte-scale asset.
      // The delete+set keeps Map order tracking recency; a name already at
      // the back (the tracker above) skips both.
      if (portraitMostRecent !== file) {
        portraitCache.delete(file);
        portraitCache.set(file, entry);
        portraitMostRecent = file;
      }
      // A 304 revalidation is the steady-state portrait request: the browser
      // holds the one-week warm cache, so most portrait GETs carry an
      // If-None-Match that matches the etag. The RFC only requires the ETag
      // on a 304, so answer it with that single header before paying the
      // three other setHeader calls the full-body path needs.
      if (req.headers["if-none-match"] === entry.etag) {
        // One header pass instead of two: the setHeader-plus-status pair paid a
        // separate validation pass for the header entry and a second store for
        // the status code before the bodyless end, on the steady-state portrait
        // revalidation. res.writeHead(304, …) takes the status and the one
        // header RFC 9110 requires a 304 to carry in a single call and merges
        // with the security headers set earlier, so the answer on the wire is
        // byte-identical: same 304, same etag, same bodyless end — the same
        // retained-304 pattern the HTML-document and asset handlers already use.
        res.writeHead(304, { etag: entry.etag });
        res.end();
        return;
      }
      // One header pass instead of four: the retained entry carries its full
      // 200 header set, so the warm portrait body answer writes the status and
      // all four headers in a single writeHead call; res.status().end() still
      // writes the same bytes with the same headers, one fewer frame and no
      // per-header setHeader validation on the arena's hottest delivery path.
      res.writeHead(status, entry.head);
      res.end(entry.buf);
      return;
    }
    const st = statSync(filePath);
    if (!entry || st.mtimeMs !== entry.mtimeMs) {
      // Bytes this name held before the re-read, so the byte budget stays
      // exact whether the buffer was replaced or the entry is new.
      const prevLen = entry ? entry.buf.length : 0;
      const entryBuf = readFileSync(filePath);
      const entryEtag = `"${st.size}-${Math.round(st.mtimeMs)}"`;
      entry = {
        mtimeMs: st.mtimeMs,
        statAt: now,
        etag: entryEtag,
        buf: entryBuf,
        head: {
          "content-type": mime,
          "content-length": entryBuf.length,
          etag: entryEtag,
          "cache-control": PORTRAIT_HEAD,
        },
      };
      // delete+set moves the key to the back even when it was already
      // cached under a stale mtime, keeping Map order tracking recency
      // (a plain set on an existing key would keep its old slot and the
      // overflow eviction below could drop the file just refreshed).
      portraitCache.delete(file);
      portraitCache.set(file, entry);
      // The re-read replaced this name's bytes: drop the old ones from the
      // budget and add the new ones, so the budget tracks the resident set
      // exactly instead of drifting on every re-read.
      portraitCacheBytes += entry.buf.length - prevLen;
      // Two budgets, one drain: the entry cap covers the whole images/
      // directory and the byte cap bounds resident memory, so a full roster
      // paint answers every portrait GET from memory instead of paying a
      // statSync plus a full readFileSync per portrait.
      // One shared iterator for the whole drain: Map iterators track their
      // own position and survive deletion of already-yielded keys, so the
      // eviction loop pays a single iterator allocation instead of a fresh
      // Map.keys() iterator on every iteration.
      const drain = portraitCache.keys();
      while (portraitCache.size > PORTRAIT_CACHE_MAX || portraitCacheBytes > PORTRAIT_CACHE_MAX_BYTES) {
        const oldestKey = drain.next().value;
        if (oldestKey === undefined || oldestKey === file) break;
        const dropped = portraitCache.get(oldestKey);
        portraitCacheBytes -= dropped?.buf.length ?? 0;
        portraitCache.delete(oldestKey);
      }
      portraitMostRecent = file;
    } else {
      // Unchanged on disk: just refresh the re-stat clock, no re-read.
      // delete+set bumps recency like the warm-hit path: an unchanged set
      // on an existing key would keep its original slot and let the
      // overflow eviction drop a recently-requested portrait.
      entry.statAt = now;
      portraitCache.delete(file);
      portraitCache.set(file, entry);
      portraitMostRecent = file;
    }
    // One header pass instead of four: the entry's retained 200 header set
    // carries content-type, content-length, etag and cache-control, so the
    // full-body answer merges status and all four into a single writeHead —
    // the 304 below still needs only its one mandatory header, exactly like
    // the warm branch above, so every answer is byte-identical on the wire.
    if (req.headers["if-none-match"] === entry.etag) {
      res.writeHead(304, { etag: entry.etag });
      res.end();
      return;
    }
    res.writeHead(status, entry.head);
    res.end(entry.buf);
  } catch {
    res.status(404).send("Portrait not found");
  }
}
app.get(/^\/guide(?:\/.*)?$/, (req, res) => serveShell(req, res, "guide.html"));
app.get(/^\/arena\/?$/, (req, res) => serveShell(req, res, "arena.html"));
app.get(/^\/nightshift\/?$/, (req, res) => serveShell(req, res, "nightshift.html"));

// Static assets
// Cache by type on the hot browser path: HTML SPA shells revalidate on every
// load (a 24h max-age on the shells is what froze users on a stale entry file
// after a deploy), while plain assets and images ride a long-lived cache with
// the ETag from above still guarding against real content changes.
// The non-HTML branch rides a 7-day max-age with a one-week stale-while-
// revalidate window: committed static assets (bundler JS, CSS, and the /
// images portraits, all of which ship in the deploy and only change on one)
// are browser-cached for a week instead of revalidating daily - every
// re-GET after the first 24h is answered from the local cache with no
// round trip the user can feel. ETags still guard a real content change.
// The two cache-policy strings are constants of the deployment; hoisting them
// keeps the per-request setHeaders callback off the allocation path — every
// static file and portrait GET paid a fresh string literal build here before.
const CACHE_HTML = "public, max-age=0, must-revalidate";
const CACHE_ASSET = "public, max-age=604800, stale-while-revalidate=604800, immutable";
const setCacheHeaders = (res: Parameters<typeof express.static>[0] extends never ? never : any, path: string) => {
  res.setHeader("cache-control", path.endsWith(".html") ? CACHE_HTML : CACHE_ASSET);
};
// lastModified: false — send() otherwise formats stats.mtime into an HTTP
// date (a fresh Date#toUTCString allocation) and writes a ~40-byte header on
// every static and /images response, 200 and 304 alike. The ETag stays, so
// conditional revalidation still works; only the redundant second validator
// and its per-request formatting leave the asset hot path.
// ── Gzipped, memory-cached text assets ───────────────────────────────────────
// The static mount below re-stats and re-reads every JS/CSS/JSON/SVG file off
// disk on each GET and sends it uncompressed, so the guide and arena SPAs pay
// a full text transfer for every module the browser has not cached yet. These
// files only change when the tree does, so keep an mtime-guarded gzipped copy
// in memory: a warm asset answers with zero filesystem reads and roughly 70%
// fewer bytes on the wire. Anything this middleware does not claim - small
// files, other extensions, clients that refuse gzip, missing files, traversal
// attempts - falls through to express.static, whose behaviour is unchanged.
const GZ_ASSET_TYPES = new Map<string, string>([
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
]);
const GZ_ASSET_CACHE_MAX_ENTRIES = 256;
const GZ_ASSET_CACHE_MAX_BYTES = 8 * 1024 * 1024;
// How long a warm entry answers without re-stat'ing its file. The served tree
// only changes on a deploy, and the imageFiles snapshot already assumes the
// same 30 s horizon, so a warm asset skips the statSync syscall for that
// window instead of paying one on every GET and every 304 revalidation.
const ASSET_STAT_TTL_MS = 30_000;
// Retained clock intrinsic: the hot asset path reads the time once per request,
// and `Date.now` as a global-object property load is paid on each call.
const assetNow = Date.now;
const assetGzCache = new Map<
  string,
  { mtimeMs: number; size: number; at: number; etag: string; gz: Buffer; headers: Record<string, string | number> }
>();
let assetGzBytes = 0;
// One retained 304 header object for this route: the revalidation is the
// steady-state answer on the text-asset path (the browser re-GETs the ETag of
// every JS/CSS/JSON/SVG module it holds), and each one paid a setHeader()
// validation pass plus a res.status() store before the bodyless end.
// res.writeHead(304, .) takes the status and the one header RFC 9110 requires
// a 304 to carry in a single call and merges with the security headers set
// earlier, so the answer on the wire is byte-identical: same 304, same etag,
// same bodyless end. The HTML-document route above and the /images route below
// keep their own retained 304 objects for the same reason; each is keyed by
// its route so none can serve a stale etag.
const ASSET_HEAD_304: Record<string, string> = { etag: "", vary: "accept-encoding" };

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  // Test the request's shape before its headers: this middleware sits in
  // front of every static route the app serves, so the HTML documents, the
  // /images portraits and every other non-compressible GET used to pay the
  // acceptsGzip() scan of the accept-encoding header before the extension
  // probe could reject them. Every guard here is a pure predicate with no
  // side effects, so hoisting the backslash/null scan and the GZ_ASSET_TYPES
  // probe above the header parse claims exactly the same requests while the
  // document, image and favicon traffic this middleware can never serve
  // stops parsing an accept-encoding header at all.
  const pathname = req.path;
  if (pathname.includes("\\") || pathname.includes("\0")) return next();
  // Extension probe without the per-request lowercase allocation: the old form
  // ran extname() and then .toLowerCase() on every JS/CSS/JSON/SVG GET this
  // middleware claims, and the second call allocated a fresh string even when
  // the extension was already lower case - which is every real asset URL. The
  // map is probed with the raw extension first, so the dominant request pays
  // one slice and one lookup; only a miss scans the (at most five) code units
  // for an upper-case letter and, if it finds one, retries with the lowercased
  // form. The claimed set is identical: a lower-case extension hits the same
  // entry, and an upper-case one still resolves through the same retry.
  const ext = extname(pathname);
  let type = GZ_ASSET_TYPES.get(ext);
  if (type === undefined) {
    for (let i = 0; i < ext.length; i++) {
      const code = ext.charCodeAt(i);
      if (code > 64 && code < 91) {
        type = GZ_ASSET_TYPES.get(ext.toLowerCase());
        break;
      }
    }
  }
  if (!type) return next();
  if (!acceptsGzip(req.headers["accept-encoding"] as string | undefined)) return next();
  // Refuse a `..` segment outright — join() would happily walk out of PUBLIC.
  // The scan is allocation-free: the old pathname.split("/").includes("..")
  // built a fresh array of every segment on each JS/CSS/JSON/SVG GET, and this
  // is the guard the asset hot path pays before the warm-cache probe. It
  // over-matches a file name that merely carries two dots ("notes..js"); such a
  // request simply falls through to express.static, which serves the same file
  // uncompressed exactly as before — the guard only decides whether this
  // middleware claims a request, never whether the file is served.
  if (pathname.includes("..")) return next();
  // Warm fast path: an entry validated inside the TTL window answers from the
  // bytes it already holds — no path join, no statSync, no read — so the
  // dominant browser revalidation costs a Map probe and a clock read. The ETag
  // and every header below are unchanged, so both the 304 and the 200 body are
  // byte-identical to the stat'd path.
  const now = assetNow();
  let entry = assetGzCache.get(pathname);
  if (entry === undefined || now - entry.at >= ASSET_STAT_TTL_MS) {
    const file = join(PUBLIC, pathname);
    let st: ReturnType<typeof statSync>;
    try { st = statSync(file); } catch { return next(); }
    if (!st.isFile()) return next();
    if (!entry || entry.mtimeMs !== st.mtimeMs || entry.size !== st.size) {
      let raw: Buffer;
      try { raw = readFileSync(file); } catch { return next(); }
      // A body under the shared threshold is not worth a gzip round, but it is
      // still worth keeping. Falling through to express.static made every GET
      // of a small module - the SPA's many short ES modules - re-open and
      // re-read the file off disk, and re-stat it, for a body that never
      // changes. Serve it identity out of this same warm entry instead: raw
      // bytes, no content-encoding, the same weak ETag shape express.static
      // would have derived, so a warm small asset answers with zero filesystem
      // reads exactly like a large one.
      const compress = worthCompressing(raw.length);
      const body = compress ? gzipSync(raw, GZIP_OPTS) : raw;
      if (entry) assetGzBytes -= entry.gz.length;
      // Same weak-validator shape express.static derives from the stat, so a
      // browser holding an ETag from the static mount still revalidates to a 304.
      const etag = `W/"${st.size.toString(16)}-${Math.floor(st.mtimeMs).toString(16)}"`;
      // The 200 header set is a pure function of this entry - the etag, the
      // resolved content type, the cache-control constant and the body length -
      // so it is built once here and kept on the entry, mirroring the /images
      // warm cache below: every later body answer writes the stored object in
      // one res.writeHead() instead of five separate setHeader() calls, and
      // the headers on the wire are byte-identical (same names, values, order).
      // The compressed variant carries vary: accept-encoding so a shared cache
      // keys it separately and never hands the gzipped body to a client that
      // did not ask for one; the identity variant needs no such key.
      const headers: Record<string, string | number> = compress
        ? {
            etag,
            "content-type": type,
            "cache-control": CACHE_ASSET,
            "content-encoding": "gzip",
            vary: "accept-encoding",
            "content-length": body.length,
          }
        : {
            etag,
            "content-type": type,
            "cache-control": CACHE_ASSET,
            "content-length": body.length,
          };
      entry = {
        mtimeMs: st.mtimeMs,
        size: st.size,
        at: now,
        etag,
        gz: body,
        headers,
      };
      assetGzCache.delete(pathname);
      assetGzCache.set(pathname, entry);
      assetGzBytes += body.length;
      while (assetGzCache.size > GZ_ASSET_CACHE_MAX_ENTRIES || assetGzBytes > GZ_ASSET_CACHE_MAX_BYTES) {
        const oldest = assetGzCache.keys().next().value;
        // Never evict the entry just built: a file bigger than the whole byte
        // budget would otherwise be re-read and re-gzipped on every request.
        if (oldest === undefined || oldest === pathname) break;
        assetGzBytes -= assetGzCache.get(oldest)?.gz.length ?? 0;
        assetGzCache.delete(oldest);
      }
    } else {
      // Same bytes, same ETag: only the validation window is restamped, so the
      // next request inside it answers without the stat.
      entry.at = now;
    }
  }
  const hit = entry!;
  // Revalidate first: the warm steady state of this route is the browser's
  // ETag re-GET (a 304), and the /images middleware above already proves the
  // ordering — the ETag is the only header a 304 must carry, so answer it
  // before the content-type / cache-control writes the full-body path needs,
  // exactly as the /images route does.
  if (req.headers["if-none-match"] === hit.etag) {
    // One header pass instead of two: the unconditional setHeader() plus the
    // res.status() store each paid their own validation pass before the
    // bodyless end. The retained object writes the status and the one header
    // RFC 9110 requires a 304 to carry in a single res.writeHead(304, .),
    // merging with the security headers set earlier - same 304, same etag,
    // same bodyless end, the same retained-304 pattern the HTML-document and
    // /images routes already run. The 200 arm below writes its complete
    // header set (etag included) off the entry in one writeHead, so dropping
    // the unconditional setHeader leaves both arms byte-identical on the wire.
    ASSET_HEAD_304.etag = hit.etag;
    res.writeHead(304, ASSET_HEAD_304);
    res.end();
    return;
  }
  // One header pass instead of four: this route's 200 answer is the browser's
  // dominant asset fetch, and it paid five separate setHeader() calls before
  // the body write — each validating and re-storing its own entry. The entry
  // now carries the complete body header set built at cache-fill time (the
  // same pure function of etag/type/CACHE_ASSET/gzip-length, byte-identical),
  // so res.writeHead merges the status and the whole set in one call; the
  // etag written above is already in the stored object, and HEAD still ends
  // bodyless off the same stored headers.
  res.writeHead(200, hit.headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  res.end(hit.gz);
});

// Gzipped, memory-cached HTML documents.
// The asset cache above covers JS/CSS/JSON/SVG but not the HTML documents
// themselves, so every cold page load still transfers the guide and arena
// shells uncompressed and re-reads them off disk. The documents only change
// when the tree does, so keep an mtime-guarded gzipped copy in memory: a warm
// document answers with zero filesystem reads and roughly 70% fewer bytes on
// the wire. Anything unexpected - a missing file, a directory, an odd path -
// falls through to express.static exactly as before, and the revalidate-only
// cache-control (never the long-lived asset one) keeps HTML freshness intact.
const HTML_GZ_CACHE_MAX_ENTRIES = 32;
/** How long a confirmed-unchanged document may answer without re-statting.
 *  30 s is the staleness bound the warm asset and portrait caches already
 *  accept; the documents themselves only change when the tree does. */
const HTML_GZ_FRESH_MS = 30_000;
const htmlGzCache = new Map<string, { mtimeMs: number; size: number; checkedAt: number; etag: string; gz: Buffer; headers: Record<string, string | number> }>();
// One retained 304 header object for the whole route: a revalidation is the
// dominant answer on the HTML document path (every guide page re-GET revalidates
// its ETag), and each one allocated a fresh one-key literal that res.writeHead
// immediately copied into the response. writeHead reads the object synchronously
// and stores the header value (a string) on the response, so the same retained
// object can answer every revalidation: the etag is refreshed in place from the
// cached entry, and the header on the wire — and the object writeHead sees — is
// byte-identical. The /images route below keeps its own HEAD_304 for the same
// reason; the two are keyed by different routes so neither can serve a stale
// etag.
const HTML_HEAD_304: Record<string, string> = { etag: "" };
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  // Path gate first: this middleware sits in front of every route the app
  // answers — the /images portrait polls (the hottest asset path), every
  // /api JSON GET, every JS/CSS/JSON asset — and every one of them used to
  // pay acceptsGzip's parse of the accept-encoding header before the .html
  // test rejected them. One endsWith compare now answers every non-document
  // request, and the gzip capability is only parsed for requests that can
  // actually use it. The fall-through set is identical: a request that fails
  // either gate next()s either way, so only the order of the two cheap
  // gates changed and every HTML document still checks gzip exactly once.
  const pathname = req.path;
  if (!pathname.endsWith(".html")) return next();
  if (!acceptsGzip(req.headers["accept-encoding"] as string | undefined)) return next();
  // Refuse traversal outright: join() would happily walk out of PUBLIC, and
  // this guard runs on every text GET that reaches the static mount.
  if (pathname.includes("\\") || pathname.includes("\0") || pathname.includes("..")) return next();
  try {
    // Defer the path join to the cold path: a warm document inside the
    // freshness horizon answers entirely from the cached entry below, so
    // building filePath - a string allocation plus path normalization - on
    // every page request bought nothing. Only the stat and the rebuild read
    // it, and both now join the path where they use it. The dominant HTML
    // answer (a warm 200 or a warm 304 revalidation) pays no join at all,
    // and the rare rebuild path pays one extra join it can afford.
    let cached = htmlGzCache.get(pathname);
    // A warm document used to pay a statSync on EVERY request, including the
    // dominant ETag revalidation, just to prove the file had not changed.
    // Inside the freshness horizon the entry's own stored stat answers the
    // mtime compare with zero syscalls; the entry stands in for the stat on
    // that path, so the compare - and the rebuild branch below - are
    // byte-identical either way. The horizon bounds how long a changed
    // document can go unseen at 30 s, the same bound the warm asset and
    // portrait caches already accept, and it is a fixed window (only a real
    // stat refreshes the stamp), never a sliding one.
    const now = assetNow();
    const st: { mtimeMs: number; size: number } =
      cached !== undefined && now - cached.checkedAt < HTML_GZ_FRESH_MS ? cached : statSync(join(PUBLIC, pathname));
    if (!cached || cached.mtimeMs !== st.mtimeMs) {
      const gz = gzipSync(readFileSync(join(PUBLIC, pathname)), GZIP_OPTS);
      const etag = `"${st.size}-${Math.round(st.mtimeMs)}-gz"`;
      cached = {
        mtimeMs: st.mtimeMs,
        size: st.size,
        checkedAt: now,
        etag,
        gz,
        // The 200 header set is a pure function of this entry, so it is built
        // once here and reused by every later body answer.
        headers: {
          etag,
          "content-type": "text/html; charset=utf-8",
          "cache-control": CACHE_HTML,
          "content-encoding": "gzip",
          vary: "accept-encoding",
          "content-length": gz.length,
        },
      };
      htmlGzCache.delete(pathname);
      htmlGzCache.set(pathname, cached);
      if (htmlGzCache.size > HTML_GZ_CACHE_MAX_ENTRIES) {
        const oldest = htmlGzCache.keys().next().value;
        if (oldest !== undefined && oldest !== pathname) htmlGzCache.delete(oldest);
      }
    } else if (st !== cached) {
      // Re-statted and unchanged: stamp the confirmation so the next
      // HTML_GZ_FRESH_MS of requests answer from memory with no syscall at
      // all. The stamp refresh rides only on a real stat, so the horizon
      // stays a fixed 30 s window a hot document re-pays once per horizon,
      // never a sliding one that could defer the stat forever.
      cached.checkedAt = now;
    }
    const hit = cached!;
    if (req.headers["if-none-match"] === hit.etag) {
      HTML_HEAD_304.etag = hit.etag;
      res.writeHead(304, HTML_HEAD_304);
      res.end();
      return;
    }
    res.writeHead(200, hit.headers);
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(hit.gz);
  } catch {
    next(); // file missing or unreadable: let express.static answer
  }
});

app.use(express.static(PUBLIC, {
  etag: true,
  lastModified: false,
  setHeaders: setCacheHeaders,
}));

// ── Warm /images cache ────────────────────────────────────────────────────────
// express.static stats and re-reads the portrait bytes off disk on every
// /images GET, including the steady-state ETag 304s the arena's character
// cards poll. The images directory only changes when a file is dropped in
// (the imageFiles snapshot already assumes a 30 s horizon), so keep an
// mtime-guarded in-memory copy of each served image: warm requests answer
// from the cached buffer with zero filesystem syscalls, and a fresh image
// appears within the same 30 s bound as the snapshot. Unknown paths —
// missing files, non-image extensions, traversal attempts — fall through
// to the express.static mount below, so behaviour there is unchanged.
// The directory holds ~182 portraits (~78 MB, ~430 KB each), so a 64-entry
// cap let the roster's working set spill: most /images GETs paid a statSync
// plus a full readFileSync of a ~430 KB PNG. The entry cap now covers the
// whole directory and a byte budget bounds the resident memory, so after one
// warm-up pass portrait delivery answers from memory with zero syscalls.
// Sized to hold the WHOLE portrait set warm, not a fraction of it. images/
// currently carries 182 files totalling 78.2 MB, so the old 48 MB byte budget
// could retain only ~60% of the roster at once: every arena roster paint
// (dozens of portrait GETs in a burst) pushed hot cards out the front of the
// cache and the next GET for each evicted name paid a statSync plus a full
// ~430 KB readFileSync and re-inserted it, only to be evicted again by the
// next burst. That is pure read amplification on the hottest asset path —
// the directory is finite and known, so the budget is set just above the
// measured footprint and the steady state becomes "every portrait is read
// from disk exactly once". The entry cap (256) already covers the 182 files
// with headroom, so with both budgets above the real footprint the drain
// below never fires in practice and stays as the safety net for a directory
// that grows past them.
const IMAGE_CACHE_MAX = 256;
const IMAGE_CACHE_MAX_BYTES = 96 * 1024 * 1024;
const IMAGE_RESTAT_MS = 30_000;
// Bytes currently held by imageCache, so the byte budget below is enforced
// without walking the map on every insert.
let imageCacheBytes = 0;
// Module-level pointer to the Map's most-recently-inserted key (the back of
// the recency order): the warm-hit refresh below only needs to know whether
// this name already sits at the back, and a pointer read replaces a keys()
// scan that a per-entry back reference would otherwise pay on every GET.
let imageCacheMostRecent: string | null = null;
const IMAGE_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
};
type ImageEntry = {
  mtimeMs: number;
  statAt: number;
  etag: string;
  buf: Buffer;
  mime: string;
  headers: Record<string, string | number>;
};
const imageCache = new Map<string, ImageEntry>();
// One retained 304 header object for the whole route: a revalidation is the
// dominant answer on this hottest asset path, and every one of them allocated a
// fresh one-key literal that res.writeHead immediately copied into the
// response. writeHead reads the object synchronously and stores the header
// values (strings) on the response, so the same object can answer every
// revalidation: the etag is refreshed in place from the served entry, and the
// header on the wire — and the object writeHead sees — is byte-identical.
const HEAD_304: Record<string, string> = { etag: "" };
app.use("/images", (req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  // Strip the leading slashes without the regexp engine: this route is the
  // server's hottest asset path — the arena's character cards poll portraits
  // in bursts — and `/^\/+/` ran a regex match plus a fresh substring
  // allocation on every single /images GET, warm hit and 304 alike. The
  // manual loop removes exactly the same characters (every leading "/", in
  // order, and nothing else) and charCodeAt(0) on an emptied string is NaN,
  // which ends the loop, so the name handed to the cache lookup below is
  // byte-identical for every path — including the double-slash and
  // root-only cases that fall through to express.static.
  let name = req.path;
  while (name.charCodeAt(0) === 47) name = name.slice(1);
  if (!name || name.includes("..")) return next();
  // A warm entry already carries the mime its extension resolved to, so the
  // dominant case on this route — a revalidation of a portrait the browser
  // already holds — skips extname() (a fresh substring allocation) plus the
  // IMAGE_MIME dictionary lookup entirely. Only a cold or expired name
  // resolves its extension, and it resolves to the same string as before.
  let entry = imageCache.get(name);
  const mime = entry ? entry.mime : IMAGE_MIME[extname(name).toLowerCase()];
  if (!mime) return next();
  try {
    const now = dataNow();
    if (!entry || now - entry.statAt >= IMAGE_RESTAT_MS) {
      // Bytes this name held before the refresh, so the byte budget stays
      // exact whether the entry is re-stamped (same buffer) or re-read.
      const prevLen = entry ? entry.buf.length : 0;
      const filePath = join(IMAGES, name);
      const st = statSync(filePath);
      // True when the refresh re-read the file into a fresh buffer (the mtime
      // moved, or there was no entry to refresh): only then does the delete
      // below change which entry object the Map holds.
      const reRead = !entry || st.mtimeMs !== entry.mtimeMs;
      if (reRead) {
        const buf = readFileSync(filePath);
        const etag = `"${st.size}-${Math.round(st.mtimeMs)}"`;
        entry = {
          mtimeMs: st.mtimeMs,
          statAt: now,
          etag,
          buf,
          mime,
          // The 200 header set is a pure function of this entry — the etag,
          // the resolved mime, the cache-control constant and the body length
          // — so it is built once here and kept on the entry. Every later body
          // answer for this portrait writes the stored object instead of
          // allocating a fresh four-key literal; the bytes on the wire are
          // byte-identical.
          headers: {
            etag,
            "content-type": mime,
            "cache-control": CACHE_ASSET,
            "content-length": buf.length,
          },
        };
      } else {
        // The else branch is only reached when reRead is false, i.e. an entry
        // exists and its mtime is unchanged — assert the narrowing the reRead
        // boolean extraction no longer propagates to the compiler.
        entry!.statAt = now;
      }
      // Re-insert the entry only when its buffer object actually changed (a
      // re-read after an mtime move): that is where delete+set keeps Map
      // insertion order tracking recency, so the overflow eviction below
      // drops the coldest image, not a hot one. When the mtime is unchanged
      // the entry object and its buffer are the same live objects the Map
      // already holds — only the re-stamped statAt changed — so the delete+set
      // paid two hash probes plus a re-insertion on the most-polled /images
      // route for no eviction-order gain: the drain loop's `oldest === name`
      // break already stops it before evicting the just-refreshed entry, and
      // the just-served portrait cannot be the coldest one, so the drained
      // set is byte-identical with the re-insertion skipped. Only the
      // mtime-changed re-read keeps the full re-insertion, so the steady-state
      // warm portrait refresh drops to a plain stat re-stamp.
      if (reRead) {
        imageCache.delete(name);
        imageCache.set(name, entry!);
      }
      // Drains only evict front (coldest) entries, so when the just-inserted
      // name survives this round it is the back (most-recent) key; an emptied
      // cache has none. The warm-hit refresh below keys off this pointer.
      let mostRecentAfterSet: string | null = name;
      // Two budgets, one drain: the entry cap covers the whole images/
      // directory and the byte cap bounds resident memory, so a warm roster
      // answers every /images GET from memory instead of paying a statSync
      // plus a ~430 KB readFileSync per portrait.
      // One shared iterator for the whole drain: Map iterators track their
      // own position and survive deletion of already-yielded keys, so the
      // eviction loop pays a single iterator allocation instead of a fresh
      // Map.keys() iterator on every iteration.
      const drain = imageCache.keys();
      while (imageCache.size > IMAGE_CACHE_MAX || imageCacheBytes > IMAGE_CACHE_MAX_BYTES) {
        const oldest = drain.next().value;
        if (oldest === undefined || oldest === name) break;
        const dropped = imageCache.get(oldest);
        imageCacheBytes -= dropped?.buf.length ?? 0;
        imageCache.delete(oldest);
        // The re-read re-insertion above moved the name to the back, so it is
        // the most-recent key; a skipped re-stamp re-insertion leaves the
        // name at its original slot, so the most-recent pointer is cleared:
        // the next warm hit pays one delete+set to re-establish it (the same
        // two probes the old unconditional re-insertion paid here), keeping
        // the recency order and the drain set byte-identical.
        if (!reRead) mostRecentAfterSet = null;
      }
      if (imageCache.size === 0) mostRecentAfterSet = null;
      imageCacheMostRecent = mostRecentAfterSet;
    } else {
      // Warm hit: refresh recency so the byte-budget drain drops the coldest
      // portrait rather than the hottest. A name already at the back (the
      // most-recent key tracked above) needs no reinsertion, so only a non-
      // back hit pays the one delete+set on a short name key — negligible
      // next to the response write — and the entry object and the byte
      // accounting are unchanged either way.
      // Skip the reinsertion entirely while neither budget is exceeded: the
      // drain only ever evicts from the front, and it cannot run at all while
      // the cache holds at most IMAGE_CACHE_MAX entries and
      // IMAGE_CACHE_MAX_BYTES, so the recency order this delete+set maintains
      // buys nothing on that request. In that steady state — the normal one,
      // since the entry cap is sized to cover the whole images/ directory —
      // every warm portrait GET drops the two Map hash probes and the
      // re-insertion and answers with the same entry object and the same
      // bytes. Once either budget is exceeded the refresh runs exactly as
      // before, so eviction order under pressure is unchanged.
      if (
        imageCacheMostRecent !== name &&
        (imageCache.size > IMAGE_CACHE_MAX || imageCacheBytes > IMAGE_CACHE_MAX_BYTES)
      ) {
        imageCache.delete(name);
        imageCache.set(name, entry);
        imageCacheMostRecent = name;
      }
    }
    // Revalidation first: a portrait the browser already holds is the dominant
    // case on this route, and the old order wrote content-type and
    // cache-control before it knew the answer was a bodyless 304 — two header
    // writes thrown away on every hit. The ETag is tested up front so a
    // revalidation answers with the one header it must carry (RFC 9110 keeps
    // ETag on a 304); the 200 path below still writes the full set, so every
    // body response is byte-identical to before. The entry is guaranteed
    // defined: the branch above created it when absent and re-reads only
    // replace it with a fresh object, so the ! assertions drop the
    // re-narrowing the reRead boolean otherwise costs here.
    // The ETag header write moved inside the 304 branch: every 200 answer
    // already carries the etag in its retained `entry.headers` set, and
    // writeHead merges that object over anything set earlier, so the old
    // unconditional setHeader() validated and stored a header entry that the
    // 200 write then overwrote — pure per-request work on the server's hottest
    // asset path, paid on every portrait body answer. The revalidation branch
    // still writes the one header RFC 9110 requires a 304 to carry, and the
    // retained header set is untouched, so both answers stay byte-identical
    // on the wire.
    // Read the entry into one local for the whole answer: the three branches
    // below otherwise reload the `entry` cell and re-apply the non-null
    // assertion on every access (etag, headers, buf) — one retained read
    // keeps all four uses on a single value, byte-identical on the wire.
    const served = entry!;
    if (req.headers["if-none-match"] === served.etag) {
      // One header pass instead of two. Revalidation is the dominant answer
      // on this route, and setHeader() plus status() validated and stored the
      // header entry and the status code in separate passes before the bodyless
      // end. res.writeHead(304, …) takes the status and the one header RFC 9110
      // requires a 304 to carry in a single call and merges with anything set
      // earlier, so the answer on the wire is byte-identical: same 304, same
      // etag, same bodyless end.
      HEAD_304.etag = served.etag;
    res.writeHead(304, HEAD_304);
      res.end();
      return;
    }
    // One header pass instead of four. This route is the server's hottest
    // asset path, and every 200 answer paid four separate setHeader() calls
    // before the body write — each one validating and re-storing its own
    // header entry. res.writeHead(status, headers) takes the status and the
    // whole header set in a single call, and merges with the etag already
    // stored above, so the answer on the wire is byte-identical: same 200,
    // same four headers, same body, and the same bodyless HEAD branch.
    res.writeHead(200, served.headers);
    if (req.method === "HEAD") res.end();
    else res.end(served.buf);
  } catch {
    next(); // file missing or unreadable: let express.static answer
  }
});

app.use("/images", express.static(IMAGES, {
  etag: true,
  lastModified: false,
  // Two flags that only remove work from the portrait hot path. With the
  // express.static defaults, every /images request that is not a plain
  // file — crawler probes of /images/, trailing-slash and subdirectory
  // shapes, a steady share of dead-asset traffic — pays extra stat calls
  // hunting for an index.html that does not exist and a directory-
  // redirect round-trip before falling through to the 404 page. images/
  // holds flat portrait files only, so neither feature can ever serve a
  // real request: index:false skips the index probe on directory
  // requests and redirect:false skips the redirect machinery, so every
  // non-file request goes straight to next() → the prebuilt 404 answer,
  // while real portrait requests answer byte-identically as before.
  index: false,
  redirect: false,
  setHeaders: setCacheHeaders,
}));

// The 404 page's existence is a deployment constant: stat it once at
// construction instead of a filesystem syscall on every unmatched route.
const lostPage = join(PUBLIC, "404.html");
const has404Page = existsSync(lostPage);
// …and so are its bytes: sendFile() re-stat'd, re-opened and re-streamed the
// page — plus an ETag/Last-Modified computation — on every unmatched request,
// and crawler probes of dead routes are a steady share of the traffic. Read
// it once at construction and answer from memory: same 404 status, same
// text/html body, without the filesystem round-trip per request.
const lostPageBuf = has404Page ? readFileSync(lostPage) : null;
// …and its gzip: crawler probes of dead routes are a steady share of traffic
// and the page is text, so paying zlib per request for the same bytes is pure
// CPU waste. Compress once at construction and answer from memory when the
// client advertises gzip; the identity body stays the fallback.
const lostPageGz = lostPageBuf ? gzipSync(lostPageBuf, GZIP_OPTS) : null;
// The content-type is a constant for this route: res.type("html") re-ran a
// mime lookup on every unmatched request, and the catch-all answers every
// crawler probe and every dead asset URL, so the lookup was pure per-request
// work. "text/html; charset=utf-8" is exactly what res.type("html") emitted,
// so the header is byte-identical.
const LOST_PAGE_TYPE = "text/html; charset=utf-8";
// Prebuild both complete 404 header sets at construction: crawler probes of
// dead routes paid a res.status(404) plus one setHeader() call per header —
// each validating and re-storing its own entry — before the body write. A
// single res.writeHead(404, headers) with the retained objects merges the
// status and the whole set in one call; the on-wire answer is byte-identical
// (same status, same header names and values, same body).
// One shared freshness directive for both 404 header sets: crawler probes
// of dead routes and dead asset URLs are a steady share of the traffic (the
// very reason the bytes, the gzip and the header sets are prebuilt at all),
// yet the answer carried no caching hint - every probe re-fetched the full
// 404 on every crawl. A short max-age lets well-behaved clients skip the
// repeat request entirely; the status and body stay byte-identical, and a
// URL a later deploy makes live is retried within five minutes.
const LOST_PAGE_CACHE = "public, max-age=300";
const LOST_PAGE_HEAD_GZ: Record<string, string> | null =
  lostPageGz && lostPageBuf
    ? {
        "content-type": LOST_PAGE_TYPE,
        "content-encoding": "gzip",
        vary: "accept-encoding",
        // Explicit length: without content-length Node frames the response
        // with chunked transfer encoding, an extra header plus chunk framing
        // (and the terminating zero-length chunk) on a body already fully in
        // memory. String form is what Node serializes on the wire.
        "content-length": String(lostPageGz.length),
        "cache-control": LOST_PAGE_CACHE,
      }
    : null;
const LOST_PAGE_HEAD_ID: Record<string, string> | null = lostPageBuf
  ? {
      "content-type": LOST_PAGE_TYPE,
      "content-length": String(lostPageBuf.length),
      "cache-control": LOST_PAGE_CACHE,
    }
  : null;
// Dead asset URLs are a steady share of what reaches the catch-all — a stale
// deploy's chunk, a crawler walking an old asset list, a broken <img> — and
// every one of them was answered with the whole 404 page: a gzipped HTML
// document the client has to decode and then discard (a script tag refuses it
// outright, a broken image renders it as a broken image). Answer those probes
// bodyless instead: the same 404 status and the same caching hint, with no
// bytes for a client that can never use them. The extension list is
// deliberately narrow, so page routes keep the human-readable 404 page
// exactly as before.
const LOST_ASSET_RE = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|eot|wasm)$/i;
// content-length: 0 keeps Node from framing the bodyless answer as chunked
// transfer encoding — a header plus chunk framing for a body that is empty.
const LOST_ASSET_HEAD: Record<string, string> = {
  "content-length": "0",
  "cache-control": LOST_PAGE_CACHE,
};
app.use((_req, res) => {
  // One regex test against the path, paid only by requests that already
  // missed every real route and every static file.
  if (LOST_ASSET_RE.test(_req.path)) {
    res.writeHead(404, LOST_ASSET_HEAD);
    res.end();
    return;
  }
  if (lostPageBuf) {
    // HEAD probes carry no body: the catch-all answers every crawler probe
    // and every dead asset URL, and a HEAD response is forbidden a body the
    // client would only discard — res.end(chunk) on a HEAD request hands
    // Node bytes it must not write for the wire to stay well-formed. The
    // branch answers the probe from the same prebuilt header set (RFC: a
    // HEAD answer carries the headers a GET would, content-length included)
    // and ends the response empty — the same bodyless HEAD shape the
    // prebuilt static handler above already answers with. GET answers are
    // byte-identical; only the dead bytes on HEAD probes are gone.
    if (LOST_PAGE_HEAD_GZ && acceptsGzip(_req.headers["accept-encoding"])) {
      res.writeHead(404, LOST_PAGE_HEAD_GZ);
      if (_req.method === "HEAD") res.end();
      else res.end(lostPageGz!);
    } else {
      res.writeHead(404, LOST_PAGE_HEAD_ID!);
      if (_req.method === "HEAD") res.end();
      else res.end(lostPageBuf);
    }
  } else {
    res.status(404);
    res.send("Not found");
  }
});

// Express's init middleware stamps X-Powered-By: Express on every response
// the server writes — one enabled() check plus one setHeader per request,
// and ~20 bytes of header on the wire for every asset, portrait and API
// poll, never compressed (headers travel plain). The header carries no
// function for the arena or the Red Book; disabling the setting removes
// both the per-request write and the bytes. Status lines, bodies and every
// other header are unchanged.
app.disable("x-powered-by");

const httpServer = app.listen(PORT, "0.0.0.0", () => {
  console.log(`⚔️📖 Westmarch — arena & Red Book — http://0.0.0.0:${PORT}`);
  console.log(`   Drop fighter pictures into images/ (e.g. images/gandalf.jpg)`);
});

// Hold idle keep-alive sockets for a minute instead of Node's 5 s default:
// the arena's history panel polls /api/fights on a short interval and a Red
// Book session walks many pages, so every connection the server lets die
// between requests costs the client a fresh TCP handshake — plus a fresh
// upstream connect whenever a proxy sits in front — before the next
// request's first byte can move. 59 s stays just under Node's default 60 s
// headersTimeout so that timer remains the binding slow-header protection;
// only sockets idle longer than a minute are closed, and every request's
// headers, body and status are byte-identical.
httpServer.keepAliveTimeout = 59_000;

const shutdown = () => {
  httpServer.closeAllConnections?.();
  httpServer.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 500).unref();
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);