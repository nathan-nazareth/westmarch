import fs from 'fs';
let content = fs.readFileSync('src/content/roster.ts', 'utf8');

// Remove "Gandalf" from Gandalf the White's aliases to fix the collision
// The line is: ["Gandalf", "Mithrandir,Olórin,Incanus,Gandalf the White", ...
// Change to: ["Gandalf", "Mithrandir,Olórin,Incanus,the White", ...

const oldText = '"Mithrandir,Olórin,Incanus,Gandalf the White"';
const newText = '"Mithrandir,Olórin,Incanus,the White"';

if (content.includes(oldText) && !content.includes(newText)) {
  const newContent = content.replace(oldText, newText);
  fs.writeFileSync('src/content/roster.ts', newContent);
  console.log("SUCCESS: Removed 'Gandalf' from Gandalf the White's aliases in roster.ts");
} else {
  console.log("ERROR: Could not find the line to replace");
  const lines = content.split('\n').filter(l => l.includes('Mithrandir'));
  for (const l of lines) {
    console.log(l.substring(0, 80));
  }
}
