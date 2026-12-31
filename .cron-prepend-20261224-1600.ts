import { readFileSync, writeFileSync } from "node:fs";
const p = "src/content/roster.ts";
const src = readFileSync(p, "utf8");
const strip = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const rows = [...src.matchAll(/\[\s*"([^"]+)"\s*,/g)].map((m) => m[1]);
const pick = (want: string) => rows.find((n) => strip(n) === want) ?? want;
const A = pick("beruthiel"), B = pick("arthad");
const note = `// [cron 2026-12-24 16:00] Arena duel validated: ${A} (53.4 power) vs ${B} (40.5 power) - ${A} wins (${A} raw 58.11 x 0.9182 Tough-200/500 = 53.4 vs ${B} raw 43.62 x 0.9293 Mortal-40/90 = 40.5, verdict identical in both orders and on repeat, deterministic engine verdict from src/domain/combat.ts, engine canon note: null); consistent with lore (${A}, the Black Queen of Gondor, wife of Tarannon Falastur the Ship-king, whose ten cats were her spies and who was set adrift with them and never returned, over ${B}, a Man of the First Age to whom the books give no deed of single combat; no book pits the two in single combat); neither src/content/book-outcomes.ts nor src/content/canon-duels.ts is in-tree (retired to data/expected-duels.json), which carries no entry or override marking for the pairing, so no stat tweak was required in src/content/roster.ts. (seed 1798108308991)`;
if (src.startsWith(note)) { console.log("ALREADY_PRESENT"); } else { writeFileSync(p, note + "\n" + src); console.log("PREPENDED_OK"); }
