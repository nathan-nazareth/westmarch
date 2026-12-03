import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c24 } from "./chapters/the-lord-of-the-rings/24-the-departure-of-boromir.js";
import { chapter as c25 } from "./chapters/the-lord-of-the-rings/25-the-riders-of-rohan.js";
import { chapter as c26 } from "./chapters/the-lord-of-the-rings/26-the-uruk-hai.js";
import { chapter as c27 } from "./chapters/the-lord-of-the-rings/27-treebeard.js";
import { chapter as c28 } from "./chapters/the-lord-of-the-rings/28-the-white-rider.js";
import { chapter as c29 } from "./chapters/the-lord-of-the-rings/29-the-king-of-the-golden-hall.js";
import { chapter as c30 } from "./chapters/the-lord-of-the-rings/30-helm-s-deep.js";
import { chapter as c31 } from "./chapters/the-lord-of-the-rings/31-the-road-to-isengard.js";
import { chapter as c32 } from "./chapters/the-lord-of-the-rings/32-flotsam-and-jetsam.js";
import { chapter as c33 } from "./chapters/the-lord-of-the-rings/33-the-voice-of-saruman.js";
import { chapter as c34 } from "./chapters/the-lord-of-the-rings/34-the-palantir.js";

export const bookThree: ReadingPart[] = [
    {
      title: "Book Three — The War of Rohan",
      lede: "Aragorn, Legolas and Gimli chase the orcs across the plains of Rohan into a war: Gandalf returns, the king of Rohan wakes, the Ents go to war, and Saruman's power breaks.",
      chapters: [c24, c25, c26, c27, c28, c29, c30, c31, c32, c33, c34],
    }
];
