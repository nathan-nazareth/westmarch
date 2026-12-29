// ─── Canonical portrait matching ───────────────────────────────────────────
// Single rule shared by the server, manifest generator, and Cloudflare prep:
// match a filename in images/ against a character's slug, name, or aliases,
// ignoring case, accents, spaces, and punctuation.

/** @type {Record<string, string>} */
export const IMG_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// Portrait matching runs on the serving path: every portrait request resolves
// the requested slug/name/aliases against the image listing, and each lookup
// re-normalised its key with an NFD normalization (a fresh string plus a
// combining-mark table pass) followed by two regex scans. The key space is the
// roster plus the file names in images/ — a small, highly repetitive set — so
// the cleaned form is memoized on the exact input string: a repeat lookup pays
// one Map probe instead of an allocation-heavy normalize and two regex passes.
// clean is a pure function of its argument, so every returned key is
// byte-identical; the cache is capped so a flood of distinct per-request keys
// cannot grow it for the life of the Bun server or inside the Worker's heap.
const CLEAN_CACHE = new Map();
const CLEAN_CACHE_MAX = 4096;
const clean = (s) => {
  const hit = CLEAN_CACHE.get(s);
  if (hit !== undefined) return hit;
  const out = norm(s).replace(/[^a-z0-9]+/g, "");
  // Evict only the OLDEST HALF at the cap, the same drain shape the
  // keysBySlug mirror below uses: a full clear() here dropped the entire
  // warm key set — every roster slug/name/alias and every image filename —
  // the moment a burst of distinct per-request strings crossed the cap, so
  // the next portrait request re-paid an NFD normalization plus two regex
  // passes for keys that had been warm all along, right on the serving
  // path. Map iteration order is insertion order, so dropping the first
  // CLEAN_CACHE_MAX / 2 keys keeps the most recently inserted half and one
  // shared iterator covers the drain. clean() is pure, so every cached
  // value and every returned key stays byte-identical.
  if (CLEAN_CACHE.size >= CLEAN_CACHE_MAX) {
    const evict = CLEAN_CACHE.keys();
    for (let i = 0; i < CLEAN_CACHE_MAX / 2; i++) {
      const key = evict.next().value;
      if (key === undefined) break;
      CLEAN_CACHE.delete(key);
    }
  }
  CLEAN_CACHE.set(s, out);
  return out;
};

// The per-field normalization (NFD + casefold + the [^a-z0-9]+ strip) in clean()
// is pure and depends only on the character's own fields, so a character object
// yields the same key set on every call. A portrait request for the same
// roster entry recomputes all of it on the hot path; a WeakMap keyed on the
// character object makes repeated calls pay one Map read instead. Callers
// only read keys via matchPortraitFile (`.has()` / `.size`) and never mutate
// the returned Set, so sharing it is safe. Non-object inputs fall through
// to a fresh empty Set as before.
const keysCache = new WeakMap();

// Stable-key mirror beneath the object-keyed WeakMap: the engine's why-cache
// ladder keeps a string-keyed Map beside its int-keyed fast path precisely
// because identity-keyed caches thrash when a caller rotates the objects it
// hands through, and the writable server answers each roster request with
// fresh DB row objects for the same fighters — a fresh identity every
// request, so the WeakMap above misses every time and the full NFD +
// casefold + punctuation strip below runs again for fields that never
// changed. The slug is the row's stable key and the key set is a pure
// function of the row's own fields, so a Map keyed on c.slug answers those
// repeats in one hash of a short string. The WeakMap stays first, so
// stable-object callers keep their identity-hit path untouched; the slug
// map is consulted — and populated — only on a WeakMap miss, and only for
// a fully-shaped row (non-empty string slug AND string name), so a partial
// object can never install a key set a complete row would contradict.
// Same fields in, same key set out: the mirror only ever returns a set
// some row built through the identical code path, and callers only read
// the set — the sharing invariant the WeakMap already relies on.
const keysBySlug = new Map();

/** Every normalized stem key that can claim a portrait for `c`. */
export function portraitKeys(c) {
  if (c && typeof c === "object") {
    let keys = keysCache.get(c);
    if (keys) return keys;
    const slugKey =
      typeof c.slug === "string" && c.slug !== "" && typeof c.name === "string"
        ? c.slug
        : null;
    if (slugKey !== null) {
      const bySlug = keysBySlug.get(slugKey);
      if (bySlug) return bySlug;
    }
    keys = new Set();
    // Mark the set as ours: portraitKeys() shares it across callers on the
    // contract that it is only ever read, so matchPortraitFile may memoize
    // this set's answer per files snapshot (see ownedKeys/matchMemo below).
    // A set a caller built itself is never marked and keeps the uncached
    // walk, so the memo can never answer for contents its owner may change.
    ownedKeys.add(keys);
    if (c.slug) keys.add(clean(c.slug));
    if (c.name) keys.add(clean(c.name));
    const rawAliases = c.aliases_norm || c.aliases || "";
    for (const a of String(rawAliases).split(",")) {
      const k = clean(a);
      if (k) keys.add(k);
    }
    keysCache.set(c, keys);
    if (slugKey !== null) {
      // Bound the mirror the way the server's content caches bound theirs:
      // every in-repo caller's working set is the roster (a few hundred
      // slugs), far under the cap, so the steady-state hit rate is
      // unchanged; a caller feeding invented slugs drops only the OLDEST
      // HALF (Map iteration order is insertion order) instead of wiping
      // the map whole, and one shared iterator covers the drain.
      if (keysBySlug.size >= 512) {
        const evict = keysBySlug.keys();
        for (let i = 0; i < 256; i++) {
          const key = evict.next().value;
          if (key === undefined) break;
          keysBySlug.delete(key);
        }
      }
      keysBySlug.set(slugKey, keys);
    }
    return keys;
  }
  return new Set();
}

const EXT_ORDER = new Map([
  [".png", 0],
  [".jpg", 1],
  [".jpeg", 2],
  [".webp", 3],
  [".gif", 4],
  [".svg", 5],
]);

// The image directory is static for an app's lifetime, so the per-file
// normalisation (NFD + casefold + the [^a-z0-9]+ strip) that clean() performs
// is pure and would otherwise be redone on every matchPortraitFile call for
// every filename. Memoise each file's parsed shape once: the extension rank
// (its priority) and its cleaned stem (the key it claims). A later match then
// pays a single Map read instead of re-normalising, and the cache stays
// bounded by the number of distinct image filenames.
const fileShape = new Map();
function shapeOf(file) {
  let shape = fileShape.get(file);
  if (shape === undefined) {
    const dot = file.lastIndexOf(".");
    let rank = -1;
    let ext = "";
    if (dot > 0) {
      ext = file.slice(dot).toLowerCase();
      const extRank = EXT_ORDER.get(ext);
      if (extRank !== undefined) rank = extRank;
    }
    shape = { rank, ext: rank < 0 ? "" : ext, stem: rank < 0 ? "" : clean(file.slice(0, dot)) };
    fileShape.set(file, shape);
  }
  return shape;
}

/** The memoized, lower-cased extension of `file` (leading dot, "" when it
 *  has none) - the same parsed shape matchPortraitFile reads, so a portrait
 *  request pays one Map read instead of re-splitting and re-casefolding the
 *  filename on every file-meta cache miss. */
export function portraitFileExt(file) {
  return shapeOf(file).ext;
}

// Invert the match: instead of every character walking every filename in
// images/ (a shapeOf Map read plus a keys.has() Set probe per file - with
// ~300 portraits and ~284 roster entries that is tens of thousands of
// probes per snapshot rotation, and the no-image majority walked the whole
// directory only to learn it), build ONE stem -> winner index per files
// snapshot and answer each character from its own handful of keys. The
// index is keyed on the files array itself in a WeakMap: the server's
// snapshot is replaced by a fresh array rather than mutated when the
// directory is rescanned, so a rotation builds the next index once and the
// old array (with its index) becomes garbage exactly when the snapshot
// does - no staleness is possible, and a reused array reuses the index.
// The per-stem winner stores the (rank, filename) pair the linear scan
// compared, and the cross-key choice below applies the identical
// rank-first, filename-ascending order, so the returned filename is
// bit-identical to the full scan for every (files, keys) pair.
const stemIndex = new WeakMap();

/** The stem -> { rank, file } winner index for one files snapshot. */
function indexOf(files) {
  let index = stemIndex.get(files);
  if (index === undefined) {
    index = new Map();
    for (const f of files) {
      const shape = shapeOf(f);
      const rank = shape.rank;
      if (rank < 0 || !shape.stem) continue;
      // The same update test the linear scan applied, narrowed to one stem:
      // better extension rank wins, equal rank keeps the smaller filename.
      const cur = index.get(shape.stem);
      if (cur === undefined || rank < cur.rank || (rank === cur.rank && f < cur.file)) {
        index.set(shape.stem, { rank, file: f });
      }
    }
    stemIndex.set(files, index);
  }
  return index;
}

// The key sets portraitKeys() built, and the per-set resolution memo the hot
// path below reads. The arena's roster and the guide's portrait cards resolve
// the same ~284 characters against the same files snapshot on every request,
// and each repeat re-walked that character's keys with a Map probe and a
// string compare per key. The walk is a pure function of (files identity, key
// set contents), and neither can change under a set we built - indexOf
// already relies on the same invariant that a snapshot is replaced rather
// than mutated in place - so one WeakMap read plus one identity compare
// answers a repeat. The memo is keyed on the set, so entries die with it,
// and holds only the last snapshot that set was resolved against.
const ownedKeys = new WeakSet();
const matchMemo = new WeakMap();

/** Pick the matching image filename from `files` for `keys`, or null. */
export function matchPortraitFile(files, keys) {
  if (!files || !keys || keys.size === 0) return null;
  // Set keys - the shape portraitKeys() returns - take the inverted index:
  // one probe per key instead of one pass over the whole directory, with
  // the index built at most once per snapshot rotation for every character
  // to share. The best-of-union choice over the per-key winners applies
  // the scan's exact (rank, filename) order, so the answer is identical.
  if (keys instanceof Set) {
    // One WeakMap probe on the dominant path. Every entry in matchMemo was
    // written by the store below, which is guarded by `owned`, so a memo hit
    // already proves the set is ours and the ownedKeys probe is only needed
    // on the miss path - where it still decides whether the walk's answer may
    // be stored. The arena's roster and the guide's portrait cards resolve
    // ~284 characters against one snapshot per request, and almost all of
    // them are memo hits, so this drops one WeakSet hash per character per
    // page with the answer and the ownership rule byte-identical.
    const memo = matchMemo.get(keys);
    if (memo !== undefined && memo.files === files) return memo.result;
    const owned = ownedKeys.has(keys);
    const index = indexOf(files);
    let best = null;
    let bestRank = Infinity;
    for (const stem of keys) {
      const hit = index.get(stem);
      if (hit === undefined) continue;
      if (hit.rank < bestRank || (hit.rank === bestRank && hit.file < best)) {
        best = hit.file;
        bestRank = hit.rank;
      }
    }
    // Store on the walk that just produced the answer: a rotated snapshot
    // misses above and re-walks once, then memoizes again, so the stored
    // value is always the one the uncached walk would return.
    if (owned) matchMemo.set(keys, { files, result: best });
    return best;
  }
  // An exotic key object (not a Set) keeps the original full scan: it may
  // carry has()/size without being iterable, and the scan never iterates
  // keys, only files.
  return scanPortraitFile(files, keys);
}

function scanPortraitFile(files, keys) {
  let best = null;
  let bestRank = Infinity;
 
  for (const f of files) {
    const shape = shapeOf(f);
    const rank = shape.rank;
    if (rank < 0) continue;
    // A file ranked strictly worse than the current best can never satisfy
    // the update test below (rank < bestRank is false, the rank === bestRank
    // name-tie-break is also unreachable), so skip the keys.has() Set lookup
    // for it: once a .png (rank 0) is on board, every aliased .webp/.svg/.gif
    // that follows no longer pays a membership test on the hot path. Result
    // is bit-identical - a worse-ranked file leaves `best` and `bestRank`
    // exactly as the old code left them.
    if (rank > bestRank) continue;
    if (!shape.stem || !keys.has(shape.stem)) continue;
    if (rank < bestRank || (rank === bestRank && f < best)) {
      best = f;
      bestRank = rank;
    }
  }
  return best;
}
