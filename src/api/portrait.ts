// ─── Generated portrait placeholder — one implementation, every platform ────
// When a fighter has no picture in images/, this SVG is served instead:
// a species-coloured monogram card, deterministic per character.
import { kindOf } from "../domain/gender.js";

export const SVG_PALETTES: Record<string, [string, string]> = {
  Vala: ["#2c1e4a", "#7c6bd9"], Maia: ["#2f2b14", "#d9c76b"], Spirit: ["#123a35", "#6bd9b3"],
  "Half-Maia": ["#3a1e33", "#d96bab"], Elf: ["#0f3a26", "#6bd996"], "Half-elf": ["#1c3a4a", "#6bcfd9"],
  Dwarf: ["#3a2410", "#d9a06b"], Man: ["#3a2410", "#d9836b"], "Dúnedain": ["#2c2433", "#9a7bd9"],
  "Númenórean": ["#24304a", "#6b9dd9"], Hobbit: ["#38300f", "#d9c46b"], Orc: ["#26301a", "#8fb34d"],
  Uruk: ["#1f2a12", "#7a9a3d"], Troll: ["#2b2b2b", "#8a8a5a"], Olog: ["#22261a", "#6b7a3d"],
  Dragon: ["#3d1206", "#e07b3a"], Spider: ["#1c1226", "#7a5a9a"], Wolf: ["#33302c", "#a89c8a"],
  Warg: ["#2c2320", "#9a6b5a"], "Fell beast": ["#1a1420", "#6b4a7a"], Ent: ["#1e3018", "#7ab34d"],
  Huorn: ["#1a2812", "#5f8a3d"], Eagle: ["#3a2e14", "#d9b96b"], Undead: ["#16262e", "#5a9ab0"],
  "Nazgûl": ["#14141a", "#4a4a6b"], "Skin-changer": ["#3a2c1a", "#b3894a"], Mearas: ["#2e2e38", "#c9c9d9"],
  Pony: ["#3a3026", "#c9a76b"], Raven: ["#1c1c22", "#5a5a7a"], Creature: ["#12242e", "#4a8a9a"],
  "Petty-dwarf": ["#33261a", "#b3894a"], "Drúedain": ["#2c3320", "#7a9a5a"],
  Hound: ["#33261a", "#c9986b"],
};

/**
 * Escape a name for XML text.
 * The fighter's name and faction are written into the card as they stand, and
 * a name carrying "&" or "<" would otherwise make the whole SVG invalid XML —
 * which the browser refuses to draw, so the reader gets no portrait at all.
 */
// One pass instead of three: the old chain rescanned the string per
// special character, and portraits are generated on the hot serving path
// for every imageless fighter. One character-class scan with a table
// lookup is byte-identical in output (the map is disjoint from the
// input characters, so no re-escaping of inserted entities is needed).
// The three characters that matter, as code units: comparing an integer is a
// single compare, while the old record lookup had to materialise a one-char
// string per position and hash it as a property key — per character, on every
// portrait miss. The mapping is the same one the record held, so the emitted
// entities are byte-identical.
const AMP = 38; // &
const LT = 60; // <
const GT = 62; // >
// Both call sites always pass a string, so the old String() coercion was
// dead work on the hot portrait-serving path: drop it. The escaped bytes are
// byte-identical to the old regex. A plain character scan instead of the regex
// engine: the common roster names carry no & < >, and that clean case returns
// the input unchanged — no allocation, no regex dispatch, no per-character
// callback — so the hot portrait path drops to a single linear pass over the
// raw string. The rare escaped case still emits the identical entities.
const xmlEscape = (s: string): string => {
  // The loop bound is a fixed property of the input: hoist it into a local
  // so the per-character scan reads one stack slot instead of re-loading the
  // string's length property on every iteration. This scan runs on the hot
  // portrait-serving path for every imageless fighter, and the roster's
  // clean names walk the whole string here; the scan order, the emitted
  // entities and the clean-case early return are unchanged.
  const len = s.length;
  let out = "";
  let start = 0;
  for (let j = 0; j < len; j++) {
    const code = s.charCodeAt(j);
    let e: string;
    if (code === AMP) e = "&amp;";
    else if (code === LT) e = "&lt;";
    else if (code === GT) e = "&gt;";
    else continue;
    out += s.slice(start, j) + e;
    start = j + 1;
  }
  if (start === 0) return s;
  out += s.slice(start);
  return out;
};

/**
 * The advance widths of the characters the roster uses, in units of 1/1000 em.
 *
 * The card is 400 wide and writes the fighter's name on one line, so a long
 * name — "Mountain-troll of Gorgoroth" — ran off both edges and the viewport
 * clipped it away: the card read "ountain-troll of Gorgorot". A card that
 * draws perfectly and says the wrong thing is worse than no card.
 *
 * The widths were measured from the glyphs themselves, not guessed: each
 * character was drawn and read back from the pixels, in every serif face on
 * the build machine, and the widest of them was kept. Georgia is the face
 * the card asks for, but a reader's machine may not have it and the browser
 * will fall back to whatever serif it does have — so the table is the widest
 * of them all, and the name is set at the largest size that still fits.
 */
const CHAR_WIDTHS: Record<string, number> = {
  " ": 318, "!": 389, '"': 451, "&": 885, "'": 266, "(": 383, ")": 384, ",": 312,
  "-": 395, ".": 311, "/": 480, ":": 327, ";": 331, "?": 538, "·": 311,
  "0": 630, "1": 623, "2": 629, "3": 629, "4": 633, "5": 629, "6": 630,
  "7": 629, "8": 630, "9": 630,
  A: 780, B: 737, C: 760, D: 797, E: 724, F: 690, G: 797, H: 867, I: 390,
  J: 600, K: 746, L: 661, M: 1019, N: 871, O: 815, P: 669, Q: 816, R: 764,
  S: 672, T: 698, U: 839, V: 724, W: 1047, X: 724, Y: 700, Z: 691,
  "[": 383, "]": 383,
  a: 593, b: 637, c: 556, d: 637, e: 587, f: 372, g: 637, h: 659, i: 319,
  j: 311, k: 647, l: 317, m: 946, n: 659, o: 598, p: 637, q: 637, r: 477,
  s: 515, t: 400, u: 678, v: 579, w: 862, x: 578, y: 566, z: 524,
  "É": 724, "Ó": 815, "Ǫ": 815,
  "á": 593, "â": 593, "ä": 593, "é": 587, "ë": 587, "í": 319, "î": 320,
  "ó": 598, "ô": 598, "ö": 598, "ú": 678, "û": 678, "ǫ": 600,
  "–": 502, "—": 1002,
};

/** The width of a character the table has not measured. */
const DEFAULT_CHAR_WIDTH = 900;

/**
 * The same measured widths, flattened onto the code-unit axis.
 *
 * textUnits walks a name on the portrait miss path and indexed the record
 * with `widths[text[i]]`, which materialises a one-character string and
 * hashes it as a property key for every position. The widths are the same
 * numbers read by charCodeAt instead: one integer load, no allocation, no
 * hash. Characters the table never measured keep the DEFAULT_CHAR_WIDTH the
 * record lookup fell back to, so every total — and therefore every rendered
 * card — stays byte-identical.
 */
const CHAR_WIDTH_BY_CODE: Uint16Array = (() => {
  let top = 0;
  for (const ch in CHAR_WIDTHS) {
    const code = ch.charCodeAt(0);
    if (code > top) top = code;
  }
  const t = new Uint16Array(top + 1).fill(DEFAULT_CHAR_WIDTH);
  for (const ch in CHAR_WIDTHS) t[ch.charCodeAt(0)] = CHAR_WIDTHS[ch] ?? DEFAULT_CHAR_WIDTH;
  return t;
})();
const CHAR_WIDTH_BY_CODE_LEN = CHAR_WIDTH_BY_CODE.length;

/**
 * A browser may draw the face a little wider than the face measured here, so
 * the estimate is padded — the card must never lose a letter to the frame.
 */
const WIDTH_MARGIN = 1.1;

/** The card's frame, and the width its text may fill. */
export const CARD_WIDTH = 400;
export const CARD_NAME_MAX = 360;
export const CARD_FACTION_MAX = 340;

// Portraits are generated on the hot serving path for every imageless
// fighter, and the same name is re-scored on every request. Cache the
// per-name character-unit total — the roster is finite, so the map is
// bounded by it: a repeat card request pays one lookup instead of a
// per-character scan.
const UNIT_CACHE = new Map<string, number>();
function textUnits(text: string): number {
  let units = UNIT_CACHE.get(text);
  if (units === undefined) {
    // Hoist the flattened width table and its length to locals so the
    // per-character scan indexes a plain local typed array instead of
    // re-resolving the module binding on every iteration of the hottest
    // portrait loop.
    const byCode = CHAR_WIDTH_BY_CODE;
    const len = CHAR_WIDTH_BY_CODE_LEN;
    // Hoist the loop bound into a local, as xmlEscape's scan already does: the
    // miss path re-read the string's length property once per character on
    // every portrait that has to be measured, and one stack slot keeps the
    // per-character work at a charCodeAt plus the indexed load. Same
    // iteration count, same totals — the sized cards are byte-identical.
    const textLen = text.length;
    units = 0;
    for (let i = 0; i < textLen; i++) {
      // One integer-indexed load behind a bounds test: no one-character
      // string is built and no property key is hashed per position, and the
      // unmeasured-character fallback stays a single constant read. The
      // stored total is the same integer the record lookup produced, so the
      // sized cards stay byte-identical.
      const code = text.charCodeAt(i);
      units += code < len ? byCode[code] : DEFAULT_CHAR_WIDTH;
    }
    // Bound the cache: textUnits is reachable from the exported width helpers,
    // which may be handed per-request text rather than roster names — an
    // unbounded map would then hold every distinct string for the life of the
    // Bun server and inside the Worker's heap. The roster's working set sits
    // below the cap with headroom, so the steady-state hit rate is unchanged.
    // A card miss measures two strings per fighter — the name and the
    // faction line — so a full 284-fighter roster touches ~568 distinct
    // keys: the old 512 cap overflowed on the roster's own working set, and
    // the half-drain then evicted entries still in steady use, so the next
    // miss for a just-measured name re-scanned it character by character.
    // Doubling the cap to 1024 holds the whole roster working set and still
    // leaves the guard in place; when a
    // caller does feed unbounded text the map now drops only its OLDEST HALF
    // instead of being wiped whole: Map iteration order is insertion order, so
    // draining from the front keeps the 512 most recently measured names warm
    // — a burst of distinct per-request strings used to zero every learned
    // width, forcing the very next roster card miss to re-scan each name
    // character by character. An evicted entry that is measured again simply
    // re-inserts at the back, so the retained half always holds the newest
    // measurements, and one shared iterator covers the whole drain (the same
    // eviction shape acceptsGzipCache and the server's content caches use).
    // The scan is a pure function of the text, so every returned total — and
    // therefore every rendered card — stays byte-identical.
    if (UNIT_CACHE.size >= 1024) {
      const evict = UNIT_CACHE.keys();
      for (let i = 0; i < 512; i++) {
        const key = evict.next().value;
        if (key === undefined) break;
        UNIT_CACHE.delete(key);
      }
    }
    UNIT_CACHE.set(text, units);
  }
  return units;
}

// Hoist the rounding intrinsics to module-scope locals: the card-miss path
// floors and clamps the font sizes and the slug hash on every first render
// of a portrait, and the global Math.* lookup costs a property access on
// that path. The values are bit-identical to the Math.* originals.
const floor = Math.floor;
const max = Math.max;
// …and the same for the initials loop's String.fromCharCode: it re-loaded
// the global-object property once per surviving word of every first-rendered
// card. The retained intrinsic keeps that lookup off the global scope, and
// the character it returns is bit-identical to the String.* original.
const fromCharCode = String.fromCharCode;

/** The width of `text` drawn at `size`, in pixels. */
export function textWidth(text: string, size: number): number {
  return (textUnits(text) * size * WIDTH_MARGIN) / 1000;
}

/** The largest size at which `text` still fits within `maxWidth`. */
export function fitFontSize(text: string, maxWidth: number, maxSize: number, minSize: number): number {
  // Inline the textUnits call: cardFontSizes is the only in-module caller
  // and it is the per-card-miss hot spot, so the one textWidth frame it
  // allocated on every fit test is gone. The division order (maxSize *
  // maxWidth) / width is unchanged, so every fitted size stays bit-identical.
  const units = textUnits(text);
  const width = (units * maxSize * WIDTH_MARGIN) / 1000;
  if (width <= maxWidth) return maxSize;
  return max(minSize, floor((maxSize * maxWidth) / width));
}

/** The sizes the card writes a fighter's name and faction line at. */
export function cardFontSizes(name: string, factionLine: string): { name: number; faction: number } {
  return {
    name: fitFontSize(name, CARD_NAME_MAX, 34, 18),
    faction: fitFontSize(factionLine, CARD_FACTION_MAX, 20, 11),
  };
}

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  // An explicit ternary instead of Math.abs: the hash is already a 32-bit
  // int, so `h < 0 ? -h : h` returns the same non-negative value abs() did
  // for every input (including the most-negative int32) while skipping the
  // global-object property access on the hot miss path — the hue stays
  // bit-identical.
  return h < 0 ? -h : h;
}

/**
 * The placeholder card for a character without a picture.
 * Note the subtitle: a woman of Men reads "Woman" — kindOf does that.
 */
// portraitSVG is pure in its input — the same slug re-renders a
// byte-identical card on every repeat request. Memoize the finished SVG:
// a repeat portrait for an imageless fighter pays one Map lookup instead
// of re-escaping, re-scoring and re-templating the whole card on the hot
// serving path.
//
// The cache keys on the slug alone: portraits are served per slug and
// name/species/faction are roster properties of that slug, so one slug
// always renders the same card. A composite key would pay four
// string concatenations — a fresh allocation before the Map lookup on
// every hit — for no extra discrimination power.
const SVG_CACHE = new Map<string, string>();
// L1 last-used mirror of SVG_CACHE: the arena repeats portrait requests for a
// small set of slugs, and every repeat currently pays the Map's string-hash
// dispatch. The (key, svg) pair keeps the hottest repeat at two identity
// compares — the very same stored string, so the served card is unchanged. A
// key mismatch (a different slug, or the first call) falls through to the
// Map, which on every probe refreshes the pair, so the mirror and the cache
// never disagree.
let l1SvgKey = "";
let l1Svg: string | undefined;
// kindOf's mapping is a pure function of (slug, species), so no memo is kept
// here: the SVG_CACHE hit at the top of portraitSVG returns before kindOf is
// ever reached again for a slug, so a per-slug memo could never be read a
// second time — it only ever paid its own costs on every miss.

// The two per-miss allocations the old code made for a portrait cache
// miss: a fresh fallback-palette array for an unmeasured species, and a
// fresh stop-word array on every name scan. Hoisted to module constants,
// so a miss pays no allocation outside the SVG string itself.
// The word-split regex for the initials scan: a regex literal inside
// portraitSVG would build a fresh RegExp object on every card miss; a
// module-scope constant is parsed once at load and every miss reuses the
// same compiled pattern, so the split behaves byte-identically while the
// hot miss path drops the per-miss allocation.
const WORD_SPLIT_RE = /[\s-]+/;
const FALLBACK_PALETTE: [string, string] = ["#222", "#999"];
const STOP_WORDS = ["of", "the"];
// The initials scan probes stop words once per name word on every card miss.
// A Set gives a guaranteed O(1) membership test instead of a linear
// includes() scan over the array; the membership result is identical, so
// the initials — and therefore the rendered card — stay byte-for-byte the
// same, only the probe itself gets cheaper on the hot portrait path.
const STOP_WORD_SET = new Set(STOP_WORDS);

export function portraitSVG(c: { slug: string; name: string; species: string; faction: string }): string {
  const key = c.slug;
  // L1 hit: a repeat request for the same slug is two identity compares
  // before the Map probe — the returned string is the cached object itself,
  // so the card is byte-identical.
  if (key === l1SvgKey) {
    const hit = l1Svg;
    if (hit !== undefined) return hit;
  }
  const cached = SVG_CACHE.get(key);
  if (cached !== undefined) {
    l1SvgKey = key;
    l1Svg = cached;
    return cached;
  }
  // Indexed reads instead of array destructuring: destructuring a two-element
  // array runs the iterator protocol (an iterator object plus two next() calls)
  // on every card miss, while pal[0]/pal[1] are two plain element loads off the
  // same tuple. The palette and the fallback are the same arrays as before, so
  // dark and light — and therefore the rendered card — are byte-identical.
  const palette = SVG_PALETTES[c.species] ?? FALLBACK_PALETTE;
  const dark = palette[0];
  const light = palette[1];
  const hue = hashCode(c.slug) % 36 - 18; // slight per-character variation
  // A word in the name may begin with & < > — the initials are the first
  // character of each word, so a raw & or < can land in the string and
  // break the SVG. Escape it like every other name/faction field.
  // One walk over the split words instead of filter → map → slice → join:
  // the old chain allocated four arrays and two closures on every card miss —
  // the last per-miss array churn left on the portrait hot path. Each surviving
  // word contributes exactly one code unit (w[0]), so the two-initial cap is
  // the same "first two filtered words" slice(0, 2) took, an empty word still
  // contributes nothing (join() rendered undefined as ""), and the joined
  // string is byte-identical before the shared toUpperCase + escape.
  const words = c.name.split(WORD_SPLIT_RE);
  let initialsRaw = "";
  for (let i = 0; i < words.length && initialsRaw.length < 2; i++) {
    const w = words[i];
    if (w.length === 0) continue;
    // The only stop words are "of" (2) and "the" (3) — a word of any other
    // length can never equal one after lowercasing, so gate the probe on the
    // length. The 2/3-letter stop words only ever reach the initials scan in
    // their lowercase spelling ("of", "the"), so the hot case compares raw
    // code units against two constants instead of allocating a lowercased
    // string and hashing it: `of` is 111/102, `the` is 116/104/101. Any
    // other length-2/3 spelling (mixed or upper case, an accented "of"…)
    // falls back to the Set probe against its lowercase form — the original
    // semantics for every such word — while the common lowercase "of"/"the"
    // drop to a few integer compares. The surviving initials and their
    // order are byte-for-byte the same.
    const wl = w.length;
    let stop = false;
    if (wl === 2) {
      stop = w.charCodeAt(0) === 111 && w.charCodeAt(1) === 102; // "of"
      if (!stop) stop = STOP_WORD_SET.has(w.toLowerCase());
    } else if (wl === 3) {
      stop =
        w.charCodeAt(0) === 116 &&
        w.charCodeAt(1) === 104 &&
        w.charCodeAt(2) === 101; // "the"
      if (!stop) stop = STOP_WORD_SET.has(w.toLowerCase());
    }
    if (stop) continue;
    // The initial is one code unit: `w[0]` materialised a one-character string
    // per surviving word on the card-miss path. The integer form is the same
    // character, so the two-initial cap is the same "first two filtered words"
    // slice(0, 2) took and the joined string stays byte-identical.
    initialsRaw += fromCharCode(w.charCodeAt(0));
    if (initialsRaw.length >= 2) break;
  }
  const initials = xmlEscape(initialsRaw.toUpperCase());
  const name = xmlEscape(c.name);
  // No kind memo: the first miss for a slug stores the finished card in
  // SVG_CACHE, so every later request for that slug returns at the top of
  // this function and never reaches here — a per-slug memo of this value
  // could not be hit even once. The old one therefore only cost the miss
  // path a fresh key string, a Map get and a Map set, and left one
  // never-read entry per slug in the Worker's heap. kindOf is deterministic
  // per (slug, species), so the rendered card is byte-identical.
  const kind = kindOf(c.slug, c.species);
  const faction = xmlEscape(c.faction);
  const factionLine = kind + " · " + c.faction;
  const sizes = cardFontSizes(c.name, factionLine);
  // The card's markup is written without the indentation the source carries:
  // whitespace-only text nodes between SVG elements are never rendered, so the
  // indentation was pure payload — retained in the Worker's heap for every
  // cached card, copied on every card miss, and sent over the wire on every
  // portrait response that misses the browser cache. The three <text> runs
  // interpolate their content directly, so nothing inside a text element
  // changes and the rendered card is identical.
  // The remaining newlines sat between elements too, so they were never
  // rendered either: the card is now written on one line, which drops a
  // further ~16 bytes from every placeholder portrait sent over the wire and
  // from every card retained in the router's per-slug cache. Same elements in
  // the same order, same attributes, same text runs — the drawing is identical.
  // The three <text> runs shared two presentation attributes — text-anchor and
  // font-family — repeated verbatim on every run. Both are inheritable SVG
  // presentation properties, so hoisting them onto one wrapping <g> renders
  // the identical card while dropping ~40 bytes from every generated portrait:
  // bytes copied into the router's per-slug card cache on a miss, retained in
  // the Worker's heap, and sent over the wire on every placeholder response
  // that misses the browser cache. Same elements in the same order, same text
  // runs, same attributes on the same effective element — the drawing is
  // byte-for-byte the same picture.
  // Three attributes in the <defs> above restated values SVG already defaults
  // to — x1/y1 on the linearGradient (initial 0%) and offset on each gradient's
  // first <stop> (initial 0). Dropping them renders the identical picture and
  // takes ~38 bytes off every generated card: bytes copied into the router's
  // per-slug card cache on a miss, retained in the Worker's heap, and sent over
  // the wire on every placeholder portrait response that misses the browser
  // cache. Same elements, same order, same effective geometry and colour stops.
  // The two gradient ids are internal to this one document — nothing outside the
// card references them (the card is served standalone, never inlined into a
// page that carries its own defs) — so the longer descriptive "glow" id was
// pure payload: it is written twice per card (the definition and its url(#…)
// reference) and those bytes are copied into the router's per-slug card cache
// on a miss, retained in the Worker's heap, and sent over the wire on every
// placeholder portrait response that misses the browser cache. One-letter ids
// name the same two gradients in the same document, so the drawing is
// byte-for-byte the same picture.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${light}" stop-opacity="0.55"/></linearGradient><radialGradient id="b" cy="0.38"><stop stop-color="${light}" stop-opacity="0.35"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="480" fill="#0d0b08"/><rect width="400" height="480" fill="url(#a)" transform="rotate(${hue} 200 240) scale(1.4)" transform-origin="200 240"/><rect width="400" height="480" fill="url(#b)"/><circle cx="200" cy="210" r="105" fill="none" stroke="${light}" stroke-opacity="0.5" stroke-width="3"/><g text-anchor="middle" font-family="Georgia, serif"><text x="200" y="252" font-size="120" fill="${light}" fill-opacity="0.9">${initials}</text><text x="200" y="392" font-size="${sizes.name}" fill="#f0e6d2">${name}</text><text x="200" y="424" font-size="${sizes.faction}" font-style="italic" fill="${light}" fill-opacity="0.8">${kind} · ${faction}</text></g></svg>`;
  SVG_CACHE.set(key, svg);
  // Refresh the L1 mirror on the store path: the next request for this slug
  // then answers at the identity compares above, before the Map probe.
  l1SvgKey = key;
  l1Svg = svg;
  return svg;
}
