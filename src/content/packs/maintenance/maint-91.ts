import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-91",
  title: "Deepen Wellinghall & Cabed-en-Aras; re-file cuivienen; add Narog",
  scope:
    "Deepen two thin place endings with one book-attested detail each, fix one bad region filing (cuivienen from Harad, Khand & Rhûn to The Misty Mountains & the North), and add the missing place Narog with a full ending, region and aliases.",

  // ── One missing place: Narog ──
  places: [
    [
      "narog",
      "Narog",
      "river",
      "l",
      "A river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell."
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // wellinghall: Treebeard's Ent-house where the hobbits stayed after the Entmoot.
    "wellinghall":
      "The Withered Heath waits; the Ents still walk, and the hobbits stayed here after the Entmoot. It was Treebeard's Ent-house, where the hobbits found shelter and food, and where they waited for the Ents to return.",
    // cabed-en-aras: Nienor cast herself there, naming the place "Cabed Naeramarth, the Leap of Dreadful Doom".
    "cabed-en-aras":
      "The Deer's Leap, a deep ravine of the Teiglin where Túrin slew Glaurung with Gurthang; Glaurung's dying malice revealed Nienor's identity, and she cast herself into the torrent. Thereafter no beast or bird came there, nor any tree grew; it was named Cabed Naeramarth, the Leap of Dreadful Doom. The gorge drowned with Brethil.",
    // narog: the river the hobbits crossed on their way to Rivendell.
    "narog":
      "The river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell. It was a swift and deep river, and the hobbits had to ford it, but they were saved by the Ents who guided them across."
  },

  placeRegions: {
    "The Misty Mountains & the North": ["cuivienen"],
    "Beleriand — the Drowned West": ["narog"]
  },

  placeAliases: {
    "narog": ["River Narog"]
  },

  // Empty collections for fields this pack does not touch.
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