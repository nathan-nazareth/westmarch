// ─── Verse & chronicles — the book's growing pages ───────────────────────────
// Six Markdown files under data/ that grow as the keeper-of-the-book routines
// run: riddles with hidden answers, the arena's chronicled duels, place
// portraits, the anthology, poems and the almanac. Pure and runtime-agnostic (Bun &
// Node): each server hands readVerseDocs() the data/ directories it can see,
// and the guide renders whatever is there under /guide/verse.
//
// A missing file is not an error — the page simply shows that it is empty and
// waits for the first entry.
//
// The files are read through a DataFs (see src/api/platform.ts): the Bun
// server reads them off disk, the Cloudflare Worker reads the copy bundled
// into its script. Neither the route nor this module knows which.
import type { DataFs } from "../api/platform.js";

export interface VerseDoc {
  slug: string;   // tab key
  title: string;  // tab label
  kicker: string; // one line under the tab
  file: string;   // under data/
}

export const VERSE_DOCS: VerseDoc[] = [
  { slug: "riddles", title: "🔮 Riddles", kicker: "a game of riddles in the dark — test your lore & guess", file: "riddles.md" },
  { slug: "duels", title: "⚔️ Duels", kicker: "the arena's chronicled bouts — written as they occur", file: "duel-of-the-hour.md" },
  { slug: "places", title: "🏰 Places", kicker: "one land, one portrait — book-verified lore", file: "place-chronicles.md" },
  { slug: "anthology", title: "📜 Anthology", kicker: "the curator's chosen chapters", file: "anthology.md" },
  { slug: "poems", title: "🎵 Poems", kicker: "songs and lays kept from the books", file: "poems.md" },
  { slug: "almanac", title: "📅 Almanac", kicker: "deeds the loremasters remember", file: "almanac.md" },
];

/**
 * Read every doc's Markdown body from the data/ directory the platform sees.
 *
 * Line endings are normalised to LF. Git's `core.autocrlf=true` (the Windows
 * default) checks these markdown files out with CRLF endings, and the
 * parsers downstream split on "\n\n" — so without this, riddle answers come
 * out empty and paragraphs run together on a Windows checkout.
 */
export function readVerseDocs(dataFs: DataFs): (VerseDoc & { body: string })[] {
  return VERSE_DOCS.map((d) => ({
    ...d,
    body: (dataFs.readText(d.file) ?? "").replace(/\r\n/g, "\n"),
  }));
}

/** The tab list for the verse page: every document with its entry count and
 *  no bodies. The bodies together weigh three quarters of a megabyte, and the
 *  page only ever shows one document at a time. */
export interface VerseIndexEntry extends VerseDoc {
  entries: number;
}

/** How many entries a document holds. The riddle file numbers its riddles
 *  with "### ", every other file with "## " — the same rule the guide's own
 *  parser follows, so the tab counts and the page agree. */
export function countVerseEntries(slug: string, body: string): number {
  return (body.match(slug === "riddles" ? /^### /gm : /^## /gm) || []).length;
}

/** The documents without their bodies: enough to draw the tabs and count
 *  what is in them. */
export function readVerseIndex(dataFs: DataFs): VerseIndexEntry[] {
  return VERSE_DOCS.map((d) => {
    const body = (dataFs.readText(d.file) ?? "").replace(/\r\n/g, "\n");
    return { ...d, entries: countVerseEntries(d.slug, body) };
  });
}

/** One document, body and all — the page fetches the one it is showing. */
export function readVerseDoc(dataFs: DataFs, slug: string): (VerseDoc & { body: string }) | null {
  const doc = VERSE_DOCS.find((d) => d.slug === slug);
  if (!doc) return null;
  return { ...doc, body: (dataFs.readText(doc.file) ?? "").replace(/\r\n/g, "\n") };
}