import Database from "bun:sqlite";
const db = new Database('db/duels.db');

const londDaer = db.prepare('SELECT * FROM places WHERE slug = ?').get('lond-daer');
console.log('lond-daer in DB:', londDaer);

const gilrain = db.prepare('SELECT * FROM places WHERE slug = ?').get('gilrain');
console.log('gilrain in DB:', gilrain);

const carasGaladhon = db.prepare('SELECT * FROM places WHERE slug = ?').get('caras-galadhon');
console.log('caras-galadhon in DB:', carasGaladhon);

const mirrormere = db.prepare('SELECT * FROM places WHERE slug = ?').get('mirrormere');
console.log('mirrormere in DB:', mirrormere);
