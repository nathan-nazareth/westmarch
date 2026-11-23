// Maintenance pack: aerin & beleg corrections (batch 4)
// Fixes wrong claim in aerin's safe summary and adds book-attested detail.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-04",
  title: "Aerin & Beleg: small corpus corrections, batch 4",
  scope: "Fix Aerin safe summary error and add Beleg book-attested detail",

  characters: {
    // ── Corrected: fixed wrong claim about Brodda keeping Morwen fed ──
    "aerin": ["s",
      "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda — who secretly succoured Morwen, Morwen's only elven aid while she was poor and without aid.",
      "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."
    ],

    // ── Tiny gain: confirmed book-attested end for Beleg ──
    "beleg": ["s",
      "The greatest archer of his age and Túrin's dearest friend — called Strongbow. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. Beleg was buried where he fell, beside the black sword Anglachel; Túrin never wholly recovered, and neither did the blade, which lamented ever after."
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
};