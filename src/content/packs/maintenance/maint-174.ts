// ─── Maintenance pack 174 — Fix Alatar/Pallando books tags ──────────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ALATAR — tagged "" (empty) but Alatar (Morinehtar) appears only in LOTR Appendices
//    and Unfinished Tales; the Silmarillion corpus has 0 hits. Fix: → l
//
// 2. PALLANDO — tagged "" (empty) but Pallando (Rómestámo) appears only in LOTR Appendices
//    and Unfinished Tales; the Silmarillion corpus has 0 hits. Fix: → l
//
// Tag-only changes; descriptions and deep text copied verbatim from current source.
//
// To register: import pack as m174 from "./maint-174.js" in src/content/packs/index.ts
// and ensure m174 is appended to the PACKS array.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-174",
  title: "Book-tag correction: Alatar and Pallando",
  scope:
    "Fix empty books tags for Alatar and Pallando; set to 'l' (LOTR Appendix B).",

  characters: {
    "alatar": ["l",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."
    ],
    "pallando": ["l",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."
    ]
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
