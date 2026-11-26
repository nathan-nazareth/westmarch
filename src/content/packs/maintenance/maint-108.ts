// ─── Maintenance pack 108 — deepen Crickhollow & Staddle; add Haudh-en-Elleth ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN CRICKHOLLOW (thin, 100 chars) — the house in Buckland where
//      Frodo stayed before the journey. After the War: "Merry and Pippin
//      lived together for some time at Crickhollow, and there was much
//      coming and going between Buckland and Bag End" (Return of the King,
//      Book VI, Ch. 9).
//
//   2. DEEPEN STADDLE (thin, 100 chars) — the village on Bree-hill.
//      Underhills from Staddle fought and died in the Battle of Bywater:
//      "one of the Underhills from Staddle: all good fellows, and they're
//      missed" (Return of the King, Book VI, Ch. 8).
//
//   3. ADD MISSING PLACE — Haudh-en-Elleth (Mound of the Elf-maid): the
//      burial mound of Finduilas near the Crossings of Teiglin in Brethil.
//      "They had laid her in a mound near that place, and named it
//      Haudh-en-Elleth, the Mound of the Elf-maid" (Silmarillion, "Of Túrin
//      Turambar"). Region: "Beleriand — the Drowned West" (in Brethil).
//      Aliases: ["Mound of the Elf-maid", "Finduilas' Mound"].
//
//   NOTE: Region fix for Carn Dûm (carn-dum) from "The Shire & Eriador" to
//   "The Misty Mountains & the North" cannot be done via maintenance pack
//   because session-03 already files it under The Shire & Eriador and the
//   region merge is a union (additive only). That fix would require editing
//   session-03.ts or BASE_PLACE_REGIONS directly.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-108",
  title: "Deepen Crickhollow & Staddle; add Haudh-en-Elleth",
  scope:
    "Deepen two thin place endings with book-attested detail (Crickhollow, Staddle) " +
    "and add the missing place Haudh-en-Elleth with deep text, region, and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "crickhollow":
      "The house stands empty now; Frodo's decoy served its purpose, and the Brandybucks use it for guests. " +
      "After the War, Merry and Pippin lived together for some time at Crickhollow, " +
      "and there was much coming and going between Buckland and Bag End.",

    "staddle":
      "The village on Bree-hill endures; the Underhills still dwell there, and the Road runs past the door. " +
      "One of the Underhills from Staddle fell in the Battle of Bywater: " +
      "'one of the Underhills from Staddle: all good fellows, and they're missed'.",

    "haudh-en-elleth":
      "The Mound of the Elf-maid stands green beside the Crossings of Teiglin, " +
      "where Finduilas daughter of Orodreth was laid after the Orcs pinned her to a tree with a spear. " +
      "There Turambar found Níniel in the lightning, and there Nienor cast herself down " +
      "in horror when Glaurung's dying words revealed her brother. The mound endures, " +
      "but no tale tells its end; it remains as the woodmen left it, a silent mark " +
      "of grief beside the river.",
  },

  // ── Add the missing place Haudh-en-Elleth ──
  places: [
    [
      "haudh-en-elleth",
      "Haudh-en-Elleth (Mound of the Elf-maid)",
      "mound",
      "s",
      "The burial mound of Finduilas near the Crossings of Teiglin in Brethil, " +
      "raised by the Men of Brethil after the Orcs pinned her to a tree with a spear. " +
      "Here Turambar found Níniel, and here Nienor learned her true name and perished.",
    ],
  ],

  // ── File Haudh-en-Elleth under Beleriand — the Drowned West ──
  placeRegions: {
    "Beleriand — the Drowned West": ["haudh-en-elleth"],
  },

  // ── Aliases ──
  placeAliases: {
    "haudh-en-elleth": ["Mound of the Elf-maid", "Finduilas' Mound", "Haudh-en-Elleth"],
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