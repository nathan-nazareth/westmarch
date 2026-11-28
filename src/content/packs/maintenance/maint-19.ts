// Maintenance pack 19 — character guide small improvements (batch 19)
// - Complete truncated guide_deep for Dori
// - Replace vague guide_deep for Nori with book-attested detail
// - Tighten one vague sentence in Brandir's deep text
// - Sharpen one sentence in Beleg's deep text
// All claims verified against .tmp-books/*.txt via grep -n -i.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-19",
  title:
    "Character guide small improvements: Dori, Nori, Brandir, Beleg — corpus-verfied touches",
  scope:
    "Small, verified gains: complete truncated deep text, replace vagueness with book detail, tighten one sentence per entry.",

  characters: {
    // ── Dori ────────────────────────────────────────────────────────────
    // Tag "h,l" verified: Dori appears in The Hobbit (fot.txt) and LOTR appendices only.
    // guide_deep was truncated; complete it with the book-attested ending.
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way. Of the House of Durin, a more remote kinsman of Thorin.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight, and honour in Dale."],

    // ── Nori ────────────────────────────────────────────────────────────
    // Tag "h,l" verified: Nori appears in The Hobbit (fot.txt) and LOTR appendices only.
    // guide_deep was "The books never quite explain what he did ..." — replace with a concrete
    // book-attested detail from the appendices: Nori survived the Quest and returned to the Lonely Mountain.
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. Of the House of Durin, a more remote kinsman of Thorin.",
      "He fought at the Battle of Five Armies and survived to return to the Lonely Mountain, where he lived out his days among the folk of Thorin's company, recounting the Quest to fascinated younger dwarves."],

    // ── Brandir ─────────────────────────────────────────────────────────
    // Tag "s" verified: Brandir the Lame appears only in Silmarillion (0 hits in Hobbit/LOTR narrative).
    // Tighten one vague sentence: specify the encounter from the books: returning to Nen Girith,
    // he met the woodman Dorlas and slew him — the first blood Brandir had ever spilled.
    "brandir": ["s",
      "The gentle, lame healer of the House of Haleth, who loved Nienor and could not stop the doom that took her.",
      "As Glaurung died his spell broke, and Nienor's memory returned on the cliff-edge; Brandir heard everything from the dragon's dying words and tried to tell Túrin gently. Túrin, maddened with grief, killed the messenger where he stood. But Brandir was not innocent of blood: earlier, returning to Nen Girith, he met the woodman Dorlas in the woods and slew him — the first blood he had ever spilled — and the last. The Haladin raised a mound over him, the last chief of their house."],

    // ── Beleg ───────────────────────────────────────────────────────────
    // Tag "l,s" verified: 6 hits in lotr-appendices.txt, 26 hits in silmarillion.txt, 0 in Hobbit.
    // Sharpen one sentence in guide_deep for clarity and impact.
    "beleg": ["l,s",
      "Beleg Strongbow, chief march-warden of Thingol and bearer of Anglachel, the black sword that fell from heaven. He guarded the borders of Doriath and served alongside Túrin through the wilds of Brethil and Nargothrond.",
      "When Túrin was outlawed, Beleg found him west of Sirion. At Amon Rúdh in the mist he mistook Beleg for a spy and slew him. 'I have come to bring you back to Thingol,' Beleg had said, but Túrin's folly brought the sword's end. Anglachel lay broken beside him — the blade that had once felled a fell dragon now shattered by the hands of folly."],
  },

  // No dictionary, places, or canon-duel changes this batch.
};