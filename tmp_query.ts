const db = new (require('bun:sqlite').Database)('db/duels.db');
const row = db.query('SELECT slug, guide_desc, guide_deep FROM articles WHERE slug="start-here"').get();
console.log('guide_desc:', row.guide_desc);
console.log('guide_deep:', row.guide_deep);