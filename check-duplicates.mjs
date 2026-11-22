import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import { readdirSync } from 'fs';

const files = readdirSync('./images');

const pairs = [
  { name: 'Finduilas', slug: 'finduilas', aliases: '' },
  { name: 'Finduilas of Dol Amroth', slug: 'finduilas-of-dol-amroth', aliases: "Denethor's wife" },
  { name: 'Gandalf', slug: 'gandalf', aliases: 'Mithrandir,Olórin,Incanus,Gandalf the White' },
  { name: 'Gandalf the Grey', slug: 'gandalf-the-grey', aliases: 'Greyhame,Grey Pilgrim,Grey Gandalf,Olórin in Grey' },
  { name: 'Ungoliant (Unlight)', slug: 'ungoliant-unlight', aliases: 'Ungoliant the Unlight,Ungoliant Unlight,spider of the void unlight,weaver of shadows' },
  { name: 'Ungoliant (Hungry)', slug: 'ungoliant-hungry', aliases: 'Ungoliant,Ungoliant Hungry,spider of the void,devourer of light' },
  { name: 'Melkor (Prime)', slug: 'melkor-prime', aliases: 'Melkor,Morgoth Prime,Prime,Bauglir,the Enemy' },
  { name: 'Morgoth (Diminished)', slug: 'morgoth-diminished', aliases: 'Morgoth,Bauglir,the Enemy,Melkor diminished' },
];

for (const p of pairs) {
  const keys = portraitKeys({ slug: p.slug, name: p.name, aliasesNorm: p.aliases });
  const match = matchPortraitFile(files, keys);
  console.log(p.name, '->', match, '| keys:', Array.from(keys).slice(0, 5));
}