// ─── Maintenance pack 104 — deepen Lindon & Cerin Amroth; add Arossiach ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN lindon (thin, 102 chars) — the Green-elf realm that became
//      Gil-galad's kingdom: "the Noldor named that country Lindon, the land
//      of music... Gil-galad son of Fingon was their king, and with him was
//      Elrond Half-elven... Upon the shores of the Gulf of Lhûn the Elves
//      built their havens, and named them Mithlond... Only to Lindon he did
//      not come, for Gil-galad and Elrond doubted him" (The Silmarillion,
//      "Of the Ruin of Beleriand" and "Of the Rings of Power").
//   2. DEEPEN cerin-amroth (thin, 101 chars) — the heart of Lothlórien:
//      "For this is the heart of the ancient realm as it was long ago, and
//      here is the mound of Amroth... Here ever bloom the winter flowers in
//      the unfading grass: the yellow elanor, and the pale niphredil...
//      Frodo felt that he was in a timeless land that did not fade or change
//      or fall into forgetfulness" (The Lord of the Rings, "The Mirror of
//      Galadriel").
//   3. ADD MISSING PLACE — Arossiach (the Fords of Aros): the strategic ford
//      of the Aros river in the north marches of Beleriand, held by the sons
//      of Fëanor until the Dagor Bragollach: "crossing the Arossiach (which
//      signifies the Fords of Aros) came to the north marches of Beleriand,
//      where dwelt the sons of Fëanor... Through Anach they came, and Dimbar
//      was taken, and all the north marches of Doriath" (The Silmarillion,
//      "Of Beleriand and its Realms", "Of the Ruin of Beleriand").
//      Region: "Beleriand — the Drowned West" (the north marches of Beleriand).
//      Aliases: ["Arossiach", "Fords of Aros", "the Fords of Aros"]

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-104",
  title: "Deepen Lindon & Cerin Amroth; add Arossiach",
  scope:
    "Deepen two thin place endings with one book-attested detail each (lindon, cerin-amroth), and add the missing place Arossiach with a sourced ending, region and aliases.",

  placeDeep: {
    "lindon":
      "The last green shore endures; Gil-galad is gone, Círdan remains, " +
      "and the Havens still send ships West. The Noldor named this land " +
      "Lindon, the land of music; Gil-galad son of Fingon was its king, " +
      "with Elrond Half-elven at his side. Upon the Gulf of Lhûn they built " +
      "Mithlond, the Grey Havens. Only to Lindon did Sauron not come, for " +
      "Gil-galad and Elrond doubted his fair-seeming; and when the Black " +
      "Years came, many Elves fled to Lindon and thence over the Sea never " +
      "to return.",

    "cerin-amroth":
      "The two trees are gone; the hill is green, the elanor and niphredil " +
      "bloom, but Arwen's vow is memory. For this is the heart of the ancient " +
      "realm as it was long ago, and here is the mound of Amroth where in " +
      "happier days his high house was built. Here ever bloom the winter " +
      "flowers in the unfading grass: the yellow elanor, and the pale " +
      "niphredil. Frodo felt that he was in a timeless land that did not " +
      "fade or change or fall into forgetfulness; and when he had passed " +
      "again into the outer world, still he would walk there upon the grass " +
      "among elanor and niphredil in fair Lothlórien.",

    "arossiach":
      "The Fords of Aros are lost; the north marches are overrun, the sons " +
      "of Fëanor scattered, and the road to Himring is a memory. Crossing " +
      "the Arossiach — the Fords of Aros — one came to the north marches " +
      "of Beleriand where dwelt Celegorm and Curufin, the sons of Fëanor. " +
      "Through Anach the enemy came, and Dimbar was taken, and all the north " +
      "marches fell; the Fords were overrun in the Dagor Bragollach and the " +
      "sons of Fëanor fled, their league broken, wandering as leaves before " +
      "the wind beneath the feet of Ered Lindon.",
  },

  places: [
    ["arossiach", "Arossiach (Fords of Aros)", "ford", "s", "The ford of the river Aros in the north marches of Beleriand, where the road from Doriath crossed into the lands of the sons of Fëanor — Celegorm and Curufin held this crossing until the Dagor Bragollach."],
  ],

  placeRegions: {
    "Beleriand — the Drowned West": ["arossiach"],
  },

  placeAliases: {
    "arossiach": ["Fords of Aros", "the Fords of Aros"],
  },
};