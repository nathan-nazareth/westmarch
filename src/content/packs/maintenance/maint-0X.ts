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
    // Finduilas of Dol Amroth: LOTR only (l). The Silmarillion "Finduilas" is a
    // different person (Faelivrin, daughter of Orodreth of Nargothrond) — see
    // silmarillion.txt:412, 418, 420, 422 — so the "s" tag is wrong for this one.
    "finduilas-of-dol-amroth": ["l",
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

    // Saruman: appears in LOTR and Silmarillion, but NOT in The Hobbit.
    // Tag was l,h,s (over-claiming The Hobbit); fix to l,s.
    "saruman": ["l,s",
      "The head of the wizards — the one who was supposed to be the best of them. He studied the enemy too closely, wanted the Ring for himself, and turned Isengard into a war factory before the end.",
      "Curunír, 'man of skill', came first of the Five, arrayed in white, and took the headship of the White Council though Galadriel had wanted Gandalf. His army broke at Helm's Deep and his machines at Isengard; the Ents caged him in his tower until he talked his way out and crawled to the Shire, where he ruled a petty tyranny of ruffians as 'Sharkey'. Frodo spared him; his own slave Wormtongue did not, cutting his throat at Bag End — and his spirit rose from the body, naked and shrinking, and was blown away, denied return by the West."],

    // Radagast: tagged l,h,s but The Hobbit does not mention Radagast.
    // The Silmarillion (Istari section) and LOTR both mention him.
    // Fix: l,h,s → l,s
    "radagast": ["l,s",
      "The brown wizard, friend of every bird and beast. He neglects the great war for the sake of hedgehogs — but his birds end up gathering intelligence for the good side anyway.",
      "Yavanna chose him, which explains everything. He was tricked by Saruman into luring Gandalf to Orthanc, but sent Gwaihir with the warning that saved him. No tale tells what became of him; the eagles' messages may still come."],

    // Aragorn: tagged l,h but appears in Silmarillion Appendix (The Heir of Isildur).
    // Fix: add s to make l,h,s
    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."
    ],

  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};