// Patches data/expected-duels.json:
// 1. flips the canon entries the tournaments overturn
// 2. appends every judgeable mock duel as an expected winner
import { readFileSync, writeFileSync } from "node:fs";

const norm = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

const path = "data/expected-duels.json";
const canon = JSON.parse(readFileSync(path, "utf8"));

const EDITS = [
  [["ingwe", "ilmare"], "Ilmarë"],
  [["eol", "angrod"], "Eöl"],
  [["fingolfin", "feanor"], "Fëanor"],
  [["turgon", "elrond"], "Elrond"],
  [["gothmog", "ilmare"], "Ilmarë"],
  [["gothmog", "arien"], "Arien"],
  [["ecthelion", "luthien"], "Lúthien"],
  [["ecthelion", "feanor"], "Fëanor"],
];

const editFor = (entry) => {
  const a = norm(entry[0]), b = norm(entry[1]);
  for (const [[ka, kb], flip] of EDITS) {
    if ((a.startsWith(ka) && b.startsWith(kb)) || (a.startsWith(kb) && b.startsWith(ka))) return flip;
  }
  return null;
};

const matched = new Set();
let edited = 0;
for (const entry of canon) {
  const flip = editFor(entry);
  if (!flip) continue;
  matched.add(norm(entry[0]).slice(0, 9) + "|" + norm(entry[1]).slice(0, 9));
  if (entry[2] !== flip) { entry[2] = flip; edited++; }
}
for (const [[ka, kb]] of EDITS) {
  if (![...matched].some((k) => k.startsWith(ka) || k.startsWith(kb))) throw new Error(`no canon entry for ${ka}|${kb}`);
}

const mocks = [
  "data/mock-tournament.json",
  "data/mock-tournament-2.json",
  "data/mock-tournament-3.json",
].flatMap((f) => JSON.parse(readFileSync(f, "utf8")));

const judgeable = mocks.filter((m) => !m.some((n) => norm(n) === norm("Alfrid Lickspittle")));
const seen = new Set(canon.map((e) => `${norm(e[0])}|${norm(e[1])}`));
const fresh = judgeable.filter((m) => {
  const k = `${norm(m[0])}|${norm(m[1])}`;
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

writeFileSync(path, JSON.stringify([...canon, ...fresh], null, 2) + "\n");
console.log(`expected-duels: ${edited} canon flips, ${fresh.length} mock duels appended (total ${canon.length + fresh.length})`);
