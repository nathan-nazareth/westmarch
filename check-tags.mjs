import Database from "bun:sqlite";
const db = new Database("db/duels.db");

// Characters with "h" books tag that we want to check
const charsToCheck = ["bert", "bofur", "nori", "william-huggins", "arkestone"];

for (const slug of charsToCheck) {
  const row = db.query(`SELECT slug, guide_desc, guide_deep, books FROM characters WHERE slug = '${slug}'`).all()[0];
  if (!row) { console.log(slug + ': NOT IN DB'); continue; }
  const deepLower = row.guide_deep.toLowerCase();
  console.log(slug + ':');
  console.log('  books: ' + row.books);
  console.log('  deep has Gandalf: ' + deepLower.includes("gandalf") + ', has Thor: ' + deepLower.includes("thor") + ', has Bilbo: ' + deepLower.includes("bilbo") + ', has Frodo: ' + deepLower.includes("frodo"));
  let idx = deepLower.indexOf("gandalf");
  if (idx >= 0) {
    console.log('  snippet around gandalf: ' + row.guide_deep.substring(idx, idx + 120));
  }
  idx = deepLower.indexOf("bilbo");
  if (idx >= 0) {
    console.log('  snippet around bilbo: ' + row.guide_deep.substring(idx, idx + 120));
  }
  idx = deepLower.indexOf("troll");
  if (idx >= 0) {
    console.log('  snippet around troll: ' + row.guide_deep.substring(idx, idx + 120));
  }
  console.log();
}