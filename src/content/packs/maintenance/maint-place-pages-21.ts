// ─── Place pages: deepen thin endings, add Ethir Anduin ─────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-21",
  title: "Place pages — deepen Brethil & Aelin-uial; add Ethir Anduin",
  scope: "Deepen two placeDeep endings with one book-attested detail each, and add the missing delta place Ethir Anduin with region and aliases.",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    ["ethir-anduin", "Ethir Anduin (Mouths of Anduin)", "delta", "l", "The many mouths of the Anduin where it fans into the Great Sea — a delta of marsh, sand, and islands where fisher-folk dwelt and the corsairs of Umbar raided. The elven-boat bearing Boromir passed these mouths on its final voyage. In the War of the Ring a great corsair fleet drew near, but Aragorn captured it at Pelargir and the Men of the Ethir marched to Minas Tirith's aid."],
  ],

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    "Rohan & Gondor": ["ethir-anduin"],
  },

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    "brethil":
      "The birch-wood of the House of Haleth held the ending of the Children of Húrin — the ravine of Cabed-en-Aras renamed Cabed Naeramarth, the Leap of Dreadful Doom — and then drowned with all the west. " +
      "After the War of the Ring the shade of Brethil faded; the trees grew sparse and the land became quiet, though the name still marks the region where the Halethrim once dwelt.",

    "aelin-uial":
      "The mists still cling to the meres; the enchantment of Doriath holds them in perpetual twilight. " +
      "Beren passed through the Twilight Meres on his desperate flight from Dorthonion, where the pools of Sirion lay wrapped in Doriath's mist. " +
      "After the War of the Ring the enchantment lifted slowly; the mists cleared and the meres became quiet, though their name still lingers on old maps as a place of memory.",

    "ethir-anduin":
      "The many mouths of Anduin spread into the Great Sea as a delta of marsh and sand, where fisher-folk dwelt and the corsairs of Umbar raided. Boromir's boat passed them on its final voyage to the sea. " +
      "In the War of the Ring a great fleet of corsairs drew near the mouths, but Aragorn captured the fleet at Pelargir and the Men of the Ethir marched to Minas Tirith's aid.",
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "brethil": ["Brethil Forest", "Wood of the Halethrim"],
    "aelin-uial": ["Twilight Meres", "Mist-Meres", "Lorien-mere"],
    "ethir-anduin": ["Mouths of Anduin", "Ethir", "Anduin delta", "Mouths of the Anduin"],
  },

  // Other fields empty so the Pack interface is satisfied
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