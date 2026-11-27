// Maintenance pack: place page deepening & fixes (batch 19)
// Deepens two thin Beleriand deep entries with book-attested details,
// fixes a misfiled region for Helcar, and adds the missing Ford of Brithiach.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-19",
  title: "Place page deepening & fixes: batch 19",
  scope: "Deepen Nogrod and Taur-im-Duinath with Silmarillion details. Move Helcar from Misty Mountains to Harad/Khand/Rhûn. Add Ford of Brithiach (new place).",

  places: [
    ["brithiach", "Ford of Brithiach", "ford", "s", "The ford of the River Sirion north of the Meres of Twilight, where the road from Nevrast crossed into Dimbar; Aredhel turned south here, Húrin and Huor escaped over it, and Beleg crossed it in pursuit of the Orcs."],
  ],

  placeRegions: {
    "Beleriand — the Drowned West": ["brithiach"],
    "Harad, Khand & Rhûn": ["helcar"],
  },

  placeDeep: {
    "nogrod": "Its smiths broke Doriath and were drowned for it; the city stands ruined and nameless under the western slopes, its forges cold six thousand years. Telchar the smith, greatest of Nogrod, forged Anguirel and Angrist there; the Nauglamír, Necklace of the Dwarves, was made by Nogrod's craftsmen for Finrod Felagund. When Thingol demanded they set a Silmaril in it, the Dwarves of Nogrod slew him in Menegroth and took the necklace; Beren pursued them at Sarn Athrad, slew the Lord of Nogrod, and recovered the Nauglamír. *The Silmarillion*, \"Of the Ruin of Doriath.\"",

    "taur-im-duinath": "The forest between the rivers is wild; no folk dwell there, and the rivers run free. It lay between the Aros and Sirion in the realm of Doriath. South of the Andram, between Sirion and Gelion, was this wild land of tangled forest in which no folk went, save here and there a few Dark Elves wandering; and the Orcs came not into Ossiriand, nor to Taur-im-Duinath and the wilds of the south during the Siege. *The Silmarillion*, \"Of the Ruin of Beleriand\"; \"Of the Fifth Battle: Nirnaeth Arnoediad.\"",

    "helcar": "The inland sea is changed; the fall of Illuin made it, the Elves awoke on its shore at Cuiviénen, and its waters are altered by the Changing of the World. The Lamps of the Valar were set upon it before their fall; when Illuin fell, its crash formed this vast sea. *The Silmarillion*, \"Of the Coming of the Elves.\"",

    "brithiach": "The ford beneath Ered Wethrin where the road from Nevrast crossed Sirion. Here Aredhel turned south toward the sons of Fëanor instead of north to Hithlum; Húrin and Huor escaped over it into Dimbar, hidden by Ulmo's mist; Beleg crossed it in pursuit of Túrin's Orc-captors, and later Húrin returned over it to find Morwen at Cabed Naeramarth. The Ford was drowned with Beleriand; its stones lie fathoms deep. *The Silmarillion*, \"Of Aredhel and Maeglin\"; \"Of Túrin Turámbar\"; \"Of the Ruin of Doriath.\"",
  },

  placeAliases: {
    "brithiach": ["Brithiach Ford", "the Brithiach"],
  },
};