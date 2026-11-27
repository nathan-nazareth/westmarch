// ─── Place pages: deepen thin endings, fix cuivienen region, add River Harnen ──────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-11",
  title: "Place pages — deepen eldamar & minhiriath endings; fix cuivienen region; add River Harnen",
  scope:
    "Deepen two thin spoiler-gated endings with book-attested details; re-file cuivienen from The Misty Mountains & the North to Harad, Khand & Rhûn (with the Orocarni); add River Harnen with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings: add one book detail each ───────────────────────────────────────
  placeDeep: {
    // eldamar: add book-attested detail — the palantíri came from Eldamar, made by the Noldor,
    // Fëanor possibly wrought them (Gandalf in RotK "The Steward and the Stone");
    // also Frodo's vision of the star of Fëanor in Eldamar (FoTR "The Scouring of the Shire").
    "eldamar":
      "The Elves who remained dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The palantíri came from beyond Westernesse, from Eldamar; the Noldor made them, and Fëanor himself maybe wrought them. " +
      "Beneath the stars of Ever-eve in Eldamar it shone, and the memory of that light endured in the Phial of Galadriel.",

    // minhiriath: add book-attested detail — the great floods of the Third Age devastated Minhiriath,
    // and the plague lessened as it passed northwards; Tharbad was ruined and deserted
    // (LotR Appendices, "The Tale of Years": 1636 Great floods devastate Enedwaith and Minhiriath).
    "minhiriath":
      "The land is empty still; the plague and the floods did their work long ago, and the grass grows wild. " +
      "Great floods devastate Enedwaith and Minhiriath; Tharbad is ruined and deserted, " +
      "and the plague lessened as it passed northwards, leaving only ruins and memories in the silent land.",

    // harnen: book-attested detail — the river formed the southern border of Gondor;
    // Ciryaher crossed it and defeated the Haradrim in SA 1050; the realm extended
    // south to the Harnen and along the coast to Umbar (LotR Appendix A, "Gondor and the Heirs of Anárion").
    "harnen":
      "The River Harnen still marks the old southern boundary; the Haradrim come no more in force " +
      "to challenge Gondor's ancient frontier. In SA 1050 Ciryaher crossed the Harnen and defeated " +
      "the Haradrim, extending Gondor's realm south to the river and along the coast to Umbar. " +
      "The books do not tell a separate later fate for the river; it flows on beneath the empty hills.",
  },

  // ─── Contents-page regions ──────────────────────────────────────────────────────────────────
  // Fix cuivienen: move from The Misty Mountains & the North to Harad, Khand & Rhûn
  // (The Inland Sea of Helcar and Cuiviénen lay far off in the east of Middle-earth,
  // near the Orocarni — Mountains of the East — which are filed under Harad, Khand & Rhûn).
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen"],
    "Rohan & Gondor": ["harnen"]
  },

  // ─── Search/auto-link aliases ──────────────────────────────────────────────────────────────
  placeAliases: {
    "harnen": ["Harnen"]
  },

  // ─── New place: River Harnen ──────────────────────────────────────────────────────────────
  places: [
    [
      "harnen",
      "River Harnen",
      "river",
      "l",
      "The river forming the southern boundary of Gondor in Harondor, where Ciryaher crossed it and defeated the Haradrim in SA 1050; the realm extended south to the River Harnen and thence along the coast to Umbar.",
    ],
  ],

  // Empty collections for fields this pack does not touch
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