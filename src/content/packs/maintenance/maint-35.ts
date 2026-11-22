// ─── Maintenance pack 35 — Book-attribution fixes: Master of Lake-town, Fili, Kili ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. MASTER-OF-LAKE-TOWN — books tag fix. The Master of Lake-town (Esgaroth)
//    appears in LOTR Appendix A (Durin's Folk / Battle of Five Armies section).
//    Current tag "h" → corrected to "h,l".
//
// 2. FILI — books tag fix. Fíli son of Dáin appears in LOTR Appendix A
//    as one of Thorin's nephews who fell at the Battle of Five Armies.
//    Current tag "h" → corrected to "h,l".
//
// 3. KILI — books tag fix. Kíli son of Dáin appears in LOTR Appendix A
//    as one of Thorin's nephews who fell at the Battle of Five Armies.
//    Current tag "h" → corrected to "h,l".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-35",
  title: "Book-attribution fixes: Master of Lake-town, Fili, Kili",
  scope: "Fix books tags for three characters that only have 'h' but appear in LOTR Appendices too",

  characters: {
    // ── Master of Lake-town: books tag "h" → "h,l" ──
    "master-of-lake-town": ["h,l",
      "The elected boss of Esgaroth — greedy, pompous, and first out of town with the treasury when Smaug falls. Tolkien's jab at elected officials everywhere.",
      "When the dragon burned the town, the Master seized the treasury's best boat and fled the ruin he had done nothing to prevent, crying about lake-men and their ingratitude. He carried his gold out into the waste, where men said his companions left him or worse; the town chose Bard to rule before the year was out."],

    // ── Fili: books tag "h" → "h,l" ──
    "fili": ["h,l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Dáin, and the songs of Erebor name the three together."],

    // ── Kili: books tag "h" → "h,l" ──
    "kili": ["h,l",
      "The younger nephew — the fastest, friendliest Dwarf of the company. Falls beside Fíli and Thorin at the last.",
      "He was the company's scout and finest bow, and he died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king."],
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeDeep: {},
  placeRegions: {},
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