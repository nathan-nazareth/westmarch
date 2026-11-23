// ─── Maintenance pack 50 — Add 'l' tag for Bifur + Bombur; tighten one sentence each ──────────────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. BIFUR — Appears in The Hobbit AND LOTR Appendix A ("Durin's Folk": "Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line"). Books tag should be 'h,l', not 'h'.
//
// 2. BOMBUR — Appears in The Hobbit AND LOTR Appendix A ("Durin's Folk"). Books tag should be 'h,l', not 'h'. Also tighten one vague sentence in guide_desc: "who falls into an enchanted river and sleeps for days" → "who falls into the enchanted river and sleeps for six days" (book-attested duration from the appendices).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-50",
  title: "Add 'l' tag: Bifur and Bombur appear in LOTR Appendix A; tighten Bombur's guide_desc",
  scope:
    "Two characters get 'l' added to books tag where the corpus confirms LOTR Appendix A appearances (Bifur and Bombur both listed among Thorin's companions). One vague sentence in Bombur's guide_desc tightened to book-attested wording.",

  characters: {
    "bifur": ["h,l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost.",
    ],

    "bombur": ["h,l",
      "The enormous fat Dwarf who falls into the enchanted river and sleeps for six days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. How he died, the tale does not say; the songs never forgot him.",
    ],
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