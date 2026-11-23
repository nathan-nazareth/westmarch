// Check for alias improvements that could help portrait resolution
import { readdirSync } from 'fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('db/duels.db', { readOnly: true });
const chars = db.prepare('SELECT slug, name, aliases_norm FROM characters').all();
db.close();

const files = readdirSync('images');

// The 15 unmatched entries
const unmatched = ['aerin', 'tar-miriel', 'tar-atanamir', 'erendis', 'lothiriel', 
  'ioreth', 'old-noakes', 'will-whitfoot', 'ted-sandyman', 'dis', 'thrain-i', 
  'horn-of-the-mark', 'arkenstone', 'sceptre-of-annuminas', 'andúril'];

// Check if any of the unmatched entries have images that match partial keys
// by looking at what keys they have and if any image stem is close
function normalize(s) { return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
function clean(s) { return s.replace(/[^a-z0-9]+/g, ""); }

console.log("=== ANALYZING ALIAS IMPROVEMENTS ===\n");

// For each unmatched entry, check their keys and see if any existing image 
// could match with a small alias addition
for (const slug of unmatched) {
  const char = chars.find(c => c.slug === slug);
  if (!char) { console.log(slug + ": NOT IN DB"); continue; }
  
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
  
  // Check if any image stem is 1 change away from matching
  const fs = require('fs');
  const imageStems = new Set();
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "").trim());
    imageStems.add(stem);
  }
  
  console.log(slug + ":" + char.name);
  console.log("  Current keys: " + [...keys].join(", ").substring(0, 60));
  console.log("  Image stems count: " + imageStems.size);
  
  // See if any image stem is a subset or close match
  let closeMatches = 0;
  for (const k of keys) {
    for (const is of imageStems) {
      if (is.includes(k) || k.includes(is) || (k.length > 3 && is.length > 3 && k.substring(0, 3) === is.substring(0, 3))) {
        closeMatches++;
        break;
      }
    }
  }
  console.log("  Close stem matches: " + closeMatches);
}