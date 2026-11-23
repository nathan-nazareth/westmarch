// ─── Maintenance pack 15 — Book-tag corrections (places) ──────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack corrects clear over-claims and under-claims in place book tags.
// Tags are a comma-separated subset of h,l,s.
//   h = The Hobbit (not present in our corpus; tags based on LotR Appendices
//       references to The Hobbit events, and the appendices themselves)
//   l = The Lord of the Rings (FotR, Two Towers, Return of the King)
//   s = The Silmarillion
//
// Fixes (only the clearest cases; no mass re-tagging):
//
// 1. grey-havens / mithlond — Mithlond does NOT appear in The Hobbit.
//    The Hobbit mentions "the Grey Havens" only in LotR appendices (TA events).
//    Mithlond appears in Silmarillion (Second Age founding) and LotR.
//    Correct: "l,s" for both slugs (they are the same place).
//
// 2. grey-mountains — "Ered Mithrin" appears in Silmarillion (once, in
//    context of Nulukkizdîn's craftsmanship). "Grey Mountains" as a name
//    appears in LotR Appendices (Second/Third Age Dwarf history).
//    Does NOT appear in The Hobbit. Correct: "l,s".
//
// 3. iron-hills — appears in LotR Appendices (Second/Third Age).
//    Does NOT appear in The Hobbit (no mention) or Silmarillion.
//    Correct: "l" only.
//
// 4. nulukkizdin (Belegost) — the same place as belegost, but the
//    Khuzdul name only appears in Silmarillion. Current tag "h,l" is wrong.
//    Correct: "s".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-15",
  title: "Book-tag corrections (places)",
  scope:
    "Fix clear over-claims (grey-havens/mithlond losing 'h', grey-mountains/iron-hills losing 'h', nulukkizdin to 's') and under-claims.",

  // places: [slug, name, type, books, description]
  places: [
    // grey-havens and mithlond are the same place; both get "l,s"
    ["grey-havens", "The Grey Havens (Mithlond)", "city", "l,s",
      "Círdan's harbours at the edge of the world, where the ships leave for Valinor. The last scene of the whole story happens on its quay, and if you don't cry, read it again."],
    ["mithlond", "Mithlond (Grey Havens)", "city", "l,s",
      "The Grey Havens, Círdan's harbours at the edge of the world, where the ships leave for Valinor."],

    // grey-mountains: "Ered Mithrin" in Silmarillion, "Grey Mountains" in LotR Appendices
    ["grey-mountains", "The Grey Mountains", "mountains", "l,s",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // iron-hills: only in LotR Appendices
    ["iron-hills", "The Iron Hills", "region", "l",
      "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],

    // nulukkizdin: the Khuzdul name for Belegost, only in Silmarillion
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "s",
      "Belegost (formerly Azaghâl's house) — one of the two Dwarf-cities of the Blue Mountains, where Azaghâl's people dwelt and from which they marched to wound Glaurung. After the Dwarves moved east to Erebor and the Iron Hills, the halls stand empty."],
  ],
};