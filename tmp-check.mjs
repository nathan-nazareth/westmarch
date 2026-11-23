import { PLACES } from "./src/content/guide/world.ts";
import { DEEP_PLACES } from "./src/content/guide/places-deep.ts";
import { PACK_PLACE_DEEP } from "./src/packs/index.ts";

// Check pack deep entries
const packDeep = PACK_PLACE_DEEP || {};
const allPlaceSlugs = new Set(PLACES.map(p => p[0]));

// Check which places have pack deep that differs from base
for (const slug of [...allPlaceSlugs]) {
  const baseText = DEEP_PLACES[slug] || "";
  const packText = packDeep[slug] || "";
  if (baseText !== packText) {
    console.log(slug + ": base=" + baseText.length + " pack=" + packText.length);
    if (packText.length > 0 && baseText.length > 0) {
      // Check if pack is thinner
      if (packText.length < baseText.length * 0.8) {
        console.log("  Pack is thinner!");
      }
    }
  }
}