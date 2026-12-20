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

const clean = (s) => norm(s).replace(/[^a-z0-9]+/g, "");

// The per-field normalization (NFD + casefold + the [^a-z0-9]+ strip) in clean()
// is pure and depends only on the character's own fields, so a character object
// yields the same key set on every call. A portrait request for the same
// roster entry recomputes all of it on the hot path; a WeakMap keyed on the
// character object makes repeated calls pay one Map read instead. Callers
// only read keys via matchPortraitFile (`.has()` / `.size`) and never mutate
// the returned Set, so sharing it is safe. Non-object inputs fall through
// to a fresh empty Set as before.
const keysCache = new WeakMap();

/** Every normalized stem key that can claim a portrait for `c`. */
export function portraitKeys(c) {
  if (c && typeof c === "object") {
    let keys = keysCache.get(c);
    if (keys) return keys;
    keys = new Set();
    if (c.slug) keys.add(clean(c.slug));
    if (c.name) keys.add(clean(c.name));
    const rawAliases = c.aliases_norm || c.aliases || "";
    for (const a of String(rawAliases).split(",")) {
      const k = clean(a);
      if (k) keys.add(k);
    }
    keysCache.set(c, keys);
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

// matchPortraitFile is pure in (files, keys), and the arena asks the same
// question for the same roster entry on every character-card portrait
// request: the scan below walks every filename in images/ (a Map read plus
// a Set membership test per file) to reach an answer that cannot change
// while the image-directory snapshot and the character's key set are the
// same objects. A per-key-set memo holding the last (files, result) pair
// turns the repeat call into two identity compares and one WeakMap read.
// The key set is the one portraitKeys() caches per character, which callers
// only read - the keysCache above already depends on that - and the files
// array is the server's snapshot, replaced by a fresh array rather than
// mutated when the directory is rescanned, so a stale hit is impossible.
// The memo is written only for real Sets, so an exotic key object can never
// throw on the WeakMap.
const matchMemo = new WeakMap();

/** Pick the matching image filename from `files` for `keys`, or null. */
export function matchPortraitFile(files, keys) {
  if (!files || !keys || keys.size === 0) return null;
  // The memo object is allocated once per key-set and mutated on later
  // misses instead of a fresh { files, result } allocation every time the
  // server's files snapshot rotates (a data-version rescan): a portrait
  // request against a resnapshotted directory then pays one WeakMap read
  // and one re-scan, reusing the same two-slot object the key-set owns.
  let memo = matchMemo.get(keys);
  if (memo !== undefined) {
    if (memo.files === files) return memo.result;
    memo.files = files;
    memo.result = scanPortraitFile(files, keys);
    return memo.result;
  }
  const result = scanPortraitFile(files, keys);
  if (keys instanceof Set) matchMemo.set(keys, (memo = { files, result }));
  return result;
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
