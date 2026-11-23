import { makeLinker } from './src/domain/linker.js';
import * as SQLite from 'bun:sqlite';
const db = new SQLite.DatabaseSync('db/duels.db');
const chars = db.prepare('SELECT slug, name, aliases FROM characters').all();
console.log(typeof makeLinker);
console.log(chars.length);
