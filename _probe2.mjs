import { Database } from "bun:sqlite";
import { resolveFight } from "./src/domain/combat.js";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.js";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";
import { canonNote } from "./src/content/canon-duels.ts";

const db = new Database("db/duels.db");
db.exec("PRAGMA busy_timeout = 30000;");
const rows = db.query("SELECT slug, name, species, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all();
const bySlug = new Map(rows.map((c) => [c.slug, c]));
const battle = (a, b) => {
  const A = bySlug.get(a), B = bySlug.get(b);
  return resolveFight(
    { slug: A.slug, name: A.name, strength: A.strength, mental: A.mental, weapon: A.weapon, agility: A.agility, experience: A.experience, age: A.age, maxAge: A.max_age, vigor: A.vigor },
    { slug: B.slug, name: B.name, strength: B.strength, mental: B.mental, weapon: B.weapon, agility: B.agility, experience: B.experience, age: B.age, maxAge: B.max_age, vigor: B.vigor },
  ).winner.slug;
};

let unexplained = 0;
for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
  const norm = key.split("|").sort().join("|");
  const check = LORE_CHECKS.find(([x, y, k]) => k === ">" && [x, y].sort().join("|") === norm);
  if (!check) continue;
  const winner = battle(key.split("|")[0], key.split("|")[1]);
  if (check[0] === outcome.winner) continue;
  if (outcome.kind !== "override") { console.log("UNEXPLAINED (no override):", key, "book:", outcome.winner, "arena:", winner, "lore:", check[0]); unexplained++; continue; }
  if (canonNote(key.split("|")[0], key.split("|")[1]) === null) { console.log("OVERRIDE WITHOUT NOTE:", key, "book:", outcome.winner, "arena:", winner); unexplained++; }
}
console.log("unexplained:", unexplained);