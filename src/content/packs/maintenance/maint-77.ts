// ─── Maintenance pack 77 — deepen two thin places; add one missing place ─────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN derndingle (thin, 91 chars) — the Entmoot dingle. Add the
//      book-attested detail that there is "a well of good water... away yonder
//      in the north bank" where Merry and Pippin strolled (The Two Towers,
//      "Treebeard").
//   2. DEEPEN tol-sirion (thin, 95 chars) — add the book-attested detail that
//      Finrod built a mighty watch-tower upon it, Minas Tirith (The
//      Silmarillion, "Of the Noldor in Beleriand").
//   3. ADD MISSING PLACE — ethir-anduin (the mouths/delta of Anduin): the
//      wide delta where Gandalf saw "Ethir Anduin... and myriads of sea-birds
//      whirling like a white dust in the sun" (The Fellowship of the Ring,
//      "The Breaking of the Fellowship"), and the fishers of the Ethir who
//      rode to Minas Tirith (The Return of the King). Region: Rohan & Gondor.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-77",
  title: "Deepen Derndingle and Tol Sirion; add Ethir Anduin",
  scope:
    "Deepen two thin place endings with one book-attested detail each, and add the missing place Ethir Anduin with a full ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "derndingle":
      "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still. " +
      "Here Merry and Pippin strolled about in the dingle while the Moot debated, " +
      "and there is a well of good water, if you need refreshing, away yonder in the north bank.",

    "tol-sirion":
      "The Isle of Werewolves is clean; Lúthien and Huan threw down the tower, and the grass is green. " +
      "Long before, Finrod built upon it a mighty watch-tower, Minas Tirith, to guard the western pass " +
      "of Sirion; but after Dagor Bragollach Sauron took it by assault and the fair isle became accursed.",

    // ethir-anduin: the ending behind the lamp — the delta, the Sea-birds,
    // the fishers of the Ethir, and the Corsairs who came up to the mouths of
    // Anduin in the War of the Ring.
    "ethir-anduin":
      "The wide mouths and delta of Anduin lie where the Great River spreads into the Bay of Belfalas, " +
      "and myriads of sea-birds whirled like a white dust in the sun when Gandalf saw it from Amon Hen. " +
      "Fishers of the Ethir live on its shores and rode to the aid of Minas Tirith; " +
      "but the Corsairs of Umbar came up the river to the mouths of Anduin in the War of the Ring, " +
      "and the delta is quiet again now that the Corsairs are broken.",
  },

  // ── One missing place: Ethir Anduin, the mouths of Anduin ──
  places: [
    [
      "ethir-anduin",
      "Ethir Anduin",
      "delta",
      "l",
      "The wide mouths and delta of Anduin where the Great River spreads into the Bay of Belfalas; Gandalf saw it from Amon Hen, a glimmering rainbow played upon the fume of Rauros, and myriads of sea-birds whirled like a white dust in the sun. Fishers of the Ethir live on its shores and ships sail from it to Minas Tirith.",
    ],
  ],

  placeRegions: {
    "Rohan & Gondor": ["ethir-anduin"],
  },

  placeAliases: {
    "ethir-anduin": ["the mouths of Anduin", "the delta of Anduin", "the Ethir"],
  },

  dictionary: [],
  articles: [],
  characters: {},
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
