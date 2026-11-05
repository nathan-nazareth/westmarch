const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');

const i = s.indexOf('= [') + 2;
let depth = 1;
let inStr = false;
let esc = false;

for (let j = i; j < s.length; j++) {
  const ch = s[j];
  if (esc) { esc = false; continue; }
  if (ch === '\\') { esc = true; continue; }
  if (ch === '"' && !inStr) { inStr = true; continue; }
  if (ch === '"' && inStr) { inStr = false; continue; }
  if (!inStr) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { console.log('found at', j); break; } }
  }
  if (j > 500000) { console.log('too far'); break; }
}