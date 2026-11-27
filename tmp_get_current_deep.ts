import { DEEP_PLACES } from "./src/content/guide/places-deep.js";
import { PACK_PLACE_DEEP } from "./src/content/packs/index.js";

const slugs = ['caras-galadhon', 'mirrormere', 'lond-daer', 'gilrain'];
for (const slug of slugs) {
  console.log('=== ' + slug + ' ===');
  console.log('DEEP_PLACES:', DEEP_PLACES[slug] ? DEEP_PLACES[slug].substring(0, 200) : 'NOT FOUND');
  console.log('PACK_PLACE_DEEP:', PACK_PLACE_DEEP[slug] ? PACK_PLACE_DEEP[slug].substring(0, 200) : 'NOT FOUND');
  console.log('');
}
