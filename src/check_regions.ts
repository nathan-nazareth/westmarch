import { db } from "./db/index.ts";
import { PLACE_REGIONS } from "./content/guide/world.ts";

type PlaceRow = { slug: string; name: string; region: string | null };

// Check places with empty or missing region
const noRegion = db.query('SELECT slug, name, region FROM places WHERE region IS NULL OR region = "" ORDER BY slug').all() as PlaceRow[];
console.log("Places with empty/missing region:");
noRegion.forEach(p => {
  console.log(`${p.slug} | ${p.name} | region:"${p.region}"`);
});

// Also check regions against BASE_PLACE_REGIONS
const allRegions = new Set<string>();
for (const slugs of Object.values(PLACE_REGIONS)) {
  for (const slug of slugs) {
    allRegions.add(slug);
  }
}

const allPlaces = db.query('SELECT slug, name, region FROM places ORDER BY slug').all() as PlaceRow[];
console.log("\nPlaces with regions not in BASE_PLACE_REGIONS:");
for (const p of allPlaces) {
  if (p.region && !allRegions.has(p.slug)) {
    console.log(`${p.slug} | ${p.name} | region:"${p.region}"`);
  }
}

// Check places that are in BASE_PLACE_REGIONS but not in DB
console.log("\nPlaces in BASE_PLACE_REGIONS but missing from DB:");
for (const slug of allRegions) {
  const found = allPlaces.find(p => p.slug === slug);
  if (!found) {
    console.log(`MISSING: ${slug}`);
  }
}

// Check places in DB but not in BASE_PLACE_REGIONS
console.log("\nPlaces in DB but not in BASE_PLACE_REGIONS:");
for (const p of allPlaces) {
  if (!allRegions.has(p.slug)) {
    console.log(`UNFILED: ${p.slug} | ${p.name} | region:"${p.region}"`);
  }
}