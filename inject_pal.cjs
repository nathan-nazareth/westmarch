const fs = require('fs');
const path = require('path');

const dictPath = path.join(__dirname, 'src', 'content', 'guide', 'dictionary.ts');
let content = fs.readFileSync(dictPath, 'utf8');

const WORD = 'palant' + String.fromCharCode(0x00ed) + 'r';
const needle = '["' + WORD + '",';

const start = content.indexOf(needle);
if (start === -1) { console.error('entry not found'); process.exit(1); }

// Locate the tuple end (the closing '],')
let j = start;
let inStr = false, esc = false;
for (; j < content.length; j++) {
  const c = content[j];
  if (esc) { esc = false; continue; }
  if (c === '\\') { if (inStr) esc = true; continue; }
  if (c === '"') { inStr = !inStr; continue; }
  if (c === ']' && !inStr) break;
}
const oldTuple = content.slice(start, j + 1);

// Keep the original origin and books tags from the old entry.
const tail = oldTuple.slice(-40);
const tags = tail.match(/"([A-Za-z\-]+)",\s*"([^"]+)"\]\s*$/);
const origin = tags ? tags[1] : 'Quenya';
const books = tags ? tags[2] : 'l,s';
console.log('origin:', origin, '| books:', books);

function escapeForTS(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n');
}

const entryText = fs.readFileSync(path.join(__dirname, 'palantir_entry.txt'), 'utf8');
const newTuple = '  ["' + WORD + '", "' + escapeForTS(entryText) + '", "' + origin + '", "' + books + '"]';

const out = content.slice(0, start) + newTuple + content.slice(j + 1);
fs.writeFileSync(dictPath, out, 'utf8');
console.log('Injected palantír successfully.');