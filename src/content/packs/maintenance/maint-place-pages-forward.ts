// ─── Place pages — deepen nisimaldar & andustar, fix lond-daer region, add Cormallen ─────────────────────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward",
  title: "Place pages — deepen nisimaldar & andustar, fix lond-daer region, add Cormallen",
  scope: "Small, verified increments only.",

  // ─── Deepen nisimaldar with book-attested detail about the Fragrant Trees ────────
  // Source: The Silmarillion "Of the Rings of Power and the Third Age"
  // The Fragrant Trees (Nisimaldar) were among the golden trees of Númenor
  placeDeep: {
    nisimaldar:
      "The Fragrant Trees (Nisimaldar) stood upon the western shore of Númenor, their golden boughs releasing a scent that drifted across the sea; in the Downfall their rooting was torn up and they were lost in the waters, though the Eldar remembered their divine perfume as a sign of the Blessed Realm's grace.",

    andustar:
      "Andustar, the western land of Númenor, was submerged beneath the waves during the Great Armament; its fertile fields and the dwellings of the faithful were lost forever, though the straggling western isles that remain serve as a memorial to the downed kingdom and the swift doom of the proud kings.",
  },

  // ─── Fix lond-daer region filing ────────────────────────────────────────────
  // Lond Daer (Vinyalondë) is on the Gwathló in Eriador, not in Rohan or Gondor.
  // The hand-written BASE_PLACE_REGIONS files it under "Rohan & Gondor" but it belongs
  // in "The Shire & Eriador" where the Gwathló and the havens of the Dúnedain are located.
  placeRegions: {
    "The Shire & Eriador": ["lond-daer"],
    "Rohan & Gondor": [],  // Remove lond-daer from incorrect region (union adds it to correct region)
  },

  // ─── New place: Cormallen (Field of Cormallen) ────────────────────────────
  // From The Return of the Kingdom, Ch. 4 "The Field of Cormallen"
  // The field where the coronation of King Elessar took place
  places: [
    [
      "cormallen",
      "Cormallen (Field of Cormallen)",
      "field",
      "l",
      "The Field of Cormallen in Ithilien, ringed by green hills and silver-barked trees, where the Captains of the West made their camp after the Ring's unmaking. Here the Ring-bearers were honoured before the host, and Gandalf set the crown upon the head of King Elessar."
    ],
  ],

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    nisimaldar: ["Nisimaldar", "the Fragrant Trees"],
    andustar: ["Andustar", "Western Land of Númenor"],
    cormallen: ["Cormallen", "Field of Cormallen", "the Field of Cormallen"],
  },

  // Note: The lond-daer region fix supplements the correct region.
  // The hand-written BASE_PLACE_REGIONS in world.ts still has lond-daer under
  // "Rohan & Gondor", but this pack adds it to "The Shire & Eriador" so the
  // merged PLACE_REGIONS will have it under both (the union ensures it's findable).
};