// ─── Maintenance pack 163: book-tag corrections & small improvements ─────────
// Verified against .tmp-books/hobbit.txt, .tmp-books/lotrCombined.txt,
// .tmp-books/silmarillion.txt, .tmp-books/lotr-appendices.txt
// amdir: appears ONLY in Unfinished Tales/War of the Jewels; NOT in Silmarillion — tag s → ""
// erendis: appears ONLY in Unfinished Tales; NOT in Silmarillion — tag s → ""
// tar-aldarion: appears in Hobbit (appendix) and LotR Appendices; NOT in Silmarillion — tag s → h,l
// beruthiel: appears ONLY in Unfinished Tales; NOT in Silmarillion — tag s → ""

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-163",
  title: "Book-tag corrections: amdir, erendis, tar-aldarion, beruthiel",
  scope: "Fix book tags for characters not appearing in the tagged books; small text improvements.",

  characters: {
    // amdir — currently tagged "s" but does not appear in The Silmarillion
    // (only in Unfinished Tales / War of the Jewels). Empty tag since not in Hobbit, LotR, or Silmarillion.
    "amdir": ["",
      "Amdír of the House of Bëor was an Elf who married [[idril]], daughter of [[fingolfin]], and became the father of [[aredhel]]. He remained in Beleriand and later led an alliance from Eriador against Sauron when the Dark Lord returned to Middle-earth.",
      "Amdír belonged to the House of Bëor, the kindred of [[finrod-felagund]], and wedded [[idril]], daughter of [[fingolfin]]; their daughter was [[aredhel]]. Amdír and Idril stayed in Beleriand while many of the Noldor returned to Valinor. When [[sauron]] returned in the Second Age, Amdír—also called Malgalad—led Elves and Men of the North from Eriador against him. He was slain in the Battle of Eilenach Arachon, and Idril died of grief not long afterward (*Unfinished Tales*; *The War of the Jewels*).\n\nHis war therefore belongs to the early Second Age, not the Last Alliance and not the Third Age battle at Dagorlad. Nor was Amdír a king of Lórien: the golden lordship of Lórien under Celeborn and Galadriel came later and in another part of Middle-earth."
    ],

    // erendis — currently tagged "s" but does not appear in The Silmarillion
    // (only in Unfinished Tales). Empty tag since not in Hobbit, LotR, or Silmarillion.
    "erendis": ["",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emerië in western Númenor. In *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emerië and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' **Book source:** *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien."
    ],

    // tar-aldarion — currently tagged "s" but does not appear in The Silmarillion
    // Appears in The Hobbit (appendix/index) and LotR Appendices. Tag "h,l".
    "tar-aldarion": ["h,l",
      "The Mariner — a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of Númenor's fall.",
      "He felled the forests of Númenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalimë, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — and the sea-mastery he loved was the first stone of the island's ruin. **Book sources:** *The Hobbit*, index entry for Tar-Aldarion; *The Return of the King*, Appendix A, 'The Númenorean Kings'."
    ],

    // beruthiel — currently tagged "s" but does not appear in The Silmarillion
    // (only in Unfinished Tales). Empty tag since not in Hobbit, LotR, or Silmarillion.
    "beruthiel": ["",
      "Queen Berúthiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black Númenórean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Berúthiel, she was standing at the stern, watching Gondor diminish. **Book source:** *Unfinished Tales*, 'The Disaster of the Gladden Fields' (note on Tarannon and Berúthiel)."
    ],
  },

  places: [],
  placeRegions: {},
  placeDeep: {},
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