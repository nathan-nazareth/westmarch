import { PLACES, PLACE_REGIONS } from "./src/content/guide/world.js";
import { DEEP_PLACES } from "./src/content/guide/places-deep.js";

// Check for Lebennin
const lebennin = PLACES.find(p => p[0] === 'lebenin' || p[1].toLowerCase().includes('lebenin'));
console.log('Lebennin in PLACES:', lebennin);

// Check for Anfalas
const anfalas = PLACES.find(p => p[0] === 'anfalas' || p[1].toLowerCase().includes('anfalas'));
console.log('Anfalas in PLACES:', anfalas);

// Check for Belfalas
const belfalas = PLACES.find(p => p[0] === 'belfalas' || p[1].toLowerCase().includes('belfalas'));
console.log('Belfalas in PLACES:', belfalas);

// Check for Lossarnach
const lossarnach = PLACES.find(p => p[0] === 'lossarnach' || p[1].toLowerCase().includes('lossarnach'));
console.log('Lossarnach in PLACES:', lossarnach);

// Check for Emyn Muil
const emynmuil = PLACES.find(p => p[0] === 'emyn-muil' || p[1].toLowerCase().includes('emyn muil'));
console.log('Emyn Muil in PLACES:', emynmuil);

// Check for Brown Lands
const brownlands = PLACES.find(p => p[0] === 'brown-lands' || p[1].toLowerCase().includes('brown land'));
console.log('Brown Lands in PLACES:', brownlands);

// Check for Ringlo
const ringlo = PLACES.find(p => p[0] === 'ringlo' || p[1].toLowerCase().includes('ringlo'));
console.log('Ringló in PLACES:', ringlo);

// Check for Ciril
const ciril = PLACES.find(p => p[0] === 'ciril' || p[1].toLowerCase().includes('ciril'));
console.log('Ciril in PLACES:', ciril);

// Check for Morthond
const morthond = PLACES.find(p => p[0] === 'morthond' || p[1].toLowerCase().includes('morthond'));
console.log('Morthond in PLACES:', morthond);

// Check for Erui
const erui = PLACES.find(p => p[0] === 'erui' || p[1].toLowerCase().includes('erui'));
console.log('Erui in PLACES:', erui);

// Check for Sirith
const sirith = PLACES.find(p => p[0] === 'sirith' || p[1].toLowerCase().includes('sirith'));
console.log('Sirith in PLACES:', sirith);

// Check for Celos
const celos = PLACES.find(p => p[0] === 'celos' || p[1].toLowerCase().includes('celos'));
console.log('Celos in PLACES:', celos);

// Check for Serni
const serni = PLACES.find(p => p[0] === 'serni' || p[1].toLowerCase().includes('serni'));
console.log('Serni in PLACES:', serni);

// Check for Gilrain
const gilrain = PLACES.find(p => p[0] === 'gilrain' || p[1].toLowerCase().includes('gilrain'));
console.log('Gilrain in PLACES:', gilrain);

// Check all regions
console.log('\nAll regions in PLACE_REGIONS:');
for (const [region, slugs] of Object.entries(PLACE_REGIONS)) {
  console.log(region + ': ' + slugs.length + ' places');
}
