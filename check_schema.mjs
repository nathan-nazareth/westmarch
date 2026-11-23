import Database from 'bun:sqlite';
const db = new Database('db/duels.db');
const schema = db.prepare("PRAGMA table_info(characters)").all();
console.log(JSON.stringify(schema, null, 2));
