// ─── Maintenance pack 61 — Deepen thin place endings + add Pinnath Gelin ────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN FOUR THIN PLACES — Add book-attested details from Silmarillion / LOTR:
//    - Crissaegrim: The peaks above Gondolin, abode of Thorondor's eagles
//    - Neldoreth: The northern forest of Doriath, home to Hírilorn the great beech
//    - Tumladen: The hidden vale within the Encircling Mountains where Gondolin stood
//    - Ezellohar: The Green Mound before Valmar's western gate, where Yavanna sang the Two Trees into being
//
// 2. ADD MISSING PLACE — Pinnath Gelin (Green Hills of Gondor)
//    - Mentioned in LOTR Appendix A / Return of the King as the origin of Hirluin's contingent
//    - Valid region: "Rohan & Gondor"
//    - Aliases: "Green Hills"
//
// VERIFICATION: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-61",
  title: "Deepen thin place endings + add Pinnath Gelin",
  scope: "Deepen four thin place endings with book-attested detail; add missing place Pinnath Gelin with deep text, region, and aliases",

  places: [
    ["pinnath-gelin", "Pinnath Gelin", "region", "l", "The Green Hills of Gondor, a range of ridges in Lebennin from which Hirluin the Fair led three hundred gallant green-clad men to the defence of Minas Tirith."],
  ],

  placeAliases: {
    "pinnath-gelin": ["Green Hills"],
  },

  placeDeep: {
    // Crissaegrim: peaks above Gondolin, abode of eagles
    "crissaegrim": "The sheer peaks of the Crissaegrim stood above the Encircling Mountains of Gondolin, abode of Thorondor and his great eagles. From these heights the eagles watched over the hidden city, and it was here that Thorondor swooped upon Morgoth after Fingolfin's duel, marring the Dark Lord's face. No foot of Elf or Man climbed these precipices save by the eagles' leave; Húrin and Huor were borne up by them to the secret vale of Tumladen, and later Thorondor brought Fingolfin's body to a mountaintop looking north upon Gondolin. The name means 'Cleft Mountain Peaks' in Sindarin.",

    // Neldoreth: northern forest of Doriath, home of Hírilorn
    "neldoreth": "The northern and lesser part of the Forest of Doriath, bounded east and south by the dark river Esgalduin. Its greatest tree was Hírilorn, a mighty beech with three equal trunks smooth and exceeding tall, no branches for a great height. In its shafts Lúthien was imprisoned in a wooden house by Thingol, and from it she escaped by letting down her hair as a rope. It was in the glades of Neldoreth beside Esgalduin that Beren first saw Lúthien dancing under moonrise, 'the most beautiful of all the Children of Ilúvatar'. The forest lay within the Girdle of Melian and drowned with all Beleriand.",

    // Tumladen: the hidden vale where Gondolin was built
    "tumladen": "The level plain amid the Encircling Mountains where Turgon built Gondolin upon Amon Gwareth, the hill that stood as an island in the ancient lake. 'The green plain amid the mountains' was discovered by Turgon through a deep way delved by waters flowing out to Sirion. For two and fifty years the city was wrought in secret, and its fountains played, and images of the Trees of Valinor stood in Turgon's courts — Glingal of gold and Belthil of silver. The green sward of Tumladen under the windy skies of spring was where Idril walked, and where the Eagles brought Húrin and Huor. It sank beneath the sea with all Beleriand after Gondolin's fall.",

    // Ezellohar: the Green Mound where Yavanna sang the Two Trees
    "ezellohar": "The green mound before the western gate of Valmar, named also Corollairë, where Yavanna hallowed the ground and sat long upon the grass singing a song of power that woke the Two Trees of Valinor — Telperion the silver and Laurelin the gold. Nienna watered the mould with tears, and the Valar sat silent upon their thrones in the Ring of Doom nearby. Here the light of the Trees first blossomed, and here Nienna mourned their death after Morgoth and Ungoliant destroyed them, washing away Ungoliant's defilement with her tears. The mound stands still in Valinor, bare and black since the Darkening.",

    // Pinnath Gelin: Green Hills of Gondor
    "pinnath-gelin": "The Green Hills of Lebennin in southern Gondor, a range of ridges running west from the river Ciril toward the sea. From these hills Hirluin the Fair led three hundred gallant green-clad men to Minas Tirith before the Battle of the Pelennor Fields, the last and proudest of the southern fief-lords. The township of Calembel stands upon the river Ciril at the feet of Pinnath Gelin. Hirluin and his men fell at the siege, and 'neither Hirluin the fair would return to Pinnath Gelin'. The hills endure under the King's renewed realm, green ridges looking westward to the sea.",
  },

  placeRegions: {
    "Rohan & Gondor": ["pinnath-gelin"],
  },

  // Empty collections for the fields this pack does not touch.
  dictionary: [],
  articles: [],
  characters: {},
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
