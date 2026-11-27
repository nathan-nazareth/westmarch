// ─── Place pages: deepen thin endings, add The Marish ──────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-4",
  title: "Place pages — deepen Cerin Amroth, Aelin-uial & Cuiviénen; add The Marish",
  scope: "Deepen three thin placeDeep entries with one book-attested detail each, and add the missing Shire region The Marish with a full ending, region and aliases. (Cuiviénen's region filing in maint-91 is geographically incorrect but cannot be moved here without a union-merge conflict.)",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    ["the-marish", "The Marish", "region", "l", "The fertile but damp eastern borderland of the Shire along the Brandywine, home of the Fallohides and Farmer Maggot's farm at Bamfurlong; Frodo and his companions fled through it at the start of their journey."],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    "cerin-amroth":
      "The two trees are gone; the hill is green, the elanor and niphredil bloom, but Arwen's vow is memory. " +
      "There Arwen laid herself to rest, and her green grave remains upon the hill until the world is changed.",

    "aelin-uial":
      "The mists still cling to the meres; the enchantment of Doriath holds them in perpetual twilight. " +
      "Beren passed through the Twilight Meres on his desperate flight from Dorthonion, where the pools of Sirion lay wrapped in Doriath's mist.",

    "cuivienen":
      "The bay is dried or changed; the Inland Sea of Helcar is altered, the Elves awoke here long ago, and the stars they first saw still shine. " +
      "It lay far off in the east of Middle-earth, a bay in the Inland Sea of Helcar beneath the Orocarni, where Oromë found the Quendi under starlight.",

    "the-marish":
      "The Marish endures in the Eastfarthing, its dikes and causeways still holding the Brandywine's floods. " +
      "Farmer Maggot's farm at Bamfurlong still stands, and the hobbits of the Marish remember the night Frodo fled through their lanes pursued by Black Riders.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // the-marish files under "The Shire & Eriador"
  placeRegions: {
    "The Shire & Eriador": ["the-marish"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "the-marish": ["the Marish", "Marish", "Eastfarthing Marish"],
    "cuivienen": ["Cuiviénen", "Water of Awakening", "Koivië-néni"],
  },
};