const db = new (require('bun:sqlite').Database)('db/duels.db');
const places = db.query('SELECT slug, name, region FROM places ORDER BY slug').all();

// Valid regions from BASE_PLACE_REGIONS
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

let noRegion = 0, invalidRegion = 0;
for (const p of places) {
  const region = p.region ? p.region.trim() : '';
  if (!region) {
    noRegion++;
    console.log('No region: ' + p.slug + ' | ' + p.name);
  } else if (!validRegions.has(region)) {
    invalidRegion++;
    console.log('Invalid region: ' + p.slug + ' | ' + p.name + ' | region: ' + region);
  }
}
console.log('Places with no region: ' + noRegion);
console.log('Places with invalid region: ' + invalidRegion);
console.log('Total places: ' + places.length);