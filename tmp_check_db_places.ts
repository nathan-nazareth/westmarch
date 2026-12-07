import Database from "bun:sqlite";
const database = new Database("db/duels.db");

const places = database.query("SELECT slug, name, deep, region FROM places ORDER BY slug").all() as { slug: string; name: string; deep: string; region: string }[];

console.log("Total places in DB:", places.length);
console.log("");
console.log("=== Places with missing or thin deep (< 40 chars) ===");
const thin = places.filter(p => !p.deep || p.deep.length < 40);
console.log(`Found ${thin.length} thin or missing deep places:`);
thin.forEach(p => console.log(`  ${p.slug} | ${p.name} | deep length: ${p.deep ? p.deep.length : 0} | region: ${p.region}`));

console.log("");
console.log("=== Places with missing or invalid region ===");
const validRegions = new Set([
  "Valinor & the Blessed Realm",
  "Beleriand — the Drowned West",
  "Númenor (Westernesse)",
  "Harad, Khand & Rhûn",
  "The Shire & Eriador",
  "The Misty Mountains & the North",
  "Rohan & Gondor",
  "Mordor"
]);
const badRegions = places.filter(p => !p.region || !validRegions.has(p.region));
console.log(`Found ${badRegions.length} places with bad/missing region:`);
badRegions.forEach(p => console.log(`  ${p.slug} | ${p.name} | region: ${p.region || "NULL"}`));

// Also check places that are in PLACE_REGIONS but not in BASE_DEEP_PLACES
console.log("");
console.log("=== Places in PLACE_REGIONS but missing from DEEP_PLACES ===");