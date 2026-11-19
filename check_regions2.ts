import { PLACE_REGIONS } from "./src/content/guide/world.ts";
import { PLACES } from "./src/content/guide/world.ts";

const allRegionSlugs = new Set<string>();
for (const slugs of Object.values(PLACE_REGIONS)) {
  for (const s of slugs) allRegionSlugs.add(s);
}

const allPlaceSlugs = new Set(PLACES.map(p => p[0]));

console.log("Total places:", allPlaceSlugs.size);
console.log("Places in regions:", allRegionSlugs.size);
console.log("Missing from regions:", [...allPlaceSlugs].filter(s => !allRegionSlugs.has(s)).sort());
