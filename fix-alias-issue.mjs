// Check for alias issues that could block matches
import { readdirSync } from 'fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images');

// The 15 missing entries
const missing = ['aerin', 'tar-miriel', 'tar-atanamir', 'erendis', 'lothiriel', 
  'ioreth', 'old-noakes', 'will-whitfoot', 'ted-sandyman', 'dis', 'thrain-i', 
  'horn-of-the-mark', 'arkenstone', 'sceptre-of-annuminas', 'andúril'];

console.log("Checking aliases for the 15 missing entries:\n");

for (const slug of missing) {
  const char = chars.find(c => c.slug === slug);
  if (!char) {
    console.log(slug + ": NOT IN DATABASE");
    continue;
  }
  
  // Generate keys
  const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
  
  const keys = new Set();
  keys.add(clean(slug));
  keys.add(clean(normalize(char.name)));
  if (char.aliases_norm) {
    for (const a of char.aliases_norm.split(",")) {
      keys.add(clean(normalize(a.trim())));
    }
  }
  
  // Check extra aliases from aliases.ts
  const aliasMap = {
    aerin: 'aerin of dor-lómin,kinswoman of húrin,wife of brodda',
    'tar-miriel': 'míriel,tar-miriel,ar-zimraphel,daughter of tar-palantir,fourth queen of númenor',
    erendis: 'erendis of númenor,lady of the westlands,wife of tar-aldarion',
    lothiriel: 'lothíriel of dol amroth,daughter of imrahil,queen of rohan',
    'will-whitfoot': 'will whitfoot,mayor of michel delving,old will',
    'ted-sandyman': 'ted sandyman,miller\'s son,the miller',
    ioreth: 'ioreth of gondor,wise woman of gondor,eldest of the women,woman of the houses of healing,healer of minas tirith',
    'old-noakes': 'noakes,noakes of bywater,old noakes of bywater,bywater gossip,gossip of bywater',
    dis: 'dis,thorin\'s sister,sister of thorin,mother of fili and kili,dwarf woman of erebor',
    'thrain-i': 'thráin the founder,thráin son of thrór founder,founder of Erebor',
  };
  
  if (aliasMap[slug]) {
    for (const a of aliasMap[slug].split(",")) {
      keys.add(clean(normalize(a.trim())));
    }
  }
  
  // Check if any image stem matches
  const matching = [];
  for (const f of files) {
    const imgStem = clean(f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "").trim());
    if (keys.has(imgStem)) {
      matching.push(f);
      break;
    }
  }
  
  console.log(slug + ":" + char.name);
  console.log("  keys: " + [...keys].join(", ").substring(0, 80));
  console.log("  image match: " + (matching.length > 0 ? matching[0] : "NONE"));
}