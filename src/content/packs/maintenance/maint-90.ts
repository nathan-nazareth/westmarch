// Maintenance pack: book-tag fix for telchar; content correction for azaghal; small improvement for nain
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   telchar: appears in Silmarillion (l.178: "Telchar the smith was greatest in renown")
//            AND LotR Appendices (l.25432: "Telchar first wrought it in the deeps of time")
//            → tag s → s,l
//   azaghal: "Even the Elves salute him" NOT in corpus. Silmarillion says Dwarves of Belegost
//            "won renown" — no mention of Elves saluting him. Remove over-claim.
//   nain: tag l correct (Third Age, LotR Appendices only). Tighten DESC with "Grór's son" detail.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-90",
  title: "Telchar tag fix; azaghal over-claim removal; nain small improvement",
  scope: "Fix telchar books tag (s→s,l), remove unattested 'Elves salute him' from azaghal DESC, add Grór's son detail to nain DESC",

  characters: {
    // Telchar: tag s → s,l (attested in Silmarillion AND LotR Appendices)
    "telchar": ["s,l",
      "The greatest Dwarf-smith of legend — from his forge in Nogrod came Narsil, the sword that was reforged for Aragorn, and Angrist, which cut a Silmaril from Morgoth's crown.",
      "He worked in Nogrod in the elder days, when the Dwarf-cities traded with the Elves as equals. No later smith matched his forge: Narsil, the sword that was reforged for a king, and Angrist, the knife that cut a Silmaril from Morgoth's crown, both came from Telchar's hands. His ending is nowhere told."],

    // Azaghal: remove "Even the Elves salute him" — not in books
    "azaghal": ["s",
      "The Dwarf-lord of Belegost who, as the great battle collapsed, stabbed the dragon Glaurung in the belly with his last strength and met his end under him.",
      "At the Nirnaeth, when Glaurung broke the Elven hosts and the field was lost, Azaghâl's Dwarves alone stood, stubborn in their iron masks against the dragon-fire. Glaurung crushed him, and Azaghâl stabbed so deep the dragon fled the field to die of the wound — and the Dwarves bore their lord's body out of the ruin singing, and the enemy let them pass."],

    // Nain: add "Grór's son" detail from the books
    "nain": ["l",
      "Dáin's father, Grór's son, who led his mail-clad warriors of the Iron Hills to the very gates of Moria at the Battle of Azanulbizar.",
      "Náin stood before the Gate and cried with a great voice: 'Azog! If you are in come out! Or is the play in the valley too rough?' — 'half blind with rage, and also very weary with battle, whereas Azog was fresh and fell and full of guile'. Azog darted aside and kicked Náin's leg, so that the mattock splintered on the stone where he had stood, then hewed his neck; 'his mail-collar withstood the edge, but so heavy was the blow that Náin's neck was broken and he fell.' Up the steps after him leaped Dáin Ironfoot, Náin's son, 'a stripling in the reckoning of the Dwarves', and slew Azog before the doors and hewed off his head."],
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