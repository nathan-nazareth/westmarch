import { Database } from "bun:sqlite";
import { resolveFight } from "../src/domain/combat.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.ts";
import { canonNote } from "../src/content/canon-duels.ts";

const db = new Database("../db/duels.db");
const roster = db.query("SELECT slug, name, species, faction, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all();
const bySlug = new Map(roster.map(c => [c.slug, c]));
const fighter = (c) => ({ slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor });
for (const [key, o] of Object.entries(BOOK_OUTCOMES)) {
  const [a,b] = key.split("|");
  const A = bySlug.get(a), B = bySlug.get(b);
  if (!A||!B) continue;
  const w = resolveFight(fighter(A), fighter(B)).winner.slug;
  if (w !== o.winner) {
    const noted = canonNote(a,b) !== null;
    console.log(`${key}: book says ${o.winner} (kind=${o.kind}), arena says ${w}, noted=${noted}`);
  }
}