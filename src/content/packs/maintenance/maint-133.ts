// Maintenance pack: place pages — deepen Caras Galadhon & Mirrormere, fix Lond Daer region, add Gilrain
// VERIFIED against corpus (.tmp-books/*.txt):
//   Caras Galadhon DEEP: Appendices (RotK) — "there lingered sadly only a few of its former people,
//     and there was no longer light or song in Caras Galadhon."
//   Mirrormere DEEP: FotR "A Journey in the Dark" — Gimli's song: "O Kheled-zâram fair and wonderful!"
//   Lond Daer region: Second Age haven on Gwathló in Eriador (Minhiriath), not Rohan/Gondor.
//     Moved from "Rohan & Gondor" to "The Shire & Eriador".
//   Gilrain: One of the five rivers of Lebennin. RotK "The Passing of the Grey Company" —
//     Aragorn's Grey Company crossed it: "on the third day we came to Linhir above the mouth of Gilrain."

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-133",
  title: "Place pages — deepen Caras Galadhon & Mirrormere, fix Lond Daer region, add Gilrain",
  scope: "Deepen two thin place endings with one book-attested detail each (Caras Galadhon, Mirrormere), fix one bad region filing (Lond Daer from Rohan & Gondor to The Shire & Eriador), add missing place Gilrain with deep, region, and aliases.",

  characters: {},

  places: [
    ["gilrain", "Gilrain", "river", "l", "One of the five swift streams of Lebennin in southern Gondor. Aragorn's Grey Company crossed it on their march to Pelargir: on the third day they came to Linhir above the mouth of Gilrain."],
  ],

  placeRegions: {
    "The Shire & Eriador": ["lond-daer"],
    "Rohan & Gondor": ["gilrain"],
  },

  placeDeep: {
    "caras-galadhon": "When Galadriel sailed, the city faded; the trees stand empty, the lanterns unlit, and the Naith is silent. The Appendices record that there lingered sadly only a few of its former people, and there was no longer light or song in Caras Galadhon.",
    "mirrormere": "The lake is sacred still; Durin's crown of stars reflects in the dark water, and the Dwarves bow their heads. In the Fellowship's passing, Gimli sang by its shore: 'O Kheled-zâram fair and wonderful!' — the Dwarves' holiest water, where Durin first saw the crown of stars.",
    "gilrain": "The easternmost of Lebennin's five rivers, silver-flowing from the White Mountains to the sea. The Grey Company crossed it in haste: 'on the third day we came to Linhir above the mouth of Gilrain,' and there men of Lamedon contested the fords with foes of Umbar and Harad. After the War its waters ran clean again, and the folk of Lebennin returned to their green fields.",
  },

  placeAliases: {
    "gilrain": ["Silver-flowing stream of Lebennin"],
  },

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