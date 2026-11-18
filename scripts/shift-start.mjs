// ─── Start the night shift ─────────────────────────────────────────────────
// Sets the shift window and creates the session status files.
//   node scripts/shift-start.mjs              # 8-hour shift starting now
//   node scripts/shift-start.mjs 10           # 10-hour shift
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const hours = Number(process.argv[2] ?? 8);
const now = new Date();
const end = new Date(now.getTime() + hours * 3600000);

// The briefs (must match docs/NIGHT-SHIFT.md)
const SESSIONS = [
  ["01", "Places of Beleriand & the First Age", "New places from the First Age — forests, rivers, realms and refuges of old Beleriand."],
  ["02", "Places of Númenor & the Second Age", "New places of the Second Age — the drowned island, its haven-cities, and the realms of Men in the West."],
  ["03", "Places of Eriador, the Shire & the North", "New places of the Third Age's north-west — the North Kingdom's ruins, the Wild Wood, and the Shire's villages."],
  ["04", "Places of the South, the East & Mordor", "New places of Harad, the East, and the marches around Mordor — the southern and eastern world."],
  ["05", "Places of Rohan, Gondor & Mordor (The South)", "New places of the Third Age's southern lands — the Riddermark, the White City, and the Black Land."],
  ["06", "Places of the Far East, Far South & Outer World", "The lands beyond the known maps — the Far East, Far South, and the ancient lands of the beginning."],
  ["07", "Character guide depth", "Deepen the guide entries of characters who have thin or missing pages."],
  ["08", "Canon duel notes", "More book-attested duels — the note under an arena verdict when the books record that fight."],
  ["09", "Roster growth", "More fighters from the books, with honest stats, ages and blurbs."],
  ["10", "Verification & tooling", "Deeper checks: new invariant tests, a content-audit script, stronger QA guards."],
  ["11", "Dictionary growth", "More words of the books — Tolkien's own coinages, with the language each comes from."],
  ["12", "Reading-room articles", "New long-form articles — the Wars, the Rings, the ages of Men, and other subjects worth a page."],
  ["13", "Kinship & relations", "More book-attested bonds between fighters — fathers, mothers, spouses, slayers, mentors, servants."],
  ["14", "Groups & fellowships", "Named bands of companions — the war-bands, households and fellowships the books name."],
  ["15", "Search aliases & the women of Men", "Extra search aliases for fighters known by other names, and the slugs of women of Men."],
  ["16", "Lore checks growth", "New canonical outcomes the lore suite must keep green — book-attested, power-order-agreeing only."],
  ["17", "Verse, songs & the almanac", "Fill out the Red Book's verse pages — the songs the books print, and the almanac of dated deeds."],
];

mkdirSync(join(root, "data", "nightshift"), { recursive: true });

// Shift window
writeFileSync(join(root, "data", "nightshift.json"), JSON.stringify({
  startedAt: now.toISOString(),
  endsAt: end.toISOString(),
}, null, 2));
console.log(`Shift: ${now.toISOString()} → ${end.toISOString()} (${hours}h)`);

// Session status files
for (const [n, title, scope] of SESSIONS) {
  const file = join(root, "data", "nightshift", `session-${n}.json`);
  writeFileSync(file, JSON.stringify({
    id: `session-${n}`,
    title,
    scope,
    state: "idle",
    summary: "",
    startedAt: "",
    updatedAt: "",
    notes: [],
    checks: {},
    commits: 0,
  }, null, 2));
  console.log(`  session-${n}: ${title}`);
}
console.log(`\nBoard: http://localhost:3000/nightshift`);
console.log("Paste the matching prompt from docs/NIGHT-SHIFT.md into each session.");
