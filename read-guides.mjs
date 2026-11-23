import { db } from './src/db/index.js';

const chars = ['legolas', 'boromir', 'faramir'];
chars.forEach(c => {
  const row = db.query('SELECT slug, name, books, guide_desc, guide_deep FROM characters WHERE slug = ?').get(c);
  if (row) {
    console.log('=== ' + c + ': ' + row.name + ' ===');
    console.log('books: ' + row.books);
    console.log('guide_desc: ' + row.guide_desc);
    console.log('guide_deep: ' + row.guide_deep);
    console.log();
  }
});
db.close();