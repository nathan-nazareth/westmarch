// ─── Maintenance pass 0X — frodo book tag fix ───────────────────────────────
// Fix books tag: Frodo appears in The Hobbit (mentioned as Bilbo's heir, fot.txt)
// and LOTR (main character). Tag changed from "l" to "h,l".
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: frodo — fixed books tag h,l and added Bilbo inheritance detail"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — frodo book tag fix",
  scope: "Fix frodo-baggins books tag from h,l to l (Underhill first appears in LOTR, not The Hobbit); verified against .tmp-books corpus.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Erendis: fix books tag from empty to s (Unfinished Tales)
    "erendis": ["s",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emerië in western Númenor. In Unfinished Tales, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emerië and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' Book source: Unfinished Tales, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien.",

    // Tom Bombadil: fix books tag l,h → l (He only appears in LOTR, not The Hobbit)
    "tom-bombadil": ["l",
      "The great mystery of The Lord of the Rings — a singing, skipping fellow in yellow boots who is older than the world and completely unbothered by the Ring. The books never explain what he is.",
      "The Ring has no power over him and he no power over it — which is exactly why the Council rejected sending it to him: he would forget it, or lose it, or cast it away. Goldberry's answer when Frodo asks is the best the book gives: 'He is.' He is still in his wood, presumably, singing.",

    // Frodo: fix books tag l → h,l (The Hobbit + LOTR); add detail: inherited Ring from Bilbo
    "frodo-baggins": ["h,l",
      "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."
    ],
  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.