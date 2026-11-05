const fs = require('fs');
const t = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const re = /\["Sting",\s*"((?:[^"\\]|\\.)*)"/s;
const m = t.match(re);
if (m) {
  console.log(m[1].slice(0, 5000));
} else {
  console.log('not found');
}