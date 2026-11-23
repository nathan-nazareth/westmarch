// ─── Maintenance pack 74 — deepen Isle of Balar and Belegost; add Hírilorn ───
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. Deepen balar — its ending (91 chars) named only the reef. Add the
//      founding (Ossë, the shoals off the mouths of Sirion), the pearls the
//      Dwarves of Belegost prized there (Nimphelos), and Círdan's refuge with
//      Gil-galad and Eärendil's Vingilot — then the drowning.
//   2. Deepen nulukkizdin — its ending (91 chars) was a copy of its
//      description. Add Azaghâl's folk, the road to Sarn Athrad, the wounding
//      of Glaurung, the sack of Menegroth — then the halls stand empty.
//   3. Add the missing place hilirorn (Hírilorn): place row + placeDeep +
//      placeRegions + placeAliases, all book-attested. The great beech of
//      Neldoreth with three trunks, where Lúthien was imprisoned.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-74",
  title: "Deepen Isle of Balar and Belegost; add Hírilorn",
  scope:
    "Two thin place endings deepened with book-attested detail, and one missing place (Hírilorn) added with a full ending, region and aliases.",

  places: [
    // Hírilorn — the great beech of Neldoreth, attested in the Silmarillion
    // (Of the Ruin of Doriath: Lúthien's prison-tree).
    ["hilirorn", "Hírilorn", "tree", "s",
      "The mighty beech in the Forest of Neldoreth, the northern half of Doriath, with three trunks equal in girth, smooth in rind and exceeding tall, where a wooden house was built between its shafts and Lúthien was made to dwell."],
  ],

  placeDeep: {
    // hilirorn: the ending behind the lamp — the imprisonment, the escape,
    // and the deed that followed (the Kinslaying in the Thousand Caves).
    "hilirorn": "The great beech was where Lúthien was kept, and its shafts a prison of wood that no ladder could hold, guarded by the servants of Thingol while Celegorm and Curufin held her to make the King choose. It was Huan the hound who delivered her, and together they fled north to Nargothrond, where the deed that turned the tide was done: the Dwarves of Nogrod rose against the king in the sack of Menegroth, and the Silmaril was taken. The tree endures — the beech-forest of Neldoreth is older than the Shire's own green, and the memory of the prisoner in the high branches is kept by the songs of the Elves.",

    // balar: the ending behind the lamp — the founding, the pearls, the
    // refuge, Eärendil's ship, then the drowning.
    "balar": "The Isle of Balar was the eastern horn of the island that Ossë raised in the shoals off the mouths of Sirion, broken asunder and left behind when the Teleri entered Valinor; to it Ossë had been wont to come in days of old. In its shallow waters the pearls were got in great number that Círdan gave to Thingol, and the Dwarves of Belegost prized one, Nimphelos, as great as a dove's egg, above a mountain of wealth. After the sack of the Havens of Brithombar and Eglarest, Ereinion Gil-galad fled thither with the remnant of Círdan's folk, and they made a refuge for all that could come, keeping a foothold also at the Mouths of Sirion; there Eärendil was fast in friendship with Círdan, and with his aid built Vingilot, the Foam-flower, fairest of the ships of song. The isle is a reef now; Círdan's ships are gone, and the gulls are its only lords.",

    // nulukkizdin: the ending behind the lamp — Azaghâl's folk, the road,
    // the wounding of Glaurung, the sack of Menegroth, then the empty halls.
    "nulukkizdin": "Belegost, in the Dwarves' own tongue Gabilgathol, Mickleburg, was the northern of the two Dwarf-cities of the Blue Mountains, delved beneath the shoulders of Mount Dolmed; Azaghâl was its lord, and his people made a great road that passed under the mountain and followed the River Ascar, crossing Gelion at Sarn Athrad, the Ford of Stones, where battle after befell. They trafficked into Beleriand, and with Melian's teaching devised for Thingol the halls of Menegroth, the Thousand Caves. In the war against Morgoth the Dwarves made a circle about Glaurung when he assailed them, and Azaghâl, Lord of Belegost, was struck down and crawled over; with his last stroke he drove a knife into the dragon's belly, and so wounded him that he fled the field. But the Dwarves of Nogrod, who had been set to finish the work of the Nauglamír, rose against Thingol in the sack of Menegroth, and Mablung of the Heavy Hand fell before the doors of the treasury. The halls stand empty; the rebel Dwarves' last stand and their sack of Menegroth are part of the elder days' tale.",
  },

  placeRegions: {
    "Beleriand — the Drowned West": ["hilirorn"],
  },

  placeAliases: {
    "hilirorn": ["the great beech of Neldoreth", "the house in Hírilorn"],
  },

  dictionary: [],
  articles: [],
  characters: {},
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};