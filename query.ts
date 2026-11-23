import { db } from './src/db/index.ts';
const rows = db.query('SELECT slug, guide_desc, guide_deep, books FROM characters ORDER BY slug').all();
rows.forEach(r => console.log(r.slug + ' | ' + r.books + ' | ' + r.guide_desc.substring(0,80) + '...'));
