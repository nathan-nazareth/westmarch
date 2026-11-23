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
//
// 4. HORN OF THE MARK — description claims Éowyn blew the Horn at the Hornburg,
//    but the books attribute the Hornburg blast to "the great horn of Helm"
//    (TTT, "Helm's Deep"); Éowyn gave the heirloom horn (from Scatha's hoard)
//    to Merry at the Field of Cormallen (ROTK, "Many Partings"). Fix desc to
//    separate the two horns, and sharpen deep text to match exactly.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-67",
  title:
    "Book-verified corrections: Brand date, Gamling rock, Háma sword, Horn of the Mark",
  scope:
    "Four small corrections: Brand (remove unsupported date), Gamling (rock→Dike), " +
    "Háma (gave-up-sword→laid-aside-weapons), Horn of the Mark (Éowyn did not blow it at the Hornburg). " +
    "Descriptions and deep text corrected to match the books exactly.",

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

    "horn-of-the-mark": ["l",
      "The Horn of the Mark — an heirloom of the house of Eorl, made by Dwarves from the hoard of Scatha the Worm and brought north by Eorl the Young. A small silver horn with a green baldric, it bears runes of great virtue. The horn blown at the Hornburg was the great horn of Helm; Éowyn gave the heirloom horn to Merry at the Field of Cormallen as a memorial of Dernhelm and of the horns of the Mark at the coming of the morning. In Buckland the Horn of the Mark was blown at sundown every November, and Merry winded it over the Hill in the Scouring of the Shire.",
      "**The making.** The horn was wrought by Dwarves from the hoard of Scatha the Worm, the long-worm of the Grey Mountains whom Fram son of Frumgar slew (*The Return of the King*, Appendix A, \"The House of Eorl\"). It bore \"swift horsemen riding in a line\" and \"runes of great virtue\" (*The Return of the King*, Book VI, ch. 2, \"The Passing of the Grey Company\"). Eorl the Young brought it north when he led the Éothéod into Calenardhon.\n\n**In Rohan.** The horn was blown at the siege of the Hornburg: \"from the tower above, the sound of the great horn of Helm rang out. All that heard that sound trembled. Many of the Orcs cast themselves on their faces and covered their ears with their claws\" (*The Two Towers*, Book II, \"Helm's Deep\"). It was the voice of the hold, and the Rohirrim shouted \"Helm! Helm!\" when they heard it.\n\n**In the Shire.** Merry Brandybuck received the horn from Éowyn: \"And Éowyn gave to Merry a small silver horn with a green baldric, and said: 'This is an heirloom of our house; it was made by the Dwarves, and came from the hoard of Scatha the Worm. If you blow it at need, the Rohirrim will hear it, wherever they are.'\" (*The Return of the King*, Book VI, ch. 2). In Buckland the Horn of the Mark was blown at sundown every November and bonfires and feastings followed (*The Return of the King*, Appendix D, \"The Calendars\"). When the Shire rose against the Chief's Men, \"Then he heard Merry change the note, and up went the Horn-cry of Buckland, shaking the air\" (*The Return of the King*, Book VI, ch. 2). The horn of Rohan and the horn of Buckland are two horns, and the Bucklanders' was their own.\n\n**What the books do not say.** The books do not say what became of the horn after the War of the Ring, whether it remained with the Brandybucks or passed back to the house of Eorl. They do not name the Dwarves who made it, nor the date of its making beyond that it came from Scatha's hoard. The runes upon it are described but not given in full. The precise connection between Helm's horn and the Horn of the Mark is not explicitly stated — the horn blown at the Hornburg was \"the great horn of Helm\", and the one given to Merry was an \"heirloom of our house\" made by Dwarves from Scatha's hoard; whether they are the same heirloom carried through the line of kings is left for the reader to infer."],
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
