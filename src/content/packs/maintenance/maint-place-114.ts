// ─── Place pages (pass 114) — deepen three thin endings; add Fords of Isen ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN ettenmoors (thin, 108 chars) — add the book-attested detail
//      that the Ettenmoors are the "troll-fells" north of Rivendell and the
//      source of the Hoarwell (Mitheithel), and that no way crosses the river
//      below its sources there except by the Last Bridge.
//      (The Fellowship of the Ring, Book I, Ch. 11 "A Knife in the Dark";
//       Ch. 12 "Flight to the Ford").
//   2. DEEPEN rhudaur (thin, 107 chars) — add the book-attested detail
//      that Rhudaur lay in the North-east between the Ettenmoors, the Weather
//      Hills, and the Misty Mountains, and included the Angle between Hoarwell
//      and Loudwater; it fell under the sway of Angmar, and its Dúnedain were
//      slain or fled west in 1409.
//      (The Return of the King, Appendix A, "Eriador, Arnor, and the Heirs of Isildur";
//       Appendix B, Tale of Years).
//   3. DEEPEN cardolan (thin, 118 chars) — add the book-attested detail
//      that the Great Plague of 1636 ended the Dúnedain of Cardolan, and evil
//      spirits out of Angmar and Rhudaur entered the deserted Barrow-downs
//      (Tyrn Gorthad) and dwelt there.
//      (The Return of the King, Appendix A, "Eriador, Arnor, and the Heirs of Isildur";
//       Appendix B, Tale of Years).
//   4. ADD MISSING PLACE — fords-of-isen: the crossing of the Isen where the
//      Rohirrim held the fords against Saruman's hosts, and where Théodred
//      fell in battle. Region: Rohan & Gondor.
//      (The Two Towers, Book III, Ch. 2 "The Riders of Rohan";
//       Ch. 3 "The Uruk-hai"; Ch. 7 "Helm's Deep").
//
//   NOTE: the region fix for Carn Dûm (carn-dum) — moving it out of
//   "The Shire & Eriador" into "The Misty Mountains & the North" — cannot be
//   done from a maintenance pack, because session-03 already files it under
//   "The Shire & Eriador" and the region merge is a union (additive only).
//   That fix needs an edit to session-03.ts or to BASE_PLACE_REGIONS.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-114",
  title: "Place pages — deepen Ettenmoors, Rhudaur, Cardolan; add Fords of Isen",
  scope:
    "Deepen three thin place endings with one book-attested detail each; add missing Fords of Isen with deep text, region, and aliases.",

  // ── One missing place: Fords of Isen ──
  places: [
    [
      "fords-of-isen",
      "Fords of Isen",
      "ford",
      "l",
      "The crossing of the River Isen in the Westfold of Rohan, where the great road from Edoras to Isengard passes the river. The Rohirrim held the fords against Saruman's hosts; Théodred son of Théoden fell here in the First Battle of the Fords of Isen, and the Second Battle saw the Rohirrim driven back before the relief from Helm's Deep arrived.",
    ],
  ],

  // ── Deepen three thin endings with one book-attested detail each ──
  placeDeep: {
    // ettenmoors: troll-fells, source of Hoarwell/Mitheithel, no crossing below sources except Last Bridge.
    "ettenmoors":
      "The moors are cold and empty; trolls still roam, and the evil that came out of Angmar is gone with its fall. They are the troll-fells north of Rivendell, the source of the Hoarwell (Mitheithel), and no way crosses the river below its springs there except by the Last Bridge on the Great East Road.",

    // rhudaur: lay between Ettenmoors, Weather Hills, Misty Mountains; included the Angle; fell to Angmar.
    "rhudaur":
      "The hill-country is empty; the Dúnedain are gone, the Witch-king's shadow lifted, and the trolls roam free. It lay in the North-east between the Ettenmoors, the Weather Hills, and the Misty Mountains, and included the Angle between Hoarwell and Loudwater; in 1409 its remaining Dúnedain were slain or fled west when Angmar occupied the land.",

    // cardolan: Great Plague ended the Dúnedain; evil spirits from Angmar/Rhudaur entered the Barrow-downs.
    "cardolan":
      "The downs are green and empty; the barrows of the Dúnedain sleep under the grass, and the Witch-king's shadow is gone. The Great Plague of 1636 ended the last of the Dúnedain of Cardolan, and evil spirits out of Angmar and Rhudaur entered the deserted mounds of Tyrn Gorthad and dwelt there.",

    // fords-of-isen: new place deep text.
    "fords-of-isen":
      "The fords are held again by the Rohirrim; the Isen flows clean, the road to Isengard is open, and the mound where Théodred fell is honoured. The First Battle saw Théodred slain by Saruman's forces; the Second Battle drove the Rohirrim back until Erkenbrand's relief came from Helm's Deep; after the war the crossing was secured and the Westfold had peace.",
  },

  // Region for the new place; Fords of Isen belongs in Rohan & Gondor.
  placeRegions: {
    "Rohan & Gondor": ["fords-of-isen"],
  },

  // Aliases for the new place.
  placeAliases: {
    "fords-of-isen": ["Isen Fords", "the Fords of Isen"],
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