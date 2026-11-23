// ─── Maintenance pack 45 — small gains on four thin character pages ────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Every line below was checked against the books corpus (.tmp-books/*.txt)
// before being written. Where the books are silent, the text says so rather
// than inventing.
//
// 1. FORLONG — "with axes" is wrong in the safe summary: Forlong himself bore
//    a long heavy spear; it was his men who carried great battle-axes. Fix the
//    weapon, keep the rest, sharpen the ending with the book line and the
//    Mounds of Mundburg song.
//
// 2. LEAFLOCK — the safe summary reads like fan interpretation ("This is what
//    happens to Ents who give up"). Tighten it to the books: sleepy, tree-ish,
//    standing half-asleep with leafy hair. Keep the deep ending as-is — it's
//    honest that the tale leaves his end among his trees.
//
// 3. MAUHÚR — books only say he "arrived ... attacking the besiegers" and was
//    "killed or driven off". The deep text invents a trap and a ring of
//    horsemen; tighten it to what the books say. Keep the tag at l.
//
// 4. HAMFAST-GAMGEE — the deep text says "lived just long enough to see his
//    son the Mayor". The books say Sam became Mayor at the Free Fair, and
//    Will Whitfoot had seven more years presiding — the Gaffer's own end is
//    untold. Sharpen to that.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-45",
  title: "Small gains on Forlong, Leaflock, Mauhúr, Hamfast Gamgee",
  scope:
    "Four minor book-attested corrections: Forlong bore a spear while his men bore axes; Leaflock's safe summary tightened to the books' sleepy tree-ish Ent; Mauhúr's deep text reduced to what the books say (killed or driven off at Fangorn's eaves); Hamfast's end left untold per the books, with Sam's mayoralty kept precise.",

  characters: {
    "forlong": ["l",
      "The fat lord of Lossarnach, old and grey-bearded, mail-clad and black-helmed, bearing a long heavy spear while his men marched behind with great battle-axes.",
      "He rode in at the city's need and the men shouted 'True heart, true friend! Forlong!' He fell in the sortie to the Pelennor's ruin — 'The axes hewed Forlong as he fought alone and unhorsed' — and the song of the Mounds of Mundburg asks after him by name: 'nor Forlong the old to the flowering vales'."],

    "leaflock": ["l",
      "An Ent grown sleepy and tree-ish, standing half-asleep all through the summer with the deep grass of the meadows round his knees, covered with leafy hair.",
      "Treebeard named him among those who had grown tree-ish: roots down, seasons passing unnoticed. Some such stood up for the last march out of very old habit, and some did not — and which kind Leaflock proved, the tale leaves among his trees."],

    "mauhur": ["l",
      "The orc captain who led a relief force out of Isengard for Uglúk's band at the eaves of Fangorn — none of them enough.",
      "He came for the hobbits with his knife in the dark, but Éomer's Riders rode over the camp and the rescuers went down with the rescued. The sounds died away; 'evidently Mauhúr and his lads had been killed or driven off' — and the Riders returned to their silent vigil."],

    "hamfast-gamgee": ["l",
      "The Gaffer — Sam's father, gardener of Bag End for forty years, and a barstool philosopher of the old school at The Ivy Bush.",
      "He taught Sam the growing of things and the minding of one's own business, and watched Bag End pass from Bilbo to Frodo to ruffians — and get it all back. Sam became Mayor of the Shire; the Gaffer's own end is not told, and his sayings outlasted the war."],
  },

  // Empty collections for the fields this pack does not touch.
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
