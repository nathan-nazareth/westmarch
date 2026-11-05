const { Database } = require('bun:sqlite');
const d = new Database('db/duels.db');
const r = d.query('SELECT word, gloss, origin, books FROM dictionary WHERE word = "Elessar"').get();
console.log('word:', r.word);
console.log('origin:', r.origin);
console.log('books:', r.books);
console.log('gloss length:', r.gloss.length);
console.log('gloss preview:', r.gloss.slice(0, 300));