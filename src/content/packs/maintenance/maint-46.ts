// Maintenance pack 46 — Small corpus corrections for Forlong, Leaflock, Mauhúr, Hamfast Gamgee
// Four verified, tiny gains checked against .tmp-books/*.txt only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-46",
  title: "Small corpus corrections: Forlong spear/axe mixup; Leaflock tag/text; Mauhúr killed/driven off; Hamfast end untold",
  scope:
    "Four minor book-attested corrections: Forlong bore a spear while his men had axes; Leaflock's safe summary tightened to the books' sleepy tree-ish description; Mauhúr's fate reduced to 'killed or driven off' per the books; Hamfast's end left untold per the books with Sam's mayoralty kept precise.",

  characters: {
    "forlong": ["l",
      "The fat lord of Lossarnach, old and grey-bearded, mail-clad and black-helmed, bearing a long heavy spear; it was his men who marched behind with great battle-axes.",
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