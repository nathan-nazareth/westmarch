// ─── Maintenance pack 49 — Three book-tag corrections + one tighten ──────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ROÄC — Appears in The Hobbit ("The Clouds Burst") AND LOTR Appendix A
//    ("Durin's Folk": "Roäc... brought news of Smaug's fall"). Books tag should
//    be 'h,l', not 'h'.
//
// 2. BERT — The troll is named in The Hobbit; his stone form stands on the
//    road to Rivendell in LOTR (FotR Book II ch. 1). Books tag should be 'h,l',
//    not 'h'. The guide_deep already says this correctly.
//
// 3. WILLIAM HUGGINS — The name only appears in The Hobbit. The stone trolls
//    appear in LOTR but without the name "William Huggins". Keep 'h' tag.
//    Tighten one vague phrase in guide_desc: "the only one with a moment of
//    mercy" → "the only one who wanted to let the dwarves go" (book-attested).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-49",
  title: "Book-tag fixes: Roäc, Bert; tighten William Huggins desc",
  scope:
    "Two characters get 'l' added to books tag where the corpus confirms LOTR appearances (Roäc in Appendix A, Bert as stone troll on road to Rivendell). William Huggins keeps 'h' — his name is only in The Hobbit. One vague sentence tightened to book-attested wording.",

  characters: {
    "roac": ["h,l",
      "The old raven of Erebor who brings Thorin the news of Smaug's fall — the last of the great ravens who lived when the Mountain was free.",
      "He was one hundred and fifty-three years old, black and hoary, and remembered the Mountain's glory. He counselled Thorin to treat with Bard and the lake-men rather than trust to arms; the king did not listen, and the Battle of Five Armies followed. The ravens' service to the Mountain resumed after. *The Lord of the Rings*, Appendix A (\"Durin's Folk\") records his name and his message: \"Roäc... brought news of Smaug's fall\"."],

    "bert": ["h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years. In *The Fellowship of the Ring* (Book II, ch. 1) Strider and the hobbits find them still standing, and Sam proves they are stone by breaking a stick on one's shoulder."],

    "william-huggins": ["h",
      "The third troll, the purse-owner, and the only one who wanted to let the dwarves go. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all taken from the hoard."],
  },

  // Empty collections for the fields this pack does not touch.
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