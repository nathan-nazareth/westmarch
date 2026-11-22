import { Database } from "bun:sqlite";
import { resolveFight, powerScore } from "./src/domain/combat.js";

const db = new Database("db/duels.db");
db.exec("PRAGMA busy_timeout = 30000;");
const rows = db.query("SELECT slug, name, species, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters").all();
const bySlug = new Map(rows.map((c) => [c.slug, c]));
const ps = (c) => powerScore({strength:c.strength,mental:c.mental,weapon:c.weapon,agility:c.agility,experience:c.experience,age:c.age,maxAge:c.max_age,vigor:c.vigor});
for (const pair of ["gandalf|durins-bane","gandalf-the-grey|durins-bane","gandalf|witch-king-of-angmar","beren|curufin","azog|nain","beorn|bolg","frodo-baggins|gollum","mountain-troll-of-gorgoroth|peregrin-took","gandalf|great-goblin","eonwe|sauron","morgoth-diminished|thorondor"]) {
  const [a,b] = pair.split("|");
  const A = bySlug.get(a), B = bySlug.get(b);
  const r = resolveFight(A, B);
  console.log(pair.padEnd(42), "=>", r.winner.slug.padEnd(24), "  pow", a, ps(A).toFixed(1), b, ps(B).toFixed(1));
}