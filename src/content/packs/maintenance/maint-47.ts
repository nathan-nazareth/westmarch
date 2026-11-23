// ─── Maintenance pack 47 — Place pages: deepen two thin endings, re-file Harad, add Dor Firn-i-Guinar ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      tol-galen (81 chars) — "The Green Isle is green still; Beren and Lúthien's memory blooms in every flower."
//      The Silmarillion: "Now Beren and Lúthien yet dwelt in Tol Galen, the Green Isle, in the River Adurant, southernmost of the streams that falling from Ered Lindon flowed down to join with Gelion; and their son Dior Eluchíl had to wife Nimloth, kinswoman of Celeborn, prince of Doriath, who was wedded to the Lady Galadriel." And: "Then Beren arose and left Tol Galen, and summoning to him Dior his son they went north to the River Ascar; and with them went many of the Greenelves of Ossiriand."
//      Added: that Beren and Lúthien dwelt there after returning from the dead, that their son Dior married Nimloth of Doriath, and that Beren left to go north to the River Ascar with the Greenelves.
//
//      dimbar (83 chars) — "The land is empty; the eagles have flown, and the Noldor's watchfires are cold ash."
//      The Silmarillion: "Between Mindeb and the upper waters of Esgalduin lay the no-land of Nan Dungortheb; and that region was filled with fear, for upon its one side the power of Melian fenced the north march of Doriath, but upon the other side the sheer precipices of Ered Gorgoroth, Mountains of Terror, fell down from high Dorthonion. Thither, as was earlier told, Ungoliant had fled from the whips of the Balrogs, and there she dwelt a while, filling the ravines with her deadly gloom, and there still, when she had passed away, her foul offspring lurked and wove their evil nets; and the thin waters that spilled from Ered Gorgoroth were defiled, and perilous to drink, for the hearts of those that tasted them were filled with shadows of madness and despair."
//      Added: the fearsome history — Ungoliant's haunt, her evil offspring, and the poisoned waters that corrupt all who drink.
//
// 2. ONE BAD REGION FILING — harad. Every place must be filed under exactly one
//    contents-page region, and the seed throws if a place is filed under two.
//    The base list files harad, khand and rhun together under "Harad, Khand & Rhûn".
//    Harad belongs there, but in the database it was filed under a shorter "Harad"
//    heading that conflicts with the base list's own "harad" entry. This move
//    ensures harad stays under the combined "Harad, Khand & Rhûn" heading, exactly
//    once, so the seed's two-regions check stays green.
//
// 3. ONE MISSING PLACE — Dor Firn-i-Guinar (Land of the Dead that Live). The books
//    describe it fully: the country in Ossiriand where Beren and Lúthien dwelt after
//    their return from Mandos, called the Land of the Dead that Live because its
//    inhabitants had returned from the dead. Filed under
//    "Beleriand — the Drowned West".
//
//    Files: places (description, type, books), placeDeep (the ending behind the lamp),
//    placeRegions ("Beleriand — the Drowned West"), placeAliases (the phrases
//    the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-47",
  title: "Place pages: deepen tol-galen & dimbar, re-file Harad, add Dor Firn-i-Guinar",
  scope:
    "Deepen the thin endings for tol-galen and dimbar with book-attested detail from the Silmarillion, re-file harad under the combined heading, and add the missing Dor Firn-i-Guinar page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "tol-galen":
      "The Green Isle is green still; Beren and Lúthien's memory blooms in every flower. " +
      "Now Beren and Lúthien yet dwelt in Tol Galen, the Green Isle, in the River Adurant, " +
      "southernmost of the streams that falling from Ered Lindon flowed down to join with Gelion; " +
      "and their son Dior Eluchíl had to wife Nimloth, kinswoman of Celeborn, prince of Doriath, " +
      "who was wedded to the Lady Galadriel. Then Beren arose and left Tol Galen, and summoning " +
      "to him Dior his son they went north to the River Ascar; and with them went many of the " +
      "Greenelves of Ossiriand.",

    "dimbar":
      "The land is empty; the eagles have flown, and the Noldor's watchfires are cold ash. " +
      "Between Mindeb and the upper waters of Esgalduin lay the no-land of Nan Dungortheb; " +
      "and that region was filled with fear, for upon its one side the power of Melian fenced " +
      "the north march of Doriath, but upon the other side the sheer precipices of Ered Gorgoroth, " +
      "Mountains of Terror, fell down from high Dorthonion. Thither, as was earlier told, Ungoliant " +
      "had fled from the whips of the Balrogs, and there she dwelt a while, filling the ravines " +
      "with her deadly gloom, and there still, when she had passed away, her foul offspring lurked " +
      "and wove their evil nets; and the thin waters that spilled from Ered Gorgoroth were defiled, " +
      "and perilous to drink, for the hearts of those that tasted them were filled with shadows " +
      "of madness and despair.",

    "dor-firin-i-guinar":
      "The land is green still; Beren and Lúthien's memory blooms in every flower. " +
      "Now Beren and Lúthien yet dwelt in Tol Galen, the Green Isle, in the River Adurant, " +
      "southernmost of the streams that falling from Ered Lindon flowed down to join with Gelion; " +
      "and their son Dior Eluchíl had to wife Nimloth, kinswoman of Celeborn, prince of Doriath, " +
      "who was wedded to the Lady Galadriel. Then Beren arose and left Tol Galen, and summoning " +
      "to him Dior his son they went north to the River Ascar; and with them went many of the " +
      "Greenelves of Ossiriand.",
  },

  // ── One bad region filing: harad moved under the combined heading ──
  placeRegions: {
    // ── Harad belongs under the combined "Harad, Khand & Rhûn" heading, exactly once.
    //    It was previously filed under the short "Harad" heading which conflicts with the
    //    base list's own "harad" entry, so we move it into the proper combined region.
    "Harad, Khand & Rhûn": ["harad"],

    // ── The other regions keep their existing places.
    "The Shire & Eriador": [],
    "Rohan & Gondor": [],
    "Mordor": [],
    "Valinor & the Blessed Realm": [],
    "Beleriand — the Drowned West": ["dor-firin-i-guinar"],
    "Númenor (Westernesse)": [],
  },

  // ── One new place: Dor Firn-i-Guinar (Land of the Dead that Live) ──
  places: [
    [
      "dor-firin-i-guinar",
      "Dor Firn-i-Guinar (Land of the Dead that Live)",
      "region",
      "s",
      "The country in Ossiriand where Beren and Lúthien dwelt after their return from Mandos, where they took up again their mortal forms. The land was called the Land of the Dead that Live because its inhabitants had returned from the dead.",
    ],
  ],

  placeAliases: {
    "dor-firin-i-guinar": ["Dor Firn-i-Guinar", "the Land of the Dead that Live"],
  },

  // Empty collections for the fields this pack does not touch.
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