import { DEEP_PLACES } from "./src/content/guide/places-deep.ts";
import { PLACES } from "./src/content/guide/world.ts";
import { PLACE_REGIONS } from "./src/content/guide/world.ts";

const allPlaceSlugs = new Set(PLACES.map(p => p[0]));
const deepSlugs = new Set(Object.keys(DEEP_PLACES));

// Check thin deep entries (< 40 chars)
console.log("=== Thin deep entries (< 40 chars) ===");
for (const [slug, deep] of Object.entries(DEEP_PLACES)) {
  if (deep.length < 40) {
    console.log(`${slug}: ${deep.length} chars - "${deep}"`);
  }
}

// Check places with no region or invalid region
const regionSlugs = new Set<string>();
for (const slugs of Object.values(PLACE_REGIONS)) {
  for (const s of slugs) regionSlugs.add(s);
}

console.log("\n=== Places not in any region ===");
for (const slug of allPlaceSlugs) {
  if (!regionSlugs.has(slug)) {
    console.log(slug);
  }
}

console.log("\n=== Region entries that don't match any place ===");
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  for (const s of slugs) {
    if (!allPlaceSlugs.has(s)) {
      console.log(`${region}: ${s}`);
    }
  }
}

// List all regions
console.log("\n=== All regions ===");
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  console.log(`${region}: ${slugs.length} places`);
}
