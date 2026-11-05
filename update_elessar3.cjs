const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');

// Find the exact entry by searching for the Elessar entry start
// The dictionary is an array of arrays. Each element starts with ["word", 
// We need to find the specific one for Elessar

let arrStart = s.indexOf('['); // first [
console.log("First char:", s[0]);

// Actually the file starts with "const BASE_DICTIONARY: [string, string, string, string][] = ["
const dictStart = s.indexOf('BASE_DICTIONARY');
console.log("dictStart:", dictStart);

const arrStartIdx = s.indexOf('[', dictStart);
console.log("Array starts at:", arrStartIdx);

// Now scan through the array elements
let i = arrStartIdx + 1;
let depth = 1;
let inString = false;
let escape = false;
let entries = [];
let entryStart = -1;

while (i < s.length && depth > 0) {
  const ch = s[i];
  if (escape) { escape = false; i++; continue; }
  if (ch === '\\') { escape = true; i++; continue; }
  if (ch === '"' && !inString) { inString = true; i++; continue; }
  if (ch === '"' && inString) { inString = false; i++; continue; }
  
  if (!inString) {
    if (ch === '[') {
      if (depth === 1) entryStart = i;
      depth++;
    } else if (ch === ']') {
      depth--;
      if (depth === 1 && entryStart >= 0) {
        // Found a complete entry
        const entry = s.slice(entryStart, i + 1);
        entries.push({start: entryStart, end: i, text: entry});
        entryStart = -1;
      }
    }
  }
  i++;
}

console.log("Found", entries.length, "entries");

// Find Elessar
for (const e of entries) {
  if (e.text.includes('"Elessar"')) {
    console.log("Elessar entry found at", e.start, "to", e.end);
    console.log("Length:", e.text.length);
    console.log("Preview:", e.text.slice(0, 200));
    break;
  }
}