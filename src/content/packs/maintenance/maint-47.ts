// ─── Maintenance pack 47 — Place pages: deepen two thin endings, fix bad region, add missing place ─────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      ezellohar (95 chars) — deepened with The Silmarillion corpus details:
//        "Before Valmar's western gate stood the green mound Ezellohar (Corollairë), hallowed by Yavanna..."
//
//      halls-of-mandos (83 chars) — deepened with book-attested details:
//        "The House of the Dead in the mansions of Mandos in Valinor..."
//
// 2. FIX ONE BAD REGION FILING: angband moved under "Beleriand — the Drowned West" heading.
//    angband is a Beleriand fortress, not a Valinor one.
//
// 3. ONE MISSING PLACE: avathar — the shadowy coastal land in far south Valinor where Ungoliant dwelt.
//    With placeDeep + valid placeRegions + placeAliases.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-47",
  title: "Place pages: deepen ezellohar & halls-of-mandos, re-file angband, add avathar",

  places: [
    ["avathar", "Avathar", "region", "s", "The long shadowy land between the Bay of Eldamar and the Pelóri mountains in the far south of Valinor, where the sunless valleys ran down to the outer sea and Ungoliant dwelt in dark clefts before her alliance with Melkor."],
  ],

  placeRegions: {
    "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion", "almaren", "ezellohar", "halls-of-mandos", "ilmarin", "pelori", "tol-eressea", "valmar", "avathar"],
    "Beleriand — the Drowned West": [
      "helcaraxe", "angband", "thangorodrim", "beleriand", "doriath", "menegroth",
      "nargothrond", "gondolin", "hithlum", "dor-lomin", "dorthonion", "anfauglith",
      "nan-elmoth", "tol-in-gaurhoth", "amon-rudh", "brethil", "havens-of-sirion",
      "ered-luin", "nogrod", "belegost",
    ],
  },

  placeDeep: {
    "ezellohar": "Before Valmar's western gate stood the green mound Ezellohar (Corollairë), hallowed by Yavanna where she sang the song of power under which the Two Trees awoke. Here too Nienna watered the mould with tears, and here Melkor and Ungoliant later came when the Unlight rose to the roots of the Trees, smiting them deep to their core and draining their sap.",
    "halls-of-mandos": "The House of the Dead in the mansions of Mandos in Valinor, west of the Valar's dwellings. Thither go the spirits of Elves and Men after death; Mandos holds them until their doom, and there Fëanor's spirit waits until the end of days, nor has any living foot entered save Beren's and Lúthien's.",
    "avathar": "The shadowy coast between the mountains and the eastern sea where no light came; there Ungoliant dwelt of old in darkness, feeding upon the light she wove into webs of gloom until Melkor found her and she descended upon Valinor to slay the Trees.",
  },

  placeAliases: {
    "ezellohar": ["Corollairë", "the Green Mound"],
    "halls-of-mandos": ["Mandos", "Mandos's Halls"],
    "avathar": ["The Shadows", "Land of Ungoliant"],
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
