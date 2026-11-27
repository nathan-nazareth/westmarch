// ─── Place pages: deepen Eldamar & Minhiriath, add Nan Curunír ──────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-10",
  title: "Place pages — deepen Eldamar & Minhiriath endings; add Nan Curunír",
  scope:
    "Deepen two thin spoiler-gated endings with one book-attested detail each; add Nan Curunír (Wizard's Vale) with deep ending, valid region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // eldar: current deep is 101 chars. Add book-attested detail about the
    // palantíri and the light of the Trees in Eldamar (Gandalf, RotK;
    // Silmarillion "Of Eldamar")
    "eldamar":
      "The Elves who remain dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The palantíri were made in Eldamar by the Noldor, and Fëanor himself may have wrought them. " +
      "Beneath the stars of Ever-eve in Eldamar the light endured, and the memory " +
      "of that light was preserved in the Phial of Galadriel.",

    // minhiriath: current deep is 101 chars. Add book-attested detail about
    // the Great Plague and the floods of T.A. 2912 (Appendix B "The Tale of Years")
    "minhiriath":
      "The land is empty still; the plague and the floods did their work long ago, and the grass grows wild. " +
      "In the days of Argeleb II the plague came into Eriador from the South-east, and most of the people of Cardolan perished. " +
      "Great floods of T.A. 2912 devastated Enedwaith and Minhiriath; Tharbad was ruined and deserted.",

    // nan-curunir: new deep ending for the Wizard's Vale
    "nan-curunir":
      "The Wizard's Vale stands open to the south once more; the pits and forges of Saruman are gone, " +
      "the Ents have washed the valley clean, and the Isen runs clear through grass and trees again. " +
      "Once a sheltered, fertile valley fed by many springs among the rain-washed hills, it was turned " +
      "into an industrial hell by Saruman — pits, forges, and dark smoke where wolves and orcs were housed. " +
      "The Ents broke the ring of Isengard, flooded the valley, and tore down the walls; Huorns replanted " +
      "the woods. After the War of the Ring the King's peace returned, and the valley healed green again.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Add nan-curunír to "The Misty Mountains & the North" (it lies at the south
  // end of the Misty Mountains, where the vale opens to the plain)
  placeRegions: {
    "The Misty Mountains & the North": ["nan-curunir"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "nan-curunir": ["Nan Curunír", "Wizard's Vale", "Valley of Saruman", "Wizard's Valley"],
  },

  // ─── New place: Nan Curunír (Wizard's Vale) ───────────────────────────────
  places: [
    [
      "nan-curunir",
      "Nan Curunír (Wizard's Vale)",
      "valley",
      "l",
      "A sheltered valley at the southern end of the Misty Mountains, open only to the south, through which the river Isen flows. Once fair and green, fed by many springs, it became Saruman's industrial stronghold — ringed by the walls of Isengard with Orthanc at its centre, filled with pits, forges, and orc-hovels. The Ents destroyed the ring and flooded the valley; it healed green again after the War of the Ring.",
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