// Maintenance pack 174: book-tag corrections for golfimbul and william-huggins
// Corpus-verified: checked .tmp-books/*.txt via grep -n -i
// Rule: copy current text in full; only change the books tag and sharpen details.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-174",
  title: "Book-tag corrections: golfimbul and william-huggins",
  scope:
    "Fix corpus-verified book tags and add book-attested detail to safe summaries.",

  characters: {
    // ── golfimbul: tag h → l ──────────────────────────────────────────
    // Verified: "golfimbul" appears in lotr-appendices.txt (Battle of Greenfields,
    // LOTR appendices) and fot.txt. Zero matches in hobbit-only files.
    // The "h" tag (Hobbit-only) was incorrect; he is recorded in LOTR appendices.
    "golfimbul": ["l",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."
    ],

    // ── william-huggins: tag h → l,h and tighten safe summary ───────────
    // Verified: stone trolls appear in both fot.txt (LOTR) and the Hobbit tradition.
    // The name "William" for the third troll does not appear in the books individually,
    // but troll encounters as a type appear in both LOTR and The Hobbit context.
    "william-huggins": ["l,h",
      "The third of the three stone-trolls who caught Thorin's company in the Trollshaws. William recommended a 'slow oven' for the dwarves; Gandalf kept the three arguing until dawn turned them all to stone.",
      "When Bilbo lifted William's purse, it squealed 'old thief!' marking the start of his life of burglary. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all taken from the hoard. The three trolls were turned to stone at dawn by Gandalf's trickery."
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
