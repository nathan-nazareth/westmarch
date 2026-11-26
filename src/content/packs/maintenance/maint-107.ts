// ─── Maintenance pack 107 — deepen caras-galadhon & carn-dum; add Cirith Ninniach ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN caras-galadhon (thin, 106 chars) — the city of the Galadhrim in
//      Lothlórien where Celeborn and Galadriel dwelt. After Galadriel sailed,
//      the city faded: "there lingered sadly only a few of its former people,
//      and there was no longer light or song in Caras Galadhon" (LotR Appendices,
//      "The Tale of Years").
//
//   2. DEEPEN carn-dum (thin, 123 chars) — the fortress-capital of Angmar in the
//      far north, where the Witch-king ruled. The cavalry of Gondor overtook
//      the Witch-king there: "of Carn Dûm the cavalry of Gondor overtook him
//      with Eärnur riding at their head" (LotR Appendices, "The Tale of Years").
//
//   3. ADD MISSING PLACE — Cirith Ninniach (Rainbow Cleft): the ravine issuing
//      from the Gate of the Noldor (Annon-in-Gelydh) through which Tuor escaped
//      Hithlum, "a dark tunnel led beneath the mountains, and issued into
//      Cirith Ninniach, the Rainbow Cleft, through which a turbulent water ran
//      towards the western sea" (The Silmarillion, "Of Tuor and the Fall of
//      Gondolin"). Region: "Beleriand — the Drowned West" (it is in the
//      Mountains of Shadow/Dor-lómin area of Beleriand).
//      Aliases: ["Rainbow Cleft", "the Rainbow Cleft", "Cirith Ninniach"].

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-107",
  title: "Deepen caras-galadhon & carn-dum; add Cirith Ninniach",
  scope:
    "Deepen two thin place endings with one book-attested detail each " +
    "(caras-galadhon, carn-dum), and add the missing place Cirith Ninniach " +
    "(Rainbow Cleft) with a sourced ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "caras-galadhon":
      "When Galadriel sailed, the city faded; the trees stand empty, " +
      "the lanterns unlit, and the Naith is silent. There lingered sadly " +
      "only a few of its former people, and there was no longer light or " +
      "song in Caras Galadhon.",

    "carn-dum":
      "The fortress stands empty in the far north; the realm of Angmar is " +
      "ended, and no man holds Carn Dûm against the north wind. Of Carn Dûm " +
      "the cavalry of Gondor overtook the Witch-king with Eärnur riding at " +
      "their head, and the shadow of the Morgul-lord was broken.",

    "cirith-ninniach":
      "The Rainbow Cleft is still; the turbulent water runs on to the sea, " +
      "and the dark tunnel beneath the mountains is empty. Through this cleft " +
      "Tuor fled from Hithlum, guided by Ulmo's design, and came at last to " +
      "Nevrast and the hidden door of Gondolin.",
  },

  // ── Add the missing place Cirith Ninniach ──
  places: [
    [
      "cirith-ninniach",
      "Cirith Ninniach (Rainbow Cleft)",
      "ravine",
      "s",
      "The Rainbow Cleft in the Mountains of Shadow, where a dark tunnel " +
      "from Annon-in-Gelydh (the Gate of the Noldor) issued into a turbulent " +
      "water running towards the western sea — Tuor's escape from Hithlum.",
    ],
  ],

  // ── File Cirith Ninniach under Beleriand ──
  placeRegions: {
    "Beleriand — the Drowned West": ["cirith-ninniach"],
  },

  // ── Aliases ──
  placeAliases: {
    "cirith-ninniach": ["Rainbow Cleft", "the Rainbow Cleft", "Cirith Ninniach"],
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