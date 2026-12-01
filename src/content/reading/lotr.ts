import type { ReadingBook, ReadingPart } from "./types.js";

export const lordOfTheRings: ReadingBook = {
  slug: "the-lord-of-the-rings",
  title: "The Lord of the Rings",
  tagline: "One ring, six books, and the long road from the Shire to the Fire.",
  ready: true,
  parts: [] as ReadingPart[],
};
