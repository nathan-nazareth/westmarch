import fs from 'fs';

const content = fs.readFileSync('src/content/roster.ts', 'utf8');

// Revert only the Ungoliant change, keep Gandalf
const fixed = content
  .replace(
    '["Ungoliant (Hungry)", "Ungoliant,Ungoliant Hungry,Ungoliant Unlight,spider of the void,devourer of light"',
    '["Ungoliant (Hungry)", "Ungoliant,Ungoliant Hungry,spider of the void,devourer of light"'
  );

fs.writeFileSync('src/content/roster.ts', fixed);
console.log("Fixed roster.ts - reverted Ungoliant alias, kept Gandalf alias");
