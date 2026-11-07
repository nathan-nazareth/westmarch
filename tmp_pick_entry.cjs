const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const re = /\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"/g;
let m; const out = [];
while ((m = re.exec(s))) out.push([m[1], m[2].length]);
out.sort((a, b) => a[1] - b[1]);
console.log(out.slice(0, 30).map(x => x[1] + '  ' + x[0]).join('\n'));
