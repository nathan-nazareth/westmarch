import fs from 'fs';
const books = fs.readFileSync('.tmp-books/lotrCombined.txt', 'utf8');
const silm = fs.readFileSync('.tmp-books/silmarillion.txt', 'utf8');
const fot = fs.readFileSync('.tmp-books/fot.txt', 'utf8');

const text = books + silm + fot;

// Look for patterns like "X slew Y" or "X defeated Y"
const patterns = [
  /(\w+)\s+slew\s+(\w+)/gi,
  /(\w+)\s+killed\s+(\w+)/gi,
  /(\w+)\s+defeated\s+(\w+)/gi,
  /(\w+)\s+overcame\s+(\w+)/gi,
  /(\w+)\s+bested\s+(\w+)/gi,
  /(\w+)\s+vanquished\s+(\w+)/gi,
];

const victories: Record<string, Set<string>> = {};
let patternExecResult: RegExpExecArray | null;
for (const pattern of patterns) {
  while ((patternExecResult = pattern.exec(text)) !== null) {
    const winner = patternExecResult[1].toLowerCase();
    const loser = patternExecResult[2].toLowerCase();
    if (!victories[winner]) victories[winner] = new Set();
    victories[winner].add(loser);
  }
}

// Also look for "X vs Y" patterns
const vsPattern = /(\w+)\s+vs\s+(\w+)/gi;
let vsMatch: RegExpExecArray | null;
while ((vsMatch = vsPattern.exec(text)) !== null) {
  const a = vsMatch[1].toLowerCase();
  const b = vsMatch[2].toLowerCase();
  if (!victories[a]) victories[a] = new Set();
  if (!victories[b]) victories[b] = new Set();
  victories[a].add(b);
  victories[b].add(a);
}

const sorted = Object.entries(victories).sort((a, b) => b[1].size - a[1].size);
for (const [name, losers] of sorted.slice(0, 50)) {
  console.log(name + ' -> ' + [...losers].join(', ') + ' (' + losers.size + ')');
}
