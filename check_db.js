const db = require('bun:sqlite');
const dbh = new db.Database('db/duels.db');
const places = dbh.prepare('SELECT slug, name, region, deep FROM places WHERE slug IN ("amon-ethir", "ard-galen", "almaren")').all();
places.forEach(p => {
  console.log('---');
  console.log('slug:', p.slug);
  console.log('name:', p.name);
  console.log('region:', p.region);
  console.log('deep length:', p.deep?.length || 0);
  console.log('deep:', p.deep?.slice(0, 200));
});
