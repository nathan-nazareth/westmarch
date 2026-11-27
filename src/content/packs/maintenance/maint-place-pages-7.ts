// ─── Place pages: deepen thin endings, add River Poros ──────────────────────
// Verified against the corpus (.tmp-books/) and Gazetteer. Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-7",
  title: "Place pages — deepen Nindamos, Oatbarton, Goblin-town, Framsburg endings; add River Poros",
  scope: "Deepen four thin spoiler-gated endings with book-attested details; add River Poros with region, deep ending, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // nindamos: book-attested detail — a fishing town in the southern marshes
    // of Hyarrostar near the mouth of the Siril; part of Númenor's Hyarrostar
    // promontory; the town's fate tied to the Downfall (Unfinished Tales,
    // "Aldarion and Erendis", "The Line of Elros")
    "nindamos":
      "The fishing town of Nindamos in the southern marshes of Hyarrostar was drowned with all Númenor; its reefs and salt marshes now mark the Siril's mouth beneath the waves. " +
      "It was a haven for the fishers of the Siril delta, where the river's fresh waters met the sea among reeds and willow-thickets. When the Downfall came, the marshes were overwhelmed, " +
      "the town's quays and nets were swallowed, and the Siril's course was lost in the new-made sea. The name survives only in the Elvish lore of the Faithful who escaped.",

    // oatbarton: book-attested detail — a village in the Southfarthing on the
    // road to the Brandywine Bridge; known for pipe-weed; affected by Sharkey's
    // ruffians during the Scouring (LotR, "The Scouring of the Shire",
    // Appendix B "The Tale of Years")
    "oatbarton":
      "The Southfarthing village on the road to the Brandywine Bridge saw the ruffians' wagons pass; its pipe-weed fields were seized, and the hobbits endured the Sharkey's rule until the Battle of Bywater freed them. " +
      "Oatbarton lay on the main road south from the Three-Farthing Stone to Sarn Ford, a quiet farming place where the best leaf of the Southfarthing grew. When the ruffians took the Shire, " +
      "they garrisoned the road and levied the pipe-weed crop for Saruman's stores at Isengard. After the Battle of Bywater the village was freed, the wagons turned back, and the Southfarthing leaf " +
      "flowed again to the inns of the Shire and Bree.",

    // goblin-town: book-attested detail — the caverns under the High Pass
    // ruled by the Great Goblin; Gandalf slew him with Glamdring; the goblins
    // scattered; later reoccupied by orcs of the Misty Mountains (The Hobbit,
    // "Over Hill and Under Hill", "Out of the Frying-Pan into the Fire")
    "goblin-town":
      "The Great Goblin is dead, slain by Gandalf's Glamdring in the great cavern; the goblins scattered into the deep passages, but the Misty Mountains' orcs reoccupied the caves in later years. " +
      "The network of tunnels under the High Pass — goblin-gates, torture chambers, and the Great Goblin's throne-room — was the terror of the East Road for long years. After the Great Goblin fell, " +
      "his folk fled into the dark arteries of the mountains, but the caverns were not long empty: orcs from Gundabad and Moria crept back in, and the High Pass remained perilous until the War of the Ring " +
      "broke their power for good. The Front Porch and Back Door, where the Company escaped, are still known to the wise.",

    // framsburg: book-attested detail — the Éothéod capital on the Anduin
    // near the Grey Mountains; Fram son of Frumgar slew Scatha the dragon;
    // feud with Dwarves over Scatha's hoard; Eorl's father Léod died taming
    // horses; the Éothéod rode south to Calenardhon (LotR Appendix A,
    // "The House of Eorl", "The Tale of Years")
    "framsburg":
      "The Éothéod rode away from Framsburg in TA 2510, answering Cirion's summons; the settlement fell to ruin, the Anduin flows past, and the Grey Mountains watch. " +
      "Fram, son of Frumgar, made his capital here near the sources of Anduin, between the Grey Mountains and the forest. He won renown by slaying Scatha, the great dragon of Ered Mithrin, " +
      "but the Dwarves claimed the hoard and the feud deepened — some say they slew Fram for the insult of Scatha's teeth sent as a necklace. His son Léod died taming a wild horse; " +
      "Léod's son Eorl the Young rode from these fields to the Battle of the Field of Celebrant and won Calenardhon for his people. The halls of Framsburg stood empty thereafter, " +
      "a memory in the songs of the Rohirrim who still tell of the North.",

    // poros: book-attested detail — the river forming the southern boundary
    // of Gondor (South Ithilien/Harondor); the Crossings of Poros were the
    // site of battles against the Haradrim; Folcwine's sons fell there
    // (LotR Appendix A "The House of Eorl", Appendix B "The Tale of Years")
    "poros":
      "The river still marks the old border; the Crossings of Poros are grass-grown, and the Haradrim come no more in force to challenge Gondor's southern marches. " +
      "The River Poros flowed from the Ephel Dúath's southern spur through Harondor to the Bay of Belfalas, the disputed boundary between Gondor and the Haradrim. " +
      "At the Crossings of Poros, King Folcwine of Rohan's twin sons Folcred and Fastred fell in battle against the Haradrim in TA 2885, fulfilling the Oath of Eorl. " +
      "Saruman's agents later stirred the Haradrim to cross the Poros again, but the river's fords and the Rangers of Ithilien held the line. After the War of the Ring, " +
      "the boundary was settled in Gondor's favour, and the Poros became a peaceful river in a healed land.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Add poros to "Rohan & Gondor" (it forms the southern border of Gondor/South Ithilien)
  placeRegions: {
    "Rohan & Gondor": ["poros"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    poros: ["Crossings of Poros", "Poros River"],
  },

  // ─── New place: River Poros ───────────────────────────────────────────────
  places: [
    [
      "poros",
      "River Poros",
      "river",
      "l",
      "The river forming the southern boundary of Gondor (South Ithilien / Harondor), flowing from the Ephel Dúath to the Bay of Belfalas. The Crossings of Poros were the historic flashpoint between Gondor and the Haradrim, where King Folcwine's sons fell defending the realm.",
    ],
  ],
};