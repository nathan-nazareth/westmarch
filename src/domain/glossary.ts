// ─── Glossary of Middle-earth ───────────────────────────────────────────────
// One index of everything a reader might look up: every person (with their
// aliases), every place (with its other names), every word of the books, and
// every article. Pure and runtime-agnostic (Bun & Node) so both servers
// build the same book.
//
// Two jobs:
//   1. buildGlossary() — the flat, sorted index the /guide/glossary page
//      renders (419 entries: 235 people, 79 places, 100 words, 5 articles).
//   2. searchGlossary() — the ranked search behind the header's search box.
//
// The spoiler split holds here: glosses and search text are drawn from the
// safe summaries only (guide_desc, place description, article body). The
// deep endings (guide_deep, place deep) are never indexed, so searching can
// never spoil a page.
import { clampQuery, lev } from "./matcher.js";
import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { kindOf } from "./gender.js";

export type GlossaryKind = "character" | "place" | "word" | "article";

export interface GlossaryEntry {
  kind: GlossaryKind;
  name: string;
  slug: string;
  href: string;      // where the entry links to
  sub: string;       // species · faction · place type · word's language
  aliases: string[]; // other names this thing answers to
  gloss: string;     // one safe line about it
  text: string;      // normalised haystack for full-text search
  books: string;     // "h,l,s,u,c,b,g,t" — raw tags
}

// ── Normalisation ──────────────────────────────────────────────────────────
// Same rule as the linker: strip accents, fold case, collapse punctuation.
export const glossNorm = (s: string): string =>
  (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Words of the search haystack — letters and digits only.
const words = (s: string): string[] =>
  glossNorm(s).replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);

// A short, spoiler-free line: the first sentence, trimmed to a sane length.
export function firstLine(text: string, max = 190): string {
  const flat = (text || "").replace(/\s+/g, " ").trim();
  if (!flat) return "";
  const cut = flat.indexOf(". ");
  const one = cut > 0 ? flat.slice(0, cut + 1) : flat;
  return one.length > max ? one.slice(0, max).replace(/\s+\S*$/, "") + "…" : one;
}

/** The words around a match: the stretch of text that carries it, so a
 *  search result shows why it matched rather than the head of the entry. */
export function snippetAround(text: string, term: string, span = 260): string {
  const flat = (text || "").replace(/\s+/g, " ").trim();
  if (!flat || !term) return firstLine(text, span);
  const i = flat.toLowerCase().indexOf(term.toLowerCase());
  if (i < 0) return firstLine(text, span);
  const start = Math.max(0, i - Math.floor(span / 3));
  const end = Math.min(flat.length, i + term.length + Math.floor(span / 2));
  return (start > 0 ? "…" : "") + flat.slice(start, end).trim() + (end < flat.length ? "…" : "");
}

// ── Row shapes (loose on purpose: the two servers query slightly differently)
export interface CharacterRow {
  slug: string; name: string; aliases?: string; species: string; faction?: string;
  guide_desc?: string; blurb?: string; books?: string;
}
export interface PlaceRow {
  slug: string; name: string; type?: string; region?: string;
  description?: string; deep?: string; books?: string;
}
export interface WordRow {
  word: string; gloss?: string; origin?: string; books?: string; source?: string;
}
export interface ArticleRow {
  slug: string; title: string; kicker?: string; body?: string;
}

export interface GlossaryInput {
  characters: CharacterRow[];
  places: PlaceRow[];
  words: WordRow[];
  articles: ArticleRow[];
}

const splitAliases = (s?: string): string[] =>
  (s || "").split(",").map((a) => a.trim()).filter(Boolean);

// ── Build ──────────────────────────────────────────────────────────────────
export function buildGlossary(input: GlossaryInput): GlossaryEntry[] {
  const out: GlossaryEntry[] = [];

  for (const c of input.characters) {
    const aliases = splitAliases(c.aliases);
    const gloss = firstLine(c.guide_desc || c.blurb || "");
    const kind = kindOf(c.slug, c.species);
    const sub = [kind, c.faction].filter(Boolean).join(" · ");
    out.push({
      kind: "character",
      name: c.name,
      slug: c.slug,
      href: `/guide/character/${c.slug}`,
      sub,
      aliases,
      gloss,
      text: glossNorm([c.name, ...aliases, sub, gloss].join(" ")),
      books: c.books || "",
    });
  }

  for (const p of input.places) {
    const aliases = (PLACE_LINK_ALIASES[p.slug] || []).filter((a) => a !== p.name);
    const gloss = firstLine(p.description || "");
    const sub = [p.type, p.region].filter(Boolean).join(" · ");
    out.push({
      kind: "place",
      name: p.name,
      slug: p.slug,
      href: `/guide/place/${p.slug}`,
      sub,
      aliases,
      gloss,
      text: glossNorm([p.name, ...aliases, sub, gloss].join(" ")),
      books: p.books || "",
    });
  }

  for (const w of input.words) {
    const gloss = firstLine(w.gloss || "");
    const sub = w.origin || "";
    out.push({
      kind: "word",
      name: w.word,
      slug: "dictionary",
      href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
      sub,
      aliases: [],
      gloss,
      text: glossNorm([w.word, sub, w.gloss || ""].join(" ")),
      books: w.books || "",
    });
  }

  for (const a of input.articles) {
    const gloss = firstLine(a.body || "");
    const sub = a.kicker || "";
    out.push({
      kind: "article",
      name: a.title,
      slug: a.slug,
      href: `/guide/article/${a.slug}`,
      sub,
      aliases: [],
      gloss,
      text: glossNorm([a.title, sub, a.body || ""].join(" ")),
      books: "",
    });
  }

  // A–Z by the name a reader would look under, accents folded.
  out.sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
  return out;
}

// ── Search ─────────────────────────────────────────────────────────────────
export interface GlossaryHit {
  kind: GlossaryKind;
  name: string;
  slug: string;
  href: string;
  sub: string;
  aliases: string[];
  gloss: string;
  books: string;
  score: number;
  via: string; // why it matched: "name", "alias", "text"
}

// Score one entry against a normalised query. Exact name beats alias beats
// text; a name that merely contains the query still beats a passing mention
// in a gloss.
const cleanRe = /[^a-z0-9]+/g;
const clean = (s: string) => s.replace(cleanRe, "");

// The search hot path runs scoreEntry over every glossary entry on every
// /api/guide/search, so the two normalisation passes on the entry name cost
// one NFD normalise + one clean regex per entry per query (~838 passes for
// a 419-entry book). Memoise the cleaned, normalised name ONCE on the entry
// object: the value is a pure function of e.name (the entries are built a
// single time and never mutated), so every later search re-reads one stored
// string instead of re-paying both passes — every score and verdict stays
// bit-identical.
const CLEAN_NAME = "_cleanName" as unknown as keyof GlossaryEntry;
function cleanNameOf(e: GlossaryEntry): string {
  const memo = e[CLEAN_NAME];
  if (typeof memo === "string") return memo;
  const value = clean(glossNorm(e.name));
  (e as unknown as Record<string, unknown>)[CLEAN_NAME] = value;
  return value;
}

function scoreEntry(e: GlossaryEntry, q: string, qWords: string[]): { score: number; via: string } {
  const qc = clean(q);
  const nameN = glossNorm(e.name);
  const nameC = cleanNameOf(e);
  let best = 0;
  let via = "";

  if (nameC === qc && qc) { best = 100; via = "name"; }
  else if (nameC.startsWith(qc) && qc) { best = 88; via = "name"; }
  else if (qWords.length > 1 && qWords.every((w) => nameN.includes(w))) { best = 84; via = "name"; }
  else if (nameC.includes(qc) && qc) { best = 76; via = "name"; }
  else if (qc.length >= 4) {
    // A typo still finds the name: "lazgul" → "nazgul".
    const sim = 1 - lev(qc, nameC) / Math.max(qc.length, nameC.length);
    if (sim >= 0.62) { best = Math.round(sim * 58); via = "name"; }
  }

  for (const a of e.aliases) {
    const aN = glossNorm(a);
    const aC = clean(aN);
    let s = 0;
    if (aC === qc && qc) s = 96;
    else if (aC.startsWith(qc) && qc) s = 82;
    else if (aC.includes(qc) && qc) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, aC) / Math.max(qc.length, aC.length);
      if (sim >= 0.6) s = Math.round(sim * 55);
    }
    if (s > best) { best = s; via = "alias"; }
  }

  // Full text: a mention inside the gloss or the sub-label.
  if (qWords.length && e.text) {
    const hits = qWords.filter((w) => w.length >= 3 && e.text.includes(w)).length;
    if (hits === qWords.length && qWords.length > 1) {
      if (best < 55) { best = 55; via = "text"; }
    } else if (hits > 0 && qWords.length === 1) {
      if (best < 45) { best = 45; via = "text"; }
    }
  }

  return { score: best, via };
}

/** Rank the glossary against a reader's query. */
export function searchGlossary(entries: GlossaryEntry[], rawQuery: string, limit = 12): GlossaryHit[] {
  // The query is cut before it is normalised: /api/guide/search is open to
  // anyone and every entry below scores the whole query against a name.
  const q = glossNorm(clampQuery(String(rawQuery ?? "")));
  if (!q) return [];
  const qWords = words(q).filter((w) => w.length >= 2);
  const hits: GlossaryHit[] = [];
  for (const e of entries) {
    const { score, via } = scoreEntry(e, q, qWords);
    if (score <= 0) continue;
    hits.push({
      kind: e.kind, name: e.name, slug: e.slug, href: e.href, sub: e.sub,
      aliases: e.aliases, gloss: e.gloss, books: e.books, score, via,
    });
  }
  // Rank: score first, then shorter names first (the closer match reads better),
  // then people before places before words before articles.
  const kindOrder: Record<GlossaryKind, number> = { character: 0, place: 1, word: 2, article: 3 };
  hits.sort((a, b) =>
    b.score - a.score ||
    a.name.length - b.name.length ||
    kindOrder[a.kind] - kindOrder[b.kind]);
  return hits.slice(0, limit);
}
