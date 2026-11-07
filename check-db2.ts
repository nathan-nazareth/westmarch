import { db } from './src/db/index.ts';
const rows = db.query('SELECT count(*) as c FROM dictionary WHERE source = \'book\'').all();
console.log('dictionary rows:', rows[0].c);