
export const BOOK_NAMES: Record<string, string> = {
  h: "The Hobbit",
  l: "The Lord of the Rings",
  s: "The Silmarillion",
  c: "The Children of Húrin",
  g: "The Fall of Gondolin",
  m: "The History of Middle-earth",
  t: "The Letters of J.R.R. Tolkien",
};

export interface LinkEntity {
  slug: string;
  kind: "character" | "place";
  phrase: string;
}

const HTML_ESC: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

function escHtml(s: string): string {
  return s.replace(/[&<>"]/g, (ch) => HTML_ESC[ch]);
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Generic English words or title epithets that must never auto-link plain prose.
const SKIP_AUTO_PHRASES = new Set([
  "Prime",
  "Elder",
  "Eldest",
  "First",
  "Second",
  "Third",
  "Shadow",
  "Bane",
  "King",
  "Queen",
  "Lord",
  "Lady",
  "Master",
  "Father",
  "Mother",
  "Enemy",
  "Smith",
  "Maker",
  "Weaver",
  "Dancer",
  "Gentle",
  "Ever-young",
  "Old",
  "Tall",
  "Fair",
  "Grey",
  "White",
  "Black",
  "Dark",
  "Great",
  "Tree",
  "Ring",
  "Star",
  "Sun",
  "Moon",
  "Hill",
  "River",
  "Mount",
  "West",
  "East",
  "North",
  "South",
  "Goblins",
  "Orcs",
]);

// The poison list: epithets and titles that must stay plain prose. An epithet
// that fits many people ("the Wise", "eldest") names no one; a title two men
// held ("Steward of Gondor") names neither — the search still finds both.
const LINK_POISON = new Set([
  "the old", "the young", "the youngest", "the tall", "the fat", "the dark",
  "the fair", "the lame", "the star", "the black", "the wise", "the faithful",
  "the mariner", "the spider", "the creature", "the master", "the eye",
  "the brown", "the defiler", "the fell", "the traitor", "the accursed",
  "the golden", "the wrestler", "the huntsman", "the maker", "the weeper",
  "the gentle", "the dancer", "the fearless", "the usurper", "the steadfast",
  "the magnificent", "the burglar", "the bullroarer", "the deathless",
  "the nine", "the wight", "the balrog", "the eldest", "the ancient",
  "the swift", "the enemy", "the crafty", "the elfstone", "the white lady",
  "eldest", "of lórien", "black sword", "faithful", "the dragon",
  "the great dragon", "the wolf", "one hand", "king of rohan",
  // generic role phrases that would misfire outside their own tale:
  "dark lord", "high king", "dead king", "king of dale", "lord of dale",
  "king bard", "king dain", "king helm", "ship king", "bear man", "wild man",
  "stone troll", "great eagle", "lorien", // "Lórien" the Vala vs the wood
  "blue wizard", "guard of the citadel", "king of nargothrond",
  "king of numenor", "king of lorien", "king under the mountain",
  "lord of lothlorien", "lord of the iron hills", "ranger of the north",
  "son of denethor", "son of elendil", "steward of gondor",  "wild wood troll",
  // Thráin aliases shared between Thráin I and Thráin II
  "thrain",
  "thrain son of thror",
  "thrain the wanderer",
  "last king in exile",
]);

export const normalizePhrase = (s: string): string =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// The poison set, normalized once — members may be written with accents.
const LINK_POISON_NORM = new Set([...LINK_POISON].map(normalizePhrase));

/** True when a phrase is on the poison list — an epithet that must stay plain. */
export const isPoisonedPhrase = (phrase: string): boolean =>
  LINK_POISON_NORM.has(normalizePhrase(phrase));

export function isLinkablePhrase(phrase: string, kind: "character" | "place"): boolean {
  const clean = phrase.trim();
  if (clean.length < 3) return false;
  // Character epithets beginning with "the" ("the Enemy", "the Smith") stay
  // linkable: LINK_POISON curates the ones that would misfire in prose, and
  // the books capitalise these epithets freely.
  if (SKIP_AUTO_PHRASES.has(clean)) return false;
  // Avoid bare 3-letter names unless they are genuine proper names like "Mîm", "Eöl", "Óin".
  if (clean.length === 3 && !/[\u0080-\uffff]/.test(clean)) {
    const ok3 = ["Eor", "Ham", "Dis", "Dan"].some((n) => n.toLowerCase() === clean.toLowerCase());
    if (!ok3) {
      return false;
    }
  }
  return true;
}

export function makeLinker(entities: LinkEntity[]): (text: string, selfSlug?: string) => string {
  const bySlug = new Map<string, { slug: string; kind: "character" | "place"; name: string }>();
  const byPhrase = new Map<string, { slug: string; kind: "character" | "place"; phrase: string }>();

  for (const e of entities) {
    if (!e.slug || !e.phrase) continue;
    const clean = e.phrase.trim();
    if (!bySlug.has(e.slug)) {
      bySlug.set(e.slug, { slug: e.slug, kind: e.kind, name: clean });
    }
    if (!isLinkablePhrase(clean, e.kind)) continue;

    // Register exact phrase; for places starting with "The "/"the ", allow both cases of "The".
    // Keys are stored lowercased so an alias the books capitalise still hits
    // ("first dark lord" matches "First dark lord" in prose).
    const variants = [clean];
    if (e.kind === "place" && /^[Tt]he\s+/.test(clean)) {
      const rest = clean.slice(4);
      variants.push(`the ${rest}`, `The ${rest}`);
    }
    for (const v of variants) {
      const key = v.toLowerCase();
      if (!byPhrase.has(key)) {
        byPhrase.set(key, { slug: e.slug, kind: e.kind, phrase: v });
      }
    }
  }

  // Longest phrases first so "Minas Tirith" wins over "Minas" and "Gandalf the Grey" over "Gandalf".
  const phrases = [...byPhrase.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));

  const pattern = phrases.length
    ? new RegExp(
        `(?<![\\p{L}\\p{N}_])(${phrases.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}_])`,
        "giu",
      )
    : null;

  // Per-instance render memo. `render` below is a pure function of its two
  // parameters for the life of this linker instance: its only inputs are the
  // frozen bySlug/byPhrase maps, the shared `pattern` regex (only ever handed
  // to String.replace, which resets lastIndex itself) and the arguments. The
  // guide re-renders the same immutable paragraphs on every request, so each
  // repeat was re-paying the full phrase-alternation regex scan over text the
  // previous request had already linked byte-identically. Key the memo on the
  // exact (text, selfSlug) pair — selfSlug changes the output (a page never
  // links to itself), so it must live in the key. A hit returns the very
  // string built before; delete+set refreshes insertion order so eviction
  // drops cold entries — the same bounded shape the portrait unit cache and
  // the server's content caches use. Exported callers may hand per-request
  // text to the linker, so the cap keeps a burst of distinct inputs from
  // growing the table without bound.
  const LINK_MEMO_MAX = 2048;
  const linkMemo = new Map<string, string>();
  function render(text: string, selfSlug: string | undefined): string {
    if (!text) return "";

    // Extract explicit wiki markers first: [[slug]], [[slug|label]], or a
    // name as written — [[Gandalf the Grey]] — which resolves by the longest
    // known phrase it starts with, keeping the words exactly as written.
    const tokens: string[] = [];
    const withTokens = text.replace(/\[\[([^\]]+)\]\]/gi, (_full, rawTarget) => {
      const written = String(rawTarget);
      const bar = written.indexOf("|");
      const targetPart = (bar >= 0 ? written.slice(0, bar) : written).trim();
      const labelPart = bar >= 0 ? written.slice(bar + 1).trim() : "";
      const slug = targetPart.toLowerCase();
      const bySlugHit = bySlug.get(slug);
      // phrases keys are already lowercase (stored via toLowerCase at build
      // time), so no further toLowerCase allocation is needed. A simple
      // longest-first scan short-circuits on the first hit instead of paying
      // filter + map + two array allocations per wiki marker.
      let phraseHit: { slug: string; kind: "character" | "place"; phrase: string } | undefined;
      if (!bySlugHit) {
        // The longest-first scan is a prefix probe, not a phrase scan: the
        // first key `p` in the longest-first array with slug.startsWith(p) is
        // the longest phrase key that is a prefix of `slug` — and two keys of
        // the same length can never both be prefixes of one string, so the
        // array order picks exactly the longest prefix. Walking the slug's own
        // prefixes from longest to shortest and probing the map therefore
        // returns the identical entry (same key, same object) at O(slug.length)
        // lookups instead of one startsWith per known phrase for every wiki
        // marker on a guide page. An empty slug matches nothing, as before.
        for (let len = slug.length; len > 0; len--) {
          const hit = byPhrase.get(slug.slice(0, len));
          if (hit) { phraseHit = hit; break; }
        }
      }
      const hit = bySlugHit ?? phraseHit;
      const label = escHtml(labelPart || (bySlugHit ? bySlugHit.name : written));
      const html =
        hit && hit.slug !== selfSlug
          ? `<a href="/guide/${hit.kind}/${hit.slug}">${label}</a>`
          : label;
      const idx = tokens.length;
      tokens.push(html);
      return "\u0000WL" + idx + "\u0000";
    });

    const escaped = escHtml(withTokens);
    const linked = pattern
      ? escaped.replace(pattern, (match) => {
          const hit = byPhrase.get(match.toLowerCase());
          if (!hit || hit.slug === selfSlug) return match;
          return `<a href="/guide/${hit.kind}/${hit.slug}">${match}</a>`;
        })
      : escaped;

    return tokens.length
      ? linked.replace(/\u0000WL(\d+)\u0000/g, (_m, i) => tokens[Number(i)] ?? "")
      : linked;
  }

  return function linkify(text: string, selfSlug?: string): string {
    if (!text) return "";
    const key = selfSlug === undefined ? text : text + "\u0000" + selfSlug;
    const hit = linkMemo.get(key);
    if (hit !== undefined) {
      // Refresh recency without allocating: re-inserting the same string
      // object keeps the Map's insertion order tracking use, so the
      // oldest-half eviction below drops the coldest renders first.
      linkMemo.delete(key);
      linkMemo.set(key, hit);
      return hit;
    }
    const out = render(text, selfSlug);
    // Insert before the cap check so the fresh answer always survives the
    // drain below — it is the newest entry, and eviction walks from the front.
    linkMemo.set(key, out);
    if (linkMemo.size > LINK_MEMO_MAX) {
      // One shared iterator for the whole drain: Map iterators track their
      // own position and survive deletion of already-yielded keys, so the
      // eviction pays one iterator allocation instead of a fresh one per
      // removed entry.
      const evict = linkMemo.keys();
      for (let i = 0; i < LINK_MEMO_MAX >> 1; i++) {
        const k = evict.next().value;
        if (k === undefined) break;
        linkMemo.delete(k);
      }
    }
    return out;
  };
}
