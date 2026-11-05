const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const searchStr = '["Elessar"';
const i = s.indexOf(searchStr);
console.log('idx:', i);
console.log('ctx:', s.slice(i - 100, i + 300));