const fs = require('fs');
const content = fs.readFileSync('/home/obi-wan-kenobi/.t3/worktrees/westmarch/t3-a819fe77-bb2ff5a882c83fe9/src/content/roster.ts', 'utf8');
const oldText = `["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down."],`;
const newText = `["Ecthelion", "of the Fountain", "Elf", "Gondolin", 84, 85, 92, 86, 82, 3200, "Fought Gothmog in the fountain; both went down. One of Turgon's two captains alongside Glorfindel, guarding the flanks at the Fall of Gondolin (S)."],`;
const newContent = content.replace(oldText, newText);
fs.writeFileSync('/home/obi-wan-kenobi/.t3/worktrees/westmarch/t3-a819fe77-bb2ff5a882c83fe9/src/content/roster.ts', newContent);
console.log('Done');