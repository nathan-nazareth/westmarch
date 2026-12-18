// Arena stats for Adrahil.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/226-adrahil.md
// The books never name Adrahil or give his age. The Lord of the Rings has Dol Amroth as a fief of high,
// tall, sea-grey-eyed Men ("Prince Imrahil in his castle of Dol Amroth ... of high blood"), and Finduilas of Amroth
// (Appendix A) as his daughter. Age 60 is a lord of his fief in his prime; his house is Numenorean.
import type { Row } from "../types.js";

export const row: Row = [
  "Adrahil",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  72,              // strength
  80,              // mental
  74,              // weapon
  62,              // agility
  70,              // experience
  60,              // age
  "Prince of Dol Amroth, father of Imrahil and Finduilas.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
