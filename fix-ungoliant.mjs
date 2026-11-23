import fs from 'fs';
let content = fs.readFileSync('src/content/roster.ts', 'utf8');

// Revert Ungoliant change - remove "Ungoliant Unlight" from Hungry's aliases
const oldText = '"Ungoliant,Ungoliant Hungry,Ungoliant Unlight,spider of the void,devourer of light"';
const newText = '"Ungoliant,Ungoliant Hungry,spider of the void,devourer of light"';

if (content.includes(oldText) && !content.includes(newText)) {
  const newContent = content.replace(oldText, newText);
  fs.writeFileSync('src/content/roster.ts', newContent);
  console.log("SUCCESS: Reverted Ungoliant alias change");
} else {
  console.log("ERROR: Could not find/replace line");
  const lines = content.split('\n').filter(l => l.includes('Ungoliant (Hungry)'));
  for (const l of lines) {
    console.log(l.substring(0, 80));
  }
}
