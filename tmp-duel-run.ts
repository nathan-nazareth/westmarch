import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { resolveFight, rawScore, ageEffect } from "./src/domain/combat.ts";
import { CANON_DUELS, canonNote } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOME_LOOKUP, bookOutcome } from "./src/content/book-outcomes.ts";

const fighters: any[] = ROSTER.map((row: any) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  return { slug: slugify(name), name, species, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor };
});

let seed = (Date.now() % 214748) + 7;
const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pick = () => fighters[Math.floor(rand() * fighters.length)];
const A = pick();
let B = pick(); let g = 0;
while (B.slug === A.slug && g++ < 25) B = pick();

const res = resolveFight(A, B);
console.log("=== ARENA DUEL ===");
console.log("A: " + A.name + " (" + A.slug + ") " + A.species + " age=" + A.age + "/" + A.maxAge + " vigour=" + A.vigor);
console.log("B: " + B.name + " (" + B.slug + ") " + B.species + " age=" + B.age + "/" + B.maxAge + " vigour=" + B.vigor);
console.log("A raw=" + rawScore(A).toFixed(2) + " ageEffect=" + ageEffect(A.age, A.maxAge, A.vigor).toFixed(3) + " eff=" + res.winner.slug === A.slug ? "" : "");
console.log("rawA=" + rawScore(A).toFixed(2) + " rawB=" + rawScore(B).toFixed(2));
console.log("effA=" + (rawScore(A) * ageEffect(A.age, A.maxAge, A.vigor)).toFixed(2) + " effB=" + (rawScore(B) * ageEffect(B.age, B.maxAge, B.vigor)).toFixed(2));
console.log("WINNER: " + res.winner.name + " (" + res.winner.slug + ") power=" + res.winner.power + " effect=" + res.winner.effect + "   LOSER: " + res.loser.name + " (" + res.loser.slug + ") power=" + res.loser.power + " effect=" + res.loser.effect);
console.log("why: " + res.why);
const key = [A.slug, B.slug].sort().join("|");
console.log("pair key=" + key);
console.log("bookOutcome=" + JSON.stringify(bookOutcome(A, B)));
console.log("canonNote=" + JSON.stringify(canonNote(A, B)));
console.log("canon entry=" + JSON.stringify((CANON_DUELS as any)[key] ?? null));
