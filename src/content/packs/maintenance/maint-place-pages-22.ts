// Maintenance pack: place page deepening & fixes (batch 22)
// Deepens two thin Mordor endings with book-attested details,
// fixes a misfiled region for cape-of-forochel, and adds the missing Haudh-en-Elleth.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-22",
  title: "Place page deepening & fixes: batch 22",
  scope: "Deepen Mount Doom and Barad-dûr with Silmarillion/LOTR details. Move cape-of-forochel to The Misty Mountains & the North (corrected region). Add the missing Haudh-en-Elleth (Finduilas' grave-mound) with deep ending, region, and aliases.",

  places: [
    ["haudh-en-elleth", "Haudh-en-Elleth", "landmark", "s",
      "The grave-mound of Finduilas, daughter of Orodreth, raised by the woodmen of Brethil at the Crossings of Teiglin where she was slain by Orcs during the fall of Nargothrond."],
  ],

  placeRegions: {
    "The Misty Mountains & the North": ["cape-of-forochel"],
    "Beleriand — the Drowned West": ["haudh-en-elleth"],
  },

  placeDeep: {
    "mount-doom": "The fire-mountain of Mordor, Orodruin, where Sauron forged the One Ring in the fires of its Crack of Doom. In the War of the Ring, Frodo and Sam climbed its ash-slopes; at the edge of the Crack, Frodo claimed the Ring, but Gollum seized it and fell into the Fire, unmaking both Ring and Ring-bearer's burden. The mountain's fires sank, its cone collapsed, and Sauron's power was broken for ever. *The Return of the King*, \"Mount Doom\"; \"The Field of Cormallen\".",

    "barad-dur": "The Dark Tower of Sauron, founded in the Second Age with the power of the One Ring. Its foundations were laid with the Ring's might, and it stood for thousands of years as the seat of the Dark Lord's power. When the Ring was unmade, the Tower's vast walls and battlements crumbled into ruin, and the Great Eye was no more. *The Silmarillion*, \"Of the Rings of Power\"; *The Return of the King*, \"The Field of Cormallen\".",

    "haudh-en-elleth": "The mound raised by the Woodmen of Brethil over Finduilas, Orodreth's daughter, at the Crossings of Teiglin. There Túrin found her grave, and Nienor was found wandering by Turambar; Morwen later died there in Húrin's arms, and they were buried together on the island of Tol Morwen. *The Silmarillion*, \"Of Túrin Turambar\".",
  },

  placeAliases: {
    "haudh-en-elleth": ["Mound of the Elf-maid", "the Elf-maid's Mound"],
    "cape-of-forochel": ["Cape of Forochel", "Forochel Cape"],
  },
};