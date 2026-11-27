// Maintenance pack 112 — Fëanor, Beren, Lúthien book-tag fixes and summary deepening
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// This pack corrects book tags for three major First Age characters who are
// attested in The Lord of the Rings appendices and main text, and adds
// book-attested detail to their safe summaries.
//
// Characters: keyed by slug; later packs override. Copy full [books, desc, deep].

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-112",
  title: "Fëanor Beren Lúthien book-tag fixes and detail batch 112",
  scope:
    "Fix book tags from 's' to 'l,s' for Fëanor, Beren, Lúthien (all appear in LOTR appendices/main text); add book-attested details to safe summaries.",

  characters: {
    // ── Fëanor: fix book tag s → l,s; add Tengwar detail to safe summary ───────
    "feanor": ["l,s",
      "The greatest and most dangerous Elf who ever lived. He made the Silmarils — three jewels holding the light of the Two Trees — and swore a terrible oath to reclaim them from Morgoth at any cost. He also devised the Tengwar script (the Fëanorian letters) used by the Eldar and later by the Dúnedain. His pride and grief reshaped the fate of the world.",
      "When Morgoth slew his father Finwë and stole the jewels, Fëanor led the Noldor out of paradise — swearing the seven sons and their people to his oath on the hill of Tirion, and shedding Elf-blood at Alqualondë for the ships. He burned the ships at Losgar and marched on Angband, and there the Balrogs came upon him; he fought alone against a host of them until Gothmog struck him down at the last. As his spirit left it, his body fell to ash, consumed from within — so fierce a flame was his life."
    ],

    // ── Beren: fix book tag s → l,s; add ancestry detail to safe summary ────────
    "beren": ["l,s",
      "A mortal Man who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with Lúthien and the hound Huan — he did it. He is called Erchamion the One-handed, and from his line descend Elrond, Elros, Aragorn, and Arwen — every king of Middle-earth. The original impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."
    ],

    // ── Lúthien: fix book tag s → l,s; tighten safe summary ────────────────────
    "luthien": ["l,s",
      "Thingol and the Maia Melian's daughter, Lúthien entered Morgoth's fortress after her song cast the Dark Lord and much of his court into sleep. In the Beren legend she became his guide and helped him win the Silmaril set in Morgoth's Iron Crown. She is the only Elf who chose mortality and died, and her line runs through Elrond and Elros to Aragorn and Arwen. (*The Silmarillion*, 'Of Beren and Lúthien'; *The Lay of Leithian*.)",
      "After Thingol was slain in Menegroth, Melian died of grief, having learned that the Silmaril was in Doriath. Lúthien then warned Beren in a dream that Huan was near, but he went out to meet the hound and was killed. Lúthien died beside him; their spirits came before Mandos, and Lúthien's choice of mortality won his mercy, so they were permitted to return and lived a mortal life together at Tol Galen. She died first and Beren followed soon after. Their son Dior raised a green mound over them; his sons were Elrond and Elros, through whom come Arwen and Aragorn. (*The Silmarillion*, 'Of Beren and Lúthien'; 'Of the Ruin of Beleriand and the Fall of Fingolfin'.)"
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
};