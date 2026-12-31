import { Database } from "bun:sqlite";
import { join } from "node:path";
import { rawScore, ageEffect, powerScore, resolveFight } from "./src/domain/combat.js";
import { buildNameIndex, resolveName } from "./src/domain/names.js";

const db = new Database(join(import.meta.dir, "db", "duels.db"));
db.exec("PRAGMA busy_timeout = 30000;");
const roster = db.query("SELECT slug, name, species, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters WHERE duellable = 1").all();
const fighters = new Map();
for (const c of roster) fighters.set(c.slug, { slug: c.slug, name: c.name, species: c.species, strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor });
const nameIndex = buildNameIndex(roster);
const resolve = (n) => { const s = resolveName(nameIndex, n); return s ? fighters.get(s) ?? null : null; };

const pool = roster;
let A, B;
do { A = pool[Math.floor(Math.random() * pool.length)]; B = pool[Math.floor(Math.random() * pool.length)]; } while (A.slug === B.slug);
const a = fighters.get(A.slug), b = fighters.get(B.slug);
const ra = rawScore(a), rb = rawScore(b);
const ea = ageEffect(a.age, a.maxAge, a.vigor), eb = ageEffect(b.age, b.maxAge, b.vigor);
const pa = powerScore(a), pb = powerScore(b);
const r1 = resolveFight(a, b), r2 = resolveFight(b, a);
const expected = JSON.parse(await Bun.file(join(import.meta.dir, "data", "expected-duels.json")).text());
const key = [a.name, b.name].sort().join("|");
const exp = expected.find(([x, y]) => [x, y].sort().join("|") === key);
console.log("DUEL", a.name, "vs", b.name);
console.log(JSON.stringify({ rawA: ra, rawB: rb, ageA: ea, ageB: eb, powerA: pa, powerB: pb, winnerFirst: r1.winner.name, winnerSecond: r2.winner.name, sameBothOrders: r1.winner.slug === r2.winner.slug, why: r1.why, canon: r1.canon, expected: exp ?? null, agrees: exp ? exp[2] === r1.winner.name : "no entry" }, null, 2));
