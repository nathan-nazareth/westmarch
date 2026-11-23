import { ROSTER } from './src/content/roster.ts';

console.log('Total roster entries:', ROSTER.length);
ROSTER.forEach((r, i) => {
  const [name, aliases] = r;
  console.log(i, name, aliases);
});