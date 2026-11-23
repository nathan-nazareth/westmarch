import { db } from './src/db/index.js';
const slugs = ['brand','horn-of-the-mark','great-huorn','scatha','gwaihir','landroval','meneldor','girion','gamling','hama','erding'];
for (const slug of slugs) {
  const r = db.query("SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug=?").get(slug);
  if (!r) { console.log(slug+" NOT FOUND"); continue; }
  console.log("=== "+r.slug+" | books="+r.books+" ===");
  console.log("DESC: "+r.guide_desc);
  console.log("DEEP: "+(r.guide_deep||"").slice(0,300));
  console.log();
}
