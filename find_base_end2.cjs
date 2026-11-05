const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');

// Find "const BASE_DICTIONARY"
const baseStart = s.indexOf('const BASE_DICTIONARY');
console.log('BASE starts at:', baseStart);

// Find the array start [
const arrStart = s.indexOf('[', baseStart);
console.log('Array [ at:', arrStart);
console.log('Context:', s.slice(arrStart - 20, arrStart + 50));

// Now find the matching ]
let depth = 1;
let inStr = false;
let esc = false;

for (let j = arrStart + 1; j < s.length; j++) {
  const ch = s[j];
  if (esc) { esc = false; continue; }
  if (ch === '\\') { esc = true; continue; }
  if (ch === '"' && !inStr) { inStr = true; continue; }
  if (ch === '"' && inStr) { inStr = false; continue; }
  if (!inStr) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { console.log('found at', j); break; } }
  }
  if (j > 500000) { console.log('too far at', j); break; }
}