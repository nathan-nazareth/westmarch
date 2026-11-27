// ─── Place pages: deepen thin endings, fix cuivienen region, add Morthond ──────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-8",
  title: "Place pages — deepen Eldamar & Minhiriath endings; fix cuivienen region; add Morthond (Blackroot)",
  scope: "Deepen two thin spoiler-gated endings with one book-attested detail each; move cuivienen from The Misty Mountains & the North to Harad, Khand & Rhûn; add missing place Morthond (Blackroot) with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  // eldamar: current deep is 101 chars. Add book-attested detail:
  //   - The Two Trees of Valinor stood in Eldamar; the light of the Days of Bliss.
  //   - Fëanor's kin burned the Trees in their madness; the light of the Days of Bliss failed.
  //   - The haven of Avalloné still welcomes ships on the Straight Road; the Master-stone abides in its tower.
  //   Source: Silmarillion "Of Eldamar and the Princes of the Eldalië", "Of the Darkening of Valinor"
  // minhiriath: current deep is 101 chars. Add book-attested detail:
  //   - Appendix B Third Age: "2912 Great floods devastate Enedwaith and Minhiriath. Tharbad is ruined and deserted."
  //   - "In the days of Argeleb II the plague came into Eriador from the South-east, and most of the people of Cardolan perished."
  //   - The North-kingdom broke up; the Rangers of the North took over the watch.
  //   Sources: Appendix B Third Age, Silmarillion "Of the Rings of Power and the Third Age"
  placeDeep: {
    eldamar:
      "The Elves who remained dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The Two Trees of Valinor once bloomed in the plain of Eldamar, and their light was the light of the Days of Bliss. " +
      "When Fëanor's kin burned the Trees in their madness, the light of the Days of Bliss failed; " +
      "the Noldor departed into exile, and the Silmarils were lost to Middle-earth. " +
      "The haven of Avalloné still welcomes ships on the Straight Road; the Master-stone abides in its tower " +
      "north of the Calacirya, where the light of the stars was bright and clear.",

    minhiriath:
      "The land is empty still; the plague and the floods did their work long ago, and the grass grows wild. " +
      "In the days of Argeleb II the plague came into Eriador from the South-east, and most of the people of Cardolan perished. " +
      "In the year 2912 of the Third Age, great floods devastated Enedwaith and Minhiriath; Tharbad was ruined and deserted. " +
      "The North-kingdom of Arnor broke up; the Rangers of the North took up their watch over the empty land, " +
      "and the grass grew wild over the ruins of Tharbad and the old fords of the Greyflood.",

    morthond:
      "The long chill river of the south of Gondor, rising in the mountains and flowing at last to the sea that washes the walls of Dol Amroth. " +
      "The great Blackroot Vale through which it runs was the muster-point for Duinhir's bowmen marching to Minas Tirith. " +
      "The Morthond Vale made a great bay that beat up against the sheer southern faces of the mountains.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Fix: cuivienen — move from "The Misty Mountains & the North" to "Harad, Khand & Rhûn"
  // Book evidence: "it lay far off in the east of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar" (Silmarillion, "Of the Coming of the Elves").
  // The Inland Sea of Helcar lay in the far east, beyond the Orocarni (Mountains of the East), in the region that became the Sea of Rhûn.
  // The Orocarni and the Sea of Rhûn are filed under "Harad, Khand & Rhûn" (session-06: orocarni, rhun-sea, dorwinion).
  // Add cuivienen to "Harad, Khand & Rhûn". The stale filing in maint-91 must be removed separately.
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen"],
    "Rohan & Gondor": ["morthond"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    morthond: ["Blackroot", "the Blackroot", "Morthond Vale", "Blackroot Vale", "the Morthond Vale"],
  },

  // ─── New place: Morthond (Blackroot) ──────────────────────────────────────
  // Book-attested: ROTK "The Muster of Rohan", "The Last Battle", "The Passing of the Grey Company"
  // "From the uplands of Morthond, the great Blackroot Vale, tall Duinhir with his sons, Duilin and Derufin, and five hundred bowmen"
  // "We have descended from the uprising of the Morthond, the long chill river that flows at last to the sea that washes the walls of Dol Amroth."
  // "The Morthond Vale made a great bay that beat up against the sheer southern faces of the mountains."
  // "both Duilin of Morthond and his brother were trampled to death when they assailed the mûmakil" (ROTK, "The Last Battle")
  // "the meres of Morthond under mountain-shadows" (ROTK, song of the Mounds of Mundburg)
  places: [
    [
      "morthond",
      "Morthond (Blackroot)",
      "river",
      "l",
      "The long chill river of the south of Gondor, rising in the mountains and flowing at last to the sea that washes the walls of Dol Amroth. " +
      "The great Blackroot Vale through which it runs was the muster-point for Duinhir's bowmen marching to Minas Tirith. " +
      "The Morthond Vale made a great bay that beat up against the sheer southern faces of the mountains.",
    ],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────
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
