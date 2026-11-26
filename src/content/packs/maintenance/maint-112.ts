// ─── Maintenance pack 112 — deepen two thin place endings; add Eilenach beacon hill ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN linhir (thin, 100 chars) — add the book-attested detail
//      that Aragorn came to Linhir above the mouth of Gilrain where men of
//      Lamedon contested the fords with fell folk of Umbar and Harad, and
//      all fled at the coming of the Dead save Angbor Lord of Lamedon.
//      (The Return of the King, Book V, Ch. 2 "The Passing of the Grey Company";
//       Appendix B, Tale of Years).
//   2. DEEPEN michel-delving (thin, 104 chars) — add the book-attested detail
//      that during the Scouring the Lockholes at Michel Delving were used
//      as prisons by Sharkey's Men, and Frodo released the prisoners (including
//      Fredegar Bolger) from there after the Battle of Bywater.
//      (The Return of the King, Book VI, Ch. 8 "The Scouring of the Shire";
//       Ch. 9 "The Grey Havens").
//   3. ADD MISSING PLACE — eilenach: the second beacon hill of Gondor, a tall
//      hill in the Drúadan Forest where the Rohirrim bivouacked beneath its
//      pine-woods on their ride to Minas Tirith. Region: Rohan & Gondor.
//      (The Return of the King, Book V, Ch. 3 "The Muster of Rohan";
//       Ch. 5 "The Ride of the Rohirrim"; Appendix B, Tale of Years).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-112",
  title: "Deepen Linhir and Michel Delving; add Eilenach beacon hill",
  scope:
    "Deepen Linhir and Michel Delving with one book-attested detail each; add missing beacon hill Eilenach with deep text, region, and aliases.",

  // ── One missing place: Eilenach (beacon hill of Gondor) ──
  places: [
    [
      "eilenach",
      "Eilenach",
      "hill",
      "l",
      "The second beacon hill of Gondor, a tall hill standing up from the long ridges of the Drúadan Forest in East Anórien, beside the great road. Its beacon fire was the second to be lit after Amon Dîn, and the Rohirrim bivouacked in the pine-woods that clustered about it on their ride to Minas Tirith.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // linhir: Aragorn and the Dead at Linhir; Angbor stood firm.
    "linhir":
      "The port town thrives; the Gilrain and Serni meet, the road crosses, and the ships of Lebennin sail. Aragorn came here above the mouth of Gilrain on the third day of his ride, where men of Lamedon contested the fords with fell folk of Umbar and Harad; defenders and foes alike fled at the coming of the Dead, save only Angbor, Lord of Lamedon, whom Aragorn bade gather his folk and follow the Grey Host.",

    // michel-delving: Lockholes used as prisons during Scouring; Frodo released prisoners.
    "michel-delving":
      "The Mayor still sits in the Shire-moot; the White Downs glow, and the town thrives as the Shire's heart. In the Scouring the old storage-tunnels (the Lockholes) were made into prisons by Sharkey's Men; after the Battle of Bywater Frodo rode to Michel Delving and released the prisoners, finding poor Fredegar Bolger among them.",

    // eilenach: new place deep text.
    "eilenach":
      "The beacon fire still stands ready on its hill; the pine-woods of the Drúadan Forest cluster about its slopes, and the great road runs beneath. The Rohirrim bivouacked here on their ride to war, and the beacon's flame sped westward to Nardol, Erelas, Min-Rimmon, Calenhad, and Halifirien on the borders of Rohan.",
  },

  // Region for the new place; Eilenach belongs in Rohan & Gondor.
  placeRegions: {
    "Rohan & Gondor": ["eilenach"],
  },

  // Aliases for the new place.
  placeAliases: {
    "eilenach": ["Eilenach Beacon", "the second beacon"],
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