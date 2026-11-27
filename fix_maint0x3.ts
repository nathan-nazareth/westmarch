import { readFileSync, writeFileSync } from 'fs';

const filePath = 'src/content/packs/maintenance/maint-0X.ts';
const content = readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

// Line 67 (index 66) ends with `.,` but should end with `.,\``
const line67 = lines[66];
if (line67.endsWith('.,') && !line67.endsWith('.,`')) {
  lines[66] = line67 + '`';
  console.log('Fixed line 67 - added missing backtick');
  writeFileSync(filePath, lines.join('\n'));
  console.log('Done!');
} else {
  console.log('Line 67 already ends correctly or has different issue');
  console.log('Ends with .,:', line67.endsWith('.,'));
  console.log('Ends with .,`:', line67.endsWith('.,`'));
}