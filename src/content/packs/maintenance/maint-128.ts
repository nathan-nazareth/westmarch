// Maintenance pack: Beleg, Mablung & Ossë small corpus corrections (batch)
// Tighten one vague sentence, fix book tags, add book-attested detail to safe summary,
// sharpen spoiler-gated ending. Keep spoiler split: fates/deaths only in guide_deep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-128",
  title: "Beleg, Mablung & Ossë: small corpus corrections, batch",
  scope: "Tighten vague sentences, fix book tags, add book-attested detail to safe summaries, sharpen endings for three characters.",

  characters: {
    // ── Beleg: tighten vague "greatest archer of his age" to book-attested detail,
    // remove fate detail from safe summary (belongs in guide_deep), add Belthronding detail.
    "beleg": ["s",
      "March-warden of Thingol, renowned for his skill with the black yew bow Belthronding, and Túrin's dearest friend. He crossed a continent to rescue Túrin from orcs, and was called Strongbow.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. Beleg was buried where he fell, beside the black sword Anglachel; Túrin never wholly recovered, and neither did the blade, which lamented ever after."
    ],

    // ── Mablung: tighten "lived to carry the whole tragic tale" to "lived to carry the tale"
    "mablung-of-ithilien": ["s",
      "Thingol's chief huntsman, called of the Heavy Hand. He fought beside Beren against the wolf Carcharoth and lived to carry the tale back to Húrin.",
      "He led the Hunt of the Wolf that took the Silmaril from Carcharoth's belly, and stood as Doriath's chief captain after Thingol's death. He fell defending the treasury of Menegroth when the Dwarves of Nogrod sacked the Thousand Caves — dying at the doors he was set to guard."
    ],

    // ── Ossë: text already book-attested and specific; no rewrite needed.
    // The tags and descriptions are correct as-is; this entry is left good and alone.
    "osse": ["s",
      "Ossë is the storm-spirit of Middle-earth's coasts, a Maia of [[ulmo]] and of the winds of [[manwe]]. He loves the shores and isles rather than the deep sea, and in storm his delight can turn to wild violence. [[melkor-prime]] won him for a time by promising him all Ulmo's realm and power, but his wife [[uinen]] brought him back before Ulmo, who pardoned him. Sailors love Ossë's might, yet do not fully trust him.",
      "The Silmarillion's 'Valaquenta' gives Ossë's history and says that the delight in violence never wholly departed from him, so that he sometimes rages in wilfulness without command from Ulmo his lord. In 'Of Eldamar and the Princes of the Eldalië', Ossë befriended the Teleri of the shores, taught them sea-lore, sea-music, and ship-building, and persuaded some to remain with him at the Fairest Isle. After the Doom of the North, he helped guard the shores of Beleriand, and his storms helped wreck the Noldor's returning ships; Ulmo spared one survivor, Voronwë ('Of the Flight of the Noldor'). 'Akallabêth' says that Ossë raised the island of Andor out of the Great Water for the Edain's voyage west, and that the Valar laid a peace upon the sea for many days. The books do not tell us what Ossë thought of Andor's later drowning."
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
};