import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";
import { PACK_PLACES, PACK_PLACE_REGIONS } from "./src/content/packs/index.js";

// Check lond-daer current region
console.log('lond-daer region in PLACE_REGIONS:');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  if (slugs.includes('lond-daer')) {
    console.log('  ' + region);
  }
}
console.log('lond-daer region in PACK_PLACE_REGIONS:', PACK_PLACE_REGIONS['lond-daer']);

// Check gilrain in PLACES
const gilrain = PLACES.find(p => p[0] === 'gilrain');
console.log('gilrain in PLACES:', gilrain);

// Check lond-daer in PLACES
const londDaer = PLACES.find(p => p[0] === 'lond-daer');
console.log('lond-daer in PLACES:', londDaer);
