import { PLACE_REGIONS } from './src/content/guide/world.js';
import { db } from './src/db/index.js';

// Check if burnt-lands-of-the-sun is in any base region
console.log('=== Checking burnt-lands-of-the-sun ===');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  if (slugs.includes('burnt-lands-of-the-sun')) {
    console.log(`Found in region: ${region}`);
  }
}

// Also check DB
const row = db.prepare(`SELECT region FROM places WHERE slug = 'burnt-lands-of-the-sun'`).get();
console.log(`\nDB region: ${row?.region}`);

// Check all places in Harad, Khand & Rhûn
console.log('\n=== All places in Harad, Khand & Rhûn ===');
const hkRegions = Object.entries(PLACE_REGIONS).filter(([r]) => r.includes('Harad'));
for (const [region, slugs] of hkRegions) {
  console.log(`${region}: ${slugs.length} places`);
  if (slugs.includes('burnt-lands-of-the-sun')) {
    console.log('  ^^^ burnt-lands-of-the-sun is here');
  }
}
