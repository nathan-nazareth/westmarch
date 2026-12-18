// Arena stats for Mahtan.
// Set from The Silmarillion by reading the text — brief: scripts/tmp-statsctx/189-mahtan.md
// Silmarillion, "Of Fëanor": Mahtan, "a great smith ... among those of the Noldor most dear to Aulé", taught Fëanor
// "much of the making of things in metal and in stone". A master of craft with no deeds of arms recorded, so WEAPON
// and EXP sit below his daughter Nerdanel's.
import type { Row } from "../types.js";

export const row: Row = [
  "Mahtan",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",           // species — exactly as the brief has it
  "Valinor",       // faction — exactly as the brief has it
  52,              // strength
  82,              // mental
  48,              // weapon
  44,              // agility
  60,              // experience
  4400,            // age
  "Nerdanel's father, a smith of Aulë's people.", // blurb
  [4500, "I"],     // vigour is "I", "T" or "M"
];
