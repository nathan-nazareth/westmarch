import fs from 'fs';
const content = fs.readFileSync('src/content/roster.ts', 'utf8');
const fixed = content.replace(
  '"Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey"',
  '"Gandalf,Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey"'
);
fs.writeFileSync('src/content/roster.ts', fixed);
console.log("Applied Gandalf alias fix");
