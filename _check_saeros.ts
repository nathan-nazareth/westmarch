import { resolveFight } from "./src/domain/combat.js";
import { db } from "./src/db/index.js";

const slugs = ["earendil", "ancalagon", "theoden", "witch-king-of-angmar", "gandalf", "great-goblin", "frodo-baggins", "shelob", "gimli", "legolas", "bilbo-baggins", "gollum", "peregrin-took", "mountain-troll-of-gorgoroth", "eomer", "ugluk", "grishnakh", "legolas", "gorbag", "shagrat", "tuor", "maeglin", "brandir", "turin", "hurin", "mim", "finwe", "melkor-prime", "maglor", "uldor-the-accursed", "eol", "aredhel", "tulkas", "melkor-prime", "eonwe", "sauron", "morgoth-diminished", "ungoliant-hungry", "celebrimbor", "celegorm", "dior-eluchil"];
const rows = slugs.flatMap(s => db.query("SELECT slug, name, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters WHERE slug = ?").all(s));

const bySlug = new Map(rows.map(r => [r.slug, r]));

for (const [a, b] of [
  ["earendil", "ancalagon"],
  ["theoden", "witch-king-of-angmar"],
  ["gandalf", "great-goblin"],
  ["frodo-baggins", "shelob"],
  ["gimli", "legolas"],
  ["bilbo-baggins", "gollum"],
  ["peregrin-took", "mountain-troll-of-gorgoroth"],
  ["eomer", "ugluk"],
  ["grishnakh", "legolas"],
  ["gorbag", "shagrat"],
  ["tuor", "maeglin"],
  ["brandir", "turin"],
  ["hurin", "mim"],
  ["finwe", "melkor-prime"],
  ["maglor", "uldor-the-accursed"],
  ["eol", "aredhel"],
  ["tulkas", "melkor-prime"],
  ["eonwe", "sauron"],
  ["morgoth-diminished", "ungoliant-hungry"],
  ["celebrimbor", "sauron"],
  ["celegorm", "dior-eluchil"],
]) {
  const A = bySlug.get(a), B = bySlug.get(b);
  if (!A || !B) { console.log(`MISSING: ${a} or ${b}`); continue; }
  const pa = { slug: A.slug, name: A.name, strength: A.strength, mental: A.mental, weapon: A.weapon, agility: A.agility, experience: A.experience, age: A.age, maxAge: A.max_age, vigor: A.vigor };
  const pb = { slug: B.slug, name: B.name, strength: B.strength, mental: B.mental, weapon: B.weapon, agility: B.agility, experience: B.experience, age: B.age, maxAge: B.max_age, vigor: B.vigor };
  const w = resolveFight(pa, pb);
  console.log(`${A.name} vs ${B.name} → ${w.winner.name} (arena: ${w.winner.slug === a ? A.name : B.name} stronger)`);
}
