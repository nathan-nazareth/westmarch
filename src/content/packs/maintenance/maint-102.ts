// ─── Maintenance pack 102 — Deepen echoriath & crickhollow, fix cuivienen region, add Sarn Gebir ─────────────────────────────────────
// Verified against corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-102",
  title:
    "Place pages — deepen Echoriath & Crickhollow with book detail; fix cuivienen region; add Sarn Gebir",
  scope:
    "Deepening two thin placeDeep entries, re-filing cuivienen to correct region, and adding Sarn Gebir rapids with full place row, deep ending, region, and aliases.",

  // ─── New place: Sarn Gebir ────────────────────────────────────────────────
  places: [
    [
      "sarn-gebir",
      "Sarn Gebir",
      "rapids",
      "l",
      "The dangerous rapids on the Anduin above Rauros, where the river foams over sharp shelves and stony teeth. The Fellowship was forced to portage here, and Legolas shot a Nazgûl's winged steed from the sky above the rapids.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // Echoriath: add book-attested detail about Maeglin mining ore
    // From Silmarillion: Maeglin sought in the Echoriath and found rich lodes of ore,
    // most prizing the hard iron of Anghabar in the north, whence came the steel
    // that armed the Gondolindrim. Long after, Húrin stood at the cliffs in despair,
    // crying to Turgon, but only wind answered.
    "echoriath":
      "The Encircling Mountains stand unbroken; the valley within is green and silent, and no city remains. " +
      "Maeglin sought in the Echoriath and found rich lodes of ore, most prizing the hard iron of Anghabar in the north, " +
      "whence came the steel that armed the Gondolindrim. Long after, Húrin stood in despair before the silent cliffs, " +
      "crying to Turgon to remember the Fen of Serech, but there was no sound save the wind in the dry grasses.",

    // Crickhollow: add book-attested detail about Merry and Pippin after the War
    // From Return of the King: Merry and Pippin lived there after the War,
    // and there was much coming and going between Buckland and Bag End. Their songs
    // and finery made 'lordly' folk of them in the Shire's eyes.
    "crickhollow":
      "The house stands empty now; Frodo's decoy served its purpose, and the Brandybucks use it for guests. " +
      "After the War, Merry and Pippin dwelt there together for a time, and much coming and going passed between " +
      "Crickhollow and Bag End, their songs and finery making 'lordly' folk of them in the Shire's eyes.",

    // Staddle: currently "The village on Bree-hill endures; the Underhills still
    // dwell there, and the Road runs past the door." (100 chars)
    // Add book-attested detail: the hobbits claim it the oldest settlement,
    // founded before the Brandywine crossing; they dwelt mostly on the gentler
    // south-eastern slopes of Bree-hill.
    "staddle":
      "The village on Bree-hill endures; the Underhills still dwell there, and the Road runs past the door. " +
      "The hobbits of Staddle claim theirs is the oldest settlement of their kind in the world, founded long before " +
      "the Brandywine was crossed; they dwelt mostly on the gentler south-eastern slopes of Bree-hill, a peculiar " +
      "folk at peace with the Big People.",

    // Sarn Gebir: new place, needs full ending
    "sarn-gebir":
      "The rapids still foam over the stony teeth of Sarn Gebir; no boat dares them, and the portage-way on the " +
      "western shore endures. Legolas felled the Nazgûl's winged steed above these rapids with Galadriel's bow. " +
      "After the War the Orcs of Mordor were broken, and light boats may yet journey from Wilderland down to " +
      "Osgiliath again, passing Sarn Gebir in peace.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    // Fix cuivienen: move to Beleriand — the Drowned West (correct location:
    // the bay where the Elves first awoke, in the far West associated with Beleriand's
    // drowned coastline and the Elves' awakening from the early Ages).
    "Beleriand — the Drowned West": ["cuivienen"],
    // Sarn Gebir is on the Anduin between Lothlórien and Rauros — file under
    // The Misty Mountains & the North (which includes the Anduin valley)
    "The Misty Mountains & the North": ["sarn-gebir"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "sarn-gebir": ["Rapids of Sarn Gebir", "Sarn Gebir rapids"],
    "echoriath": ["Encircling Mountains"],
    "crickhollow": [],
    "staddle": [],
  },

  // Empty collections for fields this pack does not touch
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