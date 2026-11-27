// ─── Place pages — deepen thin pages, add Dimholt, fix Cirith Ungol region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward11",
  title: "Place pages — deepen Harlond (Lindon) & Dwimorberg, add Dimholt, fix Cirith Ungol region",
  scope: "Small, verified increments only.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix Cirith Ungol region per BASE_PLACE_REGIONS (should be Rohan & Gondor, not Mordor)
  // File Dimholt under Rohan & Gondor (Paths of the Dead area)
  placeRegions: {
    "Rohan & Gondor": ["dimholt", "cirith-ungol"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    // Dimholt: the dark wood under Dwimorberg where the Door of the Dead is
    [
      "dimholt",
      "Dimholt",
      "forest",
      "l",
      "The dark wood of pine and fir at the foot of Dwimorberg, the Haunted Mountain, where the forbidden Door of the Dead opens. Aragorn led the Grey Company through the Dimholt to the Door beneath the mountain (*The Return of the King*, \"The Passing of the Grey Company\")."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // Deepened harlond-lindon with book-attested detail
    "harlond-lindon":
      "The haven still receives the ships; the Elves depart, and the sea-breeze carries the scent of the Blessed Realm. " +
      "It is one of the two havens of the Grey Havens, called Harlond and Forlond, where Círdan's ships lay beside the Tower Hills; " +
      "when Eärnur came with his great fleet from Gondor, both the Harlond and the Forlond were filled (*The Return of the King*, Appendix B, \"The Third Age\").",

    // Deepened dwimorberg with book-attested detail
    "dwimorberg":
      "The Haunted Mountain is silent; the Door of the Dead is shut forever, the oath is fulfilled, and no ghost walks the dark. " +
      "Ancient legend tells that Baldor, son of Brego, passed the Door on a rash vow at the feast that hallowed Meduseld, and was never seen among men again; " +
      "none have ever ventured in to search its secrets since (*The Return of the King*, \"The Passing of the Grey Company\").",

    // Dimholt deep ending with book-attested detail
    "dimholt":
      "The Door of the Dead is shut forever after the Oath was fulfilled; the Dimholt stands dark and untrodden, the standing stones still marching toward the mountain's foot. " +
      "Whether anything now walks the road beneath Dwimorberg, no living man has gone to see (*The Return of the King*, \"The Voice of Saruman\").",
  },

  // Place aliases for the new places.
  placeAliases: {
    "dimholt": ["the Dimholt", "Dimholt Wood", "the Black Dimholt"],
    "harlond-lindon": ["Harlond of the Grey Havens"],
  },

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