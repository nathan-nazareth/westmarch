// Maintenance pack: corpus-verified book-tag corrections for Húrin, Túrin, and Isengard
// Fix incorrect "l" tag on two First Age characters who appear only in The Silmarillion.
// Fix Isengard place tag: appears in LotR and Silmarillion, NOT in Hobbit — tag h,l → l,s.
// Rule: copy current text in full; only change what needs fixing.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-138",
  title: "Book-tag corrections: Húrin, Túrin, Isengard",
  scope: "Húrin and Túrin appear only in The Silmarillion. The 'l' tag is a carry-over error; corpus sweep finds zero mentions in LotR or Appendices. Change books tag from 'l,s' to 's'. Isengard appears in LotR and Silmarillion (Of the Rings of Power), not Hobbit — tag h,l → l,s.",

  characters: {
    // Húrin: appears ONLY in Silmarillion (Nirnaeth, Angband captivity, Nauglamír, death at sea).
    // No mention in LotR or Appendices. Tag l,s → s.
    "hurin": ["s",
      "The mightiest warrior of mortal Men, called the Steadfast. At the Nirnaeth Arnoediad he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin for twenty-eight years.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."
    ],

    // Túrin: appears ONLY in Silmarillion (The Children of Húrin / Narn i Hîn Húrin).
    // No mention in LotR or Appendices. Tag l,s → s.
    "turin": ["s",
      "Húrin's son — fostered by Thingol, called Adanedhel the Elf-Man, who named himself Neithan the Wronged, Gorthol the Dread Helm, and Turambar Master of Doom. As Mormegil he wielded Gurthang (Anglachel reforged) at Nargothrond, built the bridge that betrayed them, fell under Glaurung's spell, wed Níniel not knowing she was his sister Nienor, slew Brandir unjustly, and fell on his own sword. The Children of Húrin is his book.",
      "The dragon's dying words revealed to Nienor that her husband was her brother; she leapt from the cliff at Cabed-en-Aras, and Túrin, learning everything at last, killed the messenger Brandir and fell on his own sword. The blade itself spoke, was laid beside him, and Morwen came at last to her son's grave and died there; the Stone of the Hapless stands over mother and both children. The later prophecy says he shall return at the world's last battle to drive Morgoth from the dark for ever."
    ],
  },

  places: [
    // isengard: appears in LotR AND Silmarillion (Of the Rings of Power); NOT in Hobbit — tag h,l → l,s
    ["isengard", "Isengard", "fortress", "l,s",
      "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."],
  ],
};