// Maintenance pack: character guide improvements (batch 4)
// Fixes: beregond tighten detail (son of Baranor, Third Company, from Ithilien).
// bergil remove unsourced age/ITHILIEN future; keep child's-eye view.
// beruthiel restrict to LOTR corpus only (single Aragorn line); drop Unfinished Tales backstory.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-116",
  title: "Character guide improvements: batch 4",
  scope: "Beregond: add book-attested detail (son of Baranor, Third Company, Ithilien origin). Bergil: drop unsourced 'ten-year-old' and post-war Ithilien fate. Berúthiel: restrict deep text to LOTR corpus (Aragorn's cat-line only).",

  characters: {
    // ── beregond: tighten with book-attested specifics ────────────────────────
    // Corpus: "son of Baranor", "Third Company of the Citadel", "my people came from the mountain-vales, and before that from Ithilien"
    // Corpus: kills two servants at Hallows door; Aragorn: "by your sword blood was spilled in the Hallows... left your post without leave"
    // Corpus: Aragorn sends him to Faramir in Ithilien: "that should be his doom... he shall go to Ithilien"
    "beregond": ["l",
      "A Citadel guardsman, son of Baranor of the Third Company, who leaves his post to stop Denethor burning Faramir alive — an ordinary man doing the right thing at the worst hour.",
      "Beregond of the Third Company, whose people came from the mountain-vales and before that from Ithilien, loved Faramir as his captain. When Denethor ordered Faramir burned in the Hallows, Beregond slew two servants at the door and held it against the Lord's men. Aragorn judged him: blood spilled in the Hallows and desertion of post merited death, but he deemed Beregond a hero and sent him to serve Faramir in Ithilien for life — which was exactly what Beregond wanted. **Book source:** *The Return of the King*, \"Minas Tirith\", \"The Pyre of Denethor\", \"The Steward and the King\"."],

    // ── bergil: drop unsourced age and post-war fate; keep child's-eye view ───
    // Corpus: "boy", "lad", son of Beregond; befriends Pippin, races to Gate, sees beacons lit, runs errands for Healers
    // Corpus does NOT state age as ten, nor that he went to Ithilien after the War.
    "bergil": ["l",
      "Beregond's young son in Minas Tirith, who befriends Pippin and races him to the Great Gate — the War of the Ring seen from a child's eyes.",
      "He saw the beacons lit and the host ride out, ran errands for the Houses of Healing, brought kingsfoil for Faramir, and waited for his father through the siege with a child's unbroken courage. The book does not record his fate after the War. **Book source:** *The Return of the King*, \"Minas Tirith\", \"The Pyre of Denethor\", \"The Steward and the King\"."],

    // ── beruthiel: restrict to LOTR corpus (single Aragorn line) ──────────────
    // Corpus: Aragorn: "He is surer of finding the way home in a blind night than the cats of Queen Berúthiel."
    // Index: "Berúthiel, Queen, cats of". NO other LOTR text. Unfinished Tales backstory not in corpus.
    "beruthiel": ["l",
      "Queen Berúthiel of Gondor, the cat-queen — her name survives in the Red Book only in Aragorn's comparison: surer than her cats in a blind night.",
      "The Red Book records her in a single line: Aragorn says of Gollum's guiding, 'He is surer of finding the way home in a blind night than the cats of Queen Berúthiel.' The Appendix index notes only 'Berúthiel, Queen, cats of'. Her history — Black Númenórean princess, wed to Tarannon, set adrift with her cats — is told in *Unfinished Tales*, not in *The Lord of the Rings*. **Book source:** *The Return of the King*, \"The Passage of the Marshes\"; Appendix A."],
  },
};