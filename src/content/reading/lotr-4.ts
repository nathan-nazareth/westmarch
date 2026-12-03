import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c35 } from "./chapters/the-lord-of-the-rings/35-the-taming-of-smeagol.js";
import { chapter as c36 } from "./chapters/the-lord-of-the-rings/36-the-passage-of-the-marshes.js";
import { chapter as c37 } from "./chapters/the-lord-of-the-rings/37-the-black-gate-is-closed.js";
import { chapter as c38 } from "./chapters/the-lord-of-the-rings/38-of-herbs-and-stewed-rabbit.js";
import { chapter as c39 } from "./chapters/the-lord-of-the-rings/39-the-window-on-the-west.js";
import { chapter as c40 } from "./chapters/the-lord-of-the-rings/40-the-forbidden-pool.js";
import { chapter as c41 } from "./chapters/the-lord-of-the-rings/41-journey-to-the-cross-roads.js";
import { chapter as c42 } from "./chapters/the-lord-of-the-rings/42-the-stairs-of-cirith-ungol.js";
import { chapter as c43 } from "./chapters/the-lord-of-the-rings/43-shelob-s-lair.js";
import { chapter as c44 } from "./chapters/the-lord-of-the-rings/44-the-choices-of-master-samwise.js";

export const bookFour: ReadingPart[] = [
    {
      title: "Book Four — The Journey to Mordor",
      lede: "Frodo and Sam take the story down their own road: across the Dead Marshes, through Ithilien, up the stairs of Cirith Ungol — with Gollum as guide, and the dark closing behind them.",
      chapters: [c35, c36, c37, c38, c39, c40, c41, c42, c43, c44],
    }
];
