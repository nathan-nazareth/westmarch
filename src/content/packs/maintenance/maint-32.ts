// ─── Maintenance pack 32 — Deepen thin pages + add Nimrodel ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN THIN PAGES: Add one book-attested ending detail each to 3 thin Valinor
//    places (avathar, calacirya, taniquetil) and 2 Harad-region places (far-harad, rhun).
//
// 2. ADD MISSING PLACE: Nimrodel (the stream in Lothlórien) — appears in FOT
//    with Legolas's song of the lost Elf-maiden. Needs placeDeep + placeRegions + placeAliases.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-32",
  title: "Deepen thin pages + add Nimrodel",
  scope: "Deepen 5 thin pages; add Nimrodel",

  // ── 1. REGION FIX: Add Nimrodel to "The Misty Mountains & the North" ──
  placeRegions: {
    "The Misty Mountains & the North": [
      "nimrodel"
    ]
  },

  // ── 2. DEEPEN THIN PAGES: Add book-attested ending details ──
  placeDeep: {
    "avathar": "Ungoliant fled from here into the shadows of Middle-earth; the land is empty and forgotten. After Lammoth she went down into Beleriand and dwelt beneath Ered Gorgoroth in Nan Dungortheb, the Valley of Dreadful Death, where she mated with foul spider-creatures and bred horror. Of her fate no tale tells; some say she ended long ago, devouring herself in uttermost famine.",

    "calacirya": "The Pass of Light still glows with the memory of the Two Trees; no cloud dims its light. It was the only breach in the Pelóri, and the Valar did not close it even after the Noldor's exile — for the sake of Finarfin's faithful remnant in Tirion. In the Hiding of Valinor, towers and a leaguer were set within it, yet the light still streamed forth to Tol Eressëa. It endures as the sole gate where the Blessed Realm touches the outer sea.",

    "taniquetil": "The White Peak stands eternal; from its summit the Powers still watch the world. Manwë's throne is upon Taniquetil, highest of the Pelóri, and from there he and Varda gaze out across Arda even into the furthest East. The Vanyar dwell upon its slopes, ever beneath their lords. The Elves name it Oiolossë, Everlasting Whiteness, and Elerrína, Crowned with Stars; the Sindar call it Amon Uilos. It stands beyond the Change of the World.",

    "far-harad": "The jungles and deserts are vast; the Mûmakil roam, the Men are strange, and no Gondorian foot has trod these lands since the kings. In the War of the Ring men from Far Harad brought mûmakil to the Pelennor Fields. After Sauron's fall their peoples made peace with King Elessar. The Blue Wizards passed into these lands; what they did there the books do not tell.",

    "rhun": "The empty east received the King's messengers in the Fourth Age and gave back silence and treaties; the Blue Wizards' work there, if any, is untold. Alatar and Pallando went into Rhûn in the Second Age; their errand is not recorded. The Easterlings who dwelt on the shores of the Sea of Rhûn marched west in Sauron's wars; after his fall their envoys came to the King's court. How far Elessar's writ ran into the East the tales do not say.",
    "nimrodel": "The stream still flows down to Celebrant, its falls silent where Nimrodel once sang. She was lost in the White Mountains seeking the sea; Amroth waited at Edhellond for a ship that never came. The Elves of Lórien still hear her voice in the water when the wind is in the new leaves.",
  },

  // ── 3. ADD MISSING PLACE: Nimrodel ──
  places: [
    ["nimrodel", "Nimrodel", "river", "l", "The stream in Lothlórien that flows down to the Silverlode (Celebrant), named for the Elf-maiden who lived beside its falls. Legolas sang of her: she was lost in the White Mountains seeking the sea, and her lover Amroth waited in vain at Edhellond."],
  ],

  placeAliases: {
    "nimrodel": ["Falls of Nimrodel", "Bridge of Nimrodel"],
  },

  characters: {},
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