// ─── Maintenance pack 110 — deepen Eldamar & Lórien gardens; add Aman ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN eldamar (thin, 101 chars) — add the book-attested detail that
//      the Teleri dwelt on its shores, building Alqualondë the Haven of the
//      Swans, and the beaches of Elendë were strewn with jewels from the
//      Noldor.
//      (The Silmarillion, "Of Eldamar and the Princes of the Eldalië").
//   2. DEEPEN loriен-gardens (thin, 100 chars) — add the book-attested detail
//      that Melian tended its trees, Olórin (Gandalf) dwelt there, and the
//      Valar themselves come to Lórien for repose, drawing refreshment from
//      the fountains of Irmo and Estë.
//      (The Silmarillion, "Of the Valar", "Of the Beginning of Days").
//   3. ADD MISSING PLACE — aman: the Blessed Realm, the continent of the
//      Valar beyond the Great Sea, removed from the circles of the world
//      after the Downfall of Númenor. Region: Valinor & the Blessed Realm.
//
// All deepenings are single book-attested sentences appended to existing text.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-110",
  title: "Deepen Eldamar & Lórien gardens; add Aman",
  scope:
    "Deepen two thin place endings with one book-attested detail each (Eldamar, Gardens of Lórien), and add the missing continent Aman with full ending, region, and aliases.",

  // ── One missing place: Aman (the Blessed Realm) ──
  places: [
    [
      "aman",
      "Aman (the Blessed Realm)",
      "continent",
      "s",
      "The land of the Valar beyond the Great Sea, west of the Pelóri mountains — the Undying Lands where the Deathless dwell. Valinor is its guarded heart; Eldamar its green coast; Tol Eressëa the Lonely Isle in its bay.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // eldamar: the Teleri built Alqualondë, beaches of Elendë strewn with jewels.
    "eldamar":
      "The Elves who remained dwell still in the green coastal plain, ever watching the sunset over the sea. The Teleri built Alqualondë, the Haven of the Swans, upon its shores, and the beaches of Elendë were strewn with opals, diamonds, and pale crystals given by the Noldor.",

    // lorien-gardens: Melian tended trees, Olórin dwelt there, Valar come for repose.
    "lorien-gardens":
      "Irmo and Estë tend the gardens still; the fountains flow, and the weary of Arda find rest there yet. Melian tended the flowering trees in these gardens before coming to Middle-earth; Olórin dwelt here and learned pity from Nienna; and the Valar themselves come to Lórien to draw refreshment from the fountains of Irmo and Estë.",

    // aman: new place deep text.
    "aman":
      "The world was bent and the Straight Road made; Aman was removed from the circles of the world and no mortal ship can find it. Only the Elven-ships on the Straight Road, and the few mortals the Valar permitted — Eärendil, Tuor, and at the last Frodo and Bilbo — ever reach its shores. There the Two Trees once shone, and the Valar still dwell in their mansions beyond the Pelóri.",
  },

  // Region for the new place; also file lond-daer under The Shire & Eriador
  // (session-03 added the place and deep text but omitted it from the region list).
  placeRegions: {
    "The Shire & Eriador": ["lond-daer"],
    "Valinor & the Blessed Realm": ["aman"],
  },

  // Aliases for the new place.
  placeAliases: {
    "aman": ["the Blessed Realm", "the Undying Lands", "the Land of Aman", "the West"],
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