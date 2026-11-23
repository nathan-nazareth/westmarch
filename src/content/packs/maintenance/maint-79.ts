// ─── Maintenance pack 79 — deepen two thin places; add one missing place ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN underhill (93 chars) — Frodo travelled as Mr. Underhill at Bree,
//      and Butterbur later recalled "one of the Underhills from Staddle"
//      (The Fellowship of the Ring, "At the Sign of the Prancing Pony"; The
//      Return of the King, "The Steward and the King").
//   2. DEEPEN midgewater-marshes (94 chars) — Pippin's "I am being eaten
//      alive!" / "Midgewater! There are more midges than water!" (The
//      Fellowship of the Ring, "A Knife in the Dark").
//   3. ADD MISSING PLACE — dol-baran (Dol Baran), "the last hill of the
//      northern ranges, greenfooted, crowned with heather" (The Two Towers,
//      "The Riders of Rohan"; the appendices record a winged Nazgûl passing
//      over the camp at Dol Baran). Region: Rohan & Gondor.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-79",
  title: "Deepen underhill and midgewater-marshes; add dol-baran",
  scope:
    "Deepen two thin place endings with one book-attested detail each, and add the missing place Dol Baran with a full ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "underhill":
      "Frodo travelled as Mr. Underhill at Bree, and Butterbur later recalled " +
      "'one of the Underhills from Staddle' among those who went off with the " +
      "strangers — a hobbit's jest that shadowed the Ring-bearer all the way " +
      "to the end.",

    "midgewater-marshes":
      "Pippin cried 'I am being eaten alive!' — 'Midgewater! There are more " +
      "midges than water!' — and Strider steered the company through the " +
      "pathless bog anyway, the hobbits driven mad by the swarm.",

    // ── Dol Baran's ending behind the lamp ──
    "dol-baran":
      "Dol Baran stands empty now, the last hill of the northern ranges still " +
      "crowned with heather; the camp beneath it is long struck, and no winged " +
      "Nazgûl passes over it again.",
  },

  // ── Add missing place: Dol Baran filed under Rohan & Gondor ──
  placeRegions: {
    "Rohan & Gondor": ["dol-baran"],
  },

  places: [
    [
      "dol-baran",
      "Dol Baran",
      "hill",
      "l",
      "The last hill of the northern ranges, greenfooted and crowned with heather, beside the road to Isengard. The Rohirrim camped beneath it, and a winged Nazgûl passed over the camp as Théoden rode to parley with Saruman.",
    ],
  ],

  placeAliases: {
    "dol-baran": ["the last hill of the northern ranges"],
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
