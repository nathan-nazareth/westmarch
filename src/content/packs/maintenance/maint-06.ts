// Maintenance pack 06 — character guide corrections: Gimli and Legolas
// Two entries with the unattested "only Dwarf" overclaim fixed.
// The appendices say Legolas took Gimli's son with him and Gimli went by Galadriel's grace.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-06",
  title: "Character guide corrections: Gimli and Legolas",
  scope:
    "Fix the unattested \"only Dwarf ever to come to the Undying Lands\" claim.\n\nAppendices (LOTR Appendix A) record that Legolas took Gimli's son with him\nwhen he sailed West, and Gimli also went by Galadriel's grace out of desire to see\nher beauty again. The books do not say \"the only Dwarf\" nor mention \"three golden hairs\nat his breast\".",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Gimli: fix the "only Dwarf" overclaim. Appendices say Legolas took Gimli's son
    // with him and Gimli also went by Galadriel's grace to see her beauty again.
    // The books do not say "the only Dwarf" or mention "three golden hairs at his breast"
    "gimli": ["l",

      "The Dwarf of the Fellowship — boastful, loyal, and locked in a killing-contest with Legolas at Helm's Deep that turns into the greatest friendship of the age.",
      "After the War he had found a mountain of his own: he was made Lord of the Glittering Caves behind Helm's Deep, and wrought new works there in the friendship of Rohan. When Aragorn died, Gimli sailed over Sea with Legolas out of desire to see again the beauty of Galadriel — by her grace the Dwarf was received into the West."],

    // Legolas: fix the "only Dwarf" overclaim. Appendices say Legolas took Gimli's
    // son with him, not Gimli himself. Legolas sailed himself thereafter.
    "legolas": ["l",

      "The Elf of the Fellowship — prince of Mirkwood, never misses, never sleeps, never stops making polite jabs at Gimli the Dwarf. Their contest at Helm's Deep is the best running joke in the book.",
      "He walked into the Council of Elrond as a messenger and left as one of the Nine Walkers. After the War he brought a company of Elves south to the woods of Ithilien, in the heart of Gondor's lands. After Aragorn's death he built a grey ship and sailed West — and took Gimli's son with him, as the appendices record the great friendship between Elf and Dwarf. Legolas sailed himself thereafter, seeking the Undying Lands with the memory of the War behind him."],
  },
};