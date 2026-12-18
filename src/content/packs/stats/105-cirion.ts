// Arena stats for Cirion.
// Set from The Lord of the Rings (Faramir's tale of the Stewards) by reading the text — brief: scripts/tmp-statsctx/105-cirion.md
// Evidence: "in the days of Cirion the Twelfth Steward ... at the great Field of Celebrant they destroyed our enemies"; the Stewards "were wiser and more fortunate", who "made a truce with the proud peoples of the North".
// No age is given in the four books; 55 is a seasoned Steward's age, set beside Castamir and Forlong. Martial skill kept below the warriors, above the administrators.
import type { Row } from "../types.js";

export const row: Row = [
  "Cirion",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  70,              // strength
  84,              // mental
  66,              // weapon
  56,              // agility
  66,              // experience
  55,              // age
  "Twelfth Ruling Steward; he gave the Mark to Éorl and his riders.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
