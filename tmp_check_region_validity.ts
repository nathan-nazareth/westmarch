import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";

const validRegions = new Set([
  'Valinor & the Blessed Realm',
  'Beleriand — the Drowned West',
  'Númenor (Westernesse)',
  'Harad, Khand & Rhûn',
  'The Shire & Eriador',
  'The Misty Mountains & the North',
  'Rohan & Gondor',
  'Mordor'
]);

// Check all places have a valid region
console.log('=== Places with invalid or missing region ===');
for (const p of PLACES) {
  const slug = p[0];
  let foundRegion = null;
  for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
    if (slugs.includes(slug)) {
      foundRegion = region;
      break;
    }
  }
  if (!foundRegion) {
    console.log(slug + ' | ' + p[1] + ' | NO REGION');
  } else if (!validRegions.has(foundRegion)) {
    console.log(slug + ' | ' + p[1] + ' | INVALID REGION: ' + foundRegion);
  }
}

// Also check if any region in PLACE_REGIONS is not in validRegions
console.log('\n=== Regions in PLACE_REGIONS not in validRegions ===');
for (const region of Object.keys(PLACE_REGIONS)) {
  if (!validRegions.has(region)) {
    console.log('INVALID REGION KEY: ' + region);
  }
}
