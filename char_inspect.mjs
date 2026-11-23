import Database from "bun:sqlite";

const db = new Database("db/duels.db");
const rows = db.query('SELECT slug, books, guide_desc, guide_deep FROM characters WHERE guide_desc IS NOT NULL AND slug IN ("boromir", "faramir", "gollum", "azog") ORDER BY slug').all();
rows.forEach(r => {
  console.log(r.slug + ':');
  console.log('  books: ' + r.books);
  console.log('  desc: ' + r.guide_desc?.split('.')[0] + '...');
  console.log('  deep keys: ' + (r.guide_deep ? Object.keys(r.guide_deep).length : 0));
  if (r.guide_deep) {
    let i = 0;
    for (const [k, v] of Object.entries(r.guide_deep)) {
      console.log('    deep[' + k + ']: ' + (v?.slice(0,50) || '') + '...');
      i++;
      if (i >= 3) break;
    }
  }
  console.log();
});
