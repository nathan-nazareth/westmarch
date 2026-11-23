// ─── Maintenance pack 81 — deepen two thin places, add haysend ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN scary — ROTK: the ruffians' rebels "hid... up in the Brockenbores
//      by the hills of Scary" and their goods were found "in the old quarries at
//      Scary" (The Scouring of the Shire).
//   2. DEEPEN hardbottle — Appendices: Lobelia Sackville-Baggins "went to her
//      own people, the Bracegirdles of Hardbottle" after losing Bag End.
//   3. ADD MISSING PLACE — haysend: where the Withywindle flows out of the Old
//      Forest into the Brandywine; the High Hay ran from Brandywine Bridge to
//      Haysend (Fellowship). Region: The Shire & Eriador.
//
// NOTE: ephel-duath is filed under "Rohan & Gondor" by session-05, and regions
// are unioned across packs — moving it to "Mordor" here would cause a "filed
// under two regions" seed failure. That misfiling remains for a pass that can
// also edit session-05.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-81",
  title: "Deepen Scary and Hardbottle; add Haysend",
  scope:
    "Deepen two thin place endings with one book-attested detail each, and add the missing place Haysend with a full ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "scary":
      "The quarry still yields stone; the gate stands, the hills are green, and " +
      "the Eastfarthing is quiet. After the Battle of Bywater, Frodo rode to " +
      "Michel Delving and released the prisoners — among them Fredegar Bolger, " +
      "who had led rebels " +
      "up in the Brockenbores by the hills of Scary; and the ruffians' hidden " +
      "goods were found " +
      "in the old quarries at Scary.",

    "hardbottle":
      "The village stands on the North Road; the Northfarthing folk keep their " +
      "peace, and the moors are distant. After the Scouring, Lobelia Sackville-" +
      "Baggins went to her own people — the Bracegirdles of Hardbottle — and " +
      "never returned to Bag End.",

    "haysend":
      "The High Hay ran from Brandywine Bridge in a long loop to Haysend, " +
      "where the Withywindle left the Forest and joined the Brandywine. It was " +
      "the end of Buckland's border, the queerest part of the Old Forest — " +
      "and the river still flows there, quiet under the hedge.",
  },

  // ── Add missing place: Haysend ──
  places: [
    [
      "haysend",
      "Haysend",
      "hamlet",
      "l",
      "Where the Withywindle flows out of the Old Forest into the Brandywine, at the eastern end of the High Hay hedge. Buckland's border ran from Brandywine Bridge in a great loop to Haysend, and it is the queerest part of the wood — the centre from which all the queerness comes.",
    ],
  ],

  placeRegions: {
    "The Shire & Eriador": ["haysend"],
  },

  placeAliases: {
    "haysend": ["the end of the High Hay", "where the Withywindle meets the Brandywine"],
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
