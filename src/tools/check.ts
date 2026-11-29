// ── Expected-duel checker ──────────────────────────────────────────────────
// Compares the arena's verdicts against the maintainers' list of expected
// winners (data/expected-duels.json). Advisory only: it prints mismatches
// and always exits 0 — retuning stats is never blocked.
//
//   bun run check                          (default file)
//   bun run check data/expected-duels.json
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { resolveFight } from "../domain/combat.js";

const file = process.argv[2] ?? join(import.meta.dir, "..", "..", "data", "expected-duels.json");
const expected: [string, string, string][] = JSON.parse(await Bun.file(file).text());

const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"));
db.exec("PRAGMA busy_timeout = 30000;");
const roster = db.query(
  "SELECT slug, name, aliases, species, strength, mental, weapon, agility, experience, age, max_age, vigor FROM characters",
).all() as any[];

const norm = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const byName = new Map<string, any>();
for (const c of roster) {
  const fighter = {
    slug: c.slug, name: c.name, species: c.species,
    strength: c.strength, mental: c.mental, weapon: c.weapon,
    agility: c.agility, experience: c.experience,
    age: c.age, maxAge: c.max_age, vigor: c.vigor,
  };
  byName.set(norm(c.name), fighter);
  for (const a of String(c.aliases || "").split(",")) {
    const t = a.trim();
    if (t) byName.set(norm(t), fighter);
  }
}
const resolve = (name: string) => byName.get(norm(name));

let agree = 0, judged = 0;
const wrong: string[] = [];
const skipped: string[] = [];
for (const [aName, bName, winnerName] of expected) {
  const A = resolve(aName), B = resolve(bName), W = resolve(winnerName);
  if (!A || !B || !W) {
    const missing = [...new Set([!A && aName, !B && bName, !W && winnerName].filter(Boolean))];
    skipped.push(`${aName} vs ${bName} — fighter not on the roster: ${missing.join(", ")}`);
    continue;
  }
  judged++;
  const winner = resolveFight(A, B).winner;
  if (winner.slug === W.slug) agree++;
  else wrong.push(
    `${A.name} vs ${B.name} — arena: ${winner.name} (⚡${winner.power}); expected: ${W.name}`,
  );
}

// ── Valar standing rule ── every Vala outranks every creature except
// Ungoliant (valar_rankings.md). Advisory like the rest.
const isVala = (f: any) => f.species === "Vala";
const isUngoliant = (f: any) => /ungoliant/i.test(f.name);
const valar = roster.map((c) => byName.get(norm(c.name))).filter((f) => f && isVala(f));
const creatures = roster.map((c) => byName.get(norm(c.name))).filter((f) => f && !isVala(f) && !isUngoliant(f));
const valarWrong: string[] = [];
for (const v of valar) {
  for (const c of creatures) {
    const duel = resolveFight(v, c);
    if (duel.winner.slug !== v.slug) valarWrong.push(`${v.name} must outrank ${c.name} — arena: ${duel.winner.name} (⚡${duel.winner.power})`);
  }
}

console.log(`── Expected duels (${file}) ──\n`);
for (const s of skipped) console.log(`  skipped  ${s}`);
for (const w of wrong) console.log(`  wrong    ${w}`);
console.log(`\n${agree}/${judged} expected duels agree${skipped.length ? `, ${skipped.length} skipped` : ""}.`);
if (wrong.length === 0 && agree === judged) console.log("The arena matches every expected winner.");
if (valarWrong.length) {
  console.log(`\n── Valar standing rule ──\n`);
  for (const w of valarWrong.slice(0, 20)) console.log(`  wrong    ${w}`);
  if (valarWrong.length > 20) console.log(`  … and ${valarWrong.length - 20} more`);
  console.log(`${valar.length - Math.min(valarWrong.length, valar.length)}+ Valar hold the ladder; ${valarWrong.length} pairing(s) invert it.`);
} else {
  console.log("Valar standing rule holds: every Vala outranks every creature except Ungoliant.");
}
console.log("(advisory: this never fails the build — retune stats freely)");
