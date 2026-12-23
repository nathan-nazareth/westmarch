import { loadRoster, loadFights, fight, RosterRow } from "../src/db/index.js";
import { ROSTER } from "../src/content/roster.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";
import { CANON_DUELS } from "../src/content/canon-duels.js";

// deterministic pseudo-random pick so the duel is reproducible within a run
const seed = Date.now();
function rand(i: number) {
  let x = Math.sin((seed + i * 1e6) % 1e9) * 10000;
  return x - Math.floor(x);
}

const roster = ROSTER;
const ai = Math.floor(rand(1) * roster.length);
let bi = Math.floor(rand(2) * roster.length);
if (bi === ai) bi = (bi + 1) % roster.length;
const A = roster[ai], B = roster[bi];

console.log(`seed=${seed}`);
console.log(`duel: ${A[0]} vs ${B[0]}`);
const fights = loadFights();
const res = fight(A, B, fights);
console.log(JSON.stringify({ a: A[0], b: B[0], raw: res.raw, winner: res.winner, margin: res.margin }, null, 2));

// canon checks
const key1 = [A[0], B[0]].sort().join("|");
const key2 = [B[0], A[0]].sort().join("|");
const bo = BOOK_OUTCOMES.find((o: any) => {
  const n = o.names ?? o.fighters ?? [];
  return n.length === 2 && n.slice().sort().join("|") === key1;
});
console.log(`book-outcomes entry: ${bo ? JSON.stringify(bo) : "none"}`);
const cd = CANON_DUELS.find((d: any) => {
  const n = (d.names ?? d.fighters ?? []).slice().sort().join("|");
  return n === key1;
});
console.log(`canon-duels entry: ${cd ? JSON.stringify(cd) : "none"}`);
