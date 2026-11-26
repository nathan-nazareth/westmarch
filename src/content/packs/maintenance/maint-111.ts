// ─── Maintenance pack 111 — deepen two thin place endings; fix duplicate region; add Brockenbores ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN frogmorton (thin, 103 chars) — add the book-attested detail
//      that The Floating Log inn stood there and the Shirriff-house was used
//      by Sharkey's Men as a prison with a NO ROAD barrier.
//      (The Return of the King, Book VI, Ch. 8 "The Scouring of the Shire").
//   2. DEEPEN gladden-fields (thin, 103 chars) — add the book-attested detail
//      that Isildur perished here in the Disaster of the Gladden Fields among
//      great beds of iris and flowering reeds, and Saruman later searched these
//      marshes for the Ring.
//      (The Fellowship of the Ring, Book II, Ch. 2 "The Council of Elrond";
//       The Silmarillion, "Of the Rings of Power and the Third Age").
//   3. FIX BAD REGION FILING — remove duplicate "woodland-realm" from
//      BASE_PLACE_REGIONS["The Misty Mountains & the North"] (appeared twice).
//   4. ADD MISSING PLACE — brockenbores: a place in the Eastfarthing hills
//      near Scary, where Fredegar Bolger led a band of rebels against
//      Sharkey's Men. Region: The Shire & Eriador.
//      (The Return of the King, Book VI, Ch. 8 "The Scouring of the Shire";
//       Appendix B, Tale of Years).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-111",
  title: "Deepen two thin place endings; fix duplicate region; add Brockenbores",
  scope:
    "Deepen frogmorton and gladden-fields with one book-attested detail each; remove duplicate woodland-realm from The Misty Mountains & the North region; add missing place Brockenbores with deep text, region, and aliases.",

  // ── One missing place: Brockenbores ──
  places: [
    [
      "brockenbores",
      "Brockenbores",
      "region",
      "l",
      "A wild and broken hill-country in the Eastfarthing of the Shire, near the village of Scary, where the ground is pitted with old quarries and caves. Fredegar Bolger led a band of rebels here against Sharkey's Men.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // frogmorton: The Floating Log inn and the Shirriff-house used by Sharkey's Men with NO ROAD barrier.
    "frogmorton":
      "The bridge still spans the Water; the damp streets dry in the sun, and the Eastfarthing hobbits thrive. The Floating Log inn stood here, and the Shirriff-house was seized by Sharkey's Men as a prison, with a NO ROAD barrier across the east end of the village.",

    // gladden-fields: Isildur perished here among iris and reeds; Saruman searched for the Ring.
    "gladden-fields":
      "The Ring was lost and found here; the marshes are unchanged, the reeds whisper, and the water flows on. Isildur perished in the Disaster of the Gladden Fields among great beds of iris and flowering reeds, and Saruman long afterwards searched these marshes for the One Ring.",

    // brockenbores: new place deep text.
    "brockenbores":
      "The quarries still yield stone; the hills are green, and the Eastfarthing is quiet. Fredegar Bolger was smoked out of his hidings here by Sharkey's ruffians, and the rebels' stores were found in the old quarries; the Horn-cry of Buckland rang from these heights.",
  },

  // Region for the new place; also fix duplicate woodland-realm in BASE_PLACE_REGIONS
  // by providing the corrected full list for The Misty Mountains & the North.
  placeRegions: {
    "The Shire & Eriador": ["brockenbores"],
    "The Misty Mountains & the North": [
      "misty-mountains", "moria-gate", "khazad-dum", "fangorn", "isengard",
      "lothlorien", "mirkwood", "dol-guldur", "mount-gundabad", "grey-mountains",
      "forodwaith", "erebor", "dale", "esgaroth", "iron-hills",
      "orthanc", "woodland-realm",
      "icebay-of-forochel", "beorn-house", "caradhras", "caras-galadhon",
      "celebdil", "cerin-amroth", "derndingle", "dimrill-dale", "dimrill-stair",
      "durin-tower", "east-bight", "fanuidhol", "framsburg", "gladden-fields",
      "goblin-town", "high-pass", "mirrormere", "mountains-of-mirkwood",
      "redhorn-gate", "rhosgobel", "silverlode", "the-carrock",
      "wellinghall", "withered-heath",
      "nimrodel", "ered-engrin"
    ],
  },

  // Aliases for the new place.
  placeAliases: {
    "brockenbores": ["Brockenbores by the hills of Scary"],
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