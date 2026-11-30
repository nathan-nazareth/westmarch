// ── Guide auto-linker (runtime-agnostic) ──────────────────────────────────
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

/**
 * TrieNode for the Trie-based matching algorithm.
 * Each node has children (by character), and if isEnd is true, it stores
 * the entity that ends at this node.
 */
class TrieNode {
  children: Map<string, TrieNode> = new Map();
  entity: Entity | null = null;
  isEnd: boolean = false;
}

/**
 * Build a Trie from entities for efficient matching.
 * The trie stores the exact escaped phrases that will appear in HTML-escaped text.
 */
class EntityTrie {
  root: TrieNode = new TrieNode();
  startChars: Set<string> = new Set(); // Cached start characters for fast skipping

  constructor(entities: Entity[]) {
    for (const e of entities) this.addEntity(e);
  }

  private addEntity(entity: Entity): void {
    const originalPhrase = entity.phrase;
    const escapedPhrase = escapeHtml(originalPhrase);
    const normalizedPhrase = normalizePhrase(originalPhrase);

    if (normalizedPhrase.length < 3) return;
    if (LINK_POISON_NORM.has(normalizedPhrase)) return;

    // We need to add all variants that could appear in the escaped text:
    // 1. The exact escaped phrase (preserves case, apostrophes become ')
    // 2. Lowercase version of escaped phrase (for case-insensitive matching)
    // 3. "The X" variant if phrase starts with "The "
    // 4. Escaped apostrophe variant

    const variants = new Set<string>();

    // Variant 1: exact escaped phrase (what actually appears in text after escaping)
    variants.add(escapedPhrase);

    // Variant 2: lowercase of escaped phrase (for case-insensitive matching)
    variants.add(escapedPhrase.toLowerCase());

    // Variant 3: "The X" -> "the X" variant (lowercase "the")
    if (escapedPhrase.startsWith("The ")) {
      variants.add("the" + escapedPhrase.slice(3));
      variants.add("the" + escapedPhrase.slice(3).toLowerCase());
    }

    // Variant 4: Capitalized first letter variant (for case-insensitive matching
    // when the alias is stored lowercase but prose capitalizes it)
    const capitalized = escapedPhrase[0].toUpperCase() + escapedPhrase.slice(1);
    if (capitalized !== escapedPhrase) {
      variants.add(capitalized);
      variants.add(capitalized.toLowerCase());
    }

    // Variant 4: If original had apostrophe, it's already escaped in variant 1
    // But we also add the normalized (non-escaped) lowercase version as a fallback
    // for cases where the text isn't pre-escaped (though it always is in practice)
    variants.add(normalizedPhrase);

    // Add all variants to the trie
    for (const variant of variants) {
      if (variant.length < 3) continue;
      let node = this.root;
      for (let i = 0; i < variant.length; i++) {
        const char = variant[i];
        if (!node.children.has(char)) {
          node.children.set(char, new TrieNode());
          this.startChars.add(char);
        }
        node = node.children.get(char)!;
      }
      if (!node.isEnd) {
        node.entity = entity;
        node.isEnd = true;
      }
    }
  }

  /** Check if a character can be a word start */
  isStartChar(c: string): boolean {
    return this.startChars.has(c);
  }

  /**
   * The longest phrase in this text that the linker knows, ignoring word
   * boundaries — used to resolve a wiki target like [[King of Rohan]].
   */
  longestMatch(text: string): Entity | null {
    let node = this.root;
    let found: Entity | null = null;
    for (const ch of text) {
      const next = node.children.get(ch);
      if (!next) break;
      node = next;
      if (node.isEnd && node.entity) found = node.entity;
    }
    return found;
  }
}

/**
 * Cached isWordChar function for word boundary detection.
 * A word character is ASCII alphanumeric or any non-ASCII Unicode character.
 * This matches the behavior of [\p{L}\p{N}] but is faster.
 */
function isWordChar(c: string): boolean {
  const code = c.charCodeAt(0);
  // ASCII letters and digits
  if (code >= 48 && code <= 57) return true;   // 0-9
  if (code >= 65 && code <= 90) return true;   // A-Z
  if (code >= 97 && code <= 122) return true;  // a-z
  // Non-ASCII (Unicode letters, marks, numbers, etc.)
  return code > 127;
}

export function makeLinker(entities: Entity[]): (text: string, selfSlug?: string) => string {
  // Build the trie once
  const trie = new EntityTrie(entities);

  // A wiki link may name a page by its slug ([[melkor-prime]]) as well as by
  // its name ([[Varda]]). The first entity for a slug carries the name to
  // show, because the callers list the name before the aliases.
  const bySlug = new Map<string, Entity>();
  for (const e of entities) {
    const key = e.slug.toLowerCase();
    if (!bySlug.has(key)) bySlug.set(key, e);
  }

  return (text: string, selfSlug?: string): string => {
    if (!trie.startChars.size) return escapeHtml(text);

    const escaped = escapeHtml(text);
    const seen = new Set<string>();
    const result: string[] = [];
    let lastMatchEnd = 0;
    const len = escaped.length;

    // Scan through the text for matches
    let i = 0;
    while (i < len) {
      const c = escaped[i];

      // A wiki link: [[Varda]], [[melkor-prime]], or [[melkor-prime|Melkor
      // the Enemy]]. The author named the page directly, so it becomes a
      // link to that page — no brackets left on the page, and the name to
      // show is the one the page carries unless the author wrote one after
      // a pipe.
      if (c === "[" && escaped[i + 1] === "[") {
        const close = escaped.indexOf("]]", i + 2);
        if (close > i + 2) {
          const raw = escaped.slice(i + 2, close);
          const pipe = raw.indexOf("|");
          const target = pipe >= 0 ? raw.slice(0, pipe) : raw;
          const written = pipe >= 0 ? raw.slice(pipe + 1) : "";
          const slugKey = target.toLowerCase();
          const byName = target ? trie.longestMatch(target) : null;
          const bySlugHit = bySlug.get(slugKey);
          const entity = bySlugHit ?? byName;
          if (i > lastMatchEnd) result.push(escaped.slice(lastMatchEnd, i));
          if (entity && entity.slug !== selfSlug) {
            const label = written || (bySlugHit ? entity.phrase : target);
            result.push(`<a href="/guide/${entity.kind}/${entity.slug}">${label}</a>`);
            seen.add(entity.slug);
          } else {
            // Unknown, or the page itself: plain words, but no stray brackets.
            result.push(written || target);
          }
          lastMatchEnd = close + 2;
          i = close + 2;
          continue;
        }
      }

      if (!trie.isStartChar(c)) {
        i++;
        continue;
      }

      // Try to find the longest match starting at this position
      let node = trie.root;
      let matchEnd = -1;
      let matchedEntity: Entity | null = null;

      for (let j = i; j < len; j++) {
        const nextChar = escaped[j];
        if (!node.children.has(nextChar)) break;
        node = node.children.get(nextChar)!;
        if (node.isEnd && node.entity) {
          matchEnd = j;
          matchedEntity = node.entity;
        }
      }

      // Check word boundary after the match
      if (matchEnd >= 0 && matchedEntity) {
        const afterMatch = escaped[matchEnd + 1];
        if (afterMatch !== undefined && isWordChar(afterMatch)) {
          // Not a word boundary - try to find a shorter match
          // (the loop above already found the longest, so we just skip)
        } else {
          // Check word boundary before the match
          const beforeMatch = escaped[i - 1];
          if (beforeMatch !== undefined && isWordChar(beforeMatch)) {
            // Not a word boundary at start
          } else {
            // Valid match - check if overlapping with previous match
            if (i < lastMatchEnd) {
              // Overlaps, skip
            } else {
              // Check self-exclusion and seen
              if (matchedEntity.slug !== selfSlug && !seen.has(matchedEntity.slug)) {
                seen.add(matchedEntity.slug);
                // Add text before this match
                if (i > lastMatchEnd) {
                  result.push(escaped.slice(lastMatchEnd, i));
                }
                // Add the link
                const matchedText = escaped.slice(i, matchEnd + 1);
                result.push(`<a href="/guide/${matchedEntity.kind}/${matchedEntity.slug}">${matchedText}</a>`);
                lastMatchEnd = matchEnd + 1;
                i = matchEnd + 1;
                continue;
              }
            }
          }
        }
      }

      i++;
    }

    // Add remaining text
    if (lastMatchEnd < escaped.length) {
      result.push(escaped.slice(lastMatchEnd));
    }

    return result.join("");
  };
}

export const BOOK_NAMES: Record<string, string> = {
  h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion",
  u: "Unfinished Tales", c: "Children of Húrin", b: "Beren and Lúthien",
  g: "The Fall of Gondolin", t: "The Tolkien Letters",
};