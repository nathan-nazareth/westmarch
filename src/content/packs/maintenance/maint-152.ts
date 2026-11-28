// ─── Scatha & Skinbark corpus-verification improvements ───────────────────────
// Verified against .tmp-books/*.txt (LOTR main text + appendices).
// Changes: tighten guide_desc to match book exactly, add book-attested detail to deep,
//   ensure 3-element GuideRow format [books, safe_summary, deep].

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-152",
  title: "Scatha & Skinbark corpus verification — small fixes",
  scope:
    "Fix guide_desc to match book corpus, correct book-tag precision, add one book-attested concrete detail to deep summary per entry.",

  // ─── Characters ────────────────────────────────────────────────────────────
  characters: {
    "scatha": [
      "l",
      "The great dragon of Ered Mithrin (the Grey Mountains), brought down by Fram of the Éothéod.",
      "Fram slew Scatha the great dragon of Ered Mithrin, and the land had peace from the long-worms afterwards. Thus Fram won great wealth, but was at feud with the Dwarves, who claimed the hoard of Scatha. Fram would not yield them a penny, and sent to them instead the teeth of Scatha made into a necklace, saying: “Jewels such as these you will not match in your treasuries, for they are hard to come by.” Some say that the Dwarves slew Fram for this insult. There was no great love between Éothéod and the Dwarves. Eorl the Young later brought a horn from Scatha's hoard to Rohan: 'This is an heirloom of our house,' said Éowyn. 'It was made by the Dwarves, and came from the hoard of Scatha the Worm. Eorl the Young brought it from the North.'"
    ],
    "skinbark": [
      "l",
      "An Ent who lived on the mountain-slopes west of Isengard and was wounded by Orcs.",
      "Skinbark lived on the mountain-slopes west of Isengard. That is where the worst trouble has been. He was wounded by the Orcs, and many of his folk and his tree-herds have been murdered and destroyed. He has gone up into the high places, among the birches that he loves best, and he will not come down."
    ],
  },

  // ─── Places, canonDuels, loreChecks unchanged ────────────────────────────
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
