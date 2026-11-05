const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const i = s.indexOf('"Elessar",');
console.log('idx:', i);
console.log(s.slice(i, i + 500));