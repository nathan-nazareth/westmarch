import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";
import { DEEP_PLACES } from "./src/content/guide/places-deep.js";

// Check lond-daer
console.log('lond-daer in PLACES:', PLACES.find(p => p[0] === 'lond-daer'));
console.log('lond-daer region in PLACE_REGIONS:');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  if (slugs.includes('lond-daer')) {
    console.log('  ' + region);
  }
}
console.log('lond-daer deep:', DEEP_PLACES['lond-daer']?.substring(0, 100));

// Check gilrain
console.log('gilrain in PLACES:', PLACES.find(p => p[0] === 'gilrain'));
console.log('gilrain region in PLACE_REGIONS:');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  if (slugs.includes('gilrain')) {
    console.log('  ' + region);
  }
}
console.log('gilrain deep:', DEEP_PLACES['gilrain']?.substring(0, 100));

// Check caras-galadhon deep
console.log('caras-galadhon deep:', DEEP_PLACES['caras-galadhon']?.substring(0, 200));

// Check mirrormere deep
console.log('mirrormere deep:', DEEP_PLACES['mirrormere']?.substring(0, 200));
