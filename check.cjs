const db = require('bun:sqlite').open('db/duels.db');
const rows = db.query('SELECT slug, books, guide_desc, guide_deep FROM characters ORDER BY slug').all();
const targets = ['mirkwood', 'dol-guldur', 'isengard', 'mount-gram'];
const map = {};
for (const r of rows) {
  map[r.slug] = { books: r.books, desc: r.guide_desc, deep: r.guide_deep };
}
for (const t of targets) {
  const entry = map[t];
  if (entry) {
    console.log(t + ': books=' + entry.books);
    console.log('  desc starts:', entry.desc.substring(0, 100));
    console.log('  deep starts:', entry.deep.substring(0, 100));
  } else {
    console.log(t + ': NOT FOUND');
  }
}