import { BASE_PLACE_REGIONS } from "./src/content/guide/world.js";

console.log('BASE_PLACE_REGIONS:');
for (const [region, slugs] of Object.entries(BASE_PLACE_REGIONS)) {
  console.log('\n' + region + ':');
  for (const slug of slugs) {
    console.log('  ' + slug);
  }
}
