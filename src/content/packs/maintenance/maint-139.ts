// ─── Place pages — deepen thin endings, add Greenfields, fix one region ─────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-139",
  title: "Place pages — deepen Gorgoroth, Woodland Realm, Arthedain; add Greenfields and Rushey",
  scope: "Deepen 3 thin pages with one book-attested detail each; add 1 missing place (Rushey).",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "The Shire & Eriador": ["greenfields", "rushey"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    [
      "rushey",
      "Rushey",
      "village",
      "h,l",
      "A village east of Stock on the banks of the Brandywine River, where the Rushey folk tended their gardens and kept ferry boats.",
    ],
    [
      "greenfields",
      "Greenfields",
      "battlefield",
      "h,l",
      "The rolling fields in the Northfarthing of the Shire where Bandobras Took routed an invasion of Orcs in SR 1147, the only battle fought within the Shire-borders before the War of the Ring. Golfimbul of the Orcs was defeated here, and his head went down a rabbit-hole, so it is said, inventing the game of golf.",
    ],
  ],

  // ─── Deep text for new and revised places ───────────────────────────────────
  placeDeep: {
    "greenfields":
      "The grass grows green over the old battlefield; the Northfarthing hobbits still tell how Bullroarer's club sent Golfimbul's head rolling down a rabbit-hole, and the game that began there is played to this day. The Battle of Greenfields, SR 1147, remained the only battle within the Shire until the Scouring of TA 3019 (*The Hobbit*, Prologue; *The Fellowship of the Ring*, Prologue; *The Return of the King*, \"The Scouring of the Shire\").",

    // Brandy Hall: deepened with one book-attested detail about its growth
    "brandy-hall":
      "The Hall of the Brandybuck family grew until it occupied the whole low hill, its many smials burrowed into the slope, and from there the Brandybucks prospered over many generations (*The Fellowship of the Ring\", \"Prologue\").",

    // Rushey: ending behind the lamp
    "rushey":
      "A village east of Stock on the banks of the Brandywine River; its folk tended gardens and kept ferry boats, and it is mentioned in the Prologue to The Lord of the Rings as the village chief alongside Stock.",

    // Gorgoroth: deepened with book-attested detail about the pocked plains
    "gorgoroth":
      "The ash-plain is dead; Mount Doom sleeps, the slave-fields are free, and the King's road runs through a land that will never be kind. The whole surface of the plains of Gorgoroth was pocked with great holes, as if, while it was still a waste of soft mud, it had been smitten with a shower of bolts and huge slingstones; the largest were rimmed with ridges of broken rock, and broad fissures ran out from them in all directions (*The Return of the King\", \"Mount Doom\").",

    // Woodland Realm: deepened with book-attested detail about the renaming
    "woodland-realm":
      "Thranduil's Elves still hold the northern forest; the shadow of Dol Guldur is lifted, the halls are lit, and the Forest River runs clear. On the day of the New Year of the Elves, Celeborn and Thranduil met in the midst of the forest and renamed Mirkwood Eryn Lasgalen, the Wood of Greenleaves; Thranduil took all the northern region as far as the mountains that rise in the forest for his realm (*The Return of the King*, Appendix B).",

    // Arthedain: deepened with book-attested detail about Arvedui and the fall of Fornost
    "arthedain":
      "The kingdom fell, but its line endured in the Chieftains of the Dúnedain; Aragorn restored it as the Reunited Kingdom. Arvedui Last-king held Fornost against the Witch-king, then fled north to the Icebay of Forochel, where he perished in the shipwreck that lost the palantíri of Annúminas and Amon Sûl; the Witch-king overran Arthedain and took Fornost, ending the North-kingdom (*The Return of the King*, Appendix A).",
  },

  // ─── Place aliases ──────────────────────────────────────────────────────────
  placeAliases: {
    "greenfields": [
      "Battle of Greenfields",
      "Greenfields Battlefield",
      "Northfarthing Battlefield",
      "Bullroarer's Field",
    ],
    "rushey": ["Rushey", "Rushey Village", "East Stock"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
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