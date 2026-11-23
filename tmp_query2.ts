import { db } from './src/db/index.ts';
const articles = db.prepare('SELECT slug, title, kicker, body FROM articles WHERE body IS NOT NULL AND body != "" ORDER BY slug').all();
articles.forEach(a => console.log(a.slug));
