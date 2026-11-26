const fs = require('fs');
const content = fs.readFileSync('./src/content/roster.ts', 'utf-8');

// Find all character names from the roster
const names = [];
const regex = /^\s*\["([^"]+)"/gm;
let match;
while ((match = regex.exec(content)) !== null) {
  names.push(match[1]);
}

const randomEntry = names[Math.floor(Math.random() * names.length)];
console.log('Random entry:', randomEntry);
console.log('Total entries:', names.length);