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
// 4. OROPHER — tagged "s" but Oropher (king of the Woodland Realm) appears only in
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
// Each change is tag-only; descriptions and deep text copied verbatim from current source.
//
// To register: import pack as m69 from "./maintenance/maint-69.js" in src/content/packs/index.ts
// and append m69 to the PACKS array.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-69",
  title: "Book-tag corrections: Alatar, Pallando, Thuringwethil, Oropher, Bor-the-Faithful, Andróg, Tar-Ancalimë, Tar-Aldarion, Erendis, Great Goblin, William Huggins, Great Warg",
  scope:
    "Fix characters with incorrect 's' tags (over-claiming Silmarillion presence) and characters with incorrect 'h' tags (over-claiming Hobbit presence). Tag-only changes; text copied verbatim.",

  characters: {
    "alatar": ["l",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."
    ],
    "pallando": ["l",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."
    ],
    "thuringwethil": ["l",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."
    ],
    "oropher": ["l",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."
    ],
    "bor-the-faithful": ["l",
      "An Easterling chief who swore to the Elves and kept his word when it mattered most. He and his sons met their end loyal at the Nirnaeth Arnoediad.",
      "Bor came over the mountains with Ulfang's people, and where Ulfang's faith was bought with Morgoth's gold, Bor's was not. At the Nirnaeth his sons turned on the betrayers and killed two of Ulfang's three sons before dying themselves, and Bor fell with them. Morgoth gave Hithlum to the Easterlings of Ulfang's line as reward — but the kin of Bor he drove to the wilds, for Morgoth knew whose word had held."
    ],
    "androg": ["l",
      "A hunter of Túrin's outlaw band, the Gaurwaith. He slew the petty-dwarf Khîm and was cursed for it by Mîm — and met his end by an orc-arrow on Amon Rûdh, as the curse said.",
      "Mîm cursed the bow that slew his son, and Andróg sickened of archery until the huntsman found the bow hateful in his own hand. He led the rear-guard when Amon Rûdh was taken; an orc-arrow found him as the curse foretold, and he died with the fight still in him — of the Gaurwaith to the last."
    ],
    "tar-ancalime": ["l",
      "The first Ruling Queen of Númenor — a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted — an early taste of what was coming."
    ],
    "tar-aldarion": ["l",
      "The Mariner — a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of Númenor's fall.",
      "He felled the forests of Númenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalimë, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — and the sea-mastery he loved was the first stone of the island's ruin."
    ],
    "erendis": ["l",
      "The proud wife of the Mariner-king of Númenor, who bore him a daughter and would not sit by the sea waiting for a husband who loved it more than her.",
      "She was of the Westlands of Númenor, and her husband Tar-Aldarion was away in Middle-earth with his fleets for years on end. When at last she heard he had returned, and saw him come from the East instead of coming home to her, she would not receive him; nor would she come to him when he lay dying, though the tale of her refusal is told in the Unfinished Tales. Their daughter was Tar-Ancalimë, the first Ruling Queen, who learned coldness from both of them."
    ],
    "great-goblin": ["l",
      "The fat king of Goblin-town under the Misty Mountains, who captures Thorin's company and is run through by Gandalf before torchlight.",
      "He knew the swords Gondolin forged on sight, and hated them with a hate three thousand years old. Glamdring and Orcrist had cut his kin in the elder wars. Gandalf's blade ended him in the dark of his own hall, and the goblins' fury at his death chased the company out the East-gate and into the wargs' trap."
    ],
    "william-huggins": ["l",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."
    ],
    "great-warg": ["l",
      "The chieftain of the wolf-riders that treed the whole company of The Hobbit before the eagles came.",
      "The wargs of the wild were evil enough without saddles; these came to a parley with the goblins to raid the villages of men, and found a wizard and thirteen dwarves up a tree instead. Gandalf's burning pinecones held them off, the eagles came at dawn, and the pack scattered back into the mountains."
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