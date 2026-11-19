import { DEEP_PLACES } from "./src/content/guide/places-deep.ts";
import { PLACES } from "./src/content/guide/world.ts";

const allPlaceSlugs = new Set(PLACES.map(p => p[0]));
const deepSlugs = new Set(Object.keys(DEEP_PLACES));

console.log("Total places:", allPlaceSlugs.size);
console.log("Deep places:", deepSlugs.size);
console.log("Missing deep:", [...allPlaceSlugs].filter(s => !deepSlugs.has(s)).sort());
console.log("Extra deep:", [...deepSlugs].filter(s => !allPlaceSlugs.has(s)).sort());
