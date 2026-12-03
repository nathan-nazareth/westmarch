import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c01 } from "./chapters/the-lord-of-the-rings/01-concerning-hobbits.js";
import { chapter as c02 } from "./chapters/the-lord-of-the-rings/02-a-long-expected-party.js";
import { chapter as c03 } from "./chapters/the-lord-of-the-rings/03-the-shadow-of-the-past.js";
import { chapter as c04 } from "./chapters/the-lord-of-the-rings/04-three-is-company.js";
import { chapter as c05 } from "./chapters/the-lord-of-the-rings/05-a-short-cut-to-mushrooms.js";
import { chapter as c06 } from "./chapters/the-lord-of-the-rings/06-a-conspiracy-unmasked.js";
import { chapter as c07 } from "./chapters/the-lord-of-the-rings/07-the-old-forest.js";
import { chapter as c08 } from "./chapters/the-lord-of-the-rings/08-in-the-house-of-tom-bombadil.js";
import { chapter as c09 } from "./chapters/the-lord-of-the-rings/09-fog-on-the-barrow-downs.js";
import { chapter as c10 } from "./chapters/the-lord-of-the-rings/10-at-the-sign-of-the-prancing-pony.js";
import { chapter as c11 } from "./chapters/the-lord-of-the-rings/11-strider.js";
import { chapter as c12 } from "./chapters/the-lord-of-the-rings/12-a-knife-in-the-dark.js";
import { chapter as c13 } from "./chapters/the-lord-of-the-rings/13-flight-to-the-ford.js";

export const prologueAndBookOne: ReadingPart[] = [
    {
      title: "Prologue",
      lede: "A short preface about hobbits, the Shire, and how Bilbo's strange adventure began — worth reading slowly once, skimming happily ever after.",
      chapters: [c01],
    },
    {
      title: "Book One — The Ring Sets Out",
      lede: "Frodo inherits the Ring, learns what it is, and flees the Shire with three friends ahead of the Black Riders — through the Old Forest, the Barrow-downs, Bree and the wild weather to Rivendell.",
      chapters: [c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13],
    }
];
