// Maintenance pack: book-attribution corrections (batch 46)
// Fixes corpus-verified book tags for Hobbit-only characters that were mis-tagged as LotR/Silmarillion.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   bolg: appears in The Hobbit (Battle of Five Armies) AND LotR Appendices — tag l → h,l
//   great-goblin: appears ONLY in The Hobbit (Goblin-town) — tag l → h
//   great-warg: appears ONLY in The Hobbit (wolf-riders) — tag l → h
//   roac: appears ONLY in The Hobbit (Erebor raven) — tag l,s → h
//     Also corrected DEEP text: false claim that LotR Appendix A records his name/message.
//     The raven Roäc is only in The Hobbit; no mention in LotR or Silmarillion.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-131",
  title: "Book-attribution corrections: batch 46 (Hobbit-only characters)",
  scope: "Fix corpus-verified book tags for bolg (l→h,l), great-goblin (l→h), great-warg (l→h), roac (l,s→h + DEEP correction removing false LotR Appendix A claim).",

  characters: {
    // bolg: appears in The Hobbit (Battle of Five Armies) AND LotR Appendices — tag l → h,l
    "bolg": ["h,l",
      "Azog's son, who led the northern orcs at the Battle of Dale (Five Armies) and was crushed by Beorn in bear-shape.",
      "He came down from the north upon Erebor as soon as the Dwarves returned. In that first Battle of Dale Thorin was mortally wounded, and Fíli and Kíli fell beside him. At the Five Armies his host had the field won until the Eagles came, and then Beorn came in the shape of a great bear, broke his guard, and crushed him. After that battle the North's goblins never truly recovered."
    ],

    // great-goblin: appears ONLY in The Hobbit (Goblin-town) — tag l → h
    "great-goblin": ["h",
      "The fat king of Goblin-town under the Misty Mountains, who captures Thorin's company and is run through by Gandalf before torchlight.",
      "He knew the swords Gondolin forged on sight, and hated them with a hate three thousand years old. Glamdring and Orcrist had cut his kin in the elder wars. Gandalf's blade ended him in the dark of his own hall, and the goblins' fury at his death chased the company out the East-gate and into the wargs' trap."
    ],

    // great-warg: appears ONLY in The Hobbit (wolf-riders) — tag l → h
    "great-warg": ["h",
      "The chieftain of the wolf-riders that treed the whole company of The Hobbit before the eagles came.",
      "The wargs of the wild were evil enough without saddles; these came to a parley with the goblins to raid the villages of men, and found a wizard and thirteen dwarves up a tree instead. Gandalf's burning pinecones held them off, the eagles came at dawn, and the pack scattered back into the mountains."
    ],

    // roac: appears ONLY in The Hobbit (Erebor raven) — tag l,s → h
    // Also corrected DEEP text: false claim that LotR Appendix A records his name/message.
    // The raven Roäc is only in The Hobbit; no mention in LotR or Silmarillion.
    "roac": ["h",
      "The old raven of Erebor who brings Thorin the news of Smaug's fall — the last of the great ravens who lived when the Mountain was free.",
      "He was one hundred and fifty-three years old, black and hoary, and remembered the Mountain's glory. He counselled Thorin to treat with Bard and the lake-men rather than trust to arms; the king did not listen, and the Battle of Five Armies followed. The ravens' service to the Mountain resumed after."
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