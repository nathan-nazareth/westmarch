// ─── Maintenance pack 103 — Add Deeping-coomb, deepen Erech & Framsburg ─────────────────────
// Verified against corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-103",
  title:
    "Place pages — add Deeping-coomb, deepen Erech and Framsburg with book-attested detail",
  scope:
    "Add missing Deeping-coomb (valley of Helm's Deep) with full place row, deep ending, region, and aliases; deepen Erech with book-attested detail of the Stone and the Dead's release; deepen Framsburg with book-attested detail of Fram slaying Scatha and the Dwarf feud.",

  // ─── New place: Deeping-coomb ────────────────────────────────────────────────
  places: [
    [
      "deeping-coomb",
      "Deeping-coomb",
      "valley",
      "l",
      "The deep green valley beneath Helm's Deep and the Hornburg, through which the Deeping-stream flows out to the Westfold Vale. The Battle of Helm's Deep was fought on its slopes, and the Huorns of Fangorn appeared here overnight to destroy the Orc host.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // Erech: currently "The Stone of Erech stands; the Dead are at rest, the
    // Blackroot Vale is green, and the oath-breakers sleep in peace." (96 chars)
    // Add book-attested detail: Isildur brought the black stone from Númenor and
    // set it on the hill; the King of the Mountains swore on it; Aragorn
    // summoned the Dead there; after the War they departed and the terror lifted.
    "erech":
      "The Stone of Erech stands; the Dead are at rest, the Blackroot Vale is green, and the oath-breakers sleep in peace. " +
      "Isildur brought the black stone from Númenor and set it upon the hill, and there the King of the Mountains swore allegiance to him. " +
      "When Sauron returned the Men of the Mountains forsook their oath and hid in the hills, and the terror of the Sleepless Dead lay on the hill " +
      "and the fields about it. Aragorn came at midnight, stood upon the stone, and called the Dead to fulfil their oath at the Stone of Erech; " +
      "they rode to Pelargir, took the ships, and at last the King of the Dead broke his spear, declared the oath fulfilled, and vanished. " +
      "The hill is quiet now, and no dread remains about it.",

    // Framsburg: currently "The Éothéod rode away; the settlement is ruin, the
    // Anduin flows past, and the Grey Mountains watch." (100 chars)
    // Add book-attested detail: Fram son of Frumgar slew Scatha the dragon of
    // Ered Mithrin, winning the hoard but feuding with the Dwarves who claimed it;
    // Fram sent them Scatha's teeth as a necklace, and some say the Dwarves slew
    // him for the insult. The Éothéod later rode south to Rohan under Eorl.
    "framsburg":
      "The Éothéod rode away; the settlement is ruin, the Anduin flows past, and the Grey Mountains watch. " +
      "Here Fram son of Frumgar dwelt, who slew Scatha the great dragon of Ered Mithrin, and the land had peace from the long-worms afterwards. " +
      "Fram won the dragon's hoard but would not yield a penny to the Dwarves who claimed it, sending them instead the teeth of Scatha made into a necklace, " +
      "saying: 'Jewels such as these you will not match in your treasuries.' Some say the Dwarves slew Fram for this insult. " +
      "The Éothéod dwelt here until Eorl the Young rode south to the aid of Gondor and received Calenardhon, which became Rohan.",

    // Deeping-coomb: new place, needs full ending
    "deeping-coomb":
      "The green dale where the Battle of Helm's Deep was fought is grassy again; the Death Down where the Orcs were buried bears no grass, " +
      "but the Huorns that came in the night returned to Fangorn, and the strange trees were never seen in Deeping-coomb again. " +
      "Gandalf pointed from its mouth to Aglarond and the Glittering Caves, and after the War the King's road ran past it to Isengard, " +
      "where the Ents had made a garden. The valley is at peace under the renewed kingdom of Rohan.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    // Deeping-coomb is in Rohan, beneath Helm's Deep — file under Rohan & Gondor
    "Rohan & Gondor": ["deeping-coomb"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "deeping-coomb": ["the Coomb", "Deeping Coomb", "valley of Helm's Deep"],
    "erech": ["Hill of Erech", "Stone of Erech"],
    "framsburg": ["Fram's burg", "settlement of Fram"],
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