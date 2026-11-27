// ─── Character book-tag corrections: Amdir, Anárion, Andróg ─────────────────────────────────────
// Verified against .tmp-books/*.txt (Hobbit, LotR, Silmarillion only).
// Amdir (king of Lórien): 0 hits in corpus — from Unfinished Tales only. Tag l → "".
// Anárion (son of Elendil): appears in Silmarillion (Akallabêth, Rings of Power) AND LotR Appendices. Tag s → s,l.
// Andróg (Túrin's outlaw): 0 hits in corpus — from Narn i Hîn Húrin (Unfinished Tales) only. Tag l → "".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-120",
  title: "Book-tag corrections — Amdir, Anárion, Andróg",
  scope:
    "Correct book tags: Amdir and Andróg are not in the three published books (tag → ''). Anárion appears in both Silmarillion and LotR Appendices (tag s → s,l). Guide text unchanged; only tags corrected.",

  characters: {
    // ─── Amdir ───
    // NOT in Hobbit, LotR, or Silmarillion. From Unfinished Tales "History of Galadriel and Celeborn".
    // Current tag "l" is wrong. Corrected to "".
    amdir: [
      "",
      "The king of Lórien before its golden age, who met his end with two-thirds of his army on the plain of Dagorlad fighting Sauron.",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground.",
    ],

    // ─── Anárion ───
    // In Silmarillion (Akallabêth, Of the Rings of Power) AND LotR Appendices (Southern Line, Tale of Years).
    // Current tag "s" misses LotR. Corrected to "s,l".
    anarion: [
      "s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. The Stewards of Gondor trace their line to him.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr a stone cast from the tower struck his helm and killed him, SA 3440; his line ruled Gondor until the last king, and the Stewards served in his name for a thousand years.",
    ],

    // ─── Andróg ───
    // NOT in Hobbit, LotR, or Silmarillion. From Narn i Hîn Húrin (Unfinished Tales).
    // Current tag "l" is wrong. Corrected to "".
    androg: [
      "",
      "A hunter of Túrin's outlaw band, the Gaurwaith. He slew the petty-dwarf Khîm and was cursed for it by Mîm — and met his end by an orc-arrow on Amon Rûdh, as the curse said.",
      "Mîm cursed the bow that slew his son, and Andróg sickened of archery until the huntsman found the bow hateful in his own hand. He led the rear-guard when Amon Rûdh was taken; an orc-arrow found him as the curse foretold, and he died with the fight still in him — of the Gaurwaith to the last.",
    ],
  },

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