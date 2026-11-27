import { PLACES, PLACE_REGIONS, PLACE_LINK_ALIASES } from "./src/content/guide/world.ts";

console.log("=== Checking places with missing or thin deep (< 40 chars) ===");
const thin = PLACES.filter(p => !p[4] || p[4].length < 40);
console.log(`Found ${thin.length} thin or missing deep places:`);
thin.forEach(p => console.log(`  slug: ${p[0]}, name: ${p[1]}, deep length: ${p[4] ? p[4].length : 0}`));

console.log("\n=== Checking region validity ===");
const validRegions = new Set(Object.keys(PLACE_REGIONS));
// Wait, PLACE_REGIONS is region -> slugs[], but BASE_PLACE_REGIONS is the canonical set in world.ts.
// Let's check BASE_PLACE_REGIONS from src/content/guide/world.ts or check-invalid-regions.ts if it exists.
