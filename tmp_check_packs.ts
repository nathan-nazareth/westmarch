import { PACK_PLACES, PACK_PLACE_DEEP, PACK_PLACE_REGIONS } from "./src/content/packs/index.js";

// Check which of the short deep places are in packs vs base
const shortSlugs = ['sorontil', 'deephallow', 'mount-gram', 'emerie', 'orrostar', 'longbottom', 'caras-galadhon', 'brandy-hall', 'rhudaur', 'mittalmar', 'bucklebury', 'lebenin', 'east-bight', 'mirrormere', 'the-wold', 'eregion', 'lamedon', 'ondosto', 'cair-andros', 'udun'];

console.log('=== Pack places ===');
for (const slug of shortSlugs) {
  const inPack = PACK_PLACES.find(p => p[0] === slug);
  const inPackDeep = PACK_PLACE_DEEP[slug];
  const inPackRegion = PACK_PLACE_REGIONS[slug];
  if (inPack || inPackDeep || inPackRegion) {
    console.log(slug + ': in pack = ' + !!inPack + ', deep = ' + !!inPackDeep + ', region = ' + !!inPackRegion);
    if (inPackDeep) console.log('  deep: ' + inPackDeep.substring(0, 100));
  } else {
    console.log(slug + ': BASE only');
  }
}
