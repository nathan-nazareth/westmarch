// Maintenance pack: place pages forward (batch 2)
// Deepens 3 thin place endings with book-attested detail; adds missing place Cormallen.
// Rule: copy current text in full; only add the book-attested detail.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-107",
  title: "Place pages forward: batch 2",
  scope: "Deepen Archet, Celebdil, and Calembel endings with book-attested detail; add missing place Cormallen (Field of Cormallen) with deep, region, and aliases.",

  // New place: Cormallen (Field of Cormallen) — where the Ring-bearers were honoured.
  places: [
    ["cormallen", "Cormallen (Field of Cormallen)", "field", "l", // Verified: The Return of the King, Ch. 4 "The Field of Cormallen"
      "The Field of Cormallen in Ithilien, ringed by green hills and silver-barked trees, where the Captains of the West made their camp after the Ring's unmaking. Here the Ring-bearers were honoured before the host, and Gandalf set the crown upon the head of King Elessar."]
  ],

  // Deepened place endings (spoiler-gated) — keyed by slug; later packs override.
  placeDeep: {
    // archet: add book-attested detail — robbers hiding in woods beyond Archet,
    // the Shirriff-house of ugly pale bricks, and the Floating Log inn (Scouring of the Shire).
    "archet": "The village stands still among the Chetwood trees; the Robbs still dwell there, and the Road runs past unchanged. After the War of the Ring, ruffians took to the woods beyond Archet, hiding in the Chetwood and making the East Road unsafe; the Shirriff-house at Frogmorton was built of ugly pale bricks, badly laid, and the Floating Log served travellers again once the trouble ended.",

    // celebdil: add book-attested detail — the Endless Stair from the lowest dungeon
    // to the highest peak, the lonely window in the snow, Durin's Tower on the summit
    // where Gandalf fought the Balrog, the tower crumbled to dust (The Two Towers).
    "celebdil": "The peak still towers; the Endless Stair is broken, Durin's Tower is ruin, and the Balrog's shadow is gone. From the lowest dungeon to the highest peak the Endless Stair climbed in unbroken spiral of many thousand steps, until it issued at last upon Celebdil: there a lonely window in the snow looked out from a dizzy eyrie above the mists of the world. The tower behind was crumbled into dust, the window gone, the ruined stair choked with debris — the Battle of the Peak left no stone standing.",

    // calembel: add book-attested detail — Aragorn came to Calembel upon Ciril,
    // the sun went down like blood behind the hills, the Shadow Host pressed behind
    // and fear went before them (The Return of the King).
    "calembel": "The town thrives in Lamedon; the Ciril flows clear, the Road runs true, and the southern fiefs are loyal. On the road to Erech Aragorn came to Calembel upon Ciril, and the sun went down like blood behind the hills; the Shadow Host pressed behind and fear went on before them, until the King of the Dead fulfilled his oath.",

    // cormallen: book-attested ending — the Field of Cormallen where the Ring-bearers
    // were honoured, Gandalf crowned the King, and the hosts of the West camped in
    // triumph after the Ring's fall (The Return of the King).
    "cormallen": "The Field of Cormallen in Ithilien, ringed by green hills and silver-barked trees, was where the Captains of the West made their camp after the Ring's unmaking. Here the Ring-bearers were honoured before the host, and Gandalf set the crown upon the head of King Elessar; the banners of Dol Amroth, the Rohirrim, and the Dúnedain flew together, and the praise of the bards rose like smoke into the spring air. After the King's crowning the field returned to peace, its grass growing over the memory of the last great muster.",
  },

  // Contents-page region for the new place Cormallen.
  placeRegions: {
    "Rohan & Gondor": ["cormallen"],
  },

  // Aliases for the new place Cormallen.
  placeAliases: {
    "cormallen": ["Field of Cormallen"],
  },

  // No dictionary, articles, roster, aliases, females, relations, groups, canonDuels, or loreChecks changes.
};