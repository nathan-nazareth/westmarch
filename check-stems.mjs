// Import fs at top level for Node.js compatibility with Bun
import { readdirSync } from 'fs';

function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function clean(s) { return s.replace(/[^a-z0-9]+/g, ""); }

const files = readdirSync("images");

function stemOf(f) {
  return clean(f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "").trim());
}

// The 15 missing normalized stems
const missingStems = new Set([
  'aerin', 'erendis', 'ioreth', 'lothiriel', 'oldnoakes', 
  'willwhitfoot', 'tedsandyman', 'tarmiriel', 'taratanamir', 'dis', 'thraini'
]);

// Extra alias stems that could resolve portraits
const extraAliasStems = new Set([
  // aerin alias: "aerin of dor-lómin,kinswoman of húrin,wife of brodda"
  'aerinofdorlomin', 'aerinofdorlimin', 'kinswomanofhurin', 'wifeofbrod',
  // tar-miriel alias: "míriel,tar-miriel,ar-zimraphel,daughter of tar-palantir,fourth queen of númenor"
  'mirielfourthqueen', 'arzimraphel', 'tar-miriel', 'tar-miriel',
  // erendis alias: "erendis of númenor,lady of the westlands,wife of tar-aldarion"
  'erendisofnumenor', 'erendis',
  // lothiriel alias: "lothíriel of dol amroth,daughter of imrahil,queen of rohan"
  'lothrielofdolamroth', 'lothirielofdolamroth', 'queenofrohan',
  // will-whitfoot alias: "will whitfoot,mayor of michel delving,old will"
  'willwhitfoot', 'oldwill',
  // ted-sandyman alias: "ted sandyman,miller's son,the miller"
  'tedsandyman', 'millerson',
  // ioreth alias: "ioreth of gondor,wise woman of gondor,eldest of the women,woman of the houses of healing,healer of minas tirith"
  'iorethofgondor', 'wisewomanofgondor', 'healerofminastirith',
  // old-noakes alias: "noakes,noakes of bywater,old noakes of bywater,bywater gossip,gossip of bywater"
  'noakes', 'oldnoakes', 'bywatergossip',
  // thrain-i alias: "thráin the founder,thráin son of thrór founder,founder of Erebor"
  'thrainthefounder', 'thrainsonofthror', 'founderoferebor',
  // dis alias: "dis,thorin's sister,sister of thorin,mother of fili and kili,dwarf woman of erebor"
  'dis', 'thorin\'s sister', 'dwarfwomanoferebor'
]);

// Check all image stems
const imageStems = new Map();
for (const f of files) {
  const s = stemOf(f);
  if (!imageStems.has(s)) imageStems.set(s, []);
  imageStems.get(s).push(f);
}

// Check missing stems against image stems
console.log('Missing roster stems vs images:');
for (const s of missingStems) {
  const matchingFiles = imageStems.get(s);
  if (matchingFiles) {
    console.log('  MATCH: ' + s + ' -> ' + matchingFiles.join(', '));
  } else if (extraAliasStems.has(s)) {
    console.log('  ALIAS: ' + s + ' -> resolved via extra alias in aliases.ts');
  } else {
    console.log('  MISSING: ' + s + ' -> no image file and not in extra aliases');
  }
}

// Check for duplicates (same stem mapping to multiple files)
console.log('\\nDuplicate stems (same normalized stem, multiple image files):');
const seen = new Set();
for (const [s, fps] of imageStems) {
  if (fps.length > 1) {
    console.log('  ' + s + ' -> ' + fps.join(', '));
  }
}

// Check which missing stems are resolved by extra aliases
console.log('\\nMissing stems resolved by extra aliases:');
for (const s of missingStems) {
  if (extraAliasStems.has(s)) {
    console.log('  ' + s + ' -> YES, resolved via extra alias in aliases.ts');
  }
}