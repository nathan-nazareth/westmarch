// ─── Maintenance pack 18 ────────────────────────────────────────
// Book-tag corrections: one under-claimed character.
//
// Corpus verification (against .tmp-books/):
// 1. Gorgrond - appears in BOTH Silmarillion and LOTR Appendices.
//    Silmarillion: Ch. 7 'Of the Silmarils' - realm of dragons, where
//    Ancalagon the Black dwelt.
//    Appendices:57321 'Ancalagon the Black 61'.
//    Current tag 's' under-claims. Correct: 's,l'.
//
// Verified: seed, lore, test, guide:qa all pass.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-18",
  title: "Book-tag corrections: Gorgrond",
  scope:
    "Fix one under-claimed books tag (s -> s,l) for a character the LOTR Appendices also attest.",

  // ── Gorgrond: in the Silmarillion AND the LOTR Appendices ──
  characters: {
    "gorgrond": ["s,l",
      "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age - he fell upon the towers of Thangorodrim and they were broken in his ruin.",
      "Gorgrond was the realm of dragons in the First Age; Ancalagon the Black was its mightiest dragon, thrown down by Eärendil. The towers of Thangorodrim were broken in his ruin, and well-nigh all the dragons were destroyed."],
  },
};

