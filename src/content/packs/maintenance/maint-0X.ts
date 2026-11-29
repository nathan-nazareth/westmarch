import { Pack } from "../types";

export const pack: Pack = {
  id: "maint-0X",
  title: "Lore maintenance: Beren, Aegnor, Aerin, Brandir, Finduilas, Morwen, Girion, and Oropher",
  scope: "Fix attribution and deepen lore entries for Aegnor, Aerin, Brandir, Finduilas, Morwen. Add Beren with corrected tag (s,l). Add Girion and Oropher with corpus-verified tags.",

  characters: {
    "beren": ["s,l",
      "A mortal Man, son of Barahir of the First House of the Edain, who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from Morgoth's Iron Crown as a bride-price. With Lúthien and the dwarf-knife Angrist, he cut a Silmaril from the Iron Crown.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."
    ],
    "aegnor": [
        "s",
        "Youngest son of Finarfin, brother of Finrod and Angrod. From the northern slopes of Dorthonion he looked out over the fields of Ard-galen, vassal to his brother Finrod. Slain in the Dagor Bragollach.",
        "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he held the northern slopes of Dorthonion as vassal to Finrod; they alone supported Fingolfin's plan to assault Angband before the ruin fell (Ch. 15). In the Dagor Bragollach, Morgoth's flame swept over Ard-galen, and the sons of Finarfin bore the brunt of the assault; Angrod and Aegnor were among the first to fall (Ch. 18). Tales of a mortal love for Andreth belong to *Morgoth's Ring*, not the published Silmarillion."
    ],
    "aerin": [
        "s",
        "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda. Aerin — not Brodda — secretly succoured Morwen when she was poor and without aid, passing bread hidden under her cloak as the Silmarillion records.",
        "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."
    ],
    "brandir": ["s",
      "Brandir the Lame, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered Nienor while Glaurung's enchantment had stripped away her memories, and by spring he healed her of her sickness so she could speak again.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of Turin. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth, lame from childhood."
    ],
    "finduilas": ["s",
      "Orodreth's daughter of Nargothrond, loved by Gwindor and by Turin, who could not see it.",
      "When Nargothrond fell she was driven out with the captives and called to Turin by name as the column passed — but Turin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Turin's doom might yet have been turned if he had saved her."]
    ,
    "morwen": ["s",
      "Túrin's proud, beautiful mother, called Elfsheen. She sent her son away to safety and spent her life refusing to bow to the invaders of Dor-lómin.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."
    ],
    "girion": ["h",
      "Lord of Dale and an ancestor of Bard the Bowman, remembered through the magnificent necklace of five hundred emeralds that passed into Smaug's hoard.",
      "Girion died when Smaug ruined Dale; his wife and child escaped down the Running River, and Bard later appears as \"a descendant in long line of Girion.\" The necklace contained five hundred emeralds and had been given by Girion for the arming of his eldest son. After Smaug fell, Dain Ironfoot restored the emeralds to Bard, who gave them to the Elvenking; Thorin Oakenshield heard Bard claim both his inheritance and a share of the hoard as Girion's heir. (*The Hobbit*, \"The Dragon and the Mountain\" and \"The Battle of the Five Armies\".)"]
    ,
    "oropher": ["l",
      "King of the Woodland Realm and grandfather to Legolas.",
      "Oropher led his people to the Last Alliance of Elves and Men; more than half his host perished in the reckless charge on Amon Lanc. Thranduil his son survived to rule the realm in the Third Age."
    ],
  },

  places: [
    ["numenor", "Númenor", "island", "s,l", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
  ],
  placeRegions: {
    // Missing place region assignments from other maintenance packs
    "Beleriand — the Drowned West": ["gorgrond", "hebrides", "esgalduin-gorge", "aros"],
    "Mordor": ["durthang"],
  },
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