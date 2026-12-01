import type { ReadingBook } from "./types.js";

import { prologueAndBookOne } from "./lotr-1.js";
import { bookTwo } from "./lotr-2.js";
import { bookThree } from "./lotr-3.js";
import { bookFour } from "./lotr-4.js";
import { bookFive } from "./lotr-5.js";
import { bookSix } from "./lotr-6.js";

export const lordOfTheRings: ReadingBook = {
  slug: "the-lord-of-the-rings",
  title: "The Lord of the Rings",
  tagline: "One ring, six books, and the long road from the Shire to the Fire.",
  ready: true,
  parts: [...prologueAndBookOne, ...bookTwo, ...bookThree, ...bookFour, ...bookFive, ...bookSix],
};
