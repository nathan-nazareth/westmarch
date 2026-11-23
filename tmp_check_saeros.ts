import { db } from './src/db/index.ts';
const article = db.prepare('SELECT slug, title, kicker, body FROM articles WHERE slug = "the-long-expected-party"').get();
console.log('Article:', article?.slug, article?.title);
console.log('Kicker:', article?.kicker);
console.log('Body length:', article?.body?.length || 0);
