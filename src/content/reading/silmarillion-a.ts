import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-silmarillion/,
// imported here in reading order.
import { chapter as c01 } from "./chapters/the-silmarillion/01-ainulindale.js";
import { chapter as c02 } from "./chapters/the-silmarillion/02-valaquenta.js";
import { chapter as c03 } from "./chapters/the-silmarillion/03-of-the-beginning-of-days.js";
import { chapter as c04 } from "./chapters/the-silmarillion/04-of-aule-and-yavanna.js";
import { chapter as c05 } from "./chapters/the-silmarillion/05-of-the-coming-of-the-elves-and-the-captivity-of-melkor.js";
import { chapter as c06 } from "./chapters/the-silmarillion/06-of-thingol-and-melian.js";
import { chapter as c07 } from "./chapters/the-silmarillion/07-of-eldamar-and-the-princes-of-the-eldalie.js";
import { chapter as c08 } from "./chapters/the-silmarillion/08-of-feanor-and-the-unchaining-of-melkor.js";
import { chapter as c09 } from "./chapters/the-silmarillion/09-of-the-silmarils-and-the-unrest-of-the-noldor.js";
import { chapter as c10 } from "./chapters/the-silmarillion/10-of-the-darkening-of-valinor.js";
import { chapter as c11 } from "./chapters/the-silmarillion/11-of-the-flight-of-the-noldor.js";
import { chapter as c12 } from "./chapters/the-silmarillion/12-of-the-sindar.js";
import { chapter as c13 } from "./chapters/the-silmarillion/13-of-the-sun-and-moon-and-the-hiding-of-valinor.js";
import { chapter as c14 } from "./chapters/the-silmarillion/14-of-men.js";

export const silmarillionFirstHalf: ReadingPart[] = [
    {
      title: "Ainulindalë",
      lede: "The creation-story: how Eru Ilúvatar and his holy ones made the world in music.",
      chapters: [c01],
    },
    {
      title: "Valaquenta",
      lede: "A short census of the powers in the world: the Valar, their queens, and the Maiar who serve them — the cast list for the whole book.",
      chapters: [c02],
    },
    {
      title: "Quenta Silmarillion — the coming of the elves",
      lede: "The making of the Silmarils and the rebellion of the Noldor: chapters one to twelve, from the waking of the Elves to the first coming of Men.",
      chapters: [c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13, c14],
    }
];
