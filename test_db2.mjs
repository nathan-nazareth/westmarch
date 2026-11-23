import * as fs from 'fs';
const db = require('bun:sqlite').open('db/duels.db');
db.query('SELECT name FROM sqlite_master WHERE type=\"table\"').all().forEach(t => console.log('Table:', t.name));
const cols = db.query('PRAGMA table_info(characters)').all();
console.log('Columns:', cols.map(c => c.name));
