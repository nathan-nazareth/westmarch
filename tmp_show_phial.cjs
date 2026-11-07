const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const key = '["Phial of Galadriel, the"';
const i = s.indexOf(key);
console.log('index', i, 'fileLen', s.length);
console.log(s.slice(i, i + 2600));
