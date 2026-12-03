// Reading guides: chapter-by-chapter companions to the three great books.
// Pure canon data — no logic. The router serves it, the guide SPA paints it.
// A chapter's `paras` are the safe summary (3–4 short paragraphs, written
// fresh — never lifted from the corpus). `analysis` is the companion piece:
// what the chapter means (motives, symbols, structure, themes) rather than
// what happens in it. `help` is the optional reading aid for chapters
// readers find hard (Ainulindalë, Valaquenta, Mordor…).

export interface ReadingChapter {
  title: string;
  /** The summary — 3–4 short paragraphs. Empty only in stub books. */
  paras: string[];
  /** The analysis — 2–4 paragraphs on what the chapter means. No retelling. */
  analysis?: string[];
  /** One short paragraph of reading help, for the difficult chapters. */
  help?: string;
}

export interface ReadingPart {
  /** "Book One", "Prologue", "Quenta Silmarillion", "Chapters"… */
  title: string;
  /** One-sentence orientation for the part as a whole. */
  lede?: string;
  chapters: ReadingChapter[];
}

export interface ReadingBook {
  slug: string;
  title: string;
  /** One safe line for the book card on the index page. */
  tagline: string;
  /** False while the chapter summaries are still being written. */
  ready: boolean;
  parts: ReadingPart[];
}
