// eslint-disable-next-line node/no-unpublished-import
import { readdirSync } from 'fs';

// Copy the clean and normalize functions from portrait.js
function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}

// The 15 missing entries with their DB data
const missingEntries = [
  { slug: 'aerin', name: 'Aerin', aliases: '' },
  { slug: 'tar-miriel', name: 'Tar-Míriel', aliases: 'Ar-Zimraphel' },
  { slug: 'tar-atanamir', name: 'Tar-Atanamir', aliases: 'the Great' },
  { slug: 'erendis', name: 'Erendis', aliases: '' },
  { slug: 'lothiriel', name: 'Lothíriel', aliases: 'of Dol Amroth' },
  { slug: 'ioreth', name: 'Ioreth', aliases: '' },
  { slug: 'old-noakes', name: 'Old Noakes', aliases: '' },
  { slug: 'will-whitfoot', name: 'Will Whitfoot', aliases: '' },
  { slug: 'ted-sandyman', name: 'Ted Sandyman', aliases: '' },
  { slug: 'dis', name: 'Dís', aliases: '' },
  { slug: 'thrain-i', name: 'Thrain I', aliases: '' },
  { slug: 'horn-of-the-mark', name: 'Horn of the Mark', aliases: '' },
  { slug: 'arkenstone', name: 'Arkenstone', aliases: '' },
  { slug: 'sceptre-of-annuminas', name: 'Sceptre of Annúminas', aliases: '' },
  { slug: 'andúril', name: 'Andúril', aliases: '' }
];

const files = readdirSync('images');

for (const entry of missingEntries) {
  console.log('\n--- ' + entry.slug + ':' + entry.name + ' ---');
  console.log('  aliases (roster): ' + entry.aliases);
  
  // Generate keys the same way portrait.js does
  const keys = new Set();
  keys.add(clean(entry.slug));
  keys.add(clean(normalize(entry.name)));
  if (entry.aliases) {
    for (const a of entry.aliases.split(',')) {
      const t = clean(normalize(a.trim()));
      if (t) keys.add(t);
    }
  }
  
  // Also add the extra aliases from aliases.ts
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
  
  if (aliasMap[entry.slug]) {
    console.log('  extra alias from aliases.ts:', aliasMap[entry.slug]);
    for (const a of aliasMap[entry.slug].split(',')) {
      const t = clean(normalize(a.trim()));
      if (t) keys.add(t);
    }
  }
  
  console.log('  generated keys: ' + [...keys].join(', '));
  
  // Check if any image stem matches
  for (const k of keys) {
    const cleaned = k.replace(/[^a-z0-9]+/g, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
    for (const f of files) {
      const imgStem = f.replace(/\.[^.]+$/, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
      if (imgStem === cleaned) {
        console.log('  -> MATCH with image: ' + f + ' (stem: ' + cleaned + ')');
      }
    }
  }
}