// ─── Maintenance pack 56 — Add 'l' tag for remaining Thorin's company dwarves ──────────────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// Corpus check (.tmp-books/*.txt): each name was searched across the book corpus.
// h = The Hobbit, l = The Lord of the Rings, s = The Silmarillion.
//
// 1. BIFUR — Already handled by maint-50 (h → h,l). Corpus shows Bifur in LOTR
//    Appendix A ("Durin's Folk") listing Thorin's companions.
//    Also appears in The Hobbit narrative (the Unexpected Party).
//
// 2. BOMBUR — Already handled by maint-50 (h → h,l). Same Appendix A listing.
//
// 3. BOFUR — Tagged "h". Corpus shows Bofur in LOTR Appendix A (same listing:
//    "Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur"). Also in The Hobbit.
//    Fix: h → h,l.
//
// 4. FÍLI — Tagged "h". Corpus shows Fíli in LOTR Appendices ("There fell also
//    Fíli and Kíli, his sister-sons"). Also in The Hobbit narrative. Fix: h → h,l.
//
// 5. KÍLI — Tagged "h". Corpus shows Kíli in LOTR Appendices (same). Fix: h → h,l.
//
// 6. DORI — Tagged "h". Corpus shows Dori in LOTR Appendix A (same listing).
//    Also in The Hobbit. Fix: h → h,l.
//
// 7. NORI — Tagged "h". Corpus shows Nori in LOTR Appendix A (same listing).
//    Also in The Hobbit. Fix: h → h,l.
//
// 8. DÍS — Tagged "h". Corpus shows Dís in LOTR Appendices ("Dís was the
//    daughter of Thráin II... mother of Fíli and Kíli"). Also in The Hobbit
//    (as Thorin's sister). Fix: h → h,l.
//
// No roster entries changed — these are guide page book-tag corrections only.
// maint-50 already handles Bifur and Bombur. This pack handles the rest.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-56",
  title: "Add 'l' tag for Fili, Kili, Dori, Nori, Bofur, Dis — appears in both Hobbit and LOTR",
  scope:
    "Six dwarf guide entries (Fili, Kili, Dori, Nori, Bofur, Dis) are tagged 'h' (The Hobbit) but also appear in LOTR Appendix A genealogies and Thorin's company listings. Changing book tags from h to h,l where the books actually record them in both.",

  characters: {
    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother.",
      "He asked the only sensible question at Bag End — where exactly are we going? — and after the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to get an unhurried old age.",
    ],
    "fili": ["h,l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Dáin, and the songs of Erebor name the three together.",
    ],
    "kili": ["h,l",
      "The younger nephew — the fastest, friendliest Dwarf of the company. Falls beside Fíli and Thorin at the last.",
      "He was the company's scout and finest bow, and he died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king.",
    ],
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight and grandchildren under the rebuilt Mountain.",
    ],
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did before.",
      "He had 'left home' in circumstances the book keeps politely dark, which is very Dwarvish. After Erebor he lived out his days among Durin's folk in honour; nothing more is told, and Nori would likely have wanted it so.",
    ],
    "dis": ["h,l",
      "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies.",
      "She was born in the Third Age and lived through the Quest of Erebor, the Battle of Five Armies, and the War of the Ring. Her husband was also of Durin's line. Though the books do not record her death, she was among the Dwarves who returned to Erebor after the Dragon's fall, and her sons Fíli and Kíli became heirs of Thorin until their end at Ravenhill.",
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