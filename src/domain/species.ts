// ─── Species lifespan & vigour rules + string normalization ─────────────────

export type Vigor = "I" | "T" | "M";

export const SPECIES: Record<string, { maxAge: number; vigor: Vigor }> = {
  Vala: { maxAge: 60000, vigor: "I" },
  Maia: { maxAge: 40000, vigor: "I" },
  Spirit: { maxAge: 40000, vigor: "I" },
  Elf: { maxAge: 4500, vigor: "I" },
  "Half-elf": { maxAge: 8000, vigor: "M" },
  "Half-Maia": { maxAge: 12000, vigor: "I" },
  Dwarf: { maxAge: 350, vigor: "T" },
  "Petty-dwarf": { maxAge: 250, vigor: "T" },
  Man: { maxAge: 90, vigor: "M" },
  "Dúnedain": { maxAge: 220, vigor: "M" },
  "Númenórean": { maxAge: 500, vigor: "T" },
  "Drúedain": { maxAge: 80, vigor: "T" },
  Hobbit: { maxAge: 100, vigor: "M" },
  Orc: { maxAge: 200, vigor: "T" },
  Uruk: { maxAge: 200, vigor: "T" },
  Troll: { maxAge: 400, vigor: "T" },
  Olog: { maxAge: 450, vigor: "T" },
  Dragon: { maxAge: 3000, vigor: "I" },
  Spider: { maxAge: 8000, vigor: "T" },
  Wolf: { maxAge: 600, vigor: "T" },
  Warg: { maxAge: 400, vigor: "T" },
  Hound: { maxAge: 3000, vigor: "I" },
  Eagle: { maxAge: 8000, vigor: "T" },
  Creature: { maxAge: 8000, vigor: "T" },
  Raven: { maxAge: 200, vigor: "T" },
  "Fell beast": { maxAge: 500, vigor: "T" },
  "Skin-changer": { maxAge: 140, vigor: "T" },
  Ent: { maxAge: 14000, vigor: "I" },
  Huorn: { maxAge: 13000, vigor: "I" },
  Mearas: { maxAge: 90, vigor: "T" },
  Pony: { maxAge: 30, vigor: "M" },
  Horse: { maxAge: 100, vigor: "M" },
  Undead: { maxAge: 15000, vigor: "I" },
  "Nazgûl": { maxAge: 12000, vigor: "I" },
  Relic: { maxAge: 8000, vigor: "T" },
};

// normalize is pure, and the same query strings recur constantly on the
// arena's hot path (every /api/search request re-normalizes the query,
// every duel re-normalizes fighter names). Memoize the result per input
// with a bounded cache so repeated work is a single Map lookup; clearing
// at 512 entries keeps memory flat under adversarial input while the
// common case (few dozen distinct queries/names) never pays the clear.
const normCache = new Map<string, string>();
// Pure-ASCII inputs carry no combining marks (U+0300–U+036F), so NFD
// normalization and the diacritic strip are both no-ops for them: the
// steady-state miss (a roster name or arena query the cache hasn't seen yet)
// pays a toLowerCase + trim instead of the full NFD + replace chain. The
// roster and query traffic is almost entirely ASCII, so the fast lane wins
// in practice; any non-ASCII input falls through to the unchanged full path,
// so every output stays byte-identical.
// ASCII detection by the sign bit of the UTF-16 code unit instead of a
// charCodeAt walk: every non-ASCII code unit is >= 0x80, so (c & 0x80) is
// non-zero exactly when it is — one AND plus one compare per unit, no
// property load or indexed method call, and the early bail on the first
// high-bit character is the same decision point the loop made.
// The two diacritic-strip / slugify shapers are module constants, so a
// non-ASCII cache miss no longer pays literal allocation plus a fresh
// RegExp check per call; same pattern, byte-identical output.
const DIACRITICS_RE = /[\u0300-\u036f]/g;
const SLUG_STRIP_RE = /['’]/g;
const SLUG_CLASS_RE = /[^a-z0-9]+/g;
const SLUG_TRIM_RE = /^-|-$/g;
// One pass answers both questions the ASCII lane asks: whether the string is
// pure ASCII (no code unit with the high bit set) and whether it carries any
// A–Z. 0 = ASCII and already lower-case, 1 = ASCII with an upper-case letter,
// 2 = non-ASCII, which falls through to the unchanged full path. Fusing the
// two walks into one loop lets an already-lower ASCII input skip the
// toLowerCase() allocation entirely on a cache miss - the arena's queries and
// slugs are overwhelmingly lower-case ASCII - and for a pure-ASCII string
// carrying no A–Z, toLowerCase() is the identity, so every output stays
// byte-identical to the old form.
// Hoist the length read once per call — the same shape isSlugShaped below
// already uses: strings are immutable, so s.length is invariant across the
// walk, and the loop's per-iteration property load becomes a local compare.
// normalize()'s cache-miss path (every distinct query or name the arena has
// not yet normalized — the matcher, portrait and /api/search entry points)
// walks the whole string through here, so the miss pays one load instead of
// one per code unit. The lane result is unchanged for every input, including
// the empty string (len 0, loop skipped, lane 0).
function scanAsciiLane(s: string): number {
  const len = s.length;
  let upper = false;
  for (let i = 0; i < len; i++) {
    const c = s.charCodeAt(i);
    if (c & 0x80) return 2;
    if (c >= 0x41 && c <= 0x5a) upper = true;
  }
  return upper ? 1 : 0;
}
export function normalize(s: string): string {
  // String hot-path fast lane: every recurring caller passes a plain string,
  // so the identity read skips the String(s ?? "") wrap and its null-check
  // on the steady-state call; non-string inputs still resolve to the exact
  // same key the wrap produced, so the cache key is byte-identical.
  const key = typeof s === "string" ? s : String(s ?? "");
  const hit = normCache.get(key);
  if (hit !== undefined) return hit;
  // ASCII lane: no combining marks survive, so the trimmable code points are
  // exactly 0x09–0x20; when neither end carries one — the steady state, no
  // roster name or query carries edge whitespace — the trim() call is
  // skipped: two charCodeAt reads and two compare pairs instead of a
  // property-load, method-lookup and call per cache miss. Empty input
  // reads NaN from charCodeAt, every compare is false, and "" stays,
  // which is exactly what trim would have returned. The non-ASCII lane
  // keeps the full trim.
  const lane = scanAsciiLane(key);
  const ascii = lane !== 2;
  const lower =
    lane === 2
      ? key.normalize("NFD").replace(DIACRITICS_RE, "").toLowerCase()
      : lane === 1
        ? key.toLowerCase()
        : key;
  const c0 = lower.charCodeAt(0);
  const c1 = lower.charCodeAt(lower.length - 1);
  const out = ascii
    ? c0 >= 0x09 && c0 <= 0x20 || c1 >= 0x09 && c1 <= 0x20
      ? lower.trim()
      : lower
    : lower.trim();
  // Evict a single oldest entry (FIFO via Map insertion order) instead of
  // clear()-ing the whole table: the arena's few dozen recurring query and
  // name inputs stay warm, so the common case keeps hitting the cache while
  // memory still caps at 512. A cache miss never changes normalize's output,
  // so this strictly improves the hot path with zero behavioral risk.
  if (normCache.size >= 512) {
    const oldest = normCache.keys().next().value;
    if (oldest !== undefined) normCache.delete(oldest);
  }
  normCache.set(key, out);
  return out;
}

// slugify is pure, and the same roster names and aliases recur constantly on
// the matcher and portrait hot paths (every /api/search and every duel
// re-slugifies the same strings). Memoize per input with the same bounded
// FIFO strategy as normalize: repeated work becomes one Map lookup while
// memory stays capped at 512 entries. A cache miss never changes slugify's
// output, so this strictly improves the hot path at zero risk.
const slugCache = new Map<string, string>();
// Fused slug fast lane: one pass over the code units answers whether the
// input is already slug-shaped — every character [a-z0-9], any hyphen single
// and strictly interior, nothing else. For such an input normalize() is the
// identity (pure ASCII, already lower-case, no edge whitespace to trim) and
// all three replace passes below are no-ops: there is no apostrophe to strip,
// every [^a-z0-9]+ run is exactly one interior hyphen that re-replaces to
// itself, and there is no edge hyphen for the trim pass. The output is then
// the key itself, so a cache miss for the slug-shaped strings the matcher and
// portrait paths actually pass skips the normalize call plus three regex
// scans and the three intermediate strings they allocate. Anything that fails
// the scan — upper-case, an apostrophe, whitespace, a hyphen run, an edge
// hyphen, a non-ASCII unit — falls through to the unchanged slow path, so
// every output stays byte-identical.
function isSlugShaped(s: string): boolean {
  const len = s.length;
  if (len === 0) return false;
  let prevHyphen = false;
  for (let i = 0; i < len; i++) {
    const c = s.charCodeAt(i);
    if ((c >= 0x61 && c <= 0x7a) || (c >= 0x30 && c <= 0x39)) {
      prevHyphen = false;
    } else if (c !== 0x2d || i === 0 || i === len - 1 || prevHyphen) {
      // Not a lower-case letter or digit, so it is either an edge/duplicate
      // hyphen (which the class + trim passes would rewrite) or a character
      // the slow path must shape: leave the fast lane on the first one.
      return false;
    } else {
      prevHyphen = true;
    }
  }
  return true;
}
export function slugify(s: string): string {
  // Same hot-path fast lane as normalize: a plain-string input skips the
  // String(s ?? "") wrap; a non-string input resolves to the identical key,
  // so the cache key is byte-identical to the old path.
  const key = typeof s === "string" ? s : String(s ?? "");
  const hit = slugCache.get(key);
  if (hit !== undefined) return hit;
  const out = isSlugShaped(key)
    ? key
    : normalize(key)
        .replace(SLUG_STRIP_RE, "")
        .replace(SLUG_CLASS_RE, "-")
        .replace(SLUG_TRIM_RE, "");
  if (slugCache.size >= 512) {
    const oldest = slugCache.keys().next().value;
    if (oldest !== undefined) slugCache.delete(oldest);
  }
  slugCache.set(key, out);
  return out;
}
