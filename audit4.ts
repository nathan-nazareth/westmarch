import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";
const slugs = new Set(PLACES.map(p=>p[0]));
console.log("--- region entries with no place row ---");
for (const [r, list] of Object.entries(PLACE_REGIONS)) for (const s of list) if (!slugs.has(s)) console.log(r, "->", s);
console.log("--- duplicate slugs within a region list ---");
for (const [r, list] of Object.entries(PLACE_REGIONS)) {
  const seen = new Set<string>();
  for (const s of list) { if (seen.has(s)) console.log(r, "dup", s); seen.add(s); }
}
