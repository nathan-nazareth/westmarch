import { execSync } from 'node:child_process';
const UNITS = ['lotr-1','lotr-2','lotr-3','lotr-4','lotr-5','lotr-6','hobbit','silmarillion-a','silmarillion-b'];
const now = Math.floor(Date.now() / 1000);
const i = Math.floor(now / 900) % 9;
console.log(`i=${i} UNIT=${UNITS[i]}`);
