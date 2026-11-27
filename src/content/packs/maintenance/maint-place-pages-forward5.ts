import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward5",
  title: "Place pages forward: deepen thin deep entries, add missing Ivrin",
  scope: "Deepen durin-tower, the-angle, chetwood with book-attested details; add missing place Ivrin (Pools of Ivrin) with deep, region, aliases",

  places: [
    // Ivrin (Pools of Ivrin) - missing place, well-attested in Silmarillion
    ["ivrin", "Ivrin (Pools of Ivrin)", "lake", "s", "The crystal pools in the southern face of Dor-lómin, whence the river Narog rose. The Feast of Reuniting was held on their shores, and Gwindor brought Túrin here to heal his madness; later Glaurung defiled them, and they became a frozen mire."],
  ],

  placeRegions: {
    "Beleriand — the Drowned West": ["ivrin"],
  },

  placeDeep: {
    "ivrin": "The pools were fed from crystal fountains unfailing, guarded from defilement by Ulmo, Lord of Waters, who wrought their beauty in ancient days. At Mereth Aderthad, the Feast of Reuniting, the chieftains of the Noldor and the Sindar gathered on the green shores beneath the Mountains of Shadow. Years later Gwindor led Túrin to Eithel Ivrin, where he drank and his tears were unloosed at last, healing his madness; there he sang Laer Cú Beleg, the Song of the Great Bow. But Glaurung the Dragon defiled the Eithel Ivrin in his passage, and when Túrin returned after the sack of Nargothrond he found the pools but a frozen mire, and could drink there no more.",
    "durin-tower": "The tower was carved in the living rock of Zirak-zigil, the pinnacle of the Silvertine, and the Endless Stair climbed from the lowest dungeon to the highest peak in unbroken spiral of many thousand steps. It was there that Gandalf and the Balrog ended their duel, and the tower was broken in their fall; the wizard's body lay upon the summit until Gwaihir bore him away.",
    "the-angle": "The land between the rivers Hoarwell (Mitheithel) and Loudwater (Bruinen), where the Stoors once dwelt in Egladil. The Dúnedain of the North Kingdom kept watch here, and Aragorn's Rangers still patrolled the Angle between the waters; it was forty miles east of the Shire, a quiet land where the rivers run clear and the Stoors have gone.",
    "chetwood": "The wood lies round Bree-hill, some forty miles east of the Shire, with Archet on its edge and the villages of Combe and Staddle nearby. The hobbits of Bree-land hunted in its paths, and Frodo's company passed through it on their road to Rivendell, finding the boughs almost bare in autumn rain; the Black Riders rode through it in their pursuit, but the hunters of Archet still walk its paths.",
  },

  placeAliases: {
    "ivrin": [],  // "Pools of Ivrin" and "Eithel Ivrin" are already aliases of eithel-ivrin
    "durin-tower": ["Tower of Durin"],  // "Zirak-zigil" is already an alias of celebdil (Silvertine)
    "the-angle": ["Angle between the Waters"],
    "chetwood": [],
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