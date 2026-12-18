// Arena stats for Calimehtar.
// Set from the Gondor king-list in the History of Middle-earth corpus (.tmp-books/home/home-5.txt, king 30 "Kalimehtar") by reading the text — brief: scripts/tmp-statsctx/099-calimehtar.md
// "born 1736, lived 200 years, died 1936 ... He continued the War of the Wainriders, and in 1899 won a great victory over them on Dagorlad". Age 163 is the year of that victory (the books' only stated deed); maxAge 200 is his own lifespan, so the Man default of 90 is overridden.
import type { Row } from "../types.js";

export const row: Row = [
  "Calimehtar",    // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  74,              // strength
  78,              // mental
  80,              // weapon
  68,              // agility
  84,              // experience — a long reign spent in the war against the Wainriders
  163,             // age — the year of the Dagorlad victory (1899), his 163rd year
  "Thirtieth King; with the Rohirrim's help he broke the Wainriders on Dagorlad.", // blurb — reused from the brief
  [200, "M"],      // vigour is "I", "T" or "M"
];
