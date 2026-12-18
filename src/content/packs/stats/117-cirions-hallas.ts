// Arena stats for Cirion's Hallas.
// Set from The Lord of the Rings (Faramir's account of "Cirion the Twelfth Steward" and the Rohan truce) and the Steward list of the Appendix A drafts (History of Middle-earth notes, home-5) by reading the text — brief: scripts/tmp-statsctx/117-cirions-hallas.md
// The list gives "13. Hallas. born 2480, lived 125 years, died 2605": he succeeded his father Cirion (died 2567) at 87. No deed of his own is recorded, so he is judged as a steward of the line that made the Rohan alliance, at that age.
// Stats follow the Gondorian standing: a steward's son, trained as a Gondorian lord, below the captains of the Ithilien watch (Faramir, Damrod) and near the mortal kings of Gondor (Earendil, Castamir).
import type { Row } from "../types.js";

export const row: Row = [
  "Cirion's Hallas", // name — exactly as the brief has it
  "Hallas", // aliases
  "Man", // species
  "Gondor", // faction
  72, // strength — a long-lived steward's body, hardy but not a warrior's
  76, // mental — a steward's son raised to govern; self-commanded, in the line of the Rohan truce
  74, // weapon — trained as a lord of Gondor: sword, bow and horse
  66, // agility — a steward past middle life, measured on his feet
  62, // experience — a steward's watch over the realm, no battle of his own
  87, // age — succeeded his father Cirion in 2567, aged 87 (born 2480)
  "Thirteenth Ruling Steward, son of Cirion.",
  [130, "M"], // mortal, but Gondorian stewards lived past the Man default of 90 (Cirion 118, Hallas 125)
];
