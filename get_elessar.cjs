const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const searchStr = '["Elessar"';
const start = s.indexOf(searchStr);

// Now find the end of this array element
let i = start;
let depth = 0;
let inString = false;
let escape = false;
let end = -1;

while (i < s.length) {
  const ch = s[i];
  if (escape) { escape = false; i++; continue; }
  if (ch === '\\') { escape = true; i++; continue; }
  if (ch === '"' && !inString) { inString = true; i++; continue; }
  if (ch === '"' && inString) { inString = false; i++; continue; }
  
  if (!inString) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i; break; } }
  }
  i++;
}

console.log('start:', start, 'end:', end);
const entry = s.slice(start, end + 1);
console.log('Entry length:', entry.length);
console.log('Entry:', entry);