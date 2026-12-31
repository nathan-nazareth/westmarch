import { ROSTER } from "./src/content/roster.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { readFileSync } from "fs";

// Deterministic seed from wall clock: random per run, logged for auditability.
const seed = Date.now() % 2147483647;
let x = seed >>> 0;
const rnd = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
const i = Math.floor(rnd() * ROSTER.length);
const j0 = Math.floor(rnd() * (ROSTER.length - 1));
const a = ROSTER[i];
const b = ROSTER[j0 < i ? j0 : j0 + 1];

const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const consistent = r1.winner.slug === r2.winner.slug;

// Verification corpus: src/content/book-outcomes.ts and canon-duels.ts are
// retired; data/expected-duels.json is the in-tree maintainers' corpus.
const expected = JSON.parse(readFileSync("./data/expected-duels.json", "utf8"));
const norm = (s) => (typeof s === "string" ? s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "") : "");
const hit =
  expected.find((e) => norm(e[0]) === norm(a.name) && norm(e[1]) === norm(b.name)) ||
  expected.find((e) => norm(e[0]) === norm(b.name) && norm(e[1]) === norm(a.name)) ||
  null;
const contradiction =
  hit !== null && norm(hit[2]) !== norm(r1.winner.name) && norm(hit[2]) !== norm(r1.winner.slug);

const pA = r1.winner.slug === a.slug ? r1.winner.power : r1.loser.power;
const pB = r1.winner.slug === b.slug ? r1.winner.power : r1.loser.power;

console.log(
  JSON.stringify({
    seed,
    a: { slug: a.slug, name: a.name, raw: a.raw, age: a.age, maxAge: a.maxAge, vigor: a.vigor },
    b: { slug: b.slug, name: b.name, raw: b.raw, age: b.age, maxAge: b.maxAge, vigor: b.vigor },
    pA: +pA.toFixed(1),
    pB: +pB.toFixed(1),
    winner: r1.winner.name,
    winnerSlug: r1.winner.slug,
    loser: r1.loser.name,
    consistent,
    expectedWinner: hit ? hit[2] : null,
    contradiction,
    canon: r1.canon,
    why: r1.why,
  }, null, 2)
);
