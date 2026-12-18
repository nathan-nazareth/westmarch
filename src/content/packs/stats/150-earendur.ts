// Arena stats for Eärendur.
// Set from The Silmarillion ("Of the Rings of Power and the Third Age") by reading the text — brief: scripts/tmp-statsctx/150-earendur.md
// The text names him only as "the days of Eärendur, the seventh king that followed Valandil": the Dúnedain of the North then "became divided into petty realms" and their foes "devoured them one by one". No deeds, no age, so he is set as a grown king of a dwindling line, a little below Valandil's 62/74/68 and at an age of 42.
import type { Row } from "../types.js";

export const row: Row = [
  "Eärendur",      // name — exactly as the brief has it
  "Earendur",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  66,              // strength
  72,              // mental
  68,              // weapon
  60,              // agility
  46,              // experience
  42,              // age
  "Tenth and last King of a united Arnor.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
