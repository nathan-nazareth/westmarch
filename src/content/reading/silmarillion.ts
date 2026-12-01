import type { ReadingBook } from "./types.js";

import { silmarillionFirstHalf } from "./silmarillion-a.js";
import { silmarillionSecondHalf } from "./silmarillion-b.js";

export const silmarillion: ReadingBook = {
  slug: "the-silmarillion",
  title: "The Silmarillion",
  tagline: "The making of Arda, the rebellion of the Noldor, and the long war for the Silmarils.",
  ready: true,
  parts: [...silmarillionFirstHalf, ...silmarillionSecondHalf],
};
