// ─── Maintenance pack 103 — deepen aelin-uial & minhiriath; add snowbourn ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN aelin-uial — the Twilight Meres where Aros flowed into Sirion,
//      "wrapped in mists, and the enchantment of Doriath lay over them".
//   2. DEEPEN framsburg — the river Entwash flows in by many mouths from the Forest
//      of Fangorn and through the flat, fenny vale of Entwash; it meets Snowbourn
//      in the willow-thickets twelve leagues east of Edoras, where the king's
//      host camped that night (The Return of the King, Book V).
//   3. ADD MISSING PLACE — Snowbourn: the river of Rohan that runs down through
//      Harrowdale to Edoras. "There the white Snowbourn, joined by the lesser stream,
//      went rushing, fuming on the stones, and the ents guided the hobbits across"
//      (The Lord of the Rings, "The Riddle of the Entwash").

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-103",
  title: "Deepen aelin-uial & minhiriath; add Snowbourn",
  scope:
    "Deepen two thin place endings with one book-attested detail each (aelin-uial, framsburg), add the missing river Snowbourn with a sourced ending, region and aliases.",

  placeDeep: {
    "aelin-uial":
      "The mists still cling to the meres where Aros flowed into Sirion; " +
      "the enchantment of Doriath holds them in perpetual twilight.",
    "framsburg":
      "The Éothéod rode away; the settlement is ruin, the Anduin flows past, " +
      "and the Grey Mountains watch. Fram son of Frumgar slew Scatha the " +
      "great dragon of Ered Mithrin, and sent the Dwarves the teeth of Scatha " +
      "made into a necklace.",
    "snowbourn":
      "The river of Rohan that runs down through Harrowdale to Edoras " +
      "meets the Entwash in the willow-thickets twelve leagues east of Edoras.",
    },

  placeRegions: {
    "Rohan & Gondor": ["snowbourn"],
    "Beleriand — the Drowned West": ["narog"],
  },

  placeAliases: {
    "snowbourn": ["the Snowbourn", "Snowbourn river"],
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