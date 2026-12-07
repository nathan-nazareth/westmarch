import { db } from './src/db/index.ts';
const rows = db.query('SELECT slug, guide_desc, guide_deep, guide_books FROM characters WHERE guide_desc IS NOT NULL ORDER BY slug LIMIT 50').all();
console.log(JSON.stringify(rows, null, 2));
