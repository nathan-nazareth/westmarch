// ─── Maintenance pass 0X — frodo book tag fix ───────────────────────────────
// Fix books tag: Frodo appears in The Hobbit (mentioned as Bilbo's heir, fot.txt)
// and LOTR (main character). Tag changed from "l" to "h,l".
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: frodo — fixed books tag h,l and added Bilbo inheritance detail"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — frodo book tag fix",
  scope: "Fix frodo-baggins books tag from l to h,l and add book-attested detail about Bilbo inheritance.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Frodo: fix books tag l → h,l (The Hobbit + LOTR); add detail: inherited Ring from Bilbo
    "frodo-baggins": ["h,l",
      "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."
    ],
  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};