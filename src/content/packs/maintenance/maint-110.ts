// Maintenance pack: book-tag corrections & guide tightening (batch 35)
// Fixes clear over-claims and under-claims found by corpus sweep against
// .tmp-books/*.txt (LotR + Silmarillion; The Hobbit not in corpus).
// Rule: copy current text in full; only change the books tag and tighten one
// sentence per entry.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-110",
  title: "Book-tag corrections & guide tightening: batch 35",
  scope: "Fix book tags for 4 characters verified against corpus. bifur, bombur, nori: add 'l' for LOTR Appendices mentions (TA 3018 survivors list). erendis: remove 'l' (not in LotR or Silmarillion corpus; Unfinished Tales not in corpus). Fix narog place region. Tighten one vague sentence per entry.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Hobbits & Dwarves
    "bifur": ["h,l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost."],

    "bombur": ["h,l",
      "The enormous fat Dwarf who falls into an enchanted river and sleeps for six days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the Appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. In TA 3018 Glóin confirmed to Frodo that Bombur was still among the seven survivors dwelling in Erebor. How he died, the tale does not say; the songs never forgot him."],

    "nori": ["h,l",
      "One of Thorin Oakenshield's company, of the House of Durin and a more remote kinsman of Thorin. He survived the Battle of Five Armies and was still with King Dáin under the Mountain in the year of the War.",
      "Of the ten companions who survived the Battle of Five Armies, seven remained with Dáin under the Mountain in TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. The Appendices name him explicitly in the survivors list Glóin gave to Frodo at Rivendell in TA 3018. The books do not record Nori's death."],

    // Men of the First Age
    "erendis": ["",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emerië in western Númenor. In *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emerië and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' **Book source:** *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien."],
  },

  // Fix: narog place missing from Beleriand region slugs
  placeRegions: {
    "Beleriand — the Drowned West": ["narog"],
  },

  // No dictionary, articles, relations, groups, canonDuels, or loreChecks changes this batch.
};