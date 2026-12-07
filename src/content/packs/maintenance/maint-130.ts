// Maintenance pack: corpus-verified guide corrections (batch 130)
// Fixes one inaccuracy in Aredhel DEEP; copies current text for three other First Age characters.
// VERIFIED against corpus (.tmp-books/silmarillion.txt):
//   aegnor: appears in Silmarillion only — tag s confirmed. DESC/DEEP accurate.
//   aerin: appears in Silmarillion only — tag s confirmed. DESC/DEEP accurate.
//   angrod: appears in Silmarillion only — tag s confirmed. DESC/DEEP accurate.
//   aredhel: DEEP said "Eöl went off the cliff of Caragdûr" — corpus: "they cast Eöl over the Caragdûr".
//     Fixed to passive: he was cast down, did not go willingly.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-130",
  title: "Corpus-verified guide corrections: aegnor, aerin, angrod, aredhel (Aredhel DEEP fix)",
  scope: "Aredhel DEEP: 'Eöl went off the cliff' → 'Eöl was cast from the cliff' (Silmarillion Ch. 16: 'they cast Eöl over the Caragdûr'). Other three entries copied verbatim; tags and text verified against Silmarillion.",

  characters: {
    "aegnor": ["s",
      "Youngest son of Finarfin, brother of Finrod, Orodreth, and Angrod. He held the northern marches of Dorthonion with Angrod and urged Fingolfin to renew the Siege of Angband. Slain in the Dagor Bragollach.",
      "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he dwelt on the northern slopes of Dorthonion as vassal of Finrod, and alone among the chieftains they supported Fingolfin's plan to assault Angband (Ch. 15). In the Dagor Bragollach, Morgoth's flame broke over Ard-galen; the sons of Finarfin bore the brunt, and Angrod and Aegnor were slain (Ch. 18). No tale in the published books tells of a mortal love; the story of Andreth belongs to Morgoth's Ring, not the Silmarillion."
    ],

    "aerin": ["s",
      "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda. Aerin — not Brodda — secretly succoured Morwen when she was poor and without aid.",
      "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."
    ],

    "angrod": ["s",
      "Finarfin's son, Finrod Felagund's brother. First of the Exiles to enter Doriath as Finrod's messenger; he won leave for the Noldor to dwell in Hithlum and Dorthonion. With Aegnor he held Dorthonion's northern marches and urged renewal of the Siege. Slain in the Dagor Bragollach.",
      "Angrod came to Menegroth as Finrod's messenger; he spoke truly and wisely, concealing the Kinslaying, and Thingol granted the Noldor Hithlum and Dorthonion (Ch. 13). At the Mithrim council he bitterly revealed the Alqualondë bloodshed when Caranthir insulted Finarfin's house (Ch. 13). He and Aegnor dwelt on Dorthonion's northern slopes, vassals of Finrod, and were the only chieftains besides Fingon to support Fingolfin's assault plan (Ch. 15). In the Dagor Bragollach they held the line against Morgoth's fire and were both slain (Ch. 18)."
    ],

    "aredhel": ["s",
      "Turgon's strong-willed sister, called the White Lady. She left Gondolin, wandered into a dark wood, and married the Elf-smith Eöl — which is where the traitor Maeglin comes from.",
      "She fled Nan Elmoth with Maeglin, Eöl pursuing, and came again to Gondolin — where by Turgon's law the way in meant no way out. In the king's hall Eöl threw a poisoned javelin at the boy, and Aredhel stepped between and took the dart; its venom killed her that night. Eöl was cast from the cliff of Caragdûr for it, cursing his own son to the same death."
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