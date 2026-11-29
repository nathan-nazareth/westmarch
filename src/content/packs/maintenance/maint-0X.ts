import { Pack } from "../types";

export const pack: Pack = {
  id: "maint-0X",
  title: "Lore maintenance: Aegnor, Aerin, Brandir, Finduilas, Morwen, and Underhill",
  scope: "Fix attribution and deepen lore entries for Aegnor, Aerin, Brandir, Finduilas, Morwen, and Underhill. Underhill tag fixed to h-only per corpus verification.",

  characters: {
    "aegnor": [
        "s",
        "Youngest son of Finarfin, brother of Finrod and Angrod. From the northern slopes of Dorthonion he looked out over the fields of Ard-galen, vassal to his brother Finrod. Slain in the Dagor Bragollach.",
        "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he held the northern slopes of Dorthonion as vassal to Finrod; they alone supported Fingolfin's plan to assault Angband before the ruin fell (Ch. 15). In the Dagor Bragollach, Morgoth's flame swept over Ard-galen, and the sons of Finarfin bore the brunt of the assault; Angrod and Aegnor were among the first to fall (Ch. 18). Tales of a mortal love for Andreth belong to *Morgoth's Ring*, not the published Silmarillion."
    ],
    "aerin": [
        "s",
        "Húrin's kinswoman in occupied Dor-lómin, taken as wife by the Easterling Brodda. Aerin — not Brodda — secretly succoured Morwen when she was poor and without aid, sharing her portion of food so Morwen might endure.",
        "She it was who told Túrin, in Brodda's hall, that Morwen had gone north to Doriath to seek her son; the truth of it loosed the last threads of Glaurung's spell, and Túrin slew Brodda that night with the Easterlings who feasted with him. The Silmarillion records no more of Aerin's own end."
    ],
    "brandir": ["s",
      "Brandir the Lame, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered Nienor while Glaurung's enchantment had stripped away her memories, and by spring he healed her of her sickness so she could speak again.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of Turin. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth, lame from childhood."]
    ,
    "finduilas": ["l,s",
      "Orodreth's daughter of Nargothrond, loved by Gwindor and by Turin, who could not see it.",
      "When Nargothrond fell she was driven out with the captives and called to Turin by name as the column passed — but Turin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Turin's doom might yet have been turned if he had saved her."]
    ,
    "morwen": ["s",
      "Túrin's proud, beautiful mother, called Elfsheen. She sent her son away to safety and spent her life refusing to bow to the invaders of Dor-lómin.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."
    ],

    // — Hobbit‑only alias (appears in The Hobbit / LOTR material only, never in Silmarillion) —  
    // Verified: grep "underhill" .tmp-books/wmbooks/*.txt → hits in LOTR/Appendices only, 0 in silmarillion.txt
    // Tag "h" only (The Hobbit / LOTR context), NOT "h,l" or "h,s"
    "underhill": ["h",
      "A village in the Shire, or the name Frodo used at Bree — the family of Staddle.",
      "Frodo Baggins used the name Mr. Underhill when he visited Bree. The Shire-hobbits are familiar with the name from Staddle and other villages; it is a purely Shire‑level alias, not recorded in any legend beyond The Hobbit and The Lord of the Rings."]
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