import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c55 } from "./chapters/the-lord-of-the-rings/55-the-tower-of-cirith-ungol.js";
import { chapter as c56 } from "./chapters/the-lord-of-the-rings/56-the-land-of-shadow.js";
import { chapter as c57 } from "./chapters/the-lord-of-the-rings/57-mount-doom.js";
import { chapter as c58 } from "./chapters/the-lord-of-the-rings/58-the-field-of-cormallen.js";
import { chapter as c59 } from "./chapters/the-lord-of-the-rings/59-the-steward-and-the-king.js";
import { chapter as c60 } from "./chapters/the-lord-of-the-rings/60-homeward-bound.js";
import { chapter as c61 } from "./chapters/the-lord-of-the-rings/61-the-scouring-of-the-shire.js";
import { chapter as c62 } from "./chapters/the-lord-of-the-rings/62-the-grey-havens.js";

export const bookSix: ReadingPart[] = [
    {
      title: "Book Six — The Return of the King",
      lede: "Sam's rescue, the Mountain, the crowning of the king — and the hardest part of all: coming home, and finding that home needed saving too.",
      chapters: [c55, c56, c57, c58, c59, c60, c61, c62],
    }
];
