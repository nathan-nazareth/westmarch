import { db } from './src/db/index.js';
import { PLACE_REGIONS } from './src/content/guide/world.js';

const allPlaces = db.prepare(`SELECT slug, name, region FROM places ORDER BY slug`).all() as {slug:string,name:string,region:string}[];

console.log('=== Verifying region assignments after fix ===');
let allValid = true;
for (const p of allPlaces) {
  // Check if place's region is valid
  const validRegions = Object.keys(PLACE_REGIONS);
  const isValid = validRegions.includes(p.region);
  if (!isValid) {
    console.log(`INVALID: ${p.slug}\t${p.name}\tregion=${p.region}`);
    allValid = false;
  }
}

if (allValid) {
  console.log('All 274 places have valid regions!');
}

// Also verify the 12 formerly-misfiled places are now in valid regions
const formerlyMisfiled = [
  'burnt-lands-of-the-sun', 'cuivienen', 'dark-land', 'dorwinion',
  'far-harad', 'harondor', 'helcar', 'hildorien',
  'near-harad', 'orocarni', 'rhun-sea', 'walls-of-the-sun'
];

console.log('\n=== Formerly misfiled places ===');
for (const slug of formerlyMisfiled) {
  const row = db.prepare(`SELECT slug, name, region FROM places WHERE slug = ?`).get(slug);
  if (row) {
    console.log(`${row.slug}\t${row.name}\t${row.region}`);
  } else {
    console.log(`${slug}\tNOT FOUND in DB`);
  }
}
