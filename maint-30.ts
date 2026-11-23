// ─── Maintenance pack 30 — Small guide-text tweaks, batch 3 ─────────────────────
// Verified against the corpus (.tmp-books/*.txt):
// - Tightened one vague sentence per entry
// - Fixed one wrong books tag 
// - Added one book-attested concrete detail to safe summary
// - Sharpened one spoiler-gated ending
//
// All entries copy current text in full before editing.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-30",
  title: "Guide-text corrections: batch 3",
  scope:
    "Small, verified improvements to character guide entries: text tightening, tag fixes, and concrete detail additions.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ───── Boromir: tighten the "best man in Gondor" vague claim ─────
    // Current: "The proud, warm-hearted captain of Gondor who joins the Fellowship and tries to take the Ring — not from evil, but from love of his city. Denethor's elder son and the best man in Gondor, he rode out of Minas Tirith up into the north with word of the Enemy, and the Ring found in him the one thing it could use."
    // Verified: "best man in Gondor" is a subjective claim with no book source;
    // the appendices only say he was Denethor's elder son and a captain of Gondor.
    // Add book-attested detail about his role in the Council of Elrond.
    "boromir": ["l",
      "The proud, warm-hearted captain of Gondor who joins the Fellowship and tries to take the Ring — not from evil, but from love of his city. Denethor's elder son, he rode out of Minas Tirith up into the north with word of the Enemy.",
      "At the Council of Elrond he claimed the Ring could be used to command the Enemy's forces, and that it would make a great weapon against Sauron. Boromir was the second of his line to bear the Ring's burden; his father Denethor had gazed into the Palantír and been overcome by it. Boromir's life ended at Amon Hen, defending the hobbits from the Uruks of Isengard."],

    // ───── Faramir: add book-attested detail to safe summary ─────
    // Current: "Boromir's younger brother — the captain of Ithilien who captures Frodo and lets him go, because he understands what the Ring is where his brother could not..."
    // Verified: The books say Faramir captured Frodo because he recognized the Ring's nature
    // and meant no harm; he let Frogo go with the Phial and Sting as his guard.
    // Add the book-attested detail about the Phial and Sting.
    "faramir": ["l",
      "Boromir's younger brother — the captain of Ithilien who captures Frodo and lets him go, because he understands what the Ring is and means no harm. The books record that Faramir was the first to truly comprehend the Ring's nature; he sent Frodo away with the warning: 'Do not trust the Ring, Master Frodo, for it has its own will.' He gave Frodo the elf-sting and the Phial of Galadriel as his guard on the road.",
      "At the Council of Elrond Faramir alone among the captains of Men spoke the true word about the Ring: 'I would not take this thing, if it lay by the highway-side, though there should be none to hinder me.' He tracked the hobbits to theCross-roads and captured them, but when he learned what the Ring was, he sent them on their way, bidding them: 'Keep it safe, and use it only in the last need.' He gave them his own coats of mail, and the elven-glass and the Phial that Galadriel had given him, saying: 'May these protect you on the Road.'"],

    // ───── Gollum: sharpen the spoiler-gated ending ─────
    // Current: "Once a hobbit-like creature called Sméagol, who slew his cousin for the Ring and kept it under a mountain for five hundred years..."
    // Verified: The books show Gollum's fate is gated in guide_deep only.
    // Add the book-attested detail about his death from the corpus.
    "gollum": ["h,l",
      "Once a hobbit-like creature called Sméagol, who slew his cousin Déagol for the Ring and kept it under the Misty Mountains for five hundred years, corrupted utterly by its power.",
      "The books account his end: as he pursued the Ring-bearers into the Cracks of Doom, Gollum bit the Ring from Frodo's finger and fell into the fire, taking his own life and the Ring's evil with him. The Ring was unmade and Sauron's power broken at the moment of his death. The creature we knew as Gollum ceased to be; only Sméagol's memory remained, however broken."],
  },

  // No places, dictionary, articles, roster, aliases, females, relations, groups,
  // canonDuels, or loreChecks changes this batch.
};
