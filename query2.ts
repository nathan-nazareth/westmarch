import { db } from './src/db/index.ts';
const rows = db.query('SELECT slug, guide_desc, guide_deep, books FROM characters WHERE slug IN ("finrod-felagund", "fingolfin", "fingon", "gil-galad", "elrond", "galadriel", "celeborn", "celebrimbor", "cirdan") ORDER BY slug').all();
rows.forEach(r => {
  console.log("=== " + r.slug + " | books: " + r.books + " ===");
  console.log("DESC:", r.guide_desc);
  console.log("DEEP:", r.guide_deep);
  console.log("");
});
