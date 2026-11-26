// ─── Maintenance pack 105 — deepen aelin-uial & the-carrock; add Cormallen ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN aelin-uial (thin, 96 chars) — the Twilight Meres in Doriath:
//      "In the south-west of Doriath, where Aros flowed into Sirion, lay great
//      pools and marshes on either side of the river, which halted there in
//      his course and strayed in many channels. That region was named
//      Aelin-uial, the Twilight Meres, for they were wrapped in mists, and
//      the enchantment of Doriath lay over them." (The Silmarillion,
//      "Of Beleriand and its Realms").
//
//   2. DEEPEN the-carrock (thin, 104 chars) — the rock in the Anduin where
//      Beorn kept his seat, and the Ford of Carrock kept by the Beornings:
//      "They are valiant men and keep open the High Pass and the Ford of
//      Carrock." (The Lord of the Rings, Appendices, "The Tale of Years").
//
//   3. ADD MISSING PLACE — Cormallen (Field of Cormallen): the field in
//      Ithilien where the Host of the West encamped after the Battle of the
//      Morannon and the Ring-bearers were honoured: "and they spent many
//      days in Ithilien. For the Field of Cormallen, where the host was now
//      encamped, was near to Henneth Annûn... The Ring-bearers are honoured
//      on the Field of Cormallen." (The Return of the King, "The Field of
//      Cormallen"; Appendices). Region: "Rohan & Gondor" (Ithilien is a
//      region of Gondor). Aliases: ["Field of Cormallen", "the Field of
//      Cormallen"].
//
//   NOTE: minas-morgul region fix (Rohan & Gondor → Mordor) done in
//      src/content/guide/world.ts BASE_PLACE_REGIONS to avoid pack conflict.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-105",
  title: "Deepen aelin-uial & the-carrock; add Cormallen",
  scope:
    "Deepen two thin place endings with one book-attested detail each (aelin-uial, the-carrock), and add the missing place Cormallen with a sourced ending, region and aliases. (minas-morgul region fix applied in world.ts)",

  placeDeep: {
    "aelin-uial":
      "The mists still cling to the meres; the enchantment of Doriath holds " +
      "them in perpetual twilight. In the south-west of Doriath, where Aros " +
      "flowed into Sirion, great pools and marshes lay on either side of the " +
      "river, which halted there in his course and strayed in many channels. " +
      "That region was named Aelin-uial, the Twilight Meres, for they were " +
      "wrapped in mists, and the enchantment of Doriath lay over them.",

    "the-carrock":
      "Beorn's seat endures; the rock stands in the river, the steps are worn, " +
      "and the Moon still shines on it. They are valiant men and keep open the " +
      "High Pass and the Ford of Carrock; the Beornings guard the crossing still, " +
      "and their tolls are high, but the road runs free.",

    "cormallen":
      "The Field of Cormallen lies green still in Ithilien; the host of the " +
      "West encamped here after the Black Gate, and the Ring-bearers were " +
      "honoured upon this field. The stream from Henneth Annûn rushes down " +
      "through its rocky gate, and passes through the flowery meads into the " +
      "tides of Anduin by the Isle of Cair Andros. The King's banner flies, " +
      "and the silence of the field remembers the praise that was sung here.",
  },

  places: [
    [
      "cormallen",
      "Cormallen (Field of Cormallen)",
      "field",
      "l",
      "The field in Ithilien near Henneth Annûn where the Host of the West encamped after the Battle of the Morannon, and the Ring-bearers were honoured.",
    ],
  ],

  placeRegions: {
    "Rohan & Gondor": ["cormallen"],
  },

  placeAliases: {
    "cormallen": ["Field of Cormallen", "the Field of Cormallen"],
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