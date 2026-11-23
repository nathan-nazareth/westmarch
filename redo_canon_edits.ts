import fs from 'fs';
let content = fs.readFileSync('src/content/canon-duels.ts', 'utf8');

// Add the three new canon duel notes before the "Old Man Willow and Tom Bombadil" section
// Find the line with "// 🌿 Old Man Willow and Tom Bombadil 🌿" and insert before it

const oldManWillowIdx = content.indexOf('  // 🌿 Old Man Willow and Tom Bombadil 🌿');
if (oldManWillowIdx >= 0) {
  const insertSection = [
    '  // 🏇 The Battle of Greenfields 🏇',
    '  "bandobras-took|golfimbul": {',
    '    note: "Bullroarer Took charged the goblin host at Greenfields, knocked Golfimbul\'s head clean off with a club, and sent it rolling down a rabbit-hole — thus, the Shire was saved and the game of golf was born (The Hobbit; The Lord of the Rings, Prologue).",',
    '    src: "h",',
    '  },',
    '  // 🐎 Shadowfax and the Pony 🐎',
    '  "shadowfax|bill-the-pony": {',
    '    note: "Shadowfax, chief of the Mearas, was the swiftest steed in Middle-earth; Bill the Pony was a faithful but ordinary beast of burden. No contest is recorded — the gulf between them is the gulf between legend and a pack animal.",',
    '    src: "l",',
    '  },',
    '  // 🧒 The Boy and the Pony 🧒',
    '  "bergil|bill-the-pony": {',
    '    note: "Bergil, a boy of Minas Tirith, and Bill the Pony, companion of the Fellowship — a comedy bout, not a duel. The books set no sword between them; the engine scores them near-even (gap 0.2).",',
    '    src: "l",',
    '  },',
  ].join('\n');
  
  // Insert before the Old Man Willow line
  content = content.slice(0, oldManWillowIdx) + insertSection + '\n\n' + content.slice(oldManWillowIdx);
  fs.writeFileSync('src/content/canon-duels.ts', content);
  console.log('Done');
} else {
  console.log('Could not find insertion point');
}
