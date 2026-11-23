// ─── Maintenance pack 84 — add Parth Galen ──────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increment: add one missing place, checked against the
// corpus (.tmp-books/):
//
//   1. ADD MISSING PLACE — parth-galen: the lawn on the western shore of
//      Nen Hithoel above Rauros where the Fellowship camped its last night,
//      where Aragorn said "Here we will rest tonight", and where the
//      Fellowship was broken and Boromir was slain (The Fellowship of the
//      Ring, "The Breaking of the Fellowship"; Appendices B, "The Tale of
//      Years"). Region: Rohan & Gondor.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-84",
  title: "Add Parth Galen",
  scope: "Add the missing place Parth Galen with a book-attested ending, a valid region and aliases.",

  // ── One missing place: Parth Galen ──
  places: [
    [
      "parth-galen",
      "Parth Galen",
      "hill",
      "l",
      "The fair lawn on the western shore of Nen Hithoel above the Falls of Rauros, where the Fellowship camped its last night and Aragorn said: 'Here we will rest tonight.' It was here that the Fellowship was broken and Boromir was slain.",
    ],
  ],

  placeDeep: {
    "parth-galen":
      "The Fellowship rested there its last night, on the lawn by the shore " +
      "where the boats were drawn up, and Aragorn said: 'Here we will rest " +
      "tonight... a fair place in the summer days of old.' But that same " +
      "night the Fellowship was broken: Boromir tried to take the Ring, " +
      "Orcs came upon them, and a mile away in a glade by the lake Boromir " +
      "was found pierced with black-feathered arrows, his sword broken and " +
      "his horn cloven in two, many Orcs slain about him. Aragorn, Legolas " +
      "and Gimli laid him in a boat with his sword and horn and sent him " +
      "down the Falls of Rauros, then left Parth Galen to follow the Orcs " +
      "who had taken Merry and Pippin.",
  },

  placeRegions: {
    "Rohan & Gondor": ["parth-galen"],
  },

  placeAliases: {
    "parth-galen": ["the lawn of Parth Galen"],
  },

  // Empty collections for fields this pack does not touch.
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
