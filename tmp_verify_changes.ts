import Database from "bun:sqlite";
const db = new Database('db/duels.db');

// Check lond-daer region
const londDaer = db.prepare('SELECT slug, name, region FROM places WHERE slug = ?').get('lond-daer');
console.log('lond-daer:', londDaer);

// Check gilrain exists
const gilrain = db.prepare('SELECT slug, name, type, books, description, deep, region FROM places WHERE slug = ?').get('gilrain');
console.log('gilrain:', gilrain);

// Check caras-galadhon deep
const carasGaladhon = db.prepare('SELECT slug, deep FROM places WHERE slug = ?').get('caras-galadhon');
console.log('caras-galadhon deep:', carasGaladhon?.deep?.substring(0, 200));

// Check mirrormere deep
const mirrormere = db.prepare('SELECT slug, deep FROM places WHERE slug = ?').get('mirrormere');
console.log('mirrormere deep:', mirrormere?.deep?.substring(0, 200));
