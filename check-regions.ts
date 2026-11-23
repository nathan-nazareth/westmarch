import { db } from './src/db/index.js';
import { PLACE_REGIONS } from './src/content/guide/world.js';

const allPlaces = db.prepare(`SELECT slug, name FROM places`).all() as {slug:string,name:string}[];

// What valid regions exist (from BASE_PLACE_REGIONS keys)
const validRegionKeys = Object.keys(PLACE_REGIONS);

console.log('=== ALL PLACES AND THEIR REGIONS ===');
for (const p of allPlaces) {
  // Find which region this place is in
  let found = false;
  for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
    if (slugs.includes(p.slug)) {
      console.log(`${p.slug}\t${p.name}\t${region}`);
      found = true;
      break;
    }
  }
  if (!found) {
    // Check the DB directly for its region
    const row = db.prepare(`SELECT region FROM places WHERE slug = ?`).get(p.slug);
    console.log(`${p.slug}\t${p.name}\tDB_REGION=${row?.region}`);
  }
}

console.log('\n=== VALID REGION KEYS ===');
validRegionKeys.forEach(k => console.log(k));

console.log('\n=== PLACES NOT IN ANY VALID REGION ===');
// Count places per region
const placesPerRegion: Record<string, number> = {};
for (const p of allPlaces) {
  for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
    if (slugs.includes(p.slug)) {
      placesPerRegion[region] = (placesPerRegion[region] ?? 0) + 1;
    }
  }
}
for (const [r, c] of Object.entries(placesPerRegion)) {
  console.log(`${r}: ${c} places`);
}
