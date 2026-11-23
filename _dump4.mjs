import { db } from './src/db/index.js';
for (const slug of ['hama','brand']) {
  const r = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug=?").get(slug);
  console.log("=== "+r.slug+" | books="+r.books+" ===");
  console.log("DESC: "+r.guide_desc);
  console.log("DEEP: "+r.guide_deep);
  console.log();
}
