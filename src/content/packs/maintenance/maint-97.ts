// ─── Maintenance pack 97 ────────────────────────────────────────────────────
// Book-tag corrections and small text fixes for Anárion and Barahir.
// Verified against corpus (.tmp-books/*.txt) by grep sweep.
//
//   anarion: appears in Silmarillion (Akallabêth, Of the Rings of Power) AND
//   LotR Appendices (Tale of Years, Heirs of Anárion) — tag s → s,l.
//   guide_desc: "The Stewards of Gondor trace their line to him" is incorrect;
//   the Stewards served the kings of his line, they did not descend from him.
//   guide_deep: "the Stewards served in his name" → "the Stewards served the
//   kings of his line".
//
//   barahir: appears in Silmarillion (Narn i Hîn Húrin) AND LotR Appendices
//   (Tale of Years, Ring of Barahir entries) — tag s → s,l.
//   guide_desc: "ten thousand years later" is not attested; the Appendices say
//   the Ring of Barahir was "more than five thousand years old" when Elrond
//   gave it to Aragorn.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-97",
  title: "Book-tag and text fixes for Anárion and Barahir",
  scope:
    "Tag corrections: anarion s→s,l (attested in Silmarillion and LotR appendices); barahir s→s,l (attested in Silmarillion and LotR appendices). Small text fixes: anarion guide_desc corrects Stewards' lineage claim; guide_deep sharpens Stewards' service. barahir guide_desc corrects 'ten thousand years' to 'more than five thousand years' per Appendices.",

  characters: {
    // Anárion — tag correction and Stewards lineage fix
    "anarion": [
      "s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. His line ruled Gondor until the last king; the Stewards then served in their name for nearly a thousand years.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr a stone cast from the tower struck his helm and killed him, SA 3440; his line ruled Gondor until the last king, and the Stewards served the kings of his line for nearly a thousand years."
    ],

    // Barahir — tag correction and Ring age fix
    "barahir": [
      "s,l",
      "Beren's father, who saved an Elven-king's life in battle and received a ring in thanks — the same ring Aragorn wears more than five thousand years later.",
      "When Dorthonion burned, Barahir's outlaw band shrank month by month until only twelve remained — betrayed at last from within, for the traitor Gorlim, tortured with a vision of his dead wife, sold them to Sauron's hunters. The orcs slew Barahir's men at Tarn Aeluin and cut off his hand for the ring; Beren pursued the killers three hundred leagues, recovered it, and lived to make it the heirloom of kings."
    ],
  },

  // Empty collections for fields this pack does not touch.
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