// Arena stats for Boromir the Steward.
// Set from The Lord of the Rings (Book II "The Council of Elrond", "The Breaking of the Fellowship"; Book IV "The Window on the West"; Book V "Siege of Gondor") by reading the text — brief: scripts/tmp-statsctx/116-boromir-the-steward.md
// Faramir: "my brother... accounted the best man in Gondor... so hardy in toil, so onward into battle, or blown a mightier note on the Great Horn." Boromir "held" Osgiliath's passage against the Enemy, hewed Orcs at Moria and carried Sam through the snow; at Amon Hen he tried to take the Ring and his will gave way, lowering MENT. The book makes him Denethor's son, not a Ruling Steward (the app's "Eleventh Steward" title is not in the text).
import type { Row } from "../types.js";

export const row: Row = [
  "Boromir the Steward", // name — exactly as the brief has it
  "Steward Boromir", // aliases
  "Man", // species
  "Gondor", // faction
  86, // strength — "broader and heavier in build" than Aragorn; carried Sam through the snow of Caradhras
  68, // mental — the Ring's temptation at Amon Hen; he regretted it, but his will gave way first
  90, // weapon — "the best man in Gondor" at arms; hewed Orcs at Moria, blew the Great Horn
  72, // agility — a heavy man, quick enough but not light
  74, // experience — held the Osgiliath passage and the Moria fights; a captain's seasoning, not a veteran's
  41, // age — the elder brother of Faramir (36), in his prime
  "Eleventh Steward; he drove the Uruk-hai back and healed Ithilien's war.",
  [90, "M"],
];
