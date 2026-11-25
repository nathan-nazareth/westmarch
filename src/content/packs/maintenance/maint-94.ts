// ─── Maintenance pack 94 — deepen high-pass & valmar; re-file harondor; add celduin ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN high-pass (thin, 99 chars) — the Beornings keep the High Pass open
//      (The Fellowship of the Ring, "The Council of Elrond"; LotR Appendices:
//      Glóin says "if it were not for the Beornings, the passage from Dale to
//      Rivendell would long ago have become impossible. They are valiant men
//      and keep open the High Pass and the Ford of Carrock.").
//   2. DEEPEN valmar (thin, 98 chars) — Valmar of many bells, Ezellohar the Green
//      Mound where Yavanna sang the Two Trees into being (The Silmarillion).
//   3. FIX ONE BAD REGION FILING — harondor (South Gondor) is filed under
//      "Harad, Khand & Rhûn" but it is part of Gondor; moved to
//      "Rohan & Gondor" in the base list (src/content/guide/world.ts).
//   4. ADD MISSING PLACE — celduin (River Running), flows from the Grey Mountains
//      past the Lonely Mountain to the Long Lake (LotR Appendices).
//      Region: "The Misty Mountains & the North"
//      Aliases: ["River Running", "Celduin"]

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-94",
  title: "Deepen high-pass & valmar; re-file harondor; add celduin",
  scope:
    "Deepen two thin place endings with one book-attested detail each, fix one bad region filing (harondor from Harad, Khand & Rhûn to Rohan & Gondor), and add the missing place Celduin (River Running) with deep text, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // high-pass: the Beornings keep it open
    "high-pass":
      "The High Pass through the Misty Mountains is kept open by the Beornings " +
      "and the Woodmen — Glóin tells the Council of Elrond that 'if it were not " +
      "for the Beornings, the passage from Dale to Rivendell would long ago have " +
      "become impossible.' Orcs and wargs still haunt its heights, and Bilbo's " +
      "company was caught there in their clutches.",

    // valmar: the City of Bells where Yavanna sang the Two Trees
    "valmar":
      "Valmar of many bells stands in the plain beyond the Pelóri, in the guarded " +
      "land of Valinor where the Deathless dwell. Before its western gate lies " +
      "Ezellohar, the Green Mound, where Yavanna hallowed the ground and sat long " +
      "upon the grass singing a song of power that woke the Two Trees — Telperion " +
      "the silver and Laurelin the gold. The Valar sat silent upon their thrones " +
      "in the Ring of Doom nearby as they watched.",

    // celduin: the River Running flows from the Grey Mountains past Erebor to the Long Lake
    "celduin":
      "The River Running flows south from the Grey Mountains, past the Lonely Mountain " +
      "and the Long Lake, and on to the Sea of Rhûn. Along its banks the Northmen of " +
      "Rhovanion traded with the Dwarves of the Iron Hills and the Woodland Realm.",
  },

  // ── One missing place: Celduin (River Running) ──
  places: [
    [
      "celduin",
      "Celduin (River Running)",
      "river",
      "l",
      "The River Running that flows from the Grey Mountains past the Lonely Mountain and the Long Lake.",
    ],
  ],

  // ── Fix one bad region filing: harondor → Rohan & Gondor ──
  // harondor (South Gondor) was filed under "Harad, Khand & Rhûn" by session-06;
  // it is part of Gondor, so it belongs under "Rohan & Gondor".
  placeRegions: {
    "Rohan & Gondor": ["harondor"],
    "The Misty Mountains & the North": ["celduin"],
  },

  placeAliases: {
    "celduin": ["River Running", "Celduin"],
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
