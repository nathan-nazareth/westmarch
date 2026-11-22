import { db } from './src/db/index.js';
const allPlaces = db.prepare(`SELECT slug, name, region FROM places ORDER BY slug`).all() as {slug:string,name:string,region:string}[];
// Valid regions from world.ts
const validRegions = [
  "Valinor & the Blessed Realm",
  "Beleriand — the Drowned West",
  "Númenor (Westernesse)",
  "Harad, Khand & Rhûn",
  "The Shire & Eriador",
  "The Misty Mountains & the North",
  "Rohan & Gondor",
  "Mordor",
];
console.log('=== INVALID REGIONS ===');
for (const r of allPlaces) {
  if (!validRegions.includes(r.region)) {
    console.log(`${r.slug}\t${r.region}`);
  }
}
