import type { ReadingPart } from "./types.js";

// Assembler: one file per chapter companion under chapters/the-silmarillion/,
// imported here in reading order.
import { chapter as c15 } from "./chapters/the-silmarillion/15-of-the-return-of-the-noldor.js";
import { chapter as c16 } from "./chapters/the-silmarillion/16-of-beleriand-and-its-realms.js";
import { chapter as c17 } from "./chapters/the-silmarillion/17-of-the-noldor-in-beleriand.js";
import { chapter as c18 } from "./chapters/the-silmarillion/18-of-maeglin.js";
import { chapter as c19 } from "./chapters/the-silmarillion/19-of-the-coming-of-men-into-the-west.js";
import { chapter as c20 } from "./chapters/the-silmarillion/20-of-the-ruin-of-beleriand-and-the-fall-of-fingolfin.js";
import { chapter as c21 } from "./chapters/the-silmarillion/21-of-beren-and-luthien.js";
import { chapter as c22 } from "./chapters/the-silmarillion/22-of-the-fifth-battle-nirnaeth-arnoediad.js";
import { chapter as c23 } from "./chapters/the-silmarillion/23-of-turin-turambar.js";
import { chapter as c24 } from "./chapters/the-silmarillion/24-of-the-ruin-of-doriath.js";
import { chapter as c25 } from "./chapters/the-silmarillion/25-of-tuor-and-the-fall-of-gondolin.js";
import { chapter as c26 } from "./chapters/the-silmarillion/26-of-the-voyage-of-earendil-and-the-war-of-wrath.js";
import { chapter as c27 } from "./chapters/the-silmarillion/27-akallabeth.js";
import { chapter as c28 } from "./chapters/the-silmarillion/28-of-the-rings-of-power-and-the-third-age.js";

export const silmarillionSecondHalf: ReadingPart[] = [
    {
      title: "Quenta Silmarillion — the war for the Silmarils",
      lede: "The great tales of the First Age: Beren and Lúthien, Túrin, the fall of Gondolin, and Eärendil — chapters thirteen to twenty-four.",
      chapters: [c15, c16, c17, c18, c19, c20, c21, c22, c23, c24, c25, c26],
    },
    {
      title: "Akallabêth",
      lede: "The rise and fall of Númenor, the great island given to Men — pride, the Sea, and the second fall.",
      chapters: [c27],
    },
    {
      title: "Of the Rings of Power and the Third Age",
      lede: "A short bridge: the making of the Rings, the war of the Last Alliance, and the straight line into The Lord of the Rings.",
      chapters: [c28],
    }
];
