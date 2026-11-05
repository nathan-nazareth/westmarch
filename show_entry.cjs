const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const word = process.argv[2];
const i = s.indexOf('"' + word + '"');
console.log(s.slice(i - 100, i + Number(process.argv[3] || 2500)));
