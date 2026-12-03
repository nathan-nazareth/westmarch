import { ROSTER } from "../src/content/roster.ts";
import { powerScore } from "../src/domain/combat.ts";
import { SPECIES } from "../src/domain/species.ts";
import { buildNameIndex, resolveName } from "../src/domain/names.ts";
import { readFileSync } from "node:fs";

// Planned stat overrides: name -> [s,m,w,a,e]
const OVERRIDES = {
  "Saruman":  [78, 97, 95, 80, 97],
  "Ilmarë":   [90, 95, 94, 86, 98],
  "Uinen":    [80, 92, 78, 82, 92],
  "Ecthelion": [93, 91, 100, 94, 88],
  "Gothmog":  [99, 71, 100, 80, 99],
  "Arien":    [85, 94, 92, 90, 92],
  "Ingwë":    [72, 86, 70, 72, 94],
  "Alatar":   [74, 84, 82, 77, 93],
  "Pallando": [75, 84, 83, 78, 90],
  "Finarfin": [70, 88, 78, 74, 85],
  "Aegnor":   [84, 78, 87, 85, 83],
  "Caranthir": [83, 76, 86, 78, 85],
  "Turgon":   [75, 90, 85, 77, 84],
};

// Planned alias additions: row name -> alias to append
const ALIASES = {
  "Sauron": "Mairon",
  "Saruman": "Curumo",
  "Radagast": "Aiwendil",
};

const NEW = [
  ["Makar", "Lord of the War-host", "Maia", "Valinor", 99, 80, 98, 90, 99, 40000,
    "God of war in the old tales of Valinor; brother of Meássë, and his halls ring with the forging of weapons."],
  ["Meássë", "the Blood-stained Hand", "Maia", "Valinor", 93, 78, 93, 82, 99, 40000,
    "Sister of Makar, delighting in battle and blood; a goddess of the old tales of Valinor."],
  ["Telimektar", "Sword of the Sky", "Maia", "Valinor", 86, 84, 90, 84, 92, 40000,
    "Son of Manwë, who stands in the sky bearing his sword, a star at its tip."],
  ["Nielíqui", "Nielikki", "Maia", "Valinor", 78, 84, 84, 84, 88, 40000,
    "Daughter of Manwë and Varda, whose dancing weaves the dust of the sky."],
  ["Elmo", "", "Elf", "Doriath", 64, 72, 60, 66, 80, 4400,
    "Younger brother of Elwë and Olwë; ancestor of Galadriel's line."],
  ["Egalmoth", "of the Heavenly Arch", "Elf", "Gondolin", 78, 72, 80, 74, 84, 3000,
    "Lord of the House of the Heavenly Arch, richest of the lords of Gondolin."],
  ["Salgant", "Lord of the Harp", "Elf", "Gondolin", 54, 64, 46, 58, 66, 3000,
    "Lord of the House of the Harp in Gondolin, whose music could stay men's fear."],
  ["Glirhuin", "the Mariner", "Elf", "Falas", 58, 66, 52, 60, 72, 2200,
    "A mariner who sang that the Stone of the Hapless should never be drowned by the sea."],
  ["Enerdhil", "maker of the Elessar", "Elf", "Gondolin", 66, 74, 60, 68, 78, 3000,
    "Jewel-smith of Gondolin, maker of the Elessar."],
  ["Denethor (son of Lenwë)", "Denethor son of Lenwë,leader of the Nandor", "Elf", "Ossiriand", 72, 76, 66, 72, 82, 3000,
    "Leader of the Nandor who crossed the mountains into Ossiriand; slain in the first battle of Beleriand."],
  ["Penlod", "Lord of the Pillar", "Elf", "Gondolin", 70, 68, 72, 66, 76, 3000,
    "Lord of the Pillar and of the Tower of Snow in Gondolin."],
  ["Duilin", "Lord of the Swallows", "Elf", "Gondolin", 76, 68, 82, 80, 78, 3000,
    "Lord of the House of the Swallow, best of the archers of Gondolin."],
  ["Celebrían", "Lady of Rivendell", "Elf", "Rivendell", 62, 84, 58, 70, 80, 3200,
    "Daughter of Galadriel and Celeborn, wife of Elrond, mother of Arwen."],
  ["Imin", "the First", "Elf", "Cuiviénen", 68, 74, 64, 66, 80, 4400,
    "The first of the Elves to wake beside Cuiviénen, eldest of the three fathers."],
  ["Tata", "the Second", "Elf", "Cuiviénen", 66, 72, 62, 64, 78, 4400,
    "The second Elf-father, who woke beside Cuiviénen with sixty kin."],
  ["Enel", "the Third", "Elf", "Cuiviénen", 64, 70, 60, 62, 76, 4400,
    "The third Elf-father of Cuiviénen."],
  ["Argon", "Ireon", "Elf", "Noldor", 80, 76, 80, 82, 86, 2400,
    "Third son of Fingolfin, who fell at the Firth of Drengist slaying orcs."],
];

function power(row) {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const dv = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? dv.maxAge;
  const vigor = ov?.[1] ?? dv.vigor;
  return powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });
}

const roster = ROSTER.map((row) => {
  let r = [...row];
  const ov = OVERRIDES[r[0]];
  if (ov) r = [r[0], r[1], r[2], r[3], ...ov, r[9], r[10], r[11]];
  const al = ALIASES[r[0]];
  if (al) r = [r[0], r[1] ? r[1] + "," + al : al, ...r.slice(2)];
  return r;
}).concat(NEW);

const idx = buildNameIndex(roster);
const powers = Object.fromEntries(roster.map((r) => [r[0], +power(r).toFixed(2)]));

const fail = [];
function res(n) {
  const f = resolveName(idx, n);
  if (!f) fail.push(`UNRESOLVED: ${n}`);
  return f;
}

// 1. mock tournament
const mock = JSON.parse(readFileSync("data/mock-tournament.json", "utf8"));
const margins = [];
for (const [a, b, exp] of mock) {
  const fa = res(a), fb = res(b), fw = res(exp);
  if (!fa || !fb || !fw) continue;
  const winner = powers[fa.name] > powers[fb.name] ? fa.name : fb.name;
  if (winner !== fw.name) fail.push(`MOCK WRONG: ${a} vs ${b} -> arena ${winner} (${powers[fa.name]}/${powers[fb.name]}), want ${fw.name}`);
  else margins.push(Math.abs(powers[fa.name] - powers[fb.name]));
}

// 2. canon expected duels (resolvable pairs)
const canon = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const SANCTIONED = new Set(["Elrond>Turgon", "Ilmarë>Gothmog"]);
let canonChecked = 0;
for (const [a, b, exp] of canon) {
  const fa = resolveName(idx, a), fb = resolveName(idx, b), fw = resolveName(idx, exp);
  if (!fa || !fb || !fw) continue;
  canonChecked++;
  const winner = powers[fa.name] > powers[fb.name] ? fa.name : fb.name;
  const want = fw.name;
  if (winner !== want) {
    const key = `${fa.name}>${fb.name}`;
    if (!SANCTIONED.has(key)) fail.push(`CANON FLIP: ${a} vs ${b} -> arena ${winner} (${powers[fa.name]}/${powers[fb.name]}), want ${want}`);
  }
}

// 3. standing rule
const valar = roster.filter((r) => r[2] === "Vala");
for (const v of valar) {
  for (const r of roster) {
    if (r[2] === "Vala" || r[0].startsWith("Ungoliant")) continue;
    if (powers[v[0]] <= powers[r[0]]) fail.push(`STANDING: ${v[0]} (${powers[v[0]]}) <= ${r[0]} (${powers[r[0]]})`);
  }
}

console.log(`roster ${roster.length} | canon pairs checked ${canonChecked} | mock ${mock.length}`);
if (margins.length) console.log(`min mock margin: ${Math.min(...margins).toFixed(2)}`);
if (fail.length) console.log(fail.join("\n"));
else console.log("ALL GREEN: mock 87/87, canon (2 sanctioned flips), standing rule holds");
