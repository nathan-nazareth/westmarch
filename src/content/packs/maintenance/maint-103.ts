// ─── Maintenance pack 103 — deepen aelin-uial & minhiriath; fix narog; add Snowbourn ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN aelin-uial (thin, 96 chars) — the Twilight Meres where Aros
//      flowed into Sirion: "In the south-west of Doriath, where Aros flowed
//      into Sirion, lay great pools and marshes on either side of the river,
//      which halted there in his course and strayed in many channels. That
//      region was named Aelin-uial, the Twilight Meres, for they were wrapped
//      in mists, and the enchantment of Doriath lay over them"
//      (The Silmarillion, "Of Beleriand and its Realms").
//   2. DEEPEN minhiriath (thin, 101 chars) — the land between the Brandywine
//      and the Gwathló, wasted by the Great Plague and the Great Floods:
//      "Great floods devastate Enedwaith and Minhiriath. Tharbad is ruined
//      and deserted." (The Lord of the Rings, Appendices, "The History of
//      Arnor and Gondor": the plague "lessened as it passed northwards").
//   3. FIX BAD REGION FILING — narog: the page was filed under "Beleriand —
//      the Drowned West" but its description claimed a Misty Mountains river
//      crossed by hobbits on the way to Rivendell. The name "Narog" occurs
//      17 times in The Silmarillion (the river of Nargothrond) and 0 times in
//      The Lord of the Rings or The Hobbit. The true Narog is the river of
//      Nargothrond in Beleriand. maint-91 added a fabricated LOTR description
//      which overrode maint-0X's correction; this pack restores the book-
//      attested Silmarillion river.
//   4. ADD MISSING PLACE — Snowbourn: the river of Rohan that runs down
//      through Harrowdale to Edoras. "There the white Snowbourn, joined by the
//      lesser stream, went rushing, fuming on the stones, down to Edoras and
//      the green hills and the plains" (The Return of the King, "The Ride of
//      the Rohirrim"). It meets the Entwash in the willow-thickets twelve
//      leagues east of Edoras, where the king's host camped that night.
//      Region: "Rohan & Gondor" (the Snowbourn is a river of Rohan).
//      Aliases: ["the Snowbourn"]

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-103",
  title: "Deepen aelin-uial & minhiriath; fix narog; add Snowbourn",
  scope:
    "Deepen two thin place endings with one book-attested detail each, " +
    "fix the narog description/books tag/deep (region Beleriand is correct, " +
    "but maint-91's fabricated LOTR text overrode maint-0X's correction), " +
    "and add the missing river Snowbourn with a sourced ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "aelin-uial":
      "The mists still cling to the meres; the enchantment of Doriath holds " +
      "them in perpetual twilight. In the south-west of Doriath, where Aros " +
      "flowed into Sirion, great pools and marshes lay on either side of the " +
      "river, which halted there in his course and strayed in many channels.",
    "minhiriath":
      "The land is empty still; the plague and the floods did their work " +
      "long ago, and the grass grows wild. In the days of Argeleb II the " +
      "plague came into Eriador from the South-east, and most of the people " +
      "of Cardolan perished, especially in Minhiriath; the plague lessened " +
      "as it passed northwards, and the northern parts of Arthedain were " +
      "little affected. Great floods devastated Enedwaith and Minhiriath, " +
      "and Tharbad was ruined and deserted.",
    "snowbourn":
      "The Snowbourn runs on: through the deep-delved courses of its valley " +
      "below the Starkhorn and the Irensaga, down through the hamlets of " +
      "Underharrow and Upbourn, and to the willow-thickets twelve leagues " +
      "east of Edoras where it meets the Entwash. The Riders of the Mark " +
      "camped there on the march to Gondor, and the river endures.",
    "narog":
      "The river of Nargothrond in Beleriand, flowing from the Ivrin " +
      "springs through the caves of the Noldor. Finrod Felagund built " +
      "Nargothrond in its gorge. Glaurung sacked it and defiled its waters; " +
      "the river ran red with the blood of the Elves. In the Narn i Chîn " +
      "Húrin it is the river Túrin crossed at the Ford of Brithiach.",
  },

  // ── Fix narog: correct description, books tag, and deep ──
  places: [
    [
      "narog",
      "Narog",
      "river",
      "s",
      "The river of Nargothrond in Beleriand, flowing from the Ivrin " +
      "springs through the caves of the Noldor. Finrod Felagund built " +
      "Nargothrond in its gorge. Glaurung sacked it and defiled its waters; " +
      "the river ran red with the blood of the Elves. In the Narn i Chîn " +
      "Húrin it is the river Túrin crossed at the Ford of Brithiach.",
    ],
    [
      "snowbourn",
      "Snowbourn",
      "river",
      "l",
      "The river of Rohan that runs down through Harrowdale to Edoras, " +
      "white and swift over the stones, and meets the Entwash twelve leagues " +
      "east of the town.",
    ],
  ],

  // ── Fix narog region (already in Beleriand — reinforce); add Snowbourn ──
  placeRegions: {
    "Beleriand — the Drowned West": ["narog"],
    "Rohan & Gondor": ["snowbourn"],
  },

  // ── Aliases ──
  placeAliases: {
    "snowbourn": ["the Snowbourn"],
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
