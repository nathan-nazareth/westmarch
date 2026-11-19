// ─── Guide auto-linker (runtime-agnostic) ──────────────────────────────────
// Every known name in a description becomes a link to its guide page.
// First occurrence per entity per text, and never a page's own subject.
//
// Matching rules (these keep the book readable):
//   1. Whole-word boundaries only — "Fëanor" must not land inside
//      "Fëanorian", "Huor" inside "Huorns", "Bard" inside "Brandywine".
//   2. Self-exclusion — a page never links to itself.
//   3. A poison-list of generic epithet aliases ("the old", "the fat",
//      "the dark"…) that read as ordinary English and would misfire.

export interface Entity { slug: string; kind: "character" | "place"; phrase: string }

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] as string));
}

// Epithet aliases fine for SEARCH but wrong for LINKING: they collide with
// everyday prose ("the oldest hobbit", "the fate of Men", "the wise"). The
// map is matched against the normalised (NFD-stripped, lowercased) phrase.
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
  // Titles more than one man bore. The linker can give a phrase to only one
  // owner, and it gives it to whichever fighter was registered first — so
  // "Steward of Gondor" landed on Faramir and Denethor II's own page linked
  // to the wrong man, "King under the Mountain" landed on Thorin when it was
  // Dáin or Thrór who held it, and "Blue Wizard" landed on Alatar from
  // Pallando's page. A title that two men held identifies neither of them:
  // these stay plain, and the search still finds both holders by it.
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

const escRe = (p: string) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function makeLinker(entities: Entity[]): (text: string, selfSlug?: string) => string {
  // Longest phrases first so "Elrond Half-elven" beats "Elrond".
  // The map is keyed in lower case and matched case-insensitively: the alias
  // lists are written in lower case ("balrog", "denethor", "butterbur"), while
  // the prose writes those names as the books write them ("Balrog",
  // "Denethor", "Butterbur"). A case-sensitive map left every such name
  // plain text — a cross-reference that never resolved.
  const map = new Map<string, Entity>();
  const register = (phrase: string, e: Entity) => {
    const p = phrase.trim();
    if (p.length < 3) return;
    if (LINK_POISON_NORM.has(normalizePhrase(p))) return;
    const key = p.toLowerCase();
    if (!map.has(key)) map.set(key, e);
    // Text is HTML-escaped before matching, so a phrase with an apostrophe
    // ("Durin's Bane") can only link via its escaped form ("Durin&#39;s Bane").
    const escaped = p.replace(/'/g, "&#39;");
    if (escaped !== p && !map.has(escaped.toLowerCase())) map.set(escaped.toLowerCase(), e);
    // Prose writes "the Shire", "the Anduin" — places named "The …" need the
    // lowercase-initial variant too (the lower-case key covers both).
    if (p.startsWith("The ")) {
      const lower = "the" + p.slice(3);
      if (!map.has(lower)) map.set(lower, e);
    }
  };
  for (const e of entities) register(e.phrase, e);
  const phrases = [...map.keys()].sort((a, b) => b.length - a.length);
  if (!phrases.length) return (t) => escapeHtml(t);
  // \p{L}/\p{N} boundaries (with the u flag) keep links whole-word across
  // accented names like Éowyn as well as plain ASCII.
  const re = new RegExp("(?<![\\p{L}\\p{N}])(" + phrases.map(escRe).join("|") + ")(?![\\p{L}\\p{N}])", "giu");

  return (text: string, selfSlug?: string) => {
    const seen = new Set<string>();
    return escapeHtml(text).replace(re, (m) => {
      const e = map.get(m.toLowerCase());
      if (!e || e.slug === selfSlug || seen.has(e.slug)) return m;
      seen.add(e.slug);
      return `<a href="/guide/${e.kind}/${e.slug}">${m}</a>`;
    });
  };
}

export const BOOK_NAMES: Record<string, string> = {
  h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion",
};
