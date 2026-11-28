// ─── Maintenance pack 166: Mablung, Nori, Ecthelion — tighten & correct ─────────
// Verified against .tmp-books/silmarillion.txt, .tmp-books/lotrCombined.txt,
// .tmp-books/lotr-appendices.txt
//
// MABLUNG: Fix guide_desc — Mablung carried the tale to TÚRIN (Húrin's son), not to
// Húrin (who was in Angband). Fix guide_deep — he JOINED the Hunt of the Wolf
// (Huan led), and served as A captain of Doriath; add book-attested details:
// Feast of Reuniting messenger; ripped open Carcharoth's belly to retrieve the
// Silmaril; Melian spoke to him alone; told Túrin of his kin's fate.
// NORI: Tighten guide_deep — remove repetition of guide_desc; add book-attested
// detail: one of seven survivors still in Erebor at Council of Elrond (FotR I.1).
// ECTHELION: Fix guide_deep — "slew many Balrogs" and "Gate of Steel" are from
// Unfinished Tales, not The Silmarillion. Silmarillion says: "in the very square
// of the King, where each slew the other." Attribute correctly.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-166",
  title: "Mablung, Nori, Ecthelion — tighten & correct book-attested claims",
  scope:
    "Mablung: fix Húrin→Túrin error, correct Hunt leadership, captain rank, add Feast of Reuniting and Silmaril recovery details. Nori: remove deep/desc duplication, add FotR survivor detail. Ecthelion: fix Silmarillion vs Unfinished Tales attribution.",

  characters: {
    // mablung — currently tagged "s" (correct, only in Silmarillion)
    "mablung-of-ithilien": ["s",
      "Thingol's chief captain, called of the Heavy Hand. He fought beside Beren against the wolf Carcharoth and lived to carry the tale to Túrin, Húrin's son. He was one of the two messengers from Doriath at the Feast of Reuniting.",
      "He rode in the Hunt of the Wolf with Huan, Beleg, Beren and Thingol; it was his knife that opened Carcharoth's belly and retrieved the Silmaril. After Thingol's death Melian spoke to none save Mablung, bidding him take heed to the Silmaril. He carried the news of his kin to Túrin at the Crossings of Teiglin, and Túrin cursed his errand; when Túrin died, Mablung said bitterly that his tidings had slain one he loved. He fell at the doors of the treasury in Menegroth where the Nauglamír lay, when the Dwarves of Nogrod came down on the Thousand Caves."
    ],

    // nori — currently tagged "h,l" (Hobbit story + LOTR appendices)
    "nori": ["h,l",
      "One of Thorin's company, of the House of Durin and a more remote kinsman of Thorin. He survived the Battle of Five Armies and was still in Erebor when Glóin spoke of the seven survivors at the Council of Elrond.",
      "The books do not record his life before the Quest, nor his death; the last they tell of him is that he still dwelt in Erebor, one of the seven of Thorin's company still living there when Glóin spoke at the Council of Elrond."
    ],

    // ecthelion — currently tagged "s" (correct, only in Silmarillion)
    "ecthelion": ["s",
      "Ecthelion of the Fountain, captain of Gondolin and warden of the Great Gate. The Silmarillion records his title and office in 'Of Tuor and the Fall of Gondolin.' The fuller account in Unfinished Tales, 'Of Tuor and his Coming to Gondolin,' describes him in silver mail, with a diamond-tipped spike on his helm and a shield covered with shining crystal studs.",
      "At Gondolin's fall, the Silmarillion says Ecthelion fought Gothmog, Lord of Balrogs, in the very square of the King, where each slew the other; they fell together into the fountain. The fuller account of Ecthelion's appearance occurs in the tale of Tuor's coming to the Hidden City. Unfinished Tales, 'Of the Fall of Gondolin,' adds that he fell with Gothmog into the fountain of the King."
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
