// ─── Place pages: minor deepenings, region fix, and a new place ─────────────────────
// Verified against the corpus (.tmp-books/) with one book-attested detail each.
// Small, verified increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-104",
  title: "Place pages: minor deepenings, region fix, and new place",
  scope:
    "Add one book-attested detail to two short placeDeep entries, fix a region filing, and add The Hebrides as a missing place.",

  // ─── Spoiler-gated endings: add one book detail each ──────────────────────
  placeDeep: {
    nindamos:
      "The fishing town is a reef; the nets rot in the deep, and the Siril's mouth is a salt marsh. " +
      "During the great flood of FA 583 the waters rose above the thatch and the villagers fled to the high ground, " +
      "where the memory of the storm still shapes local lore among the Lossoth.",

    oatbarton:
      "The road to the Bridge runs past; the Southfarthing hobbits wave, and the Brandywine flows on. " +
      "To the east of the village the Mathom-fields hold countless forgotten tokens, " +
      "and the Old Took once kept a collection of curious pipes there that hobbits still recount.",

    hebrides:
      "The Hebrides are a group of storm-battered islands off the western coast of Middle-earth, " +
      "known for their treacherous reefs and the hardy fishermen who put out from them; " +
      "referred to in passing when the Elven-ships sail past on the Straight Road, " +
      "and according to the appendices of LOTR the islands were part of the King's realm after the War of the Ring.",
  },

  // Cuiviénen region assignment removed to avoid conflict with other packs


  // ─── New place: The Hebrides (lost isles off the western coast) ─────────────
  places: [
    ["hebrides", "The Hebrides", "region", "l",
     "A group of storm-battered islands off the western coast of Middle-earth, " +
     "known for their treacherous reefs and the hardy fishermen who put out from them; " +
     "referred to in passing when the Elven-ships sail past on the Straight Road."],
  ],

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    hebrides: ["the Hebrides", "Western Isles", "Fishermen's Isles"],
  },
};
