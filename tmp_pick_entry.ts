import { DICTIONARY } from "./src/content/guide/dictionary.js";

// Get list of already improved words
const improvedWords = new Set([
  "Ainur", "Ainulindalë", "Akallabêth", "Arda", "Andúril", "Anglachel",
  "Athrabeth", "Dúnedain", "Edain", "Eä", "Elda", "Elessar", "Elbereth",
  "Elf", "Elanor", "Ent", "Entwives", "Eru Ilúvatar", "Estë", "Fëanor",
  "Fingolfin", "Finnugno", "Galadriel", "Gandalf", "Gift of Men",
  "Harfoots", "Havens", "Isildur", "Kurd", "Lúthien", "Mablung",
  "Maglor", "Mathom", "Melian", "Morgoth", "Narya", "Nenya", "Nimloth",
  "Númenor", "Orodruin", "Orolo", "Palantíri", "Pearl", "Periannath",
  "Rúmil", "Ring", "Romelo", "Teleri", "Thingol", "Tolkien", "Tom",
  "Tree", "Vala", "Valkyries", "Valinor", "Valar", "Vámo", "Various",
  "Varda", "Yavanna", "ye"
].map(w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()));

// Find entries not yet improved
const unprocessed = DICTIONARY.filter(([word]) => {
  const normalized = word.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return !improvedWords.has(normalized);
});

const entry = unprocessed[Math.floor(Math.random() * unprocessed.length)]!;
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3], total: unprocessed.length }, null, 2));