// Maintenance pack: book-attribution corrections (batch 39)
// Fixes clear over-claims and under-claims found by corpus sweep against
// .tmp-books/*.txt (LotR + Silmarillion; The Hobbit not in corpus).
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus:
//
// Places (session-06):
//   dorwinion: appears ONLY in The Hobbit; 0× in LotR corpus, 0× in Silmarillion corpus
//     → tag s,l → h
//   rhun-sea: appears in LotR Appendices; 0× in Silmarillion corpus
//     → tag s,l → l
//
// Dictionary fixes (mithril h,l,s → h,l; ithildin l,s → l) must be applied to
// BASE_DICTIONARY in dictionary.ts directly, as dictionary uses list merge.
//
// Every row copied in full from the pack that owns it; only the books tag changed.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-116",
  title: "Book-attribution corrections: batch 39",
  scope: "Fix 2 places (dorwinion, rhun-sea) from session-06 verified against corpus. dorwinion s,l → h (only in The Hobbit); rhun-sea s,l → l (not in Silmarillion). Dictionary fixes (mithril, ithildin) applied to base dictionary.ts directly.",

  // Places: keyed by slug; later packs override. Copy full [slug, name, type, books, description].
  places: [
    // dorwinion: appears ONLY in The Hobbit; 0× in LotR corpus, 0× in Silmarillion corpus — tag s,l → h
    ["dorwinion", "Dorwinion", "region", "h", "The fertile land on the north-western shores of the Sea of Rhûn, famous for its potent wine traded to Laketown and the Woodland Realm."],

    // rhun-sea: appears in LotR Appendices; 0× in Silmarillion corpus — tag s,l → l
    ["rhun-sea", "Rhûn (Sea of Rhûn)", "sea", "l", "The large inland sea in eastern Middle-earth around which the Easterlings dwelt, fed by the River Running (Carnen)."],
  ],

  // Place deep entries copied from session-06 with corrected tags (only books tag changed)
  placeDeep: {
    "dorwinion": "The wine still flows; the vines grow on the shores of the Sea of Rhûn, the Dorwinion merchants trade with Laketown, and the vintage is famous.",
    "rhun-sea": "The inland sea endures; the Easterlings dwell on its shores, the River Running feeds it, and the Blue Wizards' work is untold.",
  },

  // Place aliases copied from session-06
  placeAliases: {
    "dorwinion": [],
    "rhun-sea": ["Sea of Rhûn"],
  },
};