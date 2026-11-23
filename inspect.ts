import { db } from "./src/db/index.js";
const chars = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug IN ('beren', 'luthien', 'tuor', 'gwindor') ORDER BY name").all() as any[];
for (const c of chars) {
  console.log('=== ' + c.name + ' (' + c.slug + ') ===');
  console.log('books:', c.books);
  console.log('desc:', c.guide_desc?.substring(0, 100));
  console.log('deep:', c.guide_deep?.substring(0, 150));
  console.log('');
}
