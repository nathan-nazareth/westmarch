import { PLACES } from "./src/content/guide/world.js";
import { db } from "./src/db/index.js";

const dbPlaces = db.prepare('SELECT slug, name FROM places ORDER BY slug').all();
const dbSlugs = new Set(dbPlaces.map((p: any) => p.slug));
const guideSlugs = new Set(PLACES.map(p => p[0]));

console.log("In DB but not in guide PLACES:");
for (const p of dbPlaces) {
  if (!guideSlugs.has(p.slug)) console.log("  " + p.slug + " | " + p.name);
}

console.log("\nIn guide PLACES but not in DB:");
for (const p of PLACES) {
  if (!dbSlugs.has(p[0])) console.log("  " + p[0] + " | " + p[1]);
}
