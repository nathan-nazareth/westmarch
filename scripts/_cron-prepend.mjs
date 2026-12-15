import { readFileSync, writeFileSync } from "node:fs";
const p = "src/content/roster.ts";
const line =
  "// [cron 2026-12-16 04:06] Arena duel validated: Nienor (40.8 power) vs Éowyn (66.6 power) - Éowyn wins (raw 45.85 x 0.8889 Mortal-21/90 = 40.8 vs raw 70.52 x 0.9444 Mortal-24/90 = 66.6, verdict identical in both orders, engine canon note: null); consistent with lore (Éowyn the Shieldmaiden of Rohan, who took up the helm of Dernhelm and slew the Witch-king of Angmar at the Pelennor, over Nienor the daughter of Húrin, who fell to the dragon's glamour and the doom of the black sword at the Nirn, and was never a fighter; no book pits the two in single combat); neither src/content/book-outcomes.ts nor src/content/canon-duels.ts exists in-tree (retired to data/expected-duels.json), which carries no entry for the pairing, so no stat tweak was required. (seed 1797374234092)";
const lines = readFileSync(p, "utf8").split("\n");
lines.splice(0, 0, line);
writeFileSync(p, lines.join("\n"));
console.log("prepended");
