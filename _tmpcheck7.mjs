import { db } from "./src/db/index.js";

const missing = ['carach-angren', 'calenardhon'];
for (const slug of missing) {
  const p = db.query("SELECT slug, name, deep, region FROM places WHERE slug = ?").get(slug);
  console.log(`${slug}:`, p ? 'EXISTS' : 'MISSING');
}

const dbPlaces = db.query("SELECT slug FROM places").all();
const dbSlugs = new Set(dbPlaces.map(p => p.slug));
console.log('\nTotal places in DB:', dbSlugs.size);
