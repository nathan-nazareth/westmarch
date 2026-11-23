import fs from 'fs';
let content = fs.readFileSync('src/content/roster.ts', 'utf8');

// Remove any BOM if present
content = content.replace(/^\uFEFF/, '');

// Find and replace the Gandalf aliases line
const oldLine = '["Gandalf the Grey", "Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey", "Maia"';
const newLine = '["Gandalf the Grey", "Gandalf,Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey", "Maia"';

if (content.includes(oldLine) && !content.includes(newLine)) {
  content = content.replace(oldLine, newLine);
  fs.writeFileSync('src/content/roster.ts', content);
  console.log("Successfully applied Gandalf alias fix");
} else {
  console.log("Could not find the line to replace");
  // Show surrounding context
  const lines = content.split('\n');
  for (let i = 41; i < 46; i++) {
    console.log(`${i}: ${lines[i].substring(0, 80)}`);
  }
}
