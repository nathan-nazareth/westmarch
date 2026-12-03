import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c14 } from "./chapters/the-lord-of-the-rings/14-many-meetings.js";
import { chapter as c15 } from "./chapters/the-lord-of-the-rings/15-the-council-of-elrond.js";
import { chapter as c16 } from "./chapters/the-lord-of-the-rings/16-the-ring-goes-south.js";
import { chapter as c17 } from "./chapters/the-lord-of-the-rings/17-a-journey-in-the-dark.js";
import { chapter as c18 } from "./chapters/the-lord-of-the-rings/18-the-bridge-of-khazad-dum.js";
import { chapter as c19 } from "./chapters/the-lord-of-the-rings/19-lothlorien.js";
import { chapter as c20 } from "./chapters/the-lord-of-the-rings/20-the-mirror-of-galadriel.js";
import { chapter as c21 } from "./chapters/the-lord-of-the-rings/21-farewell-to-lorien.js";
import { chapter as c22 } from "./chapters/the-lord-of-the-rings/22-the-great-river.js";
import { chapter as c23 } from "./chapters/the-lord-of-the-rings/23-the-breaking-of-the-fellowship.js";

export const bookTwo: ReadingPart[] = [
    {
      title: "Book Two — The Ring Goes South",
      lede: "The Company of the Ring is chosen at Rivendell and sets out: south through the cold, under the mountains, into the golden wood, and to the fall that sends the story down two roads.",
      chapters: [c14, c15, c16, c17, c18, c19, c20, c21, c22, c23],
    }
];
