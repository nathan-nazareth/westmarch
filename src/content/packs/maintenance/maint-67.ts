// ─── Maintenance pack 67 — Small book-verified corrections (characters) ─────
// VERIFIED against corpus (.tmp-books/*.txt) with grep -n -i.
// Rule: copy current text in full; then make small, book-attested fixes.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. BRAND — remove unsupported "17 March 3019" date from guide_deep (the date
//    does not appear anywhere in the corpus; the appendices give the battle but
//    no day number). Tighten guide_desc to "King of Dale".
//
// 2. GAMLING — "stood on the rock with Éomer at bay" is not in the books:
//    Gamling came down from the Dike with Éomer after the battle, in the light
//    of a fair morning (TTT, "The Road to Isengard"). Fix deep text; keep desc.
//
// 3. HÁMA — "gave up his sword" is wrong: Háma bade armed strangers lay aside
//    their weapons before they could enter Edoras (TTT, "The King of the Golden
//    Hall"). He did not surrender his own sword. Fix deep text; keep desc.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-67",
  title:
    "Book-verified corrections: Brand date, Gamling rock, Háma sword",
  scope:
    "Three small corrections: Brand (remove unsupported date), Gamling (rock→Dike), " +
    "Háma (gave-up-sword→laid-aside-weapons). Descriptions and deep text corrected to match the books exactly.",

  characters: {
    "brand": ["l",
      "King of Dale at the time of the War of the Ring, who fought at the gates of Erebor beside Dáin Ironfoot.",
      "Sauron's eastern host drove King Brand back to Dale, and there was a great battle at the Mountain's feet that lasted three days. In the end both King Brand and King Dáin Ironfoot were slain, and the Easterlings had the victory — but they could not take the Gate, and many, both Dwarves and Men, took refuge in Erebor and withstood a siege. When news came of the great victories in the South, the northern army fled into the East, and Bard II, Brand's son, became King in Dale."],

    "gamling": ["l",
      "The old soldier of the Hornburg who holds the wall at Helm's Deep beside the boys too young to be there.",
      "He manned the Deeping Wall with the garrison's grandfathers when the young fell, and lived through the night that orcs broke the wall with Saruman's blasting-fire. When the day came, Gamling the Old came down from the Dike with Éomer and Gimli, his axe notched with forty-two orcs, and walked beside them in the light of a fair morning beside the Deeping-stream."],

    "hama": ["l",
      "Théoden's doorwarden, who lets armed strangers see the king because his courtesy outweighs his orders. He falls at Helm's Deep.",
      "At the doors of Meduseld Háma bade the travellers lay aside their weapons before they could see the king, and laid their swords hastily by the wall. He rode to war at Théoden's stirrup and fell before the Gate of the Hornburg; in a grave alone under the shadow of the Hornburg lay Háma, captain of the King's guard, and Théoden cast the first earth upon his grave."],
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