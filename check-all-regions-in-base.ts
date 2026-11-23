import { BASE_PLACE_REGIONS } from './src/content/guide/world.js';

console.log('=== Checking BASE_PLACE_REGIONS for the 12 places ===');
const places = [
  'burnt-lands-of-the-sun', 'cuivienen', 'dark-land', 'dorwinion',
  'far-harad', 'harondor', 'helcar', 'hildorien',
  'near-harad', 'orocarni', 'rhun-sea', 'walls-of-the-sun'
];

for (const slug of places) {
  const foundIn: string[] = [];
  for (const [region, slugs] of Object.entries(BASE_PLACE_REGIONS)) {
    if (slugs.includes(slug)) {
      foundIn.push(region);
    }
  }
  if (foundIn.length > 0) {
    console.log(`${slug}: found in BASE_PLACE_REGIONS: ${foundIn.join(', ')}`);
  } else {
    console.log(`${slug}: NOT in BASE_PLACE_REGIONS`);
  }
}
