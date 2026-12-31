import { ROSTER } from "./src/content/roster.ts";
import { resolveFight } from "./src/domain/combat.ts";
const rows = ROSTER.filter(r => Array.isArray(r) ? true : true);
const pick = () => rows[Math.floor(Math.random() * rows.length)];
const mk = (r) => { const t = r[11] ?? [100, "Mortal"]; return { slug: r[0].toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: r[0], strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8], age: r[9], maxAge: t[0], vigor: t[1] }; };
let a = pick(), b = pick(); while (b === a) b = pick();
const A = mk(a), B = mk(b);
const ab = resolveFight(A, B), ba = resolveFight(B, A);
console.log(JSON.stringify({ A: [A.name, A.age, A.maxAge, A.vigor, A.strength, A.mental, A.weapon, A.agility, A.experience], B: [B.name, B.age, B.maxAge, B.vigor, B.strength, B.mental, B.weapon, B.agility, B.experience], ab: { winner: ab.winner.name, power: ab.winner.power, loserPower: ab.loser.power, why: ab.why, canon: ab.canon }, ba: { winner: ba.winner.name }, consistent: ab.winner.name === ba.winner.name }, null, 1));
