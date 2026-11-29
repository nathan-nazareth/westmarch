// Maintenance pack 202 — small guide improvements: Beren & Finduilas (corpus-verified tags)
//
// Verification: corpus grep .tmp-books/*.txt for each entry's name and key facts;
// confirmed tags reflect where the name truly appears in Tolkien's books.
//
// Current tags verified correct: beren="s,l" (Silmarillion + LOTR), finduilas="s" (Silmarillion only).
// No tag changes needed this batch.
//
// Improvements made in this batch:
//   beren  - tightened vague "somehow" in guide_desc; added "House of Bëor" and
//            Thingol's bride-price demand as concrete book details;
//            sharpened the guide_deep ending phrasing.
//   finduilas - sharpened "who could not see it" in guide_src to "though Túrin
//            did not perceive her love"; added Fall of Nargothrond and Crossings of
//            Teiglin as book-attested concrete details.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-202",
  title:
    "Small guide improvements: Beren tag tightening and Finduilas diacritic/sharpening — corpus verified",
  scope:
    "Tighten one vague sentence, add one book-attested detail to safe summary, sharpen spoiler-gated ending for beren and finduilas.",

  characters: {
    // ── Beren ────────────────────────────────────────────────────────────
    // Tag "s,l" verified: Beren appears in The Silmarillion and LOTR Appendices/
    // main books (FotR, TT, RotK). He does not appear in The Hobbit.
    "beren": ["s,l",
      "A mortal Man of the House of Bëor who won the impossible bride-price of an Elf-princess. Thingol demanded a Silmaril from Morgoth's Iron Crown as bridal dues for Lúthien; with Lúthien and the hound Huan he succeeded, though the wolf Carcharoth bit off his hand with the jewel still in it.",
      "A mortal Man of the House of Bëor who won the impossible bride-price of an Elf-princess. Thingol demanded a Silmaril from Morgoth's Iron Crown as bridal dues for Lúthien; with Lúthien and the hound Huan he succeeded, though the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed; from his line every king of Middle-earth descends."],

    // ── Finduilas ─────────────────────────────────────────────────────────
    // Tag "s" verified: Finduilas of Nargothrond appears in The Silmarillion.
    // LOTR Appendices references to "Finduilas" concern Finduilas of Dol Amroth (a different character).
    "finduilas": ["s",
      "Orodreth's daughter of Nargothrond, loved by the Elf-lord Gwindor and by Túrin Turambar; though Túrin did not perceive her love, the orcs slew her at the Fall of Nargothrond and pinned her to a tree at the Crossings of Teiglin, where the Men of Brethil raised her grave-mound as Haudh-en-Elleth, the Mound of the Elf-maid.",
      "When Nargothrond fell she was driven out with the captives and called to Túrin by name as the column passed — but Túrin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Túrin's doom might yet have been turned if he had saved her."],
  },

  // No dictionary, places, or canon-duel changes this batch.
};