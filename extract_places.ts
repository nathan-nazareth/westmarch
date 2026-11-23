import { PLACES } from "./src/content/guide/world.ts";
import { PACK_PLACES } from "./src/content/packs/index.js";

const allPlaces = [...PLACES, ...PACK_PLACES];
const bySlug = new Map();
for (const p of allPlaces) bySlug.set(p[0], p);

console.log("Total places:", bySlug.size);
for (const [slug, [name, type, books, desc]] of bySlug) {
  console.log(`${slug}: ${books}`);
}
