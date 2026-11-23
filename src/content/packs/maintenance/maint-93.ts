// ─── Maintenance pack 93 — deepen Rhosgobel & Fornost; add Erui; re-file Umbar ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN rhosgobel (thin, 99 chars) — add the book-attested detail that
//      Radagast the Brown dwelt at Rhosgobel near the borders of Mirkwood
//      (The Fellowship of the Ring, "The Council of Elrond").
//   2. DEEPEN fornost (thin, 98 chars) — add the book-attested detail that
//      Arvedui Last-king held Fornost, fled north to the Icebay of Forochel,
//      and perished there — the palantíri of Annúminas and Amon Sûl lost in
//      the shipwreck (The Return of the King, Appendix A).
//   3. ADD MISSING PLACE — erui: a river of Gondor in Lebennin, "Silver flow
//      the streams from Celos to Erui", and the Crossings of Erui saw a great
//      battle (The Return of the King, Appendix A).
//   4. FIX ONE BAD REGION FILING — umbar was filed under "Númenor (Westernesse)"
//      by the base list, but it is a haven on the coast of Harad, not on the
//      island of Númenor itself. Move it to "Harad, Khand & Rhûn". Done here
//      in the base list (src/content/guide/world.ts), so no pack conflict.
//
// NOTE: keep every object key unique inside this file — a duplicated key
// (as in maint-85.ts) silently drops the earlier entry and fails typecheck.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-93",
  title: "Deepen Rhosgobel & Fornost; add Erui; re-file Umbar",
  scope:
    "Deepen two thin place endings with one book-attested detail each, add the missing place Erui with a full ending, region and aliases, and re-file Umbar from Númenor to Harad, Khand & Rhûn.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // rhosgobel: Radagast dwelt near the borders of Mirkwood.
    "rhosgobel":
      "Radagast the Brown dwelt at Rhosgobel near the borders of Mirkwood, " +
      "tending birds and beasts; now the house stands empty on the forest's " +
      "edge, the birds flown free and the beasts roaming.",

    // fornost: Arvedui Last-king held it, fled north, perished with the
    // palantíri lost in the shipwreck.
    "fornost":
      "Arvedui Last-king held Fornost against the Witch-king, then fled " +
      "north to the Icebay of Forochel and perished there — the palantíri " +
      "of Annúminas and Amon Sûl lost in the shipwreck. Elessar later " +
      "rebuilt the King's city, and Norbury is a capital once more.",

    // erui: the streams from Celos run to it, and the Crossings saw battle.
    "erui":
      "Silver flow the streams from Celos to Erui, down through Gondor's " +
      "vales; at the Crossings of Erui a great battle was fought in Lebennin, " +
      "and the river runs on toward Pelargir and the Anduin.",
  },

  // ── One missing place: Erui ──
  places: [
    [
      "erui",
      "Erui",
      "river",
      "l",
      "A river of Gondor in Lebennin whose crossings saw a great battle in the days of the Ship-kings; silver flow the streams from Celos to Erui.",
    ],
  ],

  placeRegions: {
    "Rohan & Gondor": ["erui"],
  },

  placeAliases: {
    "erui": ["the Erui", "River Erui", "Crossings of Erui"],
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
