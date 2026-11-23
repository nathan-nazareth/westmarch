import { portraitKeys } from './src/portrait.js';
import { readdirSync } from 'fs';

const files = readdirSync('images');

// The 'dis' character from the DB
const dbDis = { slug: 'dis', name: 'Dís', aliases_norm: "dis,thorin's sister,sister of thorin,mother of fili and kili,dwarf woman of erebor" };
const disKeys = portraitKeys(dbDis);
console.log('dis keys:', Array.from(disKeys));

// Check if any image stem matches
for (const k of disKeys) {
  const cleaned = k.replace(/[^a-z0-9]+/g, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
  for (const f of files) {
    const imgStem = f.replace(/\.[^.]+$/, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
    if (imgStem === cleaned) {
      console.log('MATCH:', k, '->', f);
    }
  }
}