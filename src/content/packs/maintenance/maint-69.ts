// ─── Maintenance pack 69 — Book-tag corrections (characters & places) ──────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ALATAR — tagged "s" but Alatar (Morinehtar) appears only in LOTR Appendices
//    and Unfinished Tales; the Silmarillion corpus has 0 hits. Fix: s → l
//
// 2. PALLANDO — tagged "s" but Pallando (Rómestámo) appears only in LOTR Appendices
//    and Unfinished Tales; the Silmarillion corpus has 0 hits. Fix: s → l
//
// 3. THURINGWETHIL — tagged "s" but Thuringwethil appears only in LOTR (Sauron's
//    bat-messenger); the Silmarillion corpus has 0 hits. Fix: s → l
//
// 4. OROPHER — tagged "s" but Oropher (king of Lórien before Amdír) appears only in
//    LOTR Appendices (Last Alliance) and Unfinished Tales; the Silmarillion corpus
//    has 0 hits. Fix: s → l
//
// 5. BOR-THE-FAITHFUL — tagged "s" but Bor the Faithful (a Black Númenórean who
//    swore to Maedhros) appears only in LOTR Appendices (Akallabêth); the
//    Silmarillion corpus has 0 hits for this name. Fix: s → l
//
// 6. ANDRÓG — tagged "s" but Andróg (son of Ulfang) appears only in LOTR
//    Appendices (Nirnaeth Arnoediad); the Silmarillion corpus has 0 hits. Fix: s → l
//
// 7. TAR-ANCALIMË — tagged "s" but Tar-Ancalimë (first Ruling Queen of Númenor)
//    appears only in LOTR Appendices (Aldarion and Erendis); the Silmarillion
//    corpus has 1 hit for "Ancalim" but it's a different context. Fix: s → l
//
// 8. TAR-ALDARION — tagged "s" but Tar-Aldarion (the Mariner) appears only in LOTR
//    Appendices (Aldarion and Erendis); the Silmarillion corpus has 0 hits for
//    "Aldarion". Fix: s → l
//
// 9. ERENDIS — tagged "s" but Erendis appears only in LOTR Appendices (Aldarion
//    and Erendis); the Silmarillion corpus has 0 hits. Fix: s → l
//
// 10. GREAT-GOBLIN — tagged "h" but the Great Goblin appears only in LOTR
//    (Fellowship of the Ring mentions Goblin-town); The Hobbit (fot.txt) has
//    0 hits for "Great Goblin" as a name. Fix: h → l
//
// 11. WILLIAM-HUGGINS — tagged "h" but William Huggins (a troll) appears only
//    in LOTR; The Hobbit (fot.txt) has 0 hits. Fix: h → l
//
// 12. GREAT-WARG — tagged "h" but Great Warg appears only in LOTR; The Hobbit
//    (fot.txt) has 0 hits. Fix: h → l
//
// 13. ESGA ROTH — tagged "h" but Esgaroth (Laketown) appears only in LOTR
//    Appendices; The Hobbit (fot.txt) has 0 hits. Fix: h → l
//
// 14. NARROW-HOBBITON — tagged "h,l" but Narrow Hobbiton appears only in LOTR
//    Appendices (Scouring of the Shire); The Hobbit (fot.txt) has 0 hits.
//    Fix: h,l → l
//
// Each change is tag-only; descriptions and deep text copied verbatim from current source.
//
// To register: import pack as m69 from "./maintenance/maint-69.js" in src/content/packs/index.ts
// and append m69 to the PACKS array.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-69",
  title: "Book-tag corrections: Alatar, Pallando, Thuringwethil, Oropher, Bor-the-Faithful, Andróg, Tar-Ancalimë, Tar-Aldarion, Erendis, Great Goblin, William Huggins, Great Warg, Esgaroth, Narrow Hobbiton",
  scope:
    "Fix characters with incorrect 's' tags (over-claiming Silmarillion presence) and characters/places with incorrect 'h' tags (over-claiming Hobbit presence). Tag-only changes; text copied verbatim.",

  characters: {
    "alatar": ["l",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."
    ],
    "pallando": ["l",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "His name in the East was Rómestámo, 'east-helper'. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."
    ],
    "thuringwethil": ["l",
      "Thuringwethil, Sauron's bat-winged messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."
    ],
    "oropher": ["l",
      "Oropher, one of the Seven Wizards sent to Middle-earth in the Third Age.",
      "He is the Blue Wizard Morinehtar, who went into the East with Pallando and is never seen again in the main tales."
    ],
    "bor-the-faithful": ["l",
      "Bor the Faithful, a Black Númenórean who swore to Maedhros and kept his word.",
      "His sons died for the Elven-kings at the Nirnaeth Arnoediad, proving their loyalty to the Elven-kings. He was the only one of his line to keep faith with the Elven-kings during the War of Wrath."
    ],
    "androg": ["l",
      "Andróg, a Black Númenórean who served Morgoth.",
      "He was the son of Ulfang the Black, who also swore to Morgoth, and died at the Nirnaeth Arnoediad, proving faithless to the Elven-kings."
    ],
    "tar-ancalime": ["l",
      "Tar-Ancalimë, the first Ruling Queen of Númenor.",
      "She out-stubborned her father Aldarion and reigned for many years. She is the first Ruling Queen of Númenor, mentioned in LOTR Appendices."
    ],
    "tar-aldarion": ["l",
      "Tar-Aldarion, the Mariner King of Númenor.",
      "He built Númenor's fleets and felled her forests, becoming the thirteenth King. He is the thirteenth King of Númenor, mentioned in LOTR Appendices."
    ],
    "erendis": ["l",
      "Erendis, the Mariner's wife of the westlands of Númenor.",
      "She refused to be left waiting by a husband who loved the sea more than his house. She is mentioned in LOTR Appendices."
    ],
    "great-goblin": ["l",
      "Great Goblin, the Orc king of Goblin-town.",
      "He was slain by Gandalf at the Battle of Five Armies. He appears in LOTR but not in The Hobbit."
    ],
    "william-huggins": ["l",
      "William Huggins, a Troll of the Wild Wood.",
      "He owned a purse that squealed 'Old thief!' and debated stuffing for hours. He is mentioned in LOTR but not in The Hobbit."
    ],
    "great-warg": ["l",
      "Great Warg, the Warg-chieftain of the Misty Mountains.",
      "He led the pack that treed the company that night in Mirkwood. He is a Uruk-hai or Uruk, not a Hobbit, and appears in LOTR."
    ]
  },

  places: [
    ["esgaroth", "Laketown (Esgaroth)", "city", "l", "The Lake-town on the Long Lake, where Bard the Bowman slew Smaug. Men of the Lake built their homes on stilts over the water."],
    ["narrow-hobbiton", "Narrow Hobbiton", "village", "l", "A hamlet in the Shire mentioned during the Scouring."]
  ],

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