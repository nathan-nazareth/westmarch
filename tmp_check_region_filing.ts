import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";

// List all places in Rohan & Gondor region
const rohanGondorSlugs = PLACE_REGIONS["Rohan & Gondor"] || [];
console.log('Rohan & Gondor places:', rohanGondorSlugs.length);

for (const slug of rohanGondorSlugs) {
  const place = PLACES.find(p => p[0] === slug);
  if (place) {
    console.log('  ' + slug + ' | ' + place[1] + ' | ' + place[2] + ' | books: ' + place[3]);
  }
}
