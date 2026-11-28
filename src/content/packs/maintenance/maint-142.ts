// ─── Book tag audit — fix clear over-claims from corrupted maintenance packs ───
// Fixes 3 characters corrupted by maint-69 (wrong "l" tag for Hobbit-only entries)
// and 2 places with spurious "h" tag (not in The Hobbit).
// All text copied from current merged DB / base files in full.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-142",
  title: "Book tag audit — restore Hobbit-only tags for trolls/goblin-king; remove spurious 'h' from Dol Guldur & Grey Havens",
  scope: "Fix 3 character tags (bert, william-huggins, golfimbul) and 2 place tags (dol-guldur, grey-havens) with clear book-tag errors.",

  // ─── Characters: restore correct book tags (base text preserved) ────────────
  // These were corrupted by maint-69 (changed "h" → "l" for Hobbit-only entries)
  characters: {
    "bert": [
      "h",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years."
    ],
    "william-huggins": [
      "h",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."
    ],
    "golfimbul": [
      "h,l",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."
    ],
  },

  // ─── Places: remove spurious 'h' tag (Dol Guldur & Grey Havens not in The Hobbit) ─
  // Dol Guldur: base had "h,l", maint-68 added "s". Remove "h" → "l,s"
  // Grey Havens: base had "h,l,s". Remove "h" → "l,s"
  places: [
    [
      "dol-guldur",
      "Dol Guldur",
      "fortress",
      "l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."
    ],
    [
      "grey-havens",
      "The Grey Havens (Mithlond)",
      "city",
      "l,s",
      "Círdan's harbours at the edge of the world, where the ships leave for Valinor. The last scene of the whole story happens on its quay, and if you don't cry, read it again."
    ],
  ],

  // ─── Deep text for places (copied from maint-121 and maint-40) ───────────────
  placeDeep: {
    "dol-guldur":
      "The hill is bare; the sorcerer's pits are filled, and no shadow dwells there. The forest breathes free for the first time in two thousand years.",
    "grey-havens":
      "They remain the Elves' door out of the world; Círdan the Shipwright abides there still, building ships for the last of his fading people, and the last ship of all will sail from Mithlond."
  },

  // ─── Empty collections for fields this pack does not touch ──────────────────
  placeRegions: {},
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
