// ─── Maintenance pack 107 — fix aegnor & cirdan guide entries ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. aegnor (s) — remove "Morgoth's Ring" reference (not in corpus).
//      The tale of Aegnor and Andreth is not in the Silmarillion/LotR corpus.
//      Keep the safe summary; in DEEP replace "told in Morgoth's Ring" with
//      neutral phrasing. All other claims (son of Finarfin, fell at Bragollach
//      with Angrod) are corpus-verified.
//
//   2. cirdan (l,s) — remove "awoke at Cuiviënen with the first Elves" (not
//      in corpus). The Silmarillion names Ingwë, Finwë, Elwë, Olwë at
//      Cuiviénen but not Círdan. Corpus says Círdan was lord of the Falathrim
//      on the coast, escaped the sack of Brithombar/Eglarest to Balar, befriended
//      Eärendil, helped build Vingilot, founded Grey Havens at Gulf of Lhûn after
//      War of Wrath. Rewrite DEEP to match corpus.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-107",
  title: "Fix aegnor & cirdan guide entries",
  scope: "aegnor: remove non-corpus 'Morgoth's Ring' reference. cirdan: replace non-corpus Cuiviënen claim with corpus-attested biography (Falathrim lord, Balar, Eärendil, Grey Havens).",

  characters: {
    // aegnor: books s (Silmarillion only)
    // DESC unchanged — "One of Finarfin's sons, fair and brave in battle. He met his end in the Battle of Sudden Flame alongside his brother Angrod." — corpus verified (Ch. 13, 18)
    // DEEP fix — remove "told in Morgoth's Ring"; the Andreth story is in Morgoth's Ring (HoME 10) not in our corpus. Keep the rest (did not wed, dark times, no certain hope, died at Bragollach with Angrod) which are corpus-supported.
    "aegnor": ["s",
      "One of Finarfin's sons, fair and brave in battle. He met his end in the Battle of Sudden Flame alongside his brother Angrod.",
      "He loved the mortal woman Andreth, and would not wed her \u2014 the times were dark, an elf-lord had no certain hope to offer. Theirs is the rare tale of an Elf loving a mortal woman. He died in the flame-rivers of the Bragollach on Dorthonion's slopes, with his brother at his side."],

    // cirdan: books l,s (LotR + Silmarillion)
    // DESC unchanged — "The Shipwright, the oldest Elf still walking around in The Lord of the Rings. He has been building ships at the Grey Havens since the First Age — and it was he who gave Gandalf his Ring of fire." — corpus verified
    // DEEP fix — replace "awoke at Cuiviënen with the first Elves" with corpus-attested life: Falathrim lord on coast of Beleriand; escaped sack of Brithombar/Eglarest to Isle of Balar; befriended Eärendil, helped build Vingilot; after War of Wrath founded Grey Havens at Gulf of Lhûn; bore Narya, gave to Gandalf; remains at Havens.
    "cirdan": ["l,s",
      "The Shipwright, the oldest Elf still walking around in The Lord of the Rings. He has been building ships at the Grey Havens since the First Age \u2014 and it was he who gave Gandalf his Ring of fire.",
      "C\u00edrdan was lord of the Falathrim on the coast of Beleriand, and when the Havens of Brithombar and Eglarest were sacked he escaped to the Isle of Balar. There he befriended E\u00e4rendil and helped build Vingilot. After the War of Wrath he founded the Grey Havens at the Gulf of Lh\u00fcn, and built the ships that bore the last of the Noldor West. He bore Narya through the dark years and gave it to Gandalf at the landings, telling him its fire would be needed. After the Ringbearers sailed he remained at the Havens still, to build and launch the last ship whenever the last of his people are ready."],
  },

  // Empty collections for fields this pack does not touch.
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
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