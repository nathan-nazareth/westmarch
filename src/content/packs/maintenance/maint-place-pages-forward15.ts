// ─── Place pages: deepen two thin endings, fix Dunland region, add Westmarch ─────────
// Verified against .tmp-books/*.txt

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward15",
  title: "Place pages — deepen two thin endings, fix Dunland region, add Westmarch",
  scope: "Small, verified increments only.",

  // ─── New place ───────────────────────────────────────────────────────────────
  places: [
    [
      "westmarch",
      "Westmarch",
      "region",
      "l",
      "The newest part of the Shire, a western march added to the King in S.R. 1452, running from the Far Downs to the Tower Hills (Emyn Beraid); Fastred of Greenholm became its first Warden and dwelt at Undertowers on the Tower Hills."
    ],
  ],

  // ─── Contents-page regions ───────────────────────────────────────────────────
  placeRegions: {
    "The Misty Mountains & the North": ["dunland"],
    "The Shire & Eriador": ["westmarch"],
  },

  // ─── Spoiler-gated endings ───────────────────────────────────────────────────
  placeDeep: {
    // Deepen the-wold with book-attested detail from the Tale of Years (Appendix B):
    // "Eorl fell in battle in the Wold, and the first mound of the Kings of Rohan
    // was raised there"; "Brego... drove the enemy out of the Wold, and Rohan was
    // not attacked again for many years."
    "the-wold":
      "Eorl fell in battle in the Wold, and the first mound of the Kings of Rohan was raised there; Brego later drove the enemy out of the Wold and Rohan was not attacked again for many years. " +
      "The uplands roll empty; the Wild Men are friends, the Rohirrim ride free, and the grass waves to the horizon.",

    // Deepen brandy-hall with book-attested detail from the Prologue to The
    // Fellowship of the Ring: "The largest of these collections were probably at
    // Undertowers, at Great Smials, and at Brandy Hall" (where Meriadoc Brandybuck
    // composed his Reckoning of Years).
    "brandy-hall":
      "The Hall still delves into Buck Hill; the Brandybucks thrive, and the High Hay keeps the Old Forest at bay. " +
      "The largest of the Red Book's collections were probably at Undertowers, at Great Smials, and at Brandy Hall, where Meriadoc Brandybuck composed his Reckoning of Years.",

    // Westmarch deep ending: the Fairbairns of the Towers kept the Red Book at Undertowers.
    "westmarch":
      "The Westmarch thrived as a new part of the Shire; Fastred of Greenholm was made its first Warden by the Thain and made his dwelling at Undertowers on the Tower Hills, where his descendants, the Fairbairns of the Towers, kept the Red Book of Westmarch for many generations.",
  },

  // ─── Other common names ──────────────────────────────────────────────────────
  placeAliases: {
    "dunland": ["the Dunland fells", "Dunlendings' country", "the wild men's country"],
    "westmarch": ["the Westmarch"],
  },

  // Empty collections for fields this pack does not touch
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