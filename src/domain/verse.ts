// ─── Verse & chronicles — the book's growing pages ───────────────────────────
// Five Markdown files under data/ that grow as the keeper-of-the-book routines
// run: riddles with hidden answers, the arena's chronicled duels, place
// portraits, the anthology and the almanac. Pure and runtime-agnostic (Bun &
// Node): each server hands readVerseDocs() the data/ directories it can see,
// and the guide renders whatever is there under /guide/verse.
//
// A missing file is not an error — the page simply shows that it is empty and
// waits for the first entry.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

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
  { slug: "almanac", title: "📅 Almanac", kicker: "deeds the loremasters remember", file: "almanac.md" },
];

/**
 * Read every doc's Markdown body from the first data/ directory that has it.
 *
 * Line endings are normalised to LF. Git's `core.autocrlf=true` (the Windows
 * default) checks these markdown files out with CRLF endings, and the
 * parsers downstream split on "\n\n" — so without this, riddle answers come
 * out empty and paragraphs run together on a Windows checkout.
 */
export function readVerseDocs(dataDirs: string[]): (VerseDoc & { body: string })[] {
  return VERSE_DOCS.map((d) => {
    const p = dataDirs.map((b) => join(b, d.file)).find((x) => existsSync(x));
    return { ...d, body: p ? readFileSync(p, "utf-8").replace(/\r\n/g, "\n") : "" };
  });
}