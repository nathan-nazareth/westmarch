const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const re = /\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\]/g;
let m; const arr = [];
while ((m = re.exec(s))) arr.push({ w: m[1], len: m[2].length, o: m[3], b: m[4] });
console.log('total', arr.length);
arr.sort((a, b) => a.len - b.len);
for (const a of arr.slice(0, 45)) console.log(a.len, '|', a.w, '|', a.o, '|', a.b);
