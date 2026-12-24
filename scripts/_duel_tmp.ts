import { ROSTER } from "../src/content/roster.ts";
import * as c from "../src/domain/combat.ts";
const toF = (r: any[]) => ({
  name: r[0], slug: r[0].toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8],
  age: r[9], maxAge: r[12]?.[0] ?? r[9], vigor: r[12]?.[1] ?? "M",
});
const R: any[] = (ROSTER as any[]).filter((r) => Array.isArray(r) && typeof r[4] === "number").map(toF);
const i = Math.floor(Math.random() * R.length);
let j = Math.floor(Math.random() * R.length);
while (j === i) j = Math.floor(Math.random() * R.length);
const a = R[i], b = R[j];
const ab = c.resolveFight({ ...a }, { ...b });
const ba = c.resolveFight({ ...b }, { ...a });
console.log(JSON.stringify({
  a: a.name, b: b.name,
  ab: { winner: ab.winner.name, wp: ab.winner.power, lp: ab.loser.power, why: ab.why, canon: ab.canon },
  ba: { winner: ba.winner.name, wp: ba.winner.power },
  agree: ab.winner.slug === ba.winner.slug,
}, null, 1));
