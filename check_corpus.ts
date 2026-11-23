import fs from 'fs';
const books = fs.readFileSync('.tmp-books/lotrCombined.txt', 'utf8');
const silm = fs.readFileSync('.tmp-books/silmarillion.txt', 'utf8');
const fot = fs.readFileSync('.tmp-books/fot.txt', 'utf8');

// Simple check for fighter name mentions
const fighterNames = [
  'gandalf', 'sauron', 'morgoth', 'melkor', 'gimli', 'legolas', 
  'aragorn', 'boromir', 'éowyn', 'eowyn', 'witch-king', 'witch-king-of-angmar',
  'bilbo', 'gollum', 'sam', 'shelob', 'tom', 'bombadil',
  'frodo', 'fëanor', 'finwë', 'feanor', 'fingolfin', 'fingon',
  'glaurung', 'smaug', 'bard', 'beorn', 'azog', 'dain',
  'éomer', 'eomer', 'húrin', 'hurin', 'túrin', 'turin',
  'glorfindel', 'galadriel', 'celerborn', 'celborn',
  'balrog', 'dragon', 'troll', 'wight'
];

// Find mentions of fighter pairings
const lines = books.split('\n').concat(silm.split('\n')).concat(fot.split('\n'));
const mentions: Record<string, number> = {};
for (const line of lines) {
  for (const name of fighterNames) {
    if (line.toLowerCase().includes(name)) {
      mentions[name] = (mentions[name] || 0) + 1;
    }
  }
}

// Sort by count
const sorted = Object.entries(mentions).sort((a, b) => b[1] - a[1]);
for (const [name, count] of sorted.slice(0, 40)) {
  console.log(name + ':', count);
}
