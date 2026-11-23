#!/usr/bin/env node
// Search the book corpus for a term and report which books it appears in
// h = The Hobbit, l = The Lord of the Rings, s = The Silmarillion

import fs from 'fs';
import path from 'path';

const term = process.argv[2];
if (!term) {
  console.error('Usage: node search_books.mjs "search term"');
  process.exit(1);
}

const booksDir = '.tmp-books';
const files = {
  'h': 'hobbit.txt',
  'l': ['fot.txt', '02 - The Two Towers.txt', '03 - The Return Of The King.txt', 'lotr-appendices.txt'],
  's': 'silmarillion.txt'
};

// Actually let's search all files and categorize by filename
const allFiles = fs.readdirSync(booksDir).filter(f => f.endsWith('.txt'));
console.log(`Searching for: "${term}"\n`);

const results = { h: [], l: [], s: [] };

for (const file of allFiles) {
  const filepath = path.join(booksDir, file);
  const content = fs.readFileSync(filepath, 'utf-8');
  
  // Case-insensitive search
  const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  const matches = content.match(regex);
  
  if (matches) {
    let bookTag = 'l';
    if (file.includes('hobbit') || file.includes('Hobbit')) bookTag = 'h';
    else if (file.includes('silmarillion') || file.includes('Silmarillion')) bookTag = 's';
    
    // Show first few matches with context
    console.log(`=== ${file} (${bookTag.toUpperCase()}) - ${matches.length} matches ===`);
    const lines = content.split('\n');
    let count = 0;
    for (let i = 0; i < lines.length && count < 5; i++) {
      if (regex.test(lines[i])) {
        console.log(`  L${i+1}: ${lines[i].trim().substring(0, 150)}`);
        count++;
      }
    }
    results[bookTag].push({ file, count: matches.length });
  }
}

console.log('\n=== SUMMARY ===');
console.log(`h (Hobbit): ${results.h.length} files`);
console.log(`l (LOTR): ${results.l.length} files`);
console.log(`s (Silmarillion): ${results.s.length} files`);
console.log(`\nBook tags: ${Object.entries(results).filter(([,v]) => v.length > 0).map(([k]) => k).join(',') || 'none'}`);