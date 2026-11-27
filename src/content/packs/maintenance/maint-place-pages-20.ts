// ─── Maintenance: place pages forward ──────────────────────────────────────
// Deepen thin place endings, add one missing place.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-20",
  title: "Place pages: deepen endings, add Ethir Anduin",
  scope: "Deepen Fanuidhol and Durin's Tower endings with book-attested details. Add Ethir Anduin (Mouths of Anduin) with deep ending, region, and aliases.",

  // Add Ethir Anduin as a new place
  places: [
    ["ethir-anduin", "Ethir Anduin (Mouths of Anduin)", "delta", "l", "The many mouths of the Anduin where it fans into the Great Sea — a delta of marsh, sand, and islands where fisher-folk dwelt and the corsairs of Umbar raided. The elven-boat bearing Boromir passed these mouths on its final voyage. In the War of the Ring a great corsair fleet drew near, but Aragorn captured it at Pelargir and the Men of the Ethir marched to Minas Tirith's aid."]
  ],

  // Add Ethir Anduin to the correct region (Rohan & Gondor - it's the delta of Anduin in Gondor)
  placeRegions: {
    "Rohan & Gondor": ["ethir-anduin"],
  },

  // Deepen endings with book-attested details
  placeDeep: {
    "fanuidhol": "Cloudyhead stands beside the Redhorn; the Dwarves' name is memory, and the snow never leaves its peak. The Dwarves named it Zirakzigil and Bundushathûr; it is one of the three peaks of Moria with Celebdil and Caradhras, beneath which the Mirrormere lies in Dimrill Dale.",

    "durin-tower": "The tower is fallen; the Endless Stair is shattered, and the wind howls through the stones of the summit. Gandalf pursued the Balrog up the Endless Stair from the lowest dungeon to the peak of Zirakzigil, where Durin's Tower was carved in the living rock of the Silvertine; after their battle the tower crumbled into dust, the window gone, the ruined stair choked with burned and broken stone.",

    // Ethir Anduin (Mouths of Anduin) - new place deep ending
    "ethir-anduin": "The many mouths of Anduin spread into the Great Sea as a delta of marsh and sand, where fisher-folk dwelt and the corsairs of Umbar raided. Boromir's boat passed them on its final voyage to the sea. In the War of the Ring a great fleet of corsairs drew near the mouths, but Aragorn captured the fleet at Pelargir and the Men of the Ethir marched to Minas Tirith's aid.",
  },

  // Aliases for search and auto-linking
  placeAliases: {
    "fanuidhol": ["Bundushathûr", "Cloudyhead"],
    "durin-tower": ["The Tower of Il-mar"],
    "ethir-anduin": ["Mouths of Anduin", "Ethir", "Anduin delta", "Mouths of the Anduin"],
  },

  // Other fields empty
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