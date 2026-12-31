import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { rawScore, ageEffect, scoreFighter, resolveFight } from "./src/domain/combat.ts";
import { readFileSync } from "node:fs";

const norm = (s) => String(s).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function toFighter(row) {
  const [name, aliases, species, faction, strength, mental, weapon, agility, experience, age, blurb, ov] = row;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = Array.isArray(ov) && ov[0] != null ? ov[0] : def.maxAge;
  const vigor = Array.isArray(ov) && ov[1] != null ? ov[1] : def.vigor;
  return { slug: slugify(name), name, species, faction, strength, mental, weapon, agility, experience, age, maxAge, vigor };
}

const fighters = ROSTER.map(toFighter).filter((f) => [f.strength, f.mental, f.weapon, f.agility, f.experience, f.age].every(Number.isFinite));
console.log("ROSTER PARSED:", fighters.length, "duellable fighters");

let A, B;
if (process.argv[2] && process.argv[3]) {
  const find = (q) => fighters.find((f) => norm(f.name) === norm(q) || f.slug === norm(q));
  A = find(process.argv[2]); B = find(process.argv[3]);
  if (!A || !B) throw new Error("named fighters not found");
  console.log("RE-CHECK NAMED PAIR");
} else {
  A = fighters[Math.floor(Math.random() * fighters.length)];
  do { B = fighters[Math.floor(Math.random() * fighters.length)]; } while (B.slug === A.slug);
}

const show = (f) => {
  const rs = rawScore(f), ae = ageEffect(f.age, f.maxAge, f.vigor), pw = scoreFighter(f).power;
  return `${f.name} [${f.slug}] STR=${f.strength} MENT=${f.mental} WPN=${f.weapon} AGI=${f.agility} EXP=${f.experience} age=${f.age}/${f.maxAge}(${f.vigor}) | raw=${rs.toFixed(3)} ageEffect=${ae.toFixed(4)} effectivePower=${pw}`;
};
console.log("A:", show(A));
console.log("B:", show(B));

const ab = resolveFight(A, B);
const ba = resolveFight(B, A);
console.log("VERDICT:", ab.winner.name, "defeats", ab.loser.name);
console.log("DETERMINISTIC both orders:", ba.winner.name === ab.winner.name ? "yes" : "NO - INVARIANT BROKEN");
console.log("WHY:", ab.why);
console.log("CANON NOTE:", ab.canon ? `[src=${ab.canon.src}] ${ab.canon.note}` : "none");

const expected = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const hit = (Array.isArray(expected) ? expected : []).find(
  ([x, y]) => (norm(x) === norm(A.name) && norm(y) === norm(B.name)) || (norm(x) === norm(B.name) && norm(y) === norm(A.name)),
);
if (!hit) {
  console.log("BOOK CHECK: pair not covered by expected-duels.json - no book verdict to contradict. ACTION: none");
} else {
  const agrees = norm(ab.winner.name) === norm(hit[2]);
  console.log(`BOOK CHECK: expected ${hit[0]} vs ${hit[1]} -> ${hit[2]}; engine -> ${ab.winner.name}; ${agrees ? "AGREES" : "CONTRADICTS"}`);
  if (agrees) console.log("ACTION: none");
  else if (ab.canon) console.log("ACTION: none - divergence is canon-note-marked");
  else console.log("ACTION: small lore-justified stat tweak in src/content/roster.ts required");
}
