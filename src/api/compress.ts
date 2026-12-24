// ── Compression policy, shared by the adapters ─────────────────────────────
// The JSON answers are the heavy ones — the arena's roster alone runs to a
// hundred kilobytes — and both servers promise to negotiate an encoding by
// sending `vary: Accept-Encoding`, but neither used to compress a thing.
// The rule lives here so the two adapters cannot drift apart: a body over
// COMPRESS_MIN_BYTES goes out gzipped when the visitor accepts gzip.
//
// The deployed Worker leaves the compression to Cloudflare's edge, which does
// it for free and in every PoP; the local Bun server has no such edge, so it
// gzips the body itself.

/** Bodies under this size are not worth a gzip round. */
export const COMPRESS_MIN_BYTES = 1024;

// Retained reference to the parse intrinsic: the q= refusal check on the
// parse path read Number.parseFloat off the global object (a property load
// on the Number constructor) for every parsed parameter; a module-scope
// const is one direct intrinsic call returning the same value.
const numParseFloat = Number.parseFloat;

/**
 * Does the visitor accept gzip? "gzip;q=0" is a refusal, not an offer, and
 * "br" alone means there is nothing to give it.
 *
 * The answer is memoized on the exact header string: real browsers send a
 * very small set of distinct Accept-Encoding values, so the parse loop above
 * runs only once per value and every later request returns in a single Map
 * hit instead of re-splitting and re-scanning the string on the hot JSON
 * path. The cache is capped so an unbounded flood of crafted headers can't
 * grow it; a cap miss just clears and relearns.
 */
const ACCEPTS_GZIP_CACHE_MAX = 256;
const acceptsGzipCache = new Map<string, boolean>();
// L1 pair for the hottest read: every JSON answer on the local server asks
// this question with the visitor's single recurring Accept-Encoding value, and
// the Map probe above hashes the whole header string on each of those calls.
// The pair answers a repeat in one string compare before the Map is touched;
// the parse is deterministic per header value, so the pair mirrors the Map's
// cell exactly (it survives a cap clear, which only forgets entries the parse
// would relearn identically) and the boolean is unchanged for every input.
let lastAcceptEncoding: string | null = null;
let lastAcceptsGzip = false;
// L2 slot for the second-hottest read: the local server answers more than one
// visitor at a time, and the hot JSON path alternates between their recurring
// Accept-Encoding values (a browser and a monitor, Chrome and Firefox), so the
// single last-used slot above misses every other call and falls back to the
// Map probe - which hashes the whole ~80-character header string on each of
// them. A second slot keeps that alternation answering in one string compare,
// the same L1/L2 shape the JSON gzip cache in server.ts already uses: a hit in
// L2 promotes into L1 and demotes the old L1 into L2, and the Map-hit and
// first-parse paths below demote the same way, so the slots always hold the
// two most recently served values. The parse is deterministic per header
// value, so both slots mirror the Map's cells exactly (they survive a cap
// clear, which only forgets entries the parse would relearn identically) and
// the boolean is unchanged for every input.
let prevAcceptEncoding: string | null = null;
let prevAcceptsGzip = false;
// L3 slot for the third-hottest read: the local server routinely serves three
// concurrent visitors (two browsers and a monitor, or a browser plus two
// tabs on different builds), each sending its own recurring Accept-Encoding
// value. With only two slots that steady state misses on two calls in three
// and pays a Map probe that hashes the whole ~80-character header string each
// time. A third slot keeps the three-way alternation answering in one string
// compare and zero module-scope writes. It is filled only from the Map-hit
// path below, so it always mirrors a deterministic parse of its own exact
// header value - the boolean is unchanged for every input.
let thirdAcceptEncoding: string | null = null;
let thirdAcceptsGzip = false;
// L4 slot for the fourth-hottest read: a busy evening on the shared build
// serves a fourth recurring Accept-Encoding value at once (a third browser
// family beside the two the L1/L2 slots keep, or the nightshift board's
// poller beside a browser and a monitor), and the three slots above only
// hold the three most recently rotated values, so a four-value alternation
// pays the Map probe — a hash of the whole ~80-character header string — on
// every call. The Map-hit rotation below stores the evicted third slot here
// instead of discarding it, so the alternation converges with all four
// recurring values warm and each answering in one string compare and zero
// module-scope writes. Like L3, this slot is filled only from the Map-hit
// path below, so it always mirrors a deterministic parse of its own exact
// header value — the boolean is unchanged for every input.
let fourthAcceptEncoding: string | null = null;
let fourthAcceptsGzip = false;
// L5 slot for the fifth-hottest read: the poller-heavy steady state — the
// nightshift board's poller and an uptime probe beside two browser families
// and a plain visitor — sends five recurring Accept-Encoding values at once,
// and the four slots above can never hold a strict five-way alternation: the
// rotation rescues the value leaving third into the fourth, but the value
// leaving the fourth is dropped on the floor, so every call of the five pays
// the Map probe that hashes the whole ~80-character header string. A fifth
// slot, rescued the same way the fourth is rescued from the third, keeps the
// five most recent rotations warm so each of the five answers in one string
// compare and zero module-scope writes. Like L3/L4 it is filled only from the
// rotation paths below, so it always mirrors a deterministic parse of its
// own exact header value — the boolean is unchanged for every input.
let fifthAcceptEncoding: string | null = null;
let fifthAcceptsGzip = false;
export function acceptsGzip(acceptEncoding: string | null | undefined): boolean {
  if (!acceptEncoding) return false;
  if (acceptEncoding === lastAcceptEncoding) return lastAcceptsGzip;
  // Second slot, no rotation: the alternating steady state (two visitors, each
  // with its own recurring header) then pays one string compare and ZERO
  // module-scope writes on every other call, where the promotion used to cost
  // four stores plus a local on each L2 hit. Both slots mirror deterministic
  // parse results for their own exact header value, so the boolean is
  // byte-identical for every input — only which slot a value sits in changes,
  // and a third distinct value answers from the L3 slot above or still falls
  // through to the Map probe below, which keeps rotating the slots.
  if (acceptEncoding === prevAcceptEncoding) return prevAcceptsGzip;
  // Third slot, no rotation either, for the same reason: a three-visitor
  // alternation then pays one string compare and zero stores, and only a
  // fourth-or-colder value reaches the Map probe that rotates the slots.
  if (acceptEncoding === thirdAcceptEncoding) return thirdAcceptsGzip;
  // Fourth slot, no rotation either, for the same reason once more: a
  // four-visitor alternation then pays one string compare and zero stores,
  // and only a sixth-or-colder value reaches the Map probe below, which
  // still rotates the slots and still rescues the evicted third value into
  // this slot, so the five most recent rotations stay warm.
  if (acceptEncoding === fourthAcceptEncoding) return fourthAcceptsGzip;
  // Fifth slot, no rotation either, the same shape once more: a five-visitor
  // alternation then pays one string compare and zero stores, and only a
  // sixth-or-colder value reaches the Map probe below, which still rotates
  // the slots and still rescues the evicted fourth value into this slot, so
  // the five most recent rotations stay warm.
  if (acceptEncoding === fifthAcceptEncoding) return fifthAcceptsGzip;
  const cached = acceptsGzipCache.get(acceptEncoding);
  if (cached !== undefined) {
    // Rescue the evicted third slot into the fourth and the evicted fourth
    // into the fifth before overwriting them: the rotation used to drop the
    // value leaving third (and, one slot deeper, the one leaving fourth),
    // which is exactly why a five-value alternation could never warm past
    // four slots and paid a Map probe on every call. Storing both keeps the
    // five most recent rotations memoized; every cell mirrors a
    // deterministic parse of its own exact header value, so every returned
    // boolean is unchanged.
    fifthAcceptEncoding = fourthAcceptEncoding;
    fifthAcceptsGzip = fourthAcceptsGzip;
    fourthAcceptEncoding = thirdAcceptEncoding;
    fourthAcceptsGzip = thirdAcceptsGzip;
    thirdAcceptEncoding = prevAcceptEncoding;
    thirdAcceptsGzip = prevAcceptsGzip;
    prevAcceptEncoding = lastAcceptEncoding;
    prevAcceptsGzip = lastAcceptsGzip;
    lastAcceptEncoding = acceptEncoding;
    lastAcceptsGzip = cached;
    return cached;
  }
  let result = false;
  // A header carrying no "gzip" token anywhere cannot accept gzip, so one
  // indexOf scan answers it without allocating the split array or any of the
  // per-part slices below. The parse loop can only ever set result to true for
  // a part whose trimmed token equals "gzip" - which requires that substring to
  // be present - so skipping it when it is absent leaves the boolean identical
  // for every input and costs nothing when gzip IS offered (the common case
  // still parses exactly as before).
  if (acceptEncoding.indexOf("gzip") !== -1) {
  // Index the split parts instead of walking them with for…of: the array
  // iterator allocated one extra object on every parse of a header value the
  // cache had not seen, and this parse is the only allocation-heavy step left
  // on the compression-negotiation path. Same parts in the same order, so
  // every decision below — and the returned boolean — is unchanged.
  const parts = acceptEncoding.split(",");
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    // The raw encoding is everything before the first ';' - scanning with
    // indexOf keeps the parse allocation-free (the old part.split(';') plus
    // params.map(...).find(...) built two fresh arrays on every parse of a
    // new Accept-Encoding value), and the split only happens for the rare
    // first parse of a value the cache has not seen. The first q= parameter
    // decides, exactly as the old find() did: a q of 0 refuses gzip.
    const first = part.indexOf(";");
    if (first === -1 && ((part.length === 4 && part.charCodeAt(0) === 103 && part.charCodeAt(1) === 122 && part.charCodeAt(2) === 105 && part.charCodeAt(3) === 112) || (part.length === 5 && part.charCodeAt(0) === 32 && part.charCodeAt(1) === 103 && part.charCodeAt(2) === 122 && part.charCodeAt(3) === 105 && part.charCodeAt(4) === 112))) { result = true; break; } const enc = (first === -1 ? part : part.slice(0, first)).trim().toLowerCase();
    if (enc !== "gzip") continue;
    let start = first;
    let refused = false;
    for (;;) {
      const next = part.indexOf(";", start + 1);
      const param = part.slice(start + 1, next === -1 ? undefined : next).trim().toLowerCase();
      // The q= prefix as two code units ('q' = 113, '=' = 61): startsWith is
      // a String.prototype property load plus a call frame on every parameter
      // the refusal loop visits, and the charCode pair is true for exactly
      // the strings startsWith("q=") accepts — a shorter param ("" or "q")
      // fails the second or first compare exactly as startsWith did, and a
      // charCodeAt past the end is NaN, never 61 — so the branch taken, and
      // the refusal decision, is identical for every input.
      if (param.charCodeAt(0) === 113 && param.charCodeAt(1) === 61) {
        refused = numParseFloat(param.slice(2)) === 0;
        break;
      }
      if (next === -1) break;
      start = next;
    }
    if (!refused) result = true;
    break;
  }
  }
  if (acceptsGzipCache.size >= ACCEPTS_GZIP_CACHE_MAX) {
    // Evict the oldest half instead of clearing the whole map: a burst of
    // distinct Accept-Encoding values used to wipe every learned cell, so the
    // next request carrying a browser's recurring header paid a fresh split
    // plus scan even though its answer had been parsed moments earlier. Map
    // iteration order is insertion order, so draining from the front keeps the
    // 128 most recently learned headers warm, and one shared iterator covers
    // the whole drain. The cache only memoizes a deterministic parse of the
    // exact header string, so any eviction policy returns the same boolean for
    // every input — only the number of re-parses changes.
    const evict = acceptsGzipCache.keys();
    for (let i = 0; i < ACCEPTS_GZIP_CACHE_MAX >> 1; i++) {
      const key = evict.next().value;
      if (key === undefined) break;
      acceptsGzipCache.delete(key);
    }
  }
  acceptsGzipCache.set(acceptEncoding, result);
  // Same full five-slot rotation the Map-hit path above runs. The cold parse
  // used to demote only the L1 value into L2, so the value leaving L2 was
  // dropped on the floor while L3/L4 kept whatever they already held - a
  // fifth distinct header then knocked a warm slot out of the chain and the
  // next calls for it paid the Map probe that hashes the whole ~80-character
  // Accept-Encoding string. Rotating identically keeps the five most recently
  // seen values warm across a cold parse; every cell still mirrors a
  // deterministic parse of its own exact header value, so the boolean is
  // unchanged for every input.
  fifthAcceptEncoding = fourthAcceptEncoding;
  fifthAcceptsGzip = fourthAcceptsGzip;
  fourthAcceptEncoding = thirdAcceptEncoding;
  fourthAcceptsGzip = thirdAcceptsGzip;
  thirdAcceptEncoding = prevAcceptEncoding;
  thirdAcceptsGzip = prevAcceptsGzip;
  prevAcceptEncoding = lastAcceptEncoding;
  prevAcceptsGzip = lastAcceptsGzip;
  lastAcceptEncoding = acceptEncoding;
  lastAcceptsGzip = result;
  return result;
}

/** Is a body of this size worth compressing? */
export function worthCompressing(byteLength: number): boolean {
  return byteLength >= COMPRESS_MIN_BYTES;
}
