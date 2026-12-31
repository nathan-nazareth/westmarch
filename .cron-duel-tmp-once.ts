import { ROSTER } from "./src/content/roster.ts";
import { resolveFight, powerOf } from "./src/domain/combat.ts";
const pick = () => ROSTER[Math.floor(Math.random() * ROSTER.length)] as any;
let a = pick(), b = pick();
while (b === a || (b.slug ?? b.name) === (a.slug ?? a.name)) b = pick();
const f1 = resolveFight({ ...a } as any, { ...b } as any);
const f2 = resolveFight({ ...b } as any, { ...a } as any);
const pa = (powerOf({ ...a } as any)).toFixed(1), pb = (powerOf({ ...b } as any)).toFixed(1);
console.log(JSON.stringify({ a: a.name, pa, b: b.name, pb, winnerOrder1: f1.winner.name, winnerOrder2: f2.winner.name, consistent: f1.winner.slug === f2.winner.slug, canon: f1.canon }));
