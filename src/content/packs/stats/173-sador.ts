// Arena stats for Sador.
// Set from The Children of Húrin (Narn i Chîn Húrin) by reading the text — brief: scripts/tmp-statsctx/173-sador.md
// Sador the lame woodwright: "a young man" at the Bragollach, "a soldier there for many years" at Eithel Sirion, "old" and "weaponless" in Brodda's hall.
// Lame from his own axe, so AGI is low; soldiering and counsel keep WEAPON/EXP/MENT middling. Age 50 from the Bragollach-to-Brodda timeline.
import type { Row } from "../types.js";

export const row: Row = [
  "Sador",        // name — exactly as the brief has it
  "",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",          // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  42,             // strength
  62,             // mental
  48,             // weapon
  25,             // agility
  50,             // experience
  50,             // age
  "The old servant of Húrin's house, Túrin's first friend.", // blurb
  [90, "M"],      // vigour is "I", "T" or "M"
];
