import { db } from './src/db/index.ts';
// Let's check if there's a guide entry for saeros in the characters table
const article = db.prepare('SELECT slug, title, kicker, body FROM articles WHERE slug LIKE "%saer%"').all();
console.log('Articles:', article);

// Check the characters table
const chars = db.prepare('SELECT slug, name FROM characters WHERE slug LIKE "%saer%"').all();
console.log('Characters:', chars);
