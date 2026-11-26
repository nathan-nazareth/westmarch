// ─── Place pages: deepen thin endings, add missing Brown Lands ────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages",
  title: "Place pages — deepen endings, add Brown Lands",
  scope: "Deepen Forochel, Tharbad endings with book details; add Brown Lands (Entwives' gardens) with region and aliases.",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    ["brown-lands", "Brown Lands", "region", "l", "Vast desolate wolds between Southern Mirkwood and the Emyn Muil, where the Entwives' gardens once blossomed. Treebeard tells the hobbits: 'Men call them the Brown Lands now.'"],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    "icebay-of-forochel":
      "The ice still grips the bay; the Lossoth dwell on the floes, and Arvedui's crown is lost in the deeps. " +
      "Arvedui Last-king fled here in TA 1975, and the Lossoth — Snowmen of Forochel — gave him food and snow-huts. " +
      "Their chief counselled him to wait, but Arvedui took a ship from Círdan; a great wind drove it onto the ice, " +
      "and the king drowned with the palantíri of Annúminas and Amon Sûl. The Lossoth later brought word of the wreck.",

    "tharbad":
      "The city is marsh and ruin; the bridge is gone, the quays are silt, and the Gwathló flows past unmourned. " +
      "Once the old North Road crossed the Greyflood here at a fortified town. Great floods devastated Enedwaith and Minhiriath, " +
      "and Tharbad was ruined and deserted. Gandalf crossed the Greyflood here, and Aragorn and the Rangers searched " +
      "down the river as far as Tharbad's ruined quays. Boromir lost his horse at the fording of the Greyflood near Tharbad.",

    "brown-lands":
      "Men call them the Brown Lands now, but once they were the gardens of the Entwives. Treebeard tells the hobbits " +
      "how the Entwives crossed the Great River and made gardens that blossomed richly, teaching Men the crafts of " +
      "order and plenty. When the Darkness came in the North, the Entwives' land was blasted; their gardens withered, " +
      "their fields wasted, and only desolate brown wolds remain between Southern Mirkwood and the Emyn Muil. " +
      "Aragorn could not tell what pestilence or war or evil deed of the Enemy so blasted the region.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    "The Misty Mountains & the North": ["brown-lands"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "brown-lands": ["the Brown Lands"],
    "icebay-of-forochel": ["Bay of Forochel", "Cape of Forochel"],
    "tharbad": ["Tharbad town"],
  },
};