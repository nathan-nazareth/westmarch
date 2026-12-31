const fs = require("fs");
const p = "src/content/roster.ts";
const note = "// [cron 2026-12-24 20:48] Arena duel validated: Hamson Gamgee (33.5 power) vs Orodreth (71.5 power) - Orodreth wins (Hamson Gamgee raw 34.20 x 0.9804 Mortal-46/130 = 33.5 vs Orodreth raw 76.48 x 0.9354 Immortal-3300/4500 = 71.5, verdict identical in both orders and on repeat, deterministic engine verdict from src/domain/combat.ts, engine canon note: null); consistent with lore (Orodreth, son of Finrod Felagund and king of Nargothrond who held the cavern-city against the hosts of Morgoth until its ruin, over Hamson Gamgee, a hobbit of the Shire of the Gamgee family to whom the books give no deed of arms; no book pits the two in single combat); neither src/content/book-outcomes.ts nor src/content/canon-duels.ts is in-tree (retired to data/expected-duels.json), which carries no entry or override marking for the pairing, so no stat tweak was required in src/content/roster.ts. (seed 1798125332310)";
const s = fs.readFileSync(p, "utf8");
if (s.startsWith(note)) { console.log("ALREADY_PRESENT"); process.exit(0); }
fs.writeFileSync(p, note + "\n" + s, "utf8");
console.log("PREPENDED");
