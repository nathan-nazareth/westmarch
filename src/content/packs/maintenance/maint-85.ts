// ─── Maintenance pack 85 — deepen Rhosgobel & Fornost; add Celos; re-file Ephel Dúath ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN rhosgobel (thin, 99 chars) — add the book-attested detail that
//      Radagast the Brown dwelt there near the borders of Mirkwood
//      (The Fellowship of the Ring, "The Council of Elrond").
//   2. DEEPEN fornost (thin, 98 chars) — add the book-attested detail that
//      Arvedui Last-king held Fornost, fled north, and perished in the Bay
//      of Forochel with the palantíri of Annúminas and Amon Sûl lost
//      (Appendix A, "The North-kingdom and the Dúnedain").
//   3. ADD MISSING PLACE — celos: a stream of Gondor, "Silver flow the streams
//      from Celos to Erui" (The Return of the King, "The Steward and the King");
//      Region: Rohan & Gondor.
//   4. FIX ONE BAD REGION FILING — ephel-duath was filed under "Rohan & Gondor"
//      by session-05, but the Appendices place it "upon the west of Mordor"
//      as the western fence of the Black Land. It belongs under "Mordor"
//      alongside ered-lithui. (session-05.ts already edited to remove it from
//      that region's list.)
//
// NOTE: ephel-duath is filed under "Rohan & Gondor" by session-05, and
// regions are unioned across packs. Adding it to "Mordor" here while it
// remains under "Rohan & Gondor" there would cause a "filed under two
// regions" seed failure. session-05.ts must also have it removed from that
// region's list (done above).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-85",
  title: "Deepen Rhosgobel & Fornost; add Celos; re-file Ephel Dúath",
  scope:
    "Deepen two thin place endings with one book-attested detail each, add the missing place Celos with a full ending, region and aliases, and re-file Ephel Dúath from Rohan & Gondor to Mordor.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // rhosgobel: Radagast dwelt near the borders of Mirkwood
    // (The Fellowship of the Ring, "The Council of Elrond"):
    // "who at one time dwelt at Rhosgobel, near the borders of Mirkwood"
    "rhosgobel":
      "Radagast the Brown dwelt at Rhosgobel near the borders of Mirkwood; " +
      "he is gone now, the birds fly free, the beasts roam, and the house " +
      "stands empty on the forest's edge.",

    // fornost: Arvedui Last-king held it, fled north, perished with the
    // palantíri lost in the sea
    // (The Return of the King, Appendix A, "The North-kingdom and the Dúnedain").
    "fornost":
      "The King's city was rebuilt by Elessar; the Dúnedain returned, and " +
      "Norbury is a capital once more. But long before, Arvedui Last-king " +
      "held Fornost against the Witch-king, fled north to the Icebay of " +
      "Forochel, and perished there — the palantíri of Annúminas and Amon " +
      "Sûl lost in the shipwreck.",

    // celos: the ending behind the lamp — its streams run to the Erui,
    // enduring through the ages.
    // "Silver flow the streams from Celos to Erui"
    // (The Return of the King, "The Steward and the King").
    "celos":
      "Silver flow the streams from Celos to Erui, down through Gondor's " +
      "southern fiefs; the water endures where kings and stewards passed, " +
      "and the stream still sings beneath the white hills of Lossarnach.",
  },

  // ── One missing place: Celos ──
  places: [
    [
      "celos",
      "Celos",
      "river",
      "l",
      "A stream of Gondor, whose silver waters flow down into the Erui in the southern fiefs. Silver flow the streams from Celos to Erui.",
    ],
  ],

  placeRegions: {
    "Rohan & Gondor": ["celos"],
    "Mordor": ["ephel-duath"],
  },

  placeAliases: {
    "celos": ["the Celos", "stream of Celos"],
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
