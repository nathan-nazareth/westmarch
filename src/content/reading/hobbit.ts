import type { ReadingBook } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-hobbit/,
// imported here in reading order.
import { chapter as c01 } from "./chapters/the-hobbit/01-an-unexpected-party.js";
import { chapter as c02 } from "./chapters/the-hobbit/02-roast-mutton.js";
import { chapter as c03 } from "./chapters/the-hobbit/03-a-short-rest.js";
import { chapter as c04 } from "./chapters/the-hobbit/04-over-hill-and-under-hill.js";
import { chapter as c05 } from "./chapters/the-hobbit/05-riddles-in-the-dark.js";
import { chapter as c06 } from "./chapters/the-hobbit/06-out-of-the-frying-pan-into-the-fire.js";
import { chapter as c07 } from "./chapters/the-hobbit/07-queer-lodgings.js";
import { chapter as c08 } from "./chapters/the-hobbit/08-flies-and-spiders.js";
import { chapter as c09 } from "./chapters/the-hobbit/09-barrels-out-of-bond.js";
import { chapter as c10 } from "./chapters/the-hobbit/10-a-warm-welcome.js";
import { chapter as c11 } from "./chapters/the-hobbit/11-on-the-doorstep.js";
import { chapter as c12 } from "./chapters/the-hobbit/12-inside-information.js";
import { chapter as c13 } from "./chapters/the-hobbit/13-not-at-home.js";
import { chapter as c14 } from "./chapters/the-hobbit/14-fire-and-water.js";
import { chapter as c15 } from "./chapters/the-hobbit/15-the-gathering-of-the-clouds.js";
import { chapter as c16 } from "./chapters/the-hobbit/16-a-thief-in-the-night.js";
import { chapter as c17 } from "./chapters/the-hobbit/17-the-clouds-burst.js";
import { chapter as c18 } from "./chapters/the-hobbit/18-the-return-journey.js";
import { chapter as c19 } from "./chapters/the-hobbit/19-the-last-stage.js";

export const hobbit: ReadingBook = {
  slug: "the-hobbit",
  title: "The Hobbit",
  tagline: "Bilbo Baggins, a wizard, thirteen dwarves and one very great dragon.",
  ready: true,
  parts: [
    {
      title: "Chapters",
      chapters: [c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19],
    }
  ],
};
