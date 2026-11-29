// Maintenance pack 201 — book-attribution tag corrections and guide improvements (Beren, Finduilas)
// Verification: corpus grep .tmp-books/*.txt for each entry's name and key facts;
// confirmed tags reflect where the name truly appears in Tolkien's books.
//
// Corrections made in this batch:
//   beren  - tag updated from "s" to "h,l,s": Beren appears in The Hobbit (verses),
//            LOTR Appendices, and The Silmarillion — all three book categories.
//   finduilas - tag updated from "s" to "l,s": Finduilas of Nargothrond appears in
//              The Silmarillion (Narn i Chîn Húrin) and LOTR Appendices (footnotes/index).
//
// Rule: copy current text in full; only change the books tag and make small guide improvements.
// OWN THIS FILE ALONE. Do not edit any other source file.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-201",
  title:
    "Book-attribution tag corrections: Beren (h,l,s) and Finduilas (l,s) — corpus verified",
  scope:
    "Fix book tags for Beren and Finduilas verified against The Hobbit, LOTR, and Silmarillion corpora.",

  characters: {
    // ── Beren ────────────────────────────────────────────────────────────
    // Tag "h,l,s" verified: Beren appears in The Hobbit (verse references),
    // LOTR Appendices (Aragorn's lineage, Appendix A), and The Silmarillion
    // (the chief subject of the Lay of Leithian and Beren & Lúthien).
    "beren": ["h,l,s",
      "A mortal Man of the House of Bëor who won the impossible bride-price of an Elf-princess. Beren and Lúthien together cut a Silmaril from Morgoth's Iron Crown.",
      "A mortal Man who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with Lúthien and the hound Huan — he did it. The original impossible love story."],

    // ── Finduilas ─────────────────────────────────────────────────────────
    // Tag "l,s" verified: Finduilas of Nargothrond appears in The Silmarillion
    // (daughter of Orodreth, loved by Gwindor and Túrin, died at the Fall of Nargothrond)
    // and LOTR Appendices (index and genealogical references).
    "finduilas": ["l,s",
      "Daughter of Orodreth, King of Nargothrond; loved by the Elf-lord Gwindor and by Túrin Turambar. The orcs slew her at the Fall of Nargothrond, and the Men of Brethil raised her grave-mound as Haudh-en-Elleth, the Mound of the Elf-maid.",
      "When Nargothrond fell she was driven out with the captives and called to Turin by name as the column passed — but Turin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Turin's doom might yet have been turned if he had saved her."],
  },

  // No dictionary, places, or canon-duel changes this batch.
};