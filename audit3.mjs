import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import { readdirSync, readFileSync } from 'node:fs';

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
const entries = [];
let match;
while ((match = entryRegex.exec(rosterContent)) !== null) {
  entries.push({ name: match[1], aliases: match[2] });
}

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));

// Check Tom troll
const tomTroll = entries.find(e => e.name === 'Tom');
console.log('Tom troll:', tomTroll);
console.log('Tom troll keys:', portraitKeys(['Tom', tomTroll.aliases]));

// Check Tom Bombadil
const tomBombadil = entries.find(e => e.name === 'Tom Bombadil');
console.log('Tom Bombadil keys:', portraitKeys(['Tom Bombadil', tomBombadil.aliases]));

// Check what file matches "tom"
const tomFile = matchPortraitFile(files, portraitKeys(['Tom', tomTroll.aliases]));
console.log('Tom troll match:', tomFile);

const tomBombadilFile = matchPortraitFile(files, portraitKeys(['Tom Bombadil', tomBombadil.aliases]));
console.log('Tom Bombadil match:', tomBombadilFile);

// Check Finduilas
const finduilas1 = entries.find(e => e.name === 'Finduilas');
const finduilas2 = entries.find(e => e.name === 'Finduilas of Dol Amroth');
console.log('\nFinduilas (First Age) keys:', portraitKeys([finduilas1.name, finduilas1.aliases]));
console.log('Finduilas of Dol Amroth keys:', portraitKeys([finduilas2.name, finduilas2.aliases]));

console.log('Finduilas (First Age) match:', matchPortraitFile(files, portraitKeys([finduilas1.name, finduilas1.aliases])));
console.log('Finduilas of Dol Amroth match:', matchPortraitFile(files, portraitKeys([finduilas2.name, finduilas2.aliases])));

// Check Mablung
const mablung1 = entries.find(e => e.name === 'Mablung');
const mablung2 = entries.find(e => e.name === 'Mablung of Ithilien');
console.log('\nMablung (First Age) keys:', portraitKeys([mablung1.name, mablung1.aliases]));
console.log('Mablung of Ithilien keys:', portraitKeys([mablung2.name, mablung2.aliases]));

console.log('Mablung (First Age) match:', matchPortraitFile(files, portraitKeys([mablung1.name, mablung1.aliases])));
console.log('Mablung of Ithilien match:', matchPortraitFile(files, portraitKeys([mablung2.name, mablung2.aliases])));

// Check Gandalf the Grey
const gandalfGrey = entries.find(e => e.name === 'Gandalf the Grey');
console.log('\nGandalf the Grey keys:', portraitKeys([gandalfGrey.name, gandalfGrey.aliases]));
console.log('Gandalf the Grey match:', matchPortraitFile(files, portraitKeys([gandalfGrey.name, gandalfGrey.aliases])));

// Check Fram
const fram = entries.find(e => e.name === 'Fram');
console.log('\nFram keys:', portraitKeys([fram.name, fram.aliases]));

// Check Fréaláf
const frealaf = entries.find(e => e.name === 'Fréaláf');
console.log('\nFréaláf keys:', portraitKeys([frealaf.name, frealaf.aliases]));

// Check Eldacar
const eldar = entries.find(e => e.name === 'Eldacar');
console.log('\nEldacar keys:', portraitKeys([eldar.name, eldar.aliases]));

