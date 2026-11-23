import Database from "bun:sqlite";

const db = new Database("db/duels.db");
const targets = ['boromir', 'faramir', 'gollum'];

for (const slug of targets) {
  const rows = db.query('SELECT slug, books, guide_desc, guide_deep FROM characters WHERE slug = ?', [slug]).all();
  if (rows.length > 0) {
    const row = rows[0];
    console.log(slug + ':');
    console.log('  books: ' + row.books);
    console.log('  desc starts: ' + (row.guide_desc || '').split('.')[0] + '...');
    console.log('  deep keys: ' + (row.guide_deep ? Object.keys(row.guide_deep).length : 0));
  } else {
    console.log(slug + ': NOT FOUND');
  }
  console.log();
}
