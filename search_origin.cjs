const fs = require('fs');
const s = fs.readFileSync('dict_origin.ts', 'utf8');
const searchStr = '["Elessar"';
const i = s.indexOf(searchStr);
console.log('idx:', i);
if (i >= 0) console.log(s.slice(i, i + 200));