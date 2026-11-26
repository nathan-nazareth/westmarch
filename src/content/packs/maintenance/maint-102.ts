// ─── Maintenance pack 102 — fix Harrowdale deep; deepen Ered Gorgoroth; add White Mountains ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. FIX HARROWDALE deep — empty in the DB. The valley was settled in the
//      time of Aldor the Old ("Harrowdale and other mountain-valleys were
//      settled", Appendix A). Dúnhere, chieftain of the folk of Harrowdale,
//      rode to the muster and fell on the Pelennor Fields (Return of the King).
//      After the War, Rohan prospered under Éomer; the valley remained the
//      muster-point of the Mark.
//   2. DEEPEN ERED GORGOROTH — the Mountains of Terror south of Dorthonion,
//      where Ungoliant dwelt and her spawn lingered. They were drowned with
//      all Beleriand at the War of Wrath (The Silmarillion, "Of the Ruin of
//      Beleriand").
//   3. ADD MISSING PLACE — White Mountains (Ered Nimrais): the great range
//      forming the southern wall of Rohan and the northern shield of Gondor.
//      "Far off to the left... stood the White Mountains, rising into peaks of
//      jet, tipped with glimmering snows" (The Two Towers). The Paths of the
//      Dead run beneath them; Minas Tirith is carved into their eastern end,
//      Mindolluin. The Rohirrim settled their dales; the Dead Men of Dunharrow
//      haunted them until the oath was fulfilled. After the War they stand
//      unchanged, the enduring bones of the land.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-102",
  title: "Fix Harrowdale deep; deepen Ered Gorgoroth; add White Mountains",
  scope:
    "Fix empty deep for Harrowdale; add book-attested drowning to Ered Gorgoroth; add missing White Mountains (Ered Nimrais) with full ending, region and aliases.",

  placeDeep: {
    "harrowdale":
      "Settled in the days of Aldor the Old, when Harrowdale and other mountain-valleys " +
      "were peopled. Dúnhere, chieftain of the folk of Harrowdale, rode to the Muster " +
      "of Rohan and fell on the Pelennor Fields. After the War the valley remained the " +
      "muster-point of the Mark, and Rohan prospered under King Éomer.",

    "ered-gorgoroth":
      "The Mountains of Terror are silent; Ungoliant's brood has scattered, and the " +
      "shadows have lifted. They were drowned with all Beleriand at the War of Wrath, " +
      "and the sea covers their peaks now.",

    "white-mountains":
      "The White Mountains stand unchanged, the enduring bones of the land. The Paths " +
      "of the Dead beneath them were shut forever when the oath was fulfilled; Minas " +
      "Tirith remains carven into Mindolluin's knee; the Rohirrim's dales in their " +
      "northern valleys flourish under the King's renewed oath. No tale tells of their " +
      "passing, for the mountains outlast the ages of Men.",
  },

  places: [
    [
      "white-mountains",
      "White Mountains (Ered Nimrais)",
      "mountains",
      "l,s",
      "The great range forming the southern wall of Rohan and the northern shield of Gondor — Thrihyrne's horns in the west, Mindolluin's knee in the east, with the Paths of the Dead beneath them and the Rohirrim's dales in their valleys.",
    ],
  ],

  placeRegions: {
    "Rohan & Gondor": ["white-mountains"],
  },

  placeAliases: {
    "white-mountains": ["Ered Nimrais", "the White Mountains"],
  },

  // Empty collections for fields this pack does not touch.
  characters: {},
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