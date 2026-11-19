import { PLACE_REGIONS } from "./src/content/guide/world.ts";
console.log(Object.keys(PLACE_REGIONS));
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  console.log(region + ": " + slugs.length);
}
