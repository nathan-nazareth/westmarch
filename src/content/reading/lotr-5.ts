import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-lord-of-the-rings/,
// imported here in reading order.
import { chapter as c45 } from "./chapters/the-lord-of-the-rings/45-minas-tirith.js";
import { chapter as c46 } from "./chapters/the-lord-of-the-rings/46-the-passing-of-the-grey-company.js";
import { chapter as c47 } from "./chapters/the-lord-of-the-rings/47-the-muster-of-rohan.js";
import { chapter as c48 } from "./chapters/the-lord-of-the-rings/48-the-siege-of-gondor.js";
import { chapter as c49 } from "./chapters/the-lord-of-the-rings/49-the-ride-of-the-rohirrim.js";
import { chapter as c50 } from "./chapters/the-lord-of-the-rings/50-the-battle-of-the-pelennor-fields.js";
import { chapter as c51 } from "./chapters/the-lord-of-the-rings/51-the-pyre-of-denethor.js";
import { chapter as c52 } from "./chapters/the-lord-of-the-rings/52-the-houses-of-healing.js";
import { chapter as c53 } from "./chapters/the-lord-of-the-rings/53-the-last-debate.js";
import { chapter as c54 } from "./chapters/the-lord-of-the-rings/54-the-black-gate-opens.js";

export const bookFive: ReadingPart[] = [
    {
      title: "Book Five — The War of the Ring",
      lede: "The story turns to the great war: Gondor besieged, Rohan riding, Denethor burning, and the last march on the Black Gate that buys two hobbits their chance.",
      chapters: [c45, c46, c47, c48, c49, c50, c51, c52, c53, c54],
    }
];
