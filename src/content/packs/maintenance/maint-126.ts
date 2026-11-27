// Maintenance pack: book-attribution corrections (batch 41)
// Corpus-verified book-tag corrections for three First Age characters appearing in LotR Appendices.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   melian:      appears in Silmarillion AND LotR Appendices — tag s → l,s
//   manwe:       appears in Silmarillion AND LotR Appendices (as Elder King) — tag s → l,s;
//                fixed "highest mountain in Middle-earth" → "highest mountain upon Earth" (Taniquetil is in Aman);
//                removed Letter 131 and Second Prophecy references from DEEP (not in published books)
//   gothmog:     appears in Silmarillion AND LotR (main text + appendices) — tag s → l,s

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-126",
  title: "Book-attribution corrections: melian, manwe, gothmog",
  scope: "Corpus-verified book-tag corrections for three First Age characters appearing in LotR Appendices; Manwë text fixes",

  characters: {
    // melian: appears in Silmarillion AND LotR Appendices — tag s → l,s
    "melian": ["l,s",
      "Melian the Maia, who served both Vána and Estë and dwelt long in Lórien, tending the trees that flower in the gardens of Irmo, before she came to Middle-earth. Nightingales went always with her, for she taught them their song. She met Elwë in the starlit wood of Nan Elmoth, where a spell held them together while long years passed beneath the wheeling stars. Elwë never returned to Valinor, and Olwë took the kingship of the Teleri in his stead. Melian became Thingol's queen in Doriath, whose hidden halls were Menegroth, the Thousand Caves. Her power fenced the kingdom with the Girdle of Melian, so that none could pass against her will or Thingol's save one with power greater than hers. Galadriel dwelt with her and learned of her great lore and wisdom; Lúthien Tinúviel was their daughter. (The Silmarillion, “Of Thingol and Melian.\")",
      "Melian took the form of the Elder Children of Ilúvatar for love of Elwë Singollo; in that form she became subject to the flesh of Arda, and in that form she bore Lúthien. From her came a strain of the Ainur among both Elves and Men. Before the coming of the Edain, she told Galadriel that one of Men would enter Doriath and that the Girdle would not restrain him, for doom greater than her power would send him, and that the songs of his coming would endure when all Middle-earth had changed. The Dwarves of Nogrod came to Menegroth for the Nauglamír, whose jewels held the light of the Silmaril; they murdered Thingol in his treasury, and Melian's power was then withdrawn from the forests of Neldoreth and Region. She spoke to none save Mablung, bidding him take heed to the Silmaril and send word speedily to Beren and Lúthien. Then she vanished out of Middle-earth and passed beyond the western sea to muse upon her sorrows in the gardens of Lórien, whence she came; the tale tells of her no more. (The Silmarillion, “Of Thingol and Melian,” “Of the Coming of Men into the West,” and “Of the Ruin of Beleriand.\")"
    ],

    // manwe: appears in Silmarillion AND LotR Appendices (as Elder King) — tag s → l,s
    // Fixed "highest mountain in Middle-earth" → "highest mountain upon Earth" (Taniquetil is in Aman)
    // Removed Letter 131 and Second Prophecy references from DEEP (not in published books)
    "manwe": ["l,s",
      "Manwë (Súlimo in Quenya) is King of Arda and lord of the winds, airs, and birds. With [[varda]] he dwells in Ilmarin on Taniquetil, the highest mountain upon Earth, and the birds that fly in the light serve him and bring news from afar. In “Ainulindalë” he alone understands Ilúvatar's words and continues the Music's theme when the other Ainur falter. “Of the Valar” presents him as devoted to peace rather than his own glory, and as the chief defence against his brother [[melkor-prime]]. (*The Silmarillion*, “Ainulindalë” and “Of the Valar.”)",
      "The books leave Manwë's personal end untold. *The Silmarillion* says that he will not descend from Taniquetil until the Dagor Dagorath, when Melkor returns. (*The Silmarillion*, “Akallabêth.”)"
    ],

    // gothmog: appears in Silmarillion AND LotR (main text + appendices) — tag s → l,s
    "gothmog": ["l,s",
      "The Lord of Balrogs — Morgoth's field marshal, a demon of shadow and flame with a whip. He slew Fëanor and Fingon, two of the mightiest Elves who ever lived.",
      "He commanded at every great catastrophe of the First Age: Dagor-nuin-Giliath, where his Balrogs surrounded Fëanor and Gothmog struck him down at the last; the Nirnaeth, where he felled Fingon once another demon had ensnared him. At the fall of Gondolin he met Ecthelion, who drove his helmet-spike into his breast as they fell together into the king's fountain — the mightiest servant of Angband drowned by a drowning elf."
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