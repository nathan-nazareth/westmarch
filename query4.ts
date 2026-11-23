import { db } from './src/db/index.ts';
const rows = db.query('SELECT slug, guide_desc, guide_deep, books FROM characters WHERE slug IN ("finarfin", "finduilas", "gwindor", "hador-lorindol", "haleth", "huan", "hurin", "idril", "ilmare", "maedhros", "maeglin", "maglor", "mandos", "manwe", "melian", "nienna", "nienor", "orodreth", "orome", "oropher", "pallando", "salmar", "thingol", "thorondor", "tulkas", "tuor", "turgon", "turin", "ulmo", "ungoliant-hungry", "ungoliant-unlight", "vaire", "vana", "varda", "voronwe", "yavanna") ORDER BY slug').all();
rows.forEach(r => {
  console.log("=== " + r.slug + " | books: " + r.books + " ===");
  console.log("DESC:", r.guide_desc);
  console.log("DEEP:", r.guide_deep);
  console.log("");
});
