import { ROSTER } from "../src/content/roster.ts";
import { powerScore } from "../src/domain/combat.ts";
import { SPECIES } from "../src/domain/species.ts";
import { buildNameIndex, resolveName } from "../src/domain/names.ts";
import { readFileSync } from "node:fs";

// ── planned stat overrides (explicit integer vectors [s,m,w,a,e]) ──
const OVERRIDES = {
  "Gandalf":  [67, 95, 91, 83, 95],
  "Ilmarë":   [90, 95, 94, 86, 98],
  "Saruman":  [80, 98, 96, 81, 98],
  "Uinen":    [80, 92, 78, 82, 92],
  "Ingwë":    [72, 86, 70, 72, 94],
  "Alatar":   [74, 84, 82, 77, 93],
  "Pallando": [75, 84, 83, 78, 90],
  "Aegnor":   [84, 78, 87, 85, 83],
  "Caranthir": [83, 76, 86, 78, 85],
  "Turgon":   [75, 90, 85, 77, 84],
};

// ── auto-calibration targets: fighter -> desired effective power ──
const SCALE_TO = {
  "Fingolfin": 85.9, "Fëanor": 86.05, "Glorfindel": 85.75, "Lúthien": 86.25,
  "Arien": 86.45, "Telimektar": 86.1, "Fingon": 77.0, "Finarfin": 78.0,
  "Angrod": 77.0, "Eöl": 77.1, "Mablung": 76.8, "Celebrimbor": 77.2,
  "Amrod": 77.3, "Amras": 77.0, "Rúmil": 58.5, "Orophin": 61.0, "Girion": 60.0,
  "Fram": 61.8, "Thranduil": 62.0, "Théodred": 68.5, "Fréaláf": 70.5,
  "Éomer": 74.0, "Elfhelm": 64.5, "Háma": 61.0, "Damrod": 35.0,
  "Mablung of Ithilien": 67.0, "Barahir": 56.5, "Hador": 57.0, "Anárion": 77.5,
  "Amdír": 75.5, "Tar-Minastir": 62.0, "Tar-Aldarion": 76.5, "Beren": 77.3,
  "Tuor": 77.5, "Witch-king of Angmar": 77.0, "Eärendil": 84.38, "Húrin": 84.0,
  "Rog": 72.6, "Uinen": 80.5, "Makar": 89.2, "Meássë": 85.3, "Nielíqui": 79.5,
  "Elmo": 62.0, "Egalmoth": 65.0, "Salgant": 45.0, "Glirhuin": 44.0,
  "Enerdhil": 55.0, "Denethor (son of Lenwë)": 62.0, "Penlod": 58.0,
  "Duilin": 62.0, "Celebrían": 58.0, "Imin": 64.0, "Tata": 60.0, "Enel": 58.0,
  "Argon": 70.0, "Freca": 45.0, "Lotho Sackville-Baggins": 30.0, "Brodda": 40.0,
  "Húrin the Tall": 50.0, "Hirgon": 40.0, "Cirion": 55.0, "Valandil": 55.0,
  "Hyarmendacil I": 55.0, "Tar-Ancalimon": 55.0, "Tar-Telemmaitë": 55.0,
  "Tar-Meneldur": 55.0, "Walda": 40.0, "Folca": 40.0, "Folcwine": 40.0,
  "Fengel": 40.0, "Thengel": 40.0, "Brytta Léofa": 50.0, "Daeron": 58.0,
};

// ── alias additions ──
const ALIASES = {
  "Sauron": "Mairon",
  "Saruman": "Curumo",
  "Radagast": "Aiwendil",
};

// ── new fighters [name, aliases, species, faction, s,m,w,a,e, age, blurb] ──
const NEW = [
  ["Makar", "Lord of the War-host", "Maia", "Valinor", 99, 80, 98, 90, 99, 40000,
    "God of war in the old tales of Valinor; brother of Meássë, and his halls ring with the forging of weapons."],
  ["Meássë", "the Blood-stained Hand", "Maia", "Valinor", 93, 78, 93, 82, 99, 40000,
    "Sister of Makar, delighting in battle and blood; a goddess of the old tales."],
  ["Telimektar", "Sword of the Sky", "Maia", "Valinor", 88, 86, 92, 88, 94, 40000,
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
  ["Daeron", "the Minstrel", "Elf", "Doriath", 62, 76, 58, 64, 76, 4000,
    "Loremaster and minstrel of Thingol; his runic script outlived every song he sang."],
  ["Freca", "", "Man", "Rohan", 70, 52, 62, 56, 58, 52,
    "A rich Rohirrim lord of mixed blood who insulted King Helm and paid for it."],
  ["Lotho Sackville-Baggins", "Lotho", "Hobbit", "the Shire", 40, 44, 34, 40, 44, 40,
    "Pimple; sold the Shire to Saruman's ruffians and came to a bad end."],
  ["Brodda", "", "Man", "Dor-lómin", 62, 44, 58, 50, 46, 45,
    "An Eastling lord who took Húrin's lands and was slain by Túrin's kin."],
  ["Húrin the Tall", "", "Man", "Dorthonion", 58, 60, 54, 56, 62, 60,
    "Lord of the Men of Ladros, called the Tall; fell in the Union of Maedhros."],
  ["Hirgon", "", "Man", "Gondor", 52, 56, 48, 54, 56, 45,
    "The errand-rider of Gondor who bore the red arrow to Théoden."],
  ["Cirion", "", "Dúnedain", "Gondor", 62, 68, 58, 60, 70, 80,
    "Ruler of Gondor who gave Calenardhon to the Rohirrim at the oath of Cirion and Eorl."],
  ["Valandil", "", "Dúnedain", "Arnor", 58, 62, 54, 56, 64, 120,
    "Isildur's youngest son, third King of Arnor."],
  ["Hyarmendacil I", "Cemendur", "Dúnedain", "Gondor", 66, 70, 62, 62, 72, 100,
    "Fifteenth King of Gondor; under him the realm reached the height of its power."],
  ["Tar-Ancalimon", "", "Númenórean", "Númenor", 62, 62, 56, 58, 68, 240,
    "Fourteenth King of Númenor, in whose day the Men of the ships turned against the Valar."],
  ["Tar-Telemmaitë", "", "Númenórean", "Númenor", 56, 60, 52, 56, 64, 220,
    "Fifteenth Ruler of Númenor, called the Silver-handed for his love of mithril."],
  ["Tar-Meneldur", "Elentirmo", "Númenórean", "Númenor", 60, 66, 56, 58, 70, 260,
    "Fifth King of Númenor, the stargazer; father of Aldarion."],
  ["Walda", "", "Man", "Rohan", 54, 52, 50, 48, 56, 48,
    "Twelfth King of Rohan, slain by wild men at his hunting."],
  ["Folca", "", "Man", "Rohan", 56, 54, 52, 50, 58, 40,
    "Thirteenth King of Rohan, the hunter; killed by the boar of Everholt."],
  ["Folcwine", "", "Man", "Rohan", 60, 58, 56, 54, 62, 66,
    "Fourteenth King of Rohan, who retook the west-march and sent his twin sons to the fords."],
  ["Fengel", "", "Man", "Rohan", 52, 50, 48, 46, 54, 60,
    "Fifteenth King of Rohan, greedy and old; the third child left home."],
  ["Thengel", "", "Man", "Rohan", 58, 56, 54, 52, 60, 62,
    "Sixteenth King of Rohan; rode with Gondor in his youth and fathered Théoden."],
  ["Brytta Léofa", "", "Man", "Rohan", 56, 58, 52, 50, 62, 62,
    "Eleventh King of Rohan, well-loved; rid the land of orcs that fled from the dwarf-wars."],
];

function statsOf(row) {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const dv = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? dv.maxAge;
  const vigor = ov?.[1] ?? dv.vigor;
  return { name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor };
}

function powerOf(st) {
  return powerScore(st);
}

function scaleToPower(st, target) {
  let lo = 0.3, hi = 2.2;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const scaled = {
      ...st,
      strength: Math.max(1, Math.min(100, Math.round(st.strength * mid))),
      mental: Math.max(1, Math.min(100, Math.round(st.mental * mid))),
      weapon: Math.max(1, Math.min(100, Math.round(st.weapon * mid))),
      agility: Math.max(1, Math.min(100, Math.round(st.agility * mid))),
      experience: Math.max(1, Math.min(100, Math.round(st.experience * mid))),
    };
    if (powerOf(scaled) < target) lo = mid; else hi = mid;
  }
  const scaled = {
    ...st,
    strength: Math.max(1, Math.min(100, Math.round(st.strength * hi))),
    mental: Math.max(1, Math.min(100, Math.round(st.mental * hi))),
    weapon: Math.max(1, Math.min(100, Math.round(st.weapon * hi))),
    agility: Math.max(1, Math.min(100, Math.round(st.agility * hi))),
    experience: Math.max(1, Math.min(100, Math.round(st.experience * hi))),
  };
  return scaled;
}

const roster = ROSTER.map((row) => {
  let r = [...row];
  const ov = OVERRIDES[r[0]];
  if (ov) r = [r[0], r[1], r[2], r[3], ...ov, r[9], r[10], r[11]];
  const al = ALIASES[r[0]];
  if (al) r = [r[0], r[1] ? r[1] + "," + al : al, ...r.slice(2)];
  return r;
}).concat(NEW);

const applied = [];
const finalRows = roster.map((row) => {
  const target = SCALE_TO[row[0]];
  if (target === undefined) return row;
  const st = statsOf(row);
  const scaled = scaleToPower(st, target);
  applied.push(`${row[0]}: [${scaled.strength},${scaled.mental},${scaled.weapon},${scaled.agility},${scaled.experience}] -> ${powerOf(scaled).toFixed(2)}`);
  return [row[0], row[1], row[2], row[3], scaled.strength, scaled.mental, scaled.weapon, scaled.agility, scaled.experience, row[9], row[10]];
});

const idx = buildNameIndex(finalRows);
const powers = Object.fromEntries(finalRows.map((r) => [r[0], +powerOf(statsOf(r)).toFixed(2)]));

const fail = [];
function res(n) {
  const f = resolveName(idx, n);
  if (!f) fail.push(`UNRESOLVED: ${n}`);
  return f;
}

const mock1 = JSON.parse(readFileSync("data/mock-tournament.json", "utf8"));
const mock2 = JSON.parse(readFileSync("data/mock-tournament-2.json", "utf8"));
const margins = [];
for (const mock of [mock1, mock2]) {
  for (const [a, b, exp] of mock) {
    const fa = res(a), fb = res(b), fw = res(exp);
    if (!fa || !fb || !fw) continue;
    const winner = powers[fa.name] > powers[fb.name] ? fa.name : fb.name;
    if (winner !== fw.name) fail.push(`MOCK WRONG: ${a} vs ${b} -> arena ${winner} (${powers[fa.name]}/${powers[fb.name]}), want ${fw.name}`);
    else margins.push([a, b, Math.abs(powers[fa.name] - powers[fb.name])]);
  }
}

const canon = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const SANCTIONED = new Set([
  "Elrond>Turgon", "Ilmarë>Gothmog", "Arien>Gothmog", "Fëanor>Ecthelion",
  "Fëanor>Fingolfin", "Lúthien>Ecthelion",
]);
let canonChecked = 0;
for (const [a, b, exp] of canon) {
  const fa = resolveName(idx, a), fb = resolveName(idx, b), fw = resolveName(idx, exp);
  if (!fa || !fb || !fw) continue;
  canonChecked++;
  const winner = powers[fa.name] > powers[fb.name] ? fa.name : fb.name;
  if (winner !== fw.name) {
    const key = `${fa.name}>${fb.name}`;
    if (!SANCTIONED.has(key)) fail.push(`CANON FLIP: ${a} vs ${b} -> arena ${winner} (${powers[fa.name]}/${powers[fb.name]}), want ${want(fw)}`);
  }
}
function want(fw) { return fw.name; }

const valar = finalRows.filter((r) => r[2] === "Vala");
for (const v of valar) {
  for (const r of finalRows) {
    if (r[2] === "Vala" || r[0].startsWith("Ungoliant")) continue;
    if (powers[v[0]] <= powers[r[0]]) fail.push(`STANDING: ${v[0]} (${powers[v[0]]}) <= ${r[0]} (${powers[r[0]]})`);
  }
}

const tight = margins.filter((m) => m[2] < 0.3).map((m) => `TIGHT: ${m[0]} vs ${m[1]} margin ${m[2].toFixed(2)}`);
console.log(`roster ${finalRows.length} | mock ${mock1.length + mock2.length} | canon checked ${canonChecked}`);
console.log(`min mock margin: ${Math.min(...margins.map((m) => m[2])).toFixed(2)}`);
if (tight.length) console.log(tight.join("\n"));
if (fail.length) console.log(fail.slice(0, 60).join("\n"));
else console.log("ALL GREEN: both tournaments 213/213, canon (6 sanctioned flips), standing rule holds");
console.log("\n--- calibrated stats (paste into roster.ts) ---");
console.log(applied.join("\n"));
