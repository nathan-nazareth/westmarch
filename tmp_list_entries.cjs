const fs = require('fs');
const t = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const start = t.indexOf('BASE_DICTIONARY: [string, string, string, string][] = [');
const end = t.indexOf('\n];', start);
const body = t.slice(start, end);
const re = /\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\]/g;
let m; const out = [];
while ((m = re.exec(body))) {
  out.push({ word: m[1], glossLen: m[2].length, lang: m[3], books: m[4] });
}
console.log('count', out.length);
out.sort((a, b) => a.glossLen - b.glossLen);
for (const e of out) console.log(String(e.glossLen).padStart(7), e.word, '|', e.lang, '|', e.books);
