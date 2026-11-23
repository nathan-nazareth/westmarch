import { db } from './src/db/index.js';
const slugs = ['brand','hama','gamling','horn-of-the-mark'];
for (const slug of slugs) {
  const r = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug=?").get(slug);
  console.log("===== "+r.slug+" | books="+r.books+" =====");
  console.log("NAME: "+r.name);
  console.log("DESC: "+r.guide_desc);
  console.log("DEEP: "+r.guide_deep);
  console.log();
}
