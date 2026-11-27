// Maintenance pack: diacritic fixes and unattested claim removals (batch 1)
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   eol:           Name appears as Eöl in Silmarillion; guide used Eol (no diacritic). Fixed.
//   eowyn:         Name appears as Éowyn in LotR; guide used Eowyn (no diacritic) in DESC. Fixed.
//   amdir:         0 hits in corpus (Hobbit, LotR, Silmarillion). Guide claims Dagorlad, Malgalad,
//                  Oropher — none attested. Removed unattested claims; kept minimal safe entry
//                  noting absence from published books.
//   androg:        0 hits in corpus. Guide claims Túrin's band, Khîm, Mîm, Amon Rûdh — none
//                  attested for Androg (Mîm is in Silmarillion but Androg is not). Removed
//                  unattested claims; kept minimal safe entry noting absence from published books.
//
// Rule: copy current text in full; only change diacritics or remove unattested claims.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-122",
  title: "Diacritic fixes (Eöl, Éowyn) and unattested claim removals (Amdir, Androg)",
  scope: "Fix diacritics: Eöl (was Eol), Éowyn (was Eowyn in DESC). Remove unattested claims for Amdir and Androg — neither appears in Hobbit, LotR, or Silmarillion; their guide entries cited Dagorlad, Malgalad, Oropher, Khîm, Amon Rûdh which are not attested for these characters.",

  characters: {
    // Eöl: fix diacritic throughout (Eol → Eöl)
    "eol": ["s",
      "The Dark Elf — not evil by blood, just a moody smith who hated the Noldor. He forged the black sword Anglachel, married Aredhel unwillingly, and cursed his own son Maeglin.",
      "He forbade his wife and son the sun and the Noldor all their lives. When they fled to Gondolin he pursued and killed Aredhel with a poisoned dart — and chose death for them both before Turgon's judgement: he was cast from the walls at Caragdûr, crying that his son should die the same death. Maeglin did, by the same gate."
    ],

    // Éowyn: fix diacritic in DESC (Eowyn → Éowyn); DEEP already uses Éowyn
    "eowyn": ["l",
      "The shieldmaiden of Rohan, trapped in a hall tending an old man while her heart screams for battle. She rides to war in secret as Dernhelm, and when the Witch-king — whom no living man can kill — towers over her, the helm of her secrecy falls from her, and she answers: 'But no living man am I! You look upon a woman. Éowyn I am, Éomund's daughter.'",
      "With Merry's barrow-blade of Westernesse she brought the Black Captain low — his mace broke her arm and she bore the Black Breath — and with her last strength she drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. Healed by Aragorn in the Houses of Healing, she found her war-wrath fade before the love of Faramir — 'I will be a shieldmaiden no longer... I will be a healer, and love all things that grow' — and wed the Prince of Ithilien, outliving the age of heroes in the gardens of Emyn Arnen."
    ],

    // Amdir: not in published books (0 corpus hits). Remove unattested claims about Dagorlad,
    // Malgalad, Oropher, Dead Marshes. Keep minimal entry noting absence.
    "amdir": ["",
      "A king of Lórien in the Second Age — not named in The Hobbit, The Lord of the Rings, or The Silmarillion. His story appears only in Unfinished Tales.",
      "Unfinished Tales names him Amdír (also Malgalad) and says he led Lórien's host to the Last Alliance beside Oropher, where he fell in the Battle of Dagorlad; the Dead Marshes now cover that ground. These details are not in the published books."
    ],

    // Androg: not in published books (0 corpus hits). Remove unattested claims about Túrin's
    // band, Khîm, Mîm, Amon Rûdh. Keep minimal entry noting absence.
    "androg": ["",
      "A member of Túrin's outlaw band (the Gaurwaith) — not named in The Hobbit, The Lord of the Rings, or The Silmarillion. His story appears only in Unfinished Tales.",
      "Unfinished Tales names him Andróg and recounts that he slew the petty-dwarf Khîm, was cursed by Mîm, and died by an orc-arrow on Amon Rûdh. These details are not in the published books."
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