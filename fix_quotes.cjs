const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');

// The issue: unescaped double quotes inside the TypeScript string literal
// Need to escape all " inside the entry gloss

// Find the Elessar entry
const searchStr = '["Elessar"';
const start = s.indexOf(searchStr);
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

const entry = s.slice(start, end + 1);
console.log('Before fix, entry has quotes at:');
for (let j = 0; j < entry.length; j++) {
  if (entry[j] === '"' && (j === 0 || entry[j-1] !== '\\')) {
    // Check if it's not the outer array quotes
    console.log('  pos', j, ':', entry.slice(Math.max(0,j-20), j+20));
  }
}

// Replace all unescaped " inside with \"
let fixed = '';
inString = false;
escape = false;
for (let j = 0; j < entry.length; j++) {
  const ch = entry[j];
  if (escape) { fixed += ch; escape = false; continue; }
  if (ch === '\\') { fixed += ch; escape = true; continue; }
  if (ch === '"') {
    if (!inString) { fixed += ch; inString = true; continue; }
    else { fixed += '\\"'; inString = false; continue; }
  }
  fixed += ch;
}

const newS = s.slice(0, start) + fixed + s.slice(end + 1);
fs.writeFileSync('src/content/guide/dictionary.ts', newS);
console.log('Fixed and saved');