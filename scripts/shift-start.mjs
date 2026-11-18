// ─── Start the night shift ─────────────────────────────────────────────────
// Sets the shift window and creates the ten session status files.
//   node scripts/shift-start.mjs              # 8-hour shift starting now
//   node scripts/shift-start.mjs 10           # 10-hour shift
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const hours = Number(process.argv[2] ?? 8);
const now = new Date();
const end = new Date(now.getTime() + hours * 3600000);

// The ten briefs (must match docs/NIGHT-SHIFT.md)
const SESSIONS = [
  ["01", "Places of Beleriand & the First Age", "New places from the First Age — forests, rivers, realms and refuges of old Beleriand."],
  ["02", "Places of Númenor & the Second Age", "New places of the Second Age — the drowned island, its haven-cities, and the realms of Men in the West."],
  ["03", "Places of Eriador, the Shire & the North", "New places of the Third Age's north-west — the North Kingdom's ruins, the Wild Wood, and the Shire's villages."],
  ["04", "Places of the South, the East & Mordor", "New places of Harad, the East, and the marches around Mordor — the southern and eastern world."],
  ["05", "Dictionary of Middle-earth", "More words of the books — Tolkien's own coinages, with the language each comes from."],
  ["06", "Long-form guide articles", "New reading-room articles — the Wars, the Rings, the ages of Men, and other subjects worth a page."],
  ["07", "Character guide depth", "Deepen the guide entries of characters who have thin or missing pages."],
  ["08", "Canon duel notes", "More book-attested duels — the note under an arena verdict when the books record that fight."],
  ["09", "Roster growth", "More fighters from the books, with honest stats, ages and blurbs."],
  ["10", "Verification & tooling", "Deeper checks: new invariant tests, a content-audit script, stronger QA guards."],
];

mkdirSync(join(root, "data", "nightshift"), { recursive: true });

// Shift window
writeFileSync(join(root, "data", "nightshift.json"), JSON.stringify({
  startedAt: now.toISOString(),
  endsAt: end.toISOString(),
}, null, 2));
console.log(`Shift: ${now.toISOString()} → ${end.toISOString()} (${hours}h)`);

// Ten session files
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
