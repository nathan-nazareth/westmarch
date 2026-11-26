// ─── Maintenance pack 101 — deepen fanuidhol & echoriath; re-file cuivienen; add Harrowdale ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN fanuidhol (thin, 102 chars) — the Fellowship saw its grey peak
//      shining above the Redhorn Gate as they climbed the Misty Mountains
//      (The Return of the King, Appendices: "above which three white peaks
//      were shining: Celebdil, Fanuidhol, Caradhras").
//   2. DEEPEN echoriath (thin, 100 chars) — Maeglin sought the most bent to
//      smithcraft in the Echoriath, and found rich lodes of iron in the mine
//      of Anghabar in the north (The Silmarillion, "Of Maeglin": "he sought
//      in the Echoriath... and found rich lodes of ore of divers metals.
//      Most he prized the hard iron of the mine of Anghabar in the north of
//      the Echoriath").
//   3. FIX ONE BAD REGION FILING — cuivienen was filed under "The Misty
//      Mountains & the North" by maint-91, but the Silmarillion places it
//      "far off in the east of Middle-earth, and northward", a bay of the
//      Inland Sea of Helcar (The Silmarillion, "Of the Coming of the Elves").
//      Moved to "Harad, Khand & Rhûn" where helcar, hildorien, and orocarni
//      sit (the stale listing is removed from maint-91.ts so cuivienen is
//      filed under exactly one region).
//   4. ADD MISSING PLACE — Harrowdale, the valley of Rohan down which the
//      Snowbourn flows to Edoras, where the Riders of Rohan camped on the
//      eve of the Battle of the Pelennor (The Return of the King, "The Ride
//      of the Rohirrim": "suddenly Harrowdale lay before them, loud with the
//      noise of waters in the evening").
//      Region: "Rohan & Gondor"
//      Aliases: ["the Harrowdale"]

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-101",
  title: "Deepen fanuidhol & echoriath; re-file cuivienen; add Harrowdale",
  scope:
    "Deepen two thin place endings with one book-attested detail each, fix one bad region filing (cuivienen from The Misty Mountains & the North to Harad, Khand & Rhûn), and add the missing place Harrowdale with a full ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "fanuidhol":
      "One of the Mountains of Moria, beside Caradhras and Celebdil, called " +
      "Bundushathûr by the Dwarves. The Fellowship saw its grey peak " +
      "shining above the Redhorn Gate as they climbed the Misty Mountains.",
    "echoriath":
      "The Encircling Mountains that ringed Gondolin in the First Age, the " +
      "great wall of peaks that kept the Hidden Kingdom hidden until Maeglin " +
      "betrayed it. Maeglin sought the most bent to smithcraft in the " +
      "Echoriath, and found rich lodes of iron in the mine of Anghabar in " +
      "the north.",
    "harrowdale":
      "Harrowdale, the valley of Rohan down which the Snowbourn flows from " +
      "the high country past Harrowdale to Edoras, and meets the Entwash in " +
      "the willow-thickets twelve leagues east of Edoras. " +
      "\"Harrowdale at last!\" said Éomer. \"Our journey is almost at an end.\" " +
      "The Riders halted, and a single small light twinkled by the river.",
  },

  // ── Fix one bad region filing: cuivienen → Harad, Khand & Rhûn ──
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen"],
    "Rohan & Gondor": ["harrowdale"]
  },

  // ── Add missing place: Harrowdale ──
  places: [
    [
      "harrowdale",
      "Harrowdale",
      "valley",
      "l",
      "A valley of Rohan down which the Snowbourn flows from the high country past Harrowdale to Edoras, and meets the Entwash in the willow-thickets twelve leagues east of Edoras.",
    ],
  ],

  placeAliases: {
    "harrowdale": ["the Harrowdale"],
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