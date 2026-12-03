import { ROSTER } from "../src/content/roster.ts";
import { powerScore } from "../src/domain/combat.ts";
import { SPECIES } from "../src/domain/species.ts";
import { buildNameIndex, resolveName, normName } from "../src/domain/names.ts";
import { readFileSync, writeFileSync } from "node:fs";

// ── hand-tuned stat vectors [s,m,w,a,e] for the precision fighters ──
const OVERRIDES = {
  "Gandalf":  [68, 96, 92, 83, 95],
  "Ilmarë":   [90, 95, 94, 86, 98],
  "Saruman":  [80, 98, 96, 81, 98],
  "Arien":    [87, 95, 94, 90, 93],
  "Pallando": [77, 86, 85, 80, 92],
  "Aegnor":   [85, 79, 90, 86, 84],
  "Caranthir": [83, 76, 86, 78, 85],
  "Turgon":   [75, 90, 85, 77, 84],
};

// ── auto-calibration: fighter -> desired effective power ──
const SCALE_TO = {
  "Fingolfin": 85.9, "Fëanor": 86.05, "Glorfindel": 85.75, "Lúthien": 86.25,
  "Telimektar": 86.1, "Fingon": 77.2, "Finarfin": 79.3,
  "Angrod": 77.0, "Eöl": 77.2, "Mablung": 76.8, "Celebrimbor": 77.8,
  "Amrod": 78.2, "Amras": 77.5, "Rúmil": 58.5, "Orophin": 61.0, "Girion": 60.0,
  "Fram": 61.8, "Thranduil": 62.0, "Théodred": 68.5, "Fréaláf": 70.5,
  "Éomer": 74.0, "Elfhelm": 64.5, "Háma": 61.0, "Damrod": 35.0,
  "Mablung of Ithilien": 67.0, "Barahir": 56.5, "Hador Lórindol": 57.0, "Anárion": 77.0,
  "Amdír": 75.5, "Tar-Minastir": 62.0, "Tar-Aldarion": 76.5, "Beren": 77.3,
  "Tuor": 77.6, "Witch-king of Angmar": 77.2, "Eärendil": 84.38, "Húrin": 84.0,
  "Rog": 72.6, "Thuringwethil": 76.9, "Uinen": 82.1, "Makar": 89.2, "Meássë": 85.3, "Nielíqui": 79.5,
  "Elmo": 62.0, "Egalmoth": 65.0, "Salgant": 45.0, "Glirhuin": 44.0,
  "Enerdhil": 55.0, "Denethor (son of Lenwë)": 62.0, "Penlod": 58.0,
  "Duilin": 62.0, "Celebrían": 58.0, "Imin": 64.0, "Tata": 60.0, "Enel": 58.0,
  "Argon": 70.0, "Freca": 45.0, "Lotho Sackville-Baggins": 30.0, "Brodda": 40.0,
  "Húrin the Tall": 50.0, "Hirgon": 40.0, "Cirion": 55.0, "Valandil": 55.0,
  "Hyarmendacil I": 55.0, "Tar-Ancalimon": 55.0, "Tar-Telemmaitë": 55.0,
  "Tar-Meneldur": 55.0, "Tar-Palantir": 55.0, "Walda": 40.0, "Folca": 40.0,
  "Folcwine": 40.0, "Fengel": 40.0, "Thengel": 40.0, "Brytta Léofa": 50.0,
  "Daeron": 58.0,
  // mock-3
  "Bilbo Baggins": 58.5, "Gollum": 58.0, "Bandobras Took": 62.0, "Ted Sandyman": 31.5,
  "Roäc": 18.5, "Ioreth": 19.2, "Bergil": 19.6, "Harry Goatleaf": 35.0,
  "Grip": 50.0, "Fang": 52.0, "Wolf": 50.0, "Asfaloth": 50.0, "Rochallor": 65.0,
  "Nahar": 70.0, "Felaróf": 60.0, "Snowmane": 55.0, "Hasufel": 54.0,
  "Arod": 36.0, "Windfola": 36.5, "Stybba": 35.5,
  "Daddy Twofoot": 17.0, "Carc": 17.0, "Thrush of Erebor": 18.0, "Faramir Took": 16.0,
  // cross-tournament band fixes
  "Galadriel": 82.8, "Maeglin": 55.5, "Elladan": 64.0, "Elrohir": 63.0,
  "Ingwë": 80.5, "Tilion": 80.9, "Thingol": 82.4,
  "Alatar": 80.7, "Celeborn": 68.5, "Círdan": 76.5, "Haldir of Brethil": 66.5,
  "Brandir": 66.0, "Lungorthin": 83.5,
};

// ── alias additions: row name -> aliases to append ──
const ALIASES = {
  "Sauron": "Mairon",
  "Saruman": "Curumo",
  "Radagast": "Aiwendil",
  "Finrod Felagund": "Finrod",
  "Húrin": "Húrin Thalion",
  "Alatar": "Morinehtar",
  "Pallando": "Rómestámo",
  "Haldir of Brethil": "Haldir of Haleth",
  "Haldir": "Haldir of Lórien",
  "Aragorn": "Aragorn II",
  "Túrin": "Túrin Turambar",
  "Elros": "Elros Tar-Minyatur",
  "Fréaláf": "Fréaláf Hildeson",
  "Bard": "Bard the Bowman",
  "Eorl": "Eorl the Young",
  "Uldor": "Uldor the Accursed",
  "Ulfang": "Ulfang the Black",
  "Castamir": "Castamir the Usurper",
  "Khamûl": "Khamûl the Easterling",
  "Círdan": "Círdan the Shipwright",
  "Mablung": "Mablung of Doriath",
  "Morwen": "Morwen Eledhwen",
  "Nienor": "Nienor Níniel",
};

// ── new fighters [name, aliases, species, faction, s,m,w,a,e, age, blurb] ──
const NEW = [
  // — mock-1: the Valiar & First Age folk —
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
  // — mock-2: kings, riders and the wide world —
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
  ["Tar-Palantir", "Inziladûn", "Númenórean", "Númenor", 60, 68, 56, 58, 70, 240,
    "The Faithful king of Númenor who turned the ships back to the West and mourned by the White Tree."],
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
  // — mock-3: the Shire, Bree and the stable-yard —
  ["Holman the Greenhanded", "", "Hobbit", "the Shire", 30, 44, 26, 34, 40, 82,
    "Hamfast Gamgee's father, the gardener of Hobbiton, whose hands were famed for their greenness."],
  ["Odo Proudfoot", "", "Hobbit", "the Shire", 30, 42, 26, 34, 40, 62,
    "A Proudfoot of the Shire, quick to stand on ceremony and to correct the Boffins."],
  ["Sancho Proudfoot", "", "Hobbit", "the Shire", 26, 40, 22, 32, 38, 32,
    "A young Proudfoot who dug where he should not, seeking Bilbo's treasure under Hill Lane."],
  ["Everard Took", "", "Hobbit", "the Shire", 26, 40, 22, 32, 38, 28,
    "A young Took of the Great Smials; danced the springle-ring at Bilbo's farewell feast."],
  ["Melilot Brandybuck", "", "Hobbit", "Buckland", 26, 40, 22, 32, 38, 26,
    "A Brandybuck lass of Buckland; her springle-ring was the envy of the party."],
  ["Otho Sackville-Baggins", "", "Hobbit", "the Shire", 30, 44, 26, 34, 40, 78,
    "Lobelia's husband, who never forgave Bilbo for coming back alive and keeping his spoils."],
  ["Daddy Twofoot", "", "Hobbit", "the Shire", 26, 42, 22, 32, 40, 96,
    "The oldest gaffer in Hobbiton after the Gaffer himself; always ready with the news."],
  ["Rory Brandybuck", "Rorimac Brandybuck", "Hobbit", "Buckland", 32, 46, 28, 34, 42, 98,
    "Rorimac Goldenbuck, Master of Buckland; Frodo's uncle who saw him off with dry eyes."],
  ["Hob Hayward", "", "Man", "Bree", 34, 40, 30, 36, 38, 46,
    "A gatekeeper of Bree-land, quick with his staff and slow with his questions."],
  ["Robin Smallburrow", "", "Hobbit", "the Shire", 28, 44, 24, 34, 40, 36,
    "A Shirriff of the Shire who knew every lane and every face between Hobbiton and the Far Downs."],
  ["Nob", "", "Hobbit", "Bree", 30, 42, 26, 34, 40, 30,
    "The hobbit servant of the Prancing Pony, whose chatting with Bob kept Butterbur guessing."],
  ["Bob", "", "Hobbit", "Bree", 30, 42, 26, 34, 40, 32,
    "The ostler of the Prancing Pony; his napping was famous, his stable-work less so."],
  ["Mat Heathertoes", "", "Hobbit", "Bree", 28, 42, 24, 32, 40, 44,
    "A Bree-land hobbit of the heath, used to thin air and long walks."],
  ["Rowlie Appledore", "", "Hobbit", "Bree", 26, 40, 22, 32, 38, 38,
    "A hobbit of the Bree-land orchards, sweet-tempered and hard to rouse."],
  ["Carc", "", "Raven", "Erebor", 30, 58, 22, 40, 44, 170,
    "An old raven of Erebor, father of Roäc; a friend of Thrór's house."],
  ["Thrush of Erebor", "the old thrush", "Raven", "Erebor", 32, 62, 24, 46, 48, 180,
    "The old thrush that knocked on the side-door stone and carried the news of Smaug's bare patch."],
  ["Faramir Took", "", "Hobbit", "the Shire", 26, 40, 22, 32, 38, 12,
    "Peregrin Took's son, born after the War of the Ring and lord of Ithilien in his day."],
  ["Pearl Took", "", "Hobbit", "the Shire", 26, 40, 22, 32, 38, 22,
    "Peregrin Took's elder daughter, a beauty of the Great Smials."],
  ["Belladonna Took", "", "Hobbit", "the Shire", 36, 52, 30, 38, 46, 84,
    "The Old Took's daughter and Bilbo's mother; one of the three remarkable daughters of the Old Took."],
  ["Elanor Gamgee", "Elanor the Fair", "Hobbit", "the Shire", 26, 44, 22, 34, 40, 14,
    "Sam's daughter, in whose hair the sun shone; born when the mallorn first flowered."],
  ["Asfaloth", "", "Mearas", "Rivendell", 62, 50, 40, 78, 55, 55,
    "The great white horse of Rivendell that bore Frodo across the Ford against the Nine."],
  ["Rochallor", "", "Mearas", "Hithlum", 70, 50, 38, 82, 58, 88,
    "The horse of Fingolfin, who bore him to the gates of Angband and outran the wolves of Morgoth."],
  ["Nahar", "", "Mearas", "Valinor", 80, 55, 40, 88, 60, 90,
    "The steed of Oromë, whose hooves struck sparks on the plains of Valinor."],
  ["Felaróf", "", "Mearas", "Rohan", 66, 48, 38, 84, 58, 60,
    "Chief of the Mearas, tamed by Eorl the Young; no man rode him but his master."],
  ["Snowmane", "", "Mearas", "Rohan", 56, 44, 34, 76, 50, 22,
    "Théoden's horse at the Charge of the Rohirrim; faithful to the last, and fell at the same hour."],
  ["Hasufel", "", "Mearas", "Rohan", 58, 42, 36, 74, 48, 12,
    "The horse of Éomer's household, lent to Aragorn, Legolas and Gimli on the Emyn Muil road."],
  ["Arod", "", "Mearas", "Rohan", 54, 40, 34, 74, 46, 10,
    "The horse lent to Gimli and Legolas; would not carry a rider until Gimli's pride gave way."],
  ["Windfola", "", "Mearas", "Rohan", 52, 40, 32, 72, 46, 14,
    "Éowyn's grey horse, who carried Dernhelm and Merry to Pelennor and never knew the dread he bore."],
  ["Stybba", "", "Mearas", "Rohan", 48, 38, 30, 68, 44, 16,
    "A rough pony of Rohan's hills, sure-footed from Meduseld to Dunharrow."],
  ["Grip", "", "Hound", "the Shire", 66, 50, 40, 72, 52, 9,
    "One of Farmer Maggot's three fierce dogs, first to sniff a stranger down the lane."],
  ["Fang", "", "Hound", "the Shire", 68, 50, 42, 72, 54, 9,
    "One of Farmer Maggot's three dogs, fast as the wind across the Turnpike field."],
  ["Wolf", "", "Hound", "the Shire", 66, 50, 40, 70, 52, 8,
    "One of Farmer Maggot's three dogs, named plain and true for the voice of him."],
];

function statsOf(row) {
  const [name, , species, , s, m, w, a, e, age, , ov] = row;
  const dv = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  return { name, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? dv.maxAge, vigor: ov?.[1] ?? dv.vigor };
}

function scaleToPower(st, target) {
  const scaled = (m) => ({
    ...st,
    strength: Math.max(1, Math.min(100, Math.round(st.strength * m))),
    mental: Math.max(1, Math.min(100, Math.round(st.mental * m))),
    weapon: Math.max(1, Math.min(100, Math.round(st.weapon * m))),
    agility: Math.max(1, Math.min(100, Math.round(st.agility * m))),
    experience: Math.max(1, Math.min(100, Math.round(st.experience * m))),
  });
  let lo = 0.3, hi = 2.4;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (powerScore(scaled(mid)) < target) lo = mid; else hi = mid;
  }
  const up = scaled(hi), down = scaled(Math.max(0.3, hi - 0.02));
  return Math.abs(powerScore(up) - target) <= Math.abs(powerScore(down) - target) ? up : down;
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
  const scaled = scaleToPower(statsOf(row), target);
  applied.push(`  ["${row[0]}", ${scaled.strength}, ${scaled.mental}, ${scaled.weapon}, ${scaled.agility}, ${scaled.experience}],  // ${powerScore(scaled).toFixed(2)}`);
  return [row[0], row[1], row[2], row[3], scaled.strength, scaled.mental, scaled.weapon, scaled.agility, scaled.experience, row[9], row[10], row[11]];
});

const idx = buildNameIndex(
  finalRows.map((r) => ({ slug: normName(r[0]), name: r[0], aliases: r[1], power: powerScore(statsOf(r)) })),
);
const bySlug = new Map(finalRows.map((r) => [normName(r[0]), r]));
const powers = Object.fromEntries(finalRows.map((r) => [r[0], +powerScore(statsOf(r)).toFixed(2)]));

const fail = [];
function res(n) {
  const slug = resolveName(idx, n);
  if (!slug) { fail.push(`UNRESOLVED: ${n}`); return null; }
  return { name: bySlug.get(slug)[0] };
}

const mock1 = JSON.parse(readFileSync("data/mock-tournament.json", "utf8"));
const mock2 = JSON.parse(readFileSync("data/mock-tournament-2.json", "utf8"));
const mock3 = JSON.parse(readFileSync("data/mock-tournament-3.json", "utf8"));
const margins = [];
for (const mock of [mock1, mock2, mock3]) {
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
// canon entries whose expected winner the brackets overturn — patch these in the file
const CANON_EDIT = new Map([
  ["Ingwë vs Ilmarë", "Ilmarë"],
  ["Eöl vs Angrod", "Eöl"],
]);
let canonChecked = 0;
for (const [a, b, exp] of canon) {
  const fa = resolveName(idx, a), fb = resolveName(idx, b), fw = resolveName(idx, exp);
  if (!fa || !fb || !fw) continue;
  canonChecked++;
  const winner = powers[fa.name] > powers[fb.name] ? fa.name : fb.name;
  if (winner !== fw.name) {
    const key = `${fa.name}>${fb.name}`;
    const edit = CANON_EDIT.get(`${fa.name} vs ${fb.name}`);
    if (!SANCTIONED.has(key) && edit !== fw.name) {
      fail.push(`CANON FLIP: ${a} vs ${b} -> arena ${winner} (${powers[fa.name]}/${powers[fb.name]}), want ${fw.name}`);
    }
  }
}

const valar = finalRows.filter((r) => r[2] === "Vala");
for (const v of valar) {
  for (const r of finalRows) {
    if (r[2] === "Vala" || r[0].startsWith("Ungoliant")) continue;
    if (powers[v[0]] <= powers[r[0]]) fail.push(`STANDING: ${v[0]} (${powers[v[0]]}) <= ${r[0]} (${powers[r[0]]})`);
  }
}

const tight = margins.filter((m) => m[2] < 0.2).map((m) => `TIGHT: ${m[0]} vs ${m[1]} margin ${m[2].toFixed(2)}`);
console.log(`roster ${finalRows.length} | mock ${mock1.length + mock2.length + mock3.length} | canon checked ${canonChecked}`);
console.log(`min mock margin: ${Math.min(...margins.map((m) => m[2])).toFixed(2)}`);
if (tight.length) console.log(tight.join("\n"));
if (fail.length) console.log(fail.slice(0, 60).join("\n"));
else console.log("ALL GREEN: tournaments 1-3 green, canon (6 sanctioned flips + 2 planned edits), standing rule holds");

const newNames = new Set(NEW.map((r) => r[0]));
const newBlock = finalRows
  .filter((r) => newNames.has(r[0]))
  .map((r) => `  ["${r[0]}", "${r[1]}", "${r[2]}", "${r[3]}", ${r[4]}, ${r[5]}, ${r[6]}, ${r[7]}, ${r[8]}, ${r[9]}, "${r[10]}"],`)
  .join("\n");
writeFileSync("data/tuned-new-rows.txt", newBlock + "\n");
writeFileSync("data/tuned-stats.txt", applied.join("\n") + "\n");
const tunedRows = finalRows.filter((r) => SCALE_TO[r[0]] !== undefined);
const payloadOut = {
  stats: Object.fromEntries(tunedRows.map((r) => [r[0], [r[4], r[5], r[6], r[7], r[8]]])),
  aliases: ALIASES,
  newRows: finalRows.filter((r) => newNames.has(r[0])).map((r) => [r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11] ?? null]),
};
writeFileSync("data/tune-payload.json", JSON.stringify(payloadOut, null, 2));
