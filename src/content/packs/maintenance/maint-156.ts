// ─── Maintenance pack 156 ─────────────────────────────────────────────────
// Book-tag corrections for four Hobbit characters (trolls and Dwarves).
//
// Verified against .tmp-books corpus (LOTR, Appendices, Silmarillion):
//   • Bert (troll): name absent from LOTR corpus (only "stone trolls"
//     generically) and Silmarillion → remove "l,s"; The Hobbit only → "h"
//   • William Huggins (troll): name absent from LOTR corpus → remove "l";
//     The Hobbit only → "h"
//   • Óin: appears in LOTR (Book of Mazarbul) but NOT in Silmarillion
//     → remove "s"; The Hobbit + LOTR → "h,l"
//   • Ori: appears in LOTR (Book of Mazarbul) but NOT in Silmarillion
//     → remove "s"; The Hobbit + LOTR → "h,l"
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-156",
  title: "Book-tag corrections: Bert, William Huggins, Óin, Ori",
  scope:
    "Fix four books tags to match corpus: Bert l,s→h; William Huggins l→h; Óin l,s→h,l; Ori l,s→h,l. All verified against .tmp-books corpus.",

  characters: {
    // Bert: troll from The Hobbit; name not in LOTR or Silmarillion corpus
    "bert": ["h",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years. In *The Fellowship of the Ring* (Book II, ch. 1) Strider and the hobbits find them still standing, and Sam proves they are stone by breaking a stick on one's shoulder."],

    // William Huggins: troll from The Hobbit; name not in LOTR corpus
    "william-huggins": ["h",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."],

    // Óin: in The Hobbit and LOTR (Book of Mazarbul); not in Silmarillion
    "oin": ["h,l",
      "Óin, son of Gróin — Glóin's brother, one of Thorin's company. He survived the Battle of Five Armies, followed Balin to Moria, and was taken by the Watcher in the Water at the West-gate. The Book of Mazarbul's last words name him: 'The Watcher in the Water took Óin'.",
      "He and Glóin were brothers, both of Thorin's company. When Balin's colony went to Moria, Óin went with them. He was the one taken by the Watcher in the Water at the West-gate of Moria — the Book of Mazarbul ends with his name. The books do not record how he died, only that he was taken."],

    // Ori: in The Hobbit and LOTR (Book of Mazarbul); not in Silmarillion
    "ori": ["h,l",
      "Ori, a Dwarf of the company, younger cousin of Dori and Nori. He survived the Battle of Five Armies and followed Balin to Moria — his hand wrote the last pages of the Book of Mazarbul.",
      "He was one of the ten survivors of the Battle of Five Armies. When Balin's colony went to Moria, Ori went with them and became the scribe of the Book of Mazarbul. The final pages are in his hand: 'We cannot get out... they are coming... The Watcher in the Water took Óin.' His fate is bound to the colony's end."],
  },
};