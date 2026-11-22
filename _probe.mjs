import { Database } from "bun:sqlite";
import { resolveFight } from "./src/domain/combat.js";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.js";
import { canonNote } from "./src/content/canon-duels.js";

const db = new Database("db/duels.db");
db.exec("PRAGMA busy_timeout = 30000;");
const rows = db.query("SELECT slug, name, species, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all();
const bySlug = new Map();
for (const r of rows) bySlug.set(r.slug, r);

let unexplained = 0;
for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
  const [a, b] = key.split("|");
  const A = bySlug.get(a), B = bySlug.get(b);
  if (!A || !B) { console.log("unknown", key); continue; }
  const winner = resolveFight(A, B).winner.slug;
  if (winner === outcome.winner) continue;
  if (outcome.kind !== "override") { console.log("CONTRADICTION NOT OVERRIDE:", key, "book:", outcome.winner, "arena:", winner); unexplained++; continue; }
  if (canonNote(a,b) === null) { console.log("OVERRIDE WITHOUT NOTE:", key, "book:", outcome.winner, "arena:", winner); unexplained++; }
}
console.log("unexplained:", unexplained);