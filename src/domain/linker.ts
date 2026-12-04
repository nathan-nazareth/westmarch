import { normName } from "./names.js";

export const BOOK_NAMES: Record<string, string> = {
  h: "The Hobbit",
  l: "The Lord of the Rings",
  s: "The Silmarillion",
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

// Compat view for the tools: phrases compared after accent/case/punctuation
// folding, exactly how the arena folds fighter names.
export function normalizePhrase(s: string): string {
  return normName(s);
}

export function isPoisonedPhrase(s: string): boolean {
  return SKIP_AUTO_PHRASES.has(normName(s));
}

export function isLinkablePhrase(phrase: string, kind: "character" | "place"): boolean {
  const clean = phrase.trim();
  if (clean.length < 3) return false;
  // Lowercase aliases are search keywords, not proper prose names.
  if (!/\p{Lu}/u.test(clean)) return false;
  // Epithets like "the First", "the Enemy", "the Smith" cause false links in prose
  // ("the First Age"). Keep "the ..." phrases for places ("the Shire", "the Dark Tower").
  if (kind === "character" && /^the\s+/i.test(clean)) return false;
  if (SKIP_AUTO_PHRASES.has(clean)) return false;
  // Avoid bare 3-letter names unless they are genuine proper names like "Mîm", "Eöl", "Óin".
  if (clean.length === 3 && !/[\u0080-\uffff]/.test(clean) && !["Eor"].includes(clean)) {
    return false;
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
    const variants = [clean];
    if (e.kind === "place" && /^[Tt]he\s+/.test(clean)) {
      const rest = clean.slice(4);
      variants.push(`the ${rest}`, `The ${rest}`);
    }
    for (const v of variants) {
      if (!byPhrase.has(v)) {
        byPhrase.set(v, { slug: e.slug, kind: e.kind, phrase: v });
      }
    }
  }

  // Longest phrases first so "Minas Tirith" wins over "Minas" and "Gandalf the Grey" over "Gandalf".
  const phrases = [...byPhrase.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));

  const pattern = phrases.length
    ? new RegExp(
        `(?<![\\p{L}\\p{N}_])(${phrases.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}_])`,
        "gu",
      )
    : null;

  return function linkify(text: string, selfSlug?: string): string {
    if (!text) return "";

    // Extract explicit [[slug]] or [[slug|label]] markers first.
    const tokens: string[] = [];
    const withTokens = text.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/gi, (_full, rawSlug, rawLabel) => {
      const slug = String(rawSlug).toLowerCase();
      const target = bySlug.get(slug);
      const label = escHtml(rawLabel ? String(rawLabel) : target?.name ?? rawSlug);
      const html =
        target && slug !== selfSlug
          ? `<a href="/guide/${target.kind}/${target.slug}">${label}</a>`
          : label;
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000WL${idx}\u0000`;
    });

    const escaped = escHtml(withTokens);
    const linked = pattern
      ? escaped.replace(pattern, (match) => {
          const hit = byPhrase.get(match);
          if (!hit || hit.slug === selfSlug) return match;
          return `<a href="/guide/${hit.kind}/${hit.slug}">${match}</a>`;
        })
      : escaped;

    return tokens.length
      ? linked.replace(/\u0000WL(\d+)\u0000/g, (_m, i) => tokens[Number(i)] ?? "")
      : linked;
  };
}
