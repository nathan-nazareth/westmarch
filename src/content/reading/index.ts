import type { ReadingBook } from "./types.js";

import { hobbit } from "./hobbit.js";
import { lordOfTheRings } from "./lotr.js";
import { silmarillion } from "./silmarillion.js";

export type { ReadingBook, ReadingPart, ReadingChapter } from "./types.js";

export const readingBooks: ReadingBook[] = [hobbit, lordOfTheRings, silmarillion];

export function readingBook(slug: string): ReadingBook | null {
  return readingBooks.find((b) => b.slug === slug) ?? null;
}

/** The index payload: cards for the three books, without the chapter bodies. */
export function readingIndex() {
  return readingBooks.map(({ slug, title, tagline, ready, parts }) => ({
    slug,
    title,
    tagline,
    ready,
    chapters: parts.reduce((n, p) => n + p.chapters.length, 0),
  }));
}
