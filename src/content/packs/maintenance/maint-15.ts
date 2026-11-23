// Maintenance pack: aerin & beleg corrections (batch 5)
// Fixes wrong claim in aerin's safe summary and the sword beside Beleg's grave.
// Copied current text in full from the database first.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-15",
  title: "Aerin & Beleg: corpus corrections, batch 5",
  scope:
    "Fix Aerin's safe summary (Aerin, not Brodda, secretly succoured Morwen) and the sword beside Beleg's grave (Belthronding, not Anglachel).",

  characters: {
    // ── Aerin: wrong attribution fixed ──
    // Books: "she was succoured secretly by a kinswoman of Húrin named Aerin"
    // The current desc credits Brodda with keeping Morwen fed — wrong.
    "aerin": ["s",
      "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda. Aerin — not Brodda — secretly succoured Morwen when she was poor and without aid.",
      "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."],

    // ── Beleg: grave-goods fixed ──
    // Books: "they laid Beleg in a shallow grave, and placed beside him Belthronding his great bow,
    // that was made of black yew-wood. But the dread sword Anglachel Gwindor took"
    "beleg": ["s",
      "The greatest archer of his age and Túrin's dearest friend — called Strongbow. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. They laid Beleg in a shallow grave beside Amon Rûdh, and placed beside him Belthronding, his great bow of black yew-wood; but Gwindor took the dread sword Anglachel. Túrin never wholly recovered, and neither did the blade, which lamented ever after."],
  },
};
