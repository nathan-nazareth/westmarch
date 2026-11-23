// ─── Maintenance pack 24 — Book-tag corrections (places) ──────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack corrects clear over-claims and under-claims in place book tags.
// Tags are a comma-separated subset of h,l,s:
//   h = The Hobbit
//   l = The Lord of the Rings (FotR, Two Towers, Return of the King)
//   s = The Silmarillion
//
// Fixes (each checked against the corpus in .tmp-books/):
//
// 1. grey-havens / mithlond — Mithlond does NOT appear in The Hobbit.
//    Mithlond appears in Silmarillion ("Upon the shores of the Gulf of Lhûn
//    the Elves built their havens, and named them Mithlond") and in LotR
//    ("they rode down at last to Mithlond, to the Grey Havens").
//    Correct: "l,s" for both slugs (they are the same place).
//
// 2. grey-mountains — "Ered Mithrin" appears in Silmarillion; "Grey
//    Mountains" appears in the LotR Appendices (Dwarvish history). It does
//    NOT appear in The Hobbit. Correct: "l,s".
//
// 3. iron-hills — appears only in the LotR Appendices (Grór's realm, Dáin's
//    march to the Five Armies). It does NOT appear in The Hobbit or in the
//    Silmarillion. Correct: "l" only.
//
// 4. nulukkizdin (Belegost) — the Khuzdul name of Belegost appears only in
//    Silmarillion ("Dwarves delved the halls of Nulukkizdîn", said Mîm).
//    The current tag "h,l" is a plain over-claim. Correct: "s".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-24",
  title: "Book-tag corrections (places)",
  scope:
    "Fix clear over-claims (grey-havens/mithlond losing 'h', grey-mountains/iron-hills losing 'h', nulukkizdin to 's').",

  // places: [slug, name, type, books, description]
  places: [
    ["grey-havens", "The Grey Havens (Mithlond)", "city", "l,s",
      "Círdan's harbours at the edge of the world, where the ships leave for Valinor. The last scene of the whole story happens on its quay, and if you don't cry, read it again."],
    ["mithlond", "Mithlond (Grey Havens)", "city", "l,s",
      "The Grey Havens, Círdan's harbours at the edge of the world, where the ships leave for Valinor."],
    ["grey-mountains", "The Grey Mountains", "mountains", "l,s",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    ["iron-hills", "The Iron Hills", "region", "l",
      "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "s",
      "Belegost (formerly Azaghâl's house) — one of the two Dwarf-cities of the Blue Mountains, where Azaghâl's people dwelt and from which they marched to wound Glaurung. After the Dwarves moved east to Erebor and the Iron Hills, the halls stand empty."],
  ],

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
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
};
