import { db } from './src/db/index.js';
const thin = db.prepare(`SELECT slug, name FROM places WHERE deep IS NULL OR length(deep) < 40 ORDER BY slug`).all() as {slug:string,name:string}[];
console.log('=== THIN PLACES (missing or < 40 chars deep) ===');
if (thin.length === 0) console.log('(none)');
else thin.forEach(r => console.log(`${r.slug}\t${r.name}\t(${r.slug.length})`));

const allPlaces = db.prepare(`SELECT slug, name, region FROM places ORDER BY slug`).all() as {slug:string,name:string,region:string}[];
console.log('\n=== ALL PLACES WITH REGIONS ===');
allPlaces.forEach(r => console.log(`${r.slug}\t${r.region}`));
