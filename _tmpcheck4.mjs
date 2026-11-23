import { PLACE_REGIONS } from "./src/content/guide/world.ts";

console.log('=== All PLACE_REGIONS ===');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  console.log(`\n${region} (${slugs.length}):`);
  for (const s of slugs) console.log(`  ${s}`);
}
