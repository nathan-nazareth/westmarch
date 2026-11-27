// Maintenance pack: place page improvements (batch 1)
// Verified against corpus: .tmp-books/*.txt (LotR + Silmarillion)
// Rule: copy current text in full; only change what needs fixing.
// VERIFIED against corpus:
//   eldamar: deepen placeDeep with book detail (Teleri shore, Alqualondë, Bay of Eldamar,
//     White Tree seedlings).
//   almaren: deepen placeDeep with book detail (first dwelling of the Valar, Isle of
//     Almaren in the Great Lake, Lamps Illuin and Ormal, destroyed by Melkor).
//   sammath-naur: add missing place — the Chambers of Fire inside Mount Doom where
//     the Ring was forged and destroyed.
//   gelion: add missing place — the great river of East Beleriand.
//   thorin-halls: file in correct region.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-109",
  title: "Place page improvements: deepen eldamar/almaren; add sammath-naur, gelion; file thorin-halls",
  scope: "Deepen eldamar and almaren placeDeep with Silmarillion detail; add sammath-naur and gelion places with placeDeep, placeRegions, placeAliases; file thorin-halls in correct region.",

  characters: {},

  places: [
    ["sammath-naur", "Sammath Naur", "chambers", "l", "The Chambers of Fire inside Mount Doom — the very heart of Sauron's realm, where the One Ring was forged in the Second Age and where it was unmade at the end of the Third. A dark door in the mountain's side opens onto a tunnel of intense heat, leading to the Cracks of Doom where the Fire burns."],
    ["gelion", "Gelion", "river", "s", "The great river of East Beleriand, rising in the hills of Himring and flowing south past the lands of the Sons of Fëanor, to meet the Sirion at the Meres of Twilight. Its seven tributaries gave Ossiriand its name, the Land of Seven Rivers, and the Green-elves dwelt upon its banks in the First Age."],
  ],

  placeRegions: {
    "Mordor": ["sammath-naur"],
    "Valinor & the Blessed Realm": ["almaren"],
  },

  placeDeep: {
    "eldamar": "The green coastal plain of Valinor, north of the Calacirya, where the Teleri built Alqualondë the Haven of the Swans. Here the white ships of the Teleri lay on the beach, and the shores were strewn with opals and diamonds the Noldor gave them. The mansions of Olwë were of pearl, and the beaches of Elendë were marvellous. The White Tree Galathilion's seedlings flourished in Eldamar, and one was planted on Tol Eressëa, named Celeborn, from which came Nimloth of Númenor. After the Darkening, Melkor fled through the Calacirya and his shadow passed over Eldamar toward Araman.",
    "almaren": "The Isle of Almaren in the Great Lake was the first dwelling of the Valar, when the world was young and the Lamps Illuin and Ormal lit Middle-earth. There Tulkas espoused Nessa and the Valar feasted in the Spring of Arda. Melkor came in darkness and overthrew the Lamps; Almaren was shattered, the Great Lake destroyed, and the Valar departed to Aman. The ruin of Almaren ended the Spring of Arda and began the long watch against the North.",
    "sammath-naur": "The dark door in Mount Doom's side opens onto the Sammath Naur — the Chambers of Fire where Sauron forged the One Ring in the fires of Orodruin. A tunnel of intense heat leads to the Cracks of Doom, the fiery fissure where the Ring was unmade. Here Frodo claimed the Ring and Gollum seized it, falling into the Fire with it. The Mountain shook, the door was riven open, and the Dark Tower fell. The Chambers are the very heart of Mordor's power and its undoing.",
    "thorin-halls": "After the War of the Ring the Dwarves of Thorin's Halls thrived; many returned to Erebor but the Blue Mountain halls endured as a western stronghold, their forges busy and their doors open to travelers on the Great East Road.",
    "gelion": "The great river of East Beleriand, rising in the hills of Himring and flowing south past the lands of the Sons of Fëanor, to meet the Sirion at the Meres of Twilight. Its seven tributaries gave Ossiriand its name, the Land of Seven Rivers, and the Green-elves dwelt upon its banks in the First Age.",
  },

  placeAliases: {
    "eldamar": ["Eldamar the Green", "the Shores of Eldamar"],
    "almaren": ["Isle of Almaren", "Almaren in the Great Lake"],
    "sammath-naur": ["Chambers of Fire", "Cracks of Doom"],
    "thorin-halls": ["Thorin's Hall"],
    "gelion": ["River Gelion"],
  },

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