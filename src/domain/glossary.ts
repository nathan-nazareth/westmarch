import { BOOK_NAMES } from "./linker.js";

export interface GlossaryEntry {
  kind: "character" | "place" | "word" | "article";
  name: string;
  slug: string;
  href: string;
  sub: string;
  aliases: string[];
  gloss: string;
  books: string;
  text: string;
}

export interface GlossarySearchHit {
  kind: GlossaryEntry["kind"];
  name: string;
  slug: string;
  sub: string;
  via: string;
}

export function glossNorm(s: string): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function firstLine(text: string, maxLen = 240): string {
  const clean = String(text ?? "")
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.5 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

export function snippetAround(text: string, term: string, radius = 90): string {
  const clean = String(text ?? "")
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return "";
  const hay = glossNorm(clean);
  const needle = glossNorm(term);
  const pos = needle ? hay.indexOf(needle) : -1;
  if (pos < 0) return firstLine(clean, radius * 2);
  const start = Math.max(0, pos - radius);
  const end = Math.min(clean.length, pos + needle.length + radius);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < clean.length ? "…" : "";
  return prefix + clean.slice(start, end).trim() + suffix;
}

function formatBooks(books: string): string {
  return (books || "")
    .split(",")
    .map((b) => BOOK_NAMES[b.trim()])
    .filter(Boolean)
    .join(", ");
}

export function buildGlossary(input: {
  characters: any[];
  places: any[];
  words: any[];
  articles: any[];
}): GlossaryEntry[] {
  const entries: GlossaryEntry[] = [];

  for (const c of input.characters) {
    const aliases = String(c.aliases || "")
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
    const gloss = firstLine(c.guide_desc || c.blurb || "", 180);
    const sub = [c.species, c.faction].filter(Boolean).join(" · ");
    entries.push({
      kind: "character",
      name: c.name,
      slug: c.slug,
      href: `/guide/character/${encodeURIComponent(c.slug)}`,
      sub,
      aliases,
      gloss,
      books: formatBooks(c.books || ""),
      text: glossNorm([c.name, ...aliases, sub, gloss].join(" ")),
    });
  }

  for (const p of input.places) {
    const gloss = firstLine(p.description || "", 180);
    const sub = [p.type, p.region].filter(Boolean).join(" · ");
    entries.push({
      kind: "place",
      name: p.name,
      slug: p.slug,
      href: `/guide/place/${encodeURIComponent(p.slug)}`,
      sub,
      aliases: [],
      gloss,
      books: formatBooks(p.books || ""),
      text: glossNorm([p.name, sub, gloss, p.deep || ""].join(" ")),
    });
  }

  for (const w of input.words) {
    const gloss = firstLine(w.gloss || "", 180);
    entries.push({
      kind: "word",
      name: w.word,
      slug: w.word,
      href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
      sub: w.origin || "",
      aliases: [],
      gloss,
      books: formatBooks(w.books || ""),
      text: glossNorm([w.word, w.origin || "", w.gloss || ""].join(" ")),
    });
  }

  for (const a of input.articles) {
    const gloss = firstLine(a.body || "", 180);
    entries.push({
      kind: "article",
      name: a.title,
      slug: a.slug,
      href: `/guide/article/${encodeURIComponent(a.slug)}`,
      sub: a.kicker || "Guide article",
      aliases: [],
      gloss,
      books: "",
      text: glossNorm([a.title, a.kicker || "", a.body || ""].join(" ")),
    });
  }

  return entries;
}

export function searchGlossary(
  entries: GlossaryEntry[],
  query: string,
  limit = 14,
): GlossarySearchHit[] {
  const q = glossNorm(query);
  if (!q) return [];

  const ranked: { score: number; hit: GlossarySearchHit }[] = [];

  for (const e of entries) {
    const nameNorm = glossNorm(e.name);
    let score = 0;
    let via = "";

    if (nameNorm === q) {
      score = 100;
    } else if (nameNorm.startsWith(q)) {
      score = 80;
    } else if (nameNorm.includes(q)) {
      score = 60;
    } else {
      let aliasMatch = "";
      for (const a of e.aliases) {
        const an = glossNorm(a);
        if (an === q) {
          score = Math.max(score, 90);
          aliasMatch = a;
        } else if (an.startsWith(q)) {
          score = Math.max(score, 70);
          if (!aliasMatch) aliasMatch = a;
        } else if (an.includes(q)) {
          score = Math.max(score, 50);
          if (!aliasMatch) aliasMatch = a;
        }
      }
      if (aliasMatch) {
        via = aliasMatch;
      } else if (glossNorm(e.gloss).includes(q) || e.text.includes(q)) {
        score = 25;
      }
    }

    if (score > 0) {
      ranked.push({
        score,
        hit: {
          kind: e.kind,
          name: e.name,
          slug: e.slug,
          sub: e.sub,
          via,
        },
      });
    }
  }

  ranked.sort(
    (a, b) =>
      b.score - a.score ||
      a.hit.name.length - b.hit.name.length ||
      a.hit.name.localeCompare(b.hit.name),
  );

  return ranked.slice(0, limit).map((r) => r.hit);
}
