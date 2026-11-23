import { Database } from "bun:sqlite";
const db = new Database("db/duels.db");
const chars = db.prepare('SELECT slug, name FROM characters WHERE slug LIKE "%saer%"').all();
console.log('Characters:', chars);
