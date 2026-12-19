import { fighters, computeFight } from "../src/domain/index.ts";
import { bookOutcomes } from "../src/content/book-outcomes.ts";
import { canonDuels } from "../src/content/canon-duels.ts";

const roster = fighters();
function pick() {
  return roster[Math.floor(Math.random() * roster.length)].name;
}
let a = pick(), b = pick();
while (a === b) b = pick();
console.log("DUEL:", a, "vs", b);
const fight = computeFight(a, b);
console.log(JSON.stringify(fight, null, 1));
const has = (o: any, n: string) =>
  JSON.stringify(o).includes(n);
const bo = (bookOutcomes as any[]).find((o) => has(o, a) || has(o, b)) ?? null;
console.log("bookOutcome:", JSON.stringify(bo));
const cd = (canonDuels as any[]).find((d) => (has(d, a) && has(d, b))) ?? null;
console.log("canonNote:", JSON.stringify(cd));
