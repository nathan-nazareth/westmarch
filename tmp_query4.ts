import { db } from './src/db/index.ts';
// Check places table
const places = db.prepare('SELECT slug, name, type, books, description FROM places ORDER BY slug').all();
console.log('Places:', places.length);
places.forEach(p => console.log(p.slug + ' | ' + p.name));
