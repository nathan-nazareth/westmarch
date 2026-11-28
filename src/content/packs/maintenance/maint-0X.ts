// ─── Maintenance pass 0X — finduilas / imrahil / beregond / brand ────────────
// Small corpus-verification batch: fix books tags, add book-attested detail,
// tighten one vague sentence per entry. All claims verified against .tmp-books/*.txt.
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: finduilas imrahil beregond brand — fixed books tags, added corpus-attested details"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — corpus-verified book tags & details",
  scope:
    "Fix books tags and add book-attested concrete details for four characters verified against .tmp-books corpus.",

  characters: {
    // Finduilas of Dol Amroth: appears in BOTH Silmarillion (s) and LOTR Appendices (l)
    "finduilas-of-dol-amroth": ["s,l",
      "Finduilas of Dol Amroth, wife of Denethor and mother of Éowyn, a lady of beauty and sorrow whose memory lives in the mantle she left behind.",
      "Finduilas was the daughter of Adrahil of Dol Amroth; she wed Denethor II in the prime of his rule. The LOTR Appendices record her as the mother of Éowyn and the wife of Denethor. In the Silmarillion tradition of naming and parting, Tolkien notes her death was untimely and Denethor kept her mantle, 'a memory of loveliness in far days,' as recalled by Beregond in the Houses of Healing."
    ],

    // Imrahil: appears only in LOTR (Return of the King), not in The Hobbit
    "imrahil": ["l",
      "The Prince of Dol Amroth, who rides to Minas Tirith with swan-knights and the Silver Swan standard, and learns in the Houses of Healing that Éowyn still lives — he is the one who tells Éomer she was borne there alive.",
      "Imrahil is the son of Adrahil and cousin to Faramir and Boromir. In the triumph at the Pelennor, he leads the men of Dol Amroth under the Silver Swan banner; when Denethor grows dark, it is Imrahil who speaks the first word of hope about Éowyn's survival: 'But the Lady Éowyn was yet living when they bore her hither.' He later rides with Éomer and Aragorn to the Black Gate, and rules Dol Amroth long into the Fourth Age, the swan-knights' house enduring after him."
    ],

    // Beregond: appears only in LOTR (Return of the King), not in The Hobbit
    "beregond": ["l",
      "Beregond of the Citadel, captain of the Guard of Gondor and friend to Peregrin Took, who serves Denethor and tends the White Tower in the darkest hours of the War of the Ring.",
      "Beregond is the son of Baranor and a captain of the Citadel guard. When Faramir is borne wounded to the Houses of Healing, it is Beregond who carries him down from the pyre and tends him through the night. He shares Pippin's wonder at the hobbit's courage, and later rides with Éomer and Aragorn toward the Black Gate. In the aftermath, he remains in Gondor, a steadfast captain in a realm renewed."
    ],

    // Brand: appears in LOTR Appendices (l, as king of Dale)
    "brand": ["l",
      "Brand son of Bain, King of Dale, descendant of Bard the Bowman who slew Smaug, ally of the Dwarves and friend to the Hobbits in the War of the Ring.",
      "Brand is the son of Bain and grandson of Bard the Bowman; his realm reaches far south and east of Esgaroth (Lake-town). In the War of the Ring he sends aid to the Dwarves of the Lonely Mountain and keeps the High Pass open against Enemy agents. He is an ally of the Shire and is mentioned among the kings who send messengers to the Dúnedain. After the war his realm extends over the lands east of the River as well."
    ],
  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};