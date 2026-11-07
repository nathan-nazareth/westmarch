const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const re = /\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\]/g;
let m;
const targets = process.argv.slice(2);
while ((m = re.exec(s))) {
  if (targets.length === 0 || targets.includes(m[1])) {
    console.log('=== ' + m[1] + ' (' + m[2].length + ' chars) [' + m[3] + '] [' + m[4] + '] ===');
    console.log(m[2]);
    console.log();
  }
}
