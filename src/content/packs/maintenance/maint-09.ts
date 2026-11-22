// ─── Maintenance pack 09 ────────────────────────────────────────
// Book-tag corrections: Azog and Golfimbul both appear only in LOTR
// appendices, not in The Hobbit text.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-09",
  title: "Fix Azog and Golfimbul books tags from 'h,l' to 'l'",
  scope:
    "Correct two over-claimed book tags: Azog's detailed story is in LOTR Appendices (not The Hobbit); Golfimbul's name is absent from the corpus but the Battle of Greenfields is recorded in the Appendices.",

  characters: {
    "azog": ["l",
      "The great orc of Moria who beheaded Thrór and sparked a war. The Dwarves hunted his whole people down until, at Azanulbizar, young Dáin Ironfoot took his head in front of both armies.",
      "The war of the Dwarves and Orcs lasted six years and emptied the Misty Mountains; when it was done Azog's head was set on a stake with the same purse of coins stuffed in its mouth that he had thrown at Thrór's. His son Bolg waited fifty years to rebuild the northern orcs — and spent them all in one morning at the Five Armies."],
    "golfimbul": ["l",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],
  },

  // No place, dictionary, or lore-check changes this batch.
};
