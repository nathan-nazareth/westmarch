// ─── Guide fixes: Fíli, Kíli, Dwalin — spoiler split & book tags ─────────────────────────────────
// Verified against .tmp-books/*.txt corpus (LotR Appendices + Hobbit references therein).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-150",
  title: "Guide fixes: Fíli, Kíli, Dwalin — enforce spoiler split; correct Dwalin book tag",
  scope:
    "Move death/fate reveals from guide_desc to guide_deep for Fíli, Kíli, Dwalin; add 'h' (Hobbit) to Dwalin's book tag; tighten one vague sentence each.",

  characters: {
    // ── Fíli ──────────────────────────────────────────────────────────────────
    // Current guide_desc: "Fíli, Thorin's sister-son, golden-haired heir of the company. He died shielding Thorin's body at Ravenhill."
    // Problem: death revealed in safe summary. Books: Hobbit (youngest, keen eyes, fiddle) + Appendices ("There fell also Fíli and Kíli").
    // Fix: safe summary keeps identity/role; death goes to deep. Add book-attested detail: keen eyes, fiddle at Bag End.
    fili: ["h,l",
      "Fíli, Thorin's sister-son, golden-haired heir of the company. Youngest of the thirteen save Kíli, he played the fiddle at Bag End and scouted ahead with keen eyes on the Quest of Erebor.",
      "He and Kíli were the youngest of the company, and the only ones not to see the Mountain's halls reclaimed in peace. Their deaths at the Battle of Five Armies are recorded in the Appendices: 'There fell also Fíli and Kíli, his sister-sons.' They fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line."
    ],

    // ── Kíli ──────────────────────────────────────────────────────────────────
    // Current guide_desc: "Kíli, Fíli's younger brother, the youngest of the company. He fell beside his brother and his king at Ravenhill."
    // Problem: death revealed in safe summary. Books: Hobbit (youngest, keen eyes, fiddle) + Appendices ("There fell also Fíli and Kíli").
    // Fix: safe summary keeps identity/role; death goes to deep. Add book-attested detail: keen eyes, fiddle at Bag End.
    kili: ["h,l",
      "Kíli, Fíli's younger brother, the youngest of Thorin's company. Keen-eyed and quick on the trail, he scouted with his brother and played the fiddle at Bag End.",
      "The Appendices record his death with Fíli: 'There fell also Fíli and Kíli, his sister-sons.' No separate tale is told of him. He died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king."
    ],

    // ── Dwalin ────────────────────────────────────────────────────────────────
    // Current books tag: "l" — missing "h" (Hobbit). Dwalin is the FIRST dwarf to arrive at Bag End in The Hobbit.
    // Current guide_desc: "Balin's brother, first to greet Bilbo at Bag End — 'Dwalin at your service', with a blue beard tucked in his belt. He survived the Battle of Five Armies and was still with King Dáin under the Mountain in the year of the War."
    // Problem: survival/fate revealed in safe summary. Tag missing 'h'.
    // Fix: tag → "h,l". Safe summary keeps introduction/role; fate goes to deep. Add book-attested detail: blue beard, golden belt, first arrival.
    dwalin: ["h,l",
      "Balin's brother, first to greet Bilbo at Bag End — 'Dwalin at your service', with a blue beard tucked in his golden belt. A warrior of Thorin's company who bore a grievous axe and a deeper loyalty to the king's line.",
      "Of the ten companions who survived the Battle of Five Armies, seven remained with Dáin under the Mountain in TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. The books do not record Dwalin's death; he was still with King Dáin under the Mountain in the year of the War."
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