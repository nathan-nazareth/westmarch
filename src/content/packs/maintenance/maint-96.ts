// ─── Place pages: deepen Aelin-uial & Ered Gorgoroth; add Entwash ────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-96",
  title: "Place pages — deepen two thin endings, add Entwash river",
  scope:
    "Deepen the thin endings for Aelin-uial and Ered Gorgoroth with one book-attested detail each; add the missing Entwash river page with full place row, deep ending, region filing, and aliases.",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    [
      "entwash",
      "Entwash",
      "river",
      "l",
      "The great river of Rohan, rising in the springs beneath Methedras in Fangorn Forest, flowing through the Entwash Vale and the marshes of Nindalf (Wetwang) to join the Anduin above Rauros. It marks the eastern boundary of the Eastemnet and the Wold.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // Aelin-uial: currently "The mists still cling to the meres; the enchantment
    // of Doriath holds them in perpetual twilight." (96 chars)
    // Add book-attested detail: the Sirion falls underground here, and the
    // enchantment of Melian's Girdle lay over the Twilight Meres (Silmarillion ch. 14).
    "aelin-uial":
      "The mists still cling to the meres; the enchantment of Doriath holds them in perpetual twilight. " +
      "South of Aelin-uial the land fell suddenly and steeply, and Sirion plunged underground into great tunnels " +
      "that the weight of his falling waters delved, issuing again at the Gates of Sirion — the enchantment of " +
      "Melian's Girdle lay over the Twilight Meres, and they were wrapped in mists where the flood of Sirion was stayed.",

    // Ered Gorgoroth: currently "The Mountains of Terror are silent; Ungoliant's
    // brood has scattered, and the shadows have lifted." (97 chars)
    // Add book-attested detail: Ungoliant fled here after Lammoth, dwelt in
    // Nan Dungortheb, mated with foul spider-creatures and bred horror
    // (Silmarillion ch. 9, 15).
    "ered-gorgoroth":
      "The Mountains of Terror are silent; Ungoliant's brood has scattered, and the shadows have lifted. " +
      "After Lammoth, Ungoliant fled down into Beleriand and dwelt beneath Ered Gorgoroth in Nan Dungortheb, " +
      "the Valley of Dreadful Death, where she mated with foul spider-creatures and bred horror; the thin waters " +
      "spilling from Ered Gorgoroth were defiled, and perilous to drink, filling hearts with shadows of madness and despair.",

    // Entwash: new place, needs full ending
    "entwash":
      "The river still flows from Fangorn's springs to the Anduin; the Rohirrim call it Entwash, the Elves call it Onodló. " +
      "In the War of the Ring the Eastemnet was emptied beyond Entwash, and the marshes of Nindalf where it meets the Great River " +
      "remained a deadly fen. After the King's return the herdsmen came back to the Wold and the Eastemnet, and the river ran clear " +
      "under the peace of the Fourth Age, its banks green again as in the days of Eorl.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    // Entwash is a river of Rohan — file under Rohan & Gondor
    "Rohan & Gondor": ["entwash"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "entwash": ["Onodló", "the Entwash", "Entwash Vale"],
    "aelin-uial": ["Twilight Meres", "Meres of Twilight"],
    "ered-gorgoroth": ["Mountains of Terror", "Ered Gorgoroth"],
  },

  // Empty collections for fields this pack does not touch
  dictionary: [],
  articles: [],
  roster: [],
  characters: {},
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};