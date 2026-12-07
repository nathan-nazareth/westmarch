import { PLACES } from "./src/content/guide/world.js";

// Get all place slugs from source
const sourceSlugs = new Set(PLACES.map(p => p[0]));
console.log('Source place slugs:', sourceSlugs.size);

// Check .tmp-books for place mentions
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const booksDir = "./.tmp-books";
const files = readdirSync(booksDir);
console.log('\nBook files:', files);

let allText = "";
for (const file of files) {
  const text = readFileSync(join(booksDir, file), "utf-8");
  allText += text + "\n";
}

console.log('\nTotal corpus length:', allText.length);

// Look for potential place names (capitalized words that might be places)
// This is a rough check - we'll look for some known missing places
const knownMissingCandidates = [
  "Amon Hen", "Amon Sul", "Weathertop", "Tol Brandir", "Cair Andros",
  "Cormallen", "Henneth Annun", "Morannon", "Cirith Ungol", "Minas Ithil",
  "Osgiliath", "Ithilien", "Lebennin", "Lossarnach", "Anfalas", "Belfalas",
  "Dol Amroth", "Edhellond", "Lindon", "Harlond", "Forlond", "Mithlond",
  "Annuminas", "Fornost", "Bree", "Archet", "Combe", "Staddle",
  "Rivendell", "Imladris", "Lothlorien", "Caras Galadhon", "Cerin Amroth",
  "Fangorn", "Isengard", "Orthanc", "Helm's Deep", "Hornburg", "Edoras",
  "Meduseld", "Dunharrow", "Harrowdale", "Paths of the Dead", "Dwimorberg",
  "Minas Tirith", "Minas Anor", "Minas Morgul", "Minas Ithil", "Osgiliath",
  "Pelennor", "Cair Andros", "Anduin", "Entwash", "Snowbourn", "Isen",
  "Adorn", "Mering Stream", "Fords of Isen", "Gap of Rohan",
  "Moria", "Khazad-dum", "Caradhras", "Celebdil", "Fanuidhol", "Redhorn Gate",
  "Dimrill Dale", "Mirrormere", "Durin's Tower", "Zirakzigil",
  "Mirkwood", "Eryn Lasgalen", "Dol Guldur", "Thranduil's Halls",
  "Lonely Mountain", "Erebor", "Dale", "Esgaroth", "Lake-town",
  "Iron Hills", "Grey Mountains", "Mount Gundabad", "Angmar",
  "Mordor", "Barad-dur", "Mount Doom", "Orodruin", "Gorgoroth", "Nurn",
  "Udun", "Mouth of Sauron", "Black Gate", "Morannon",
  "Dead Marshes", "Dagorlad", "Emyn Muil", "Brown Lands",
  "Shire", "Hobbiton", "Bywater", "Buckland", "Bree-land",
  "Old Forest", "Barrow-downs", "Tom Bombadil", "Goldberry",
  "Weathertop", "Amon Sul", "Rivendell", "Last Homely House",
  "Valinor", "Tirion", "Alqualonde", "Formenos", "Helcaraxe",
  "Angband", "Thangorodrim", "Beleriand", "Doriath", "Menegroth",
  "Nargothrond", "Gondolin", "Hithlum", "Dor-lomin", "Dorthonion",
  "Anfauglith", "Nan Elmoth", "Tol-in-Gaurhoth", "Amon Rudh",
  "Brethil", "Havens of Sirion", "Blue Mountains", "Ered Luin",
  "Nogrod", "Belegost", "Númenor", "Andor", "Armenelos", "Meneltarma",
  "Valinor", "Taniquetil", "Valmar", "Avathar", "Eldamar",
  "Beleriand", "Ossiriand", "Thargelion", "East Beleriand",
  "Dor-lomin", "Hithlum", "Mithrim", "Dorthonion", "Taur-nu-Fuin",
  "Nan Elmoth", "Nan Elmoth", "Himring", "Aglon", "Maedhros",
  "Maglor's Gap", "Himlad", "Amon Ereb", "Ramdal", "Gelion",
  "Sirion", "Narog", "Teiglin", "Esgalduin", "Aros", "Mindeb",
  "Taure-lin", "Falas", "Balar", "Nevrast", "Hithlum", "Mithrim",
  "Pools of Ivrin", "Eithel Sirion", "Ered Wethrin", "Echoriath",
  "Tumladen", "Gondolin", "Cirith Thoronath", "Way of Escape",
  "Havens of Sirion", "Balar", "Mouths of Sirion", "Isle of Balar",
  "Tol Galen", "Adurant", "Lindon", "Gulf of Lhun", "Grey Havens",
  "Eriador", "Rhudaur", "Cardolan", "Arthedain", "Angmar",
  "Fornost", "Annuminas", "Amon Sul", "Weathertop", "Bree",
  "Buckland", "Old Forest", "Barrow-downs", "Tom Bombadil",
  "Rivendell", "Imladris", "Last Homely House", "Misty Mountains",
  "High Pass", "Redhorn Pass", "Caradhras", "Celebdil", "Fanuidhol",
  "Khazad-dum", "Moria", "Dimrill Dale", "Mirrormere", "Durin's Tower",
  "Lothlorien", "Caras Galadhon", "Cerin Amroth", "Nimrodel",
  "Silverlode", "Anduin", "Argonath", "Amon Hen", "Amon Lhaw",
  "Tol Brandir", "Rauros", "Falls of Rauros", "Emyn Muil",
  "Dead Marshes", "Dagorlad", "Black Gate", "Morannon",
  "Mordor", "Gorgoroth", "Nurn", "Udun", "Barad-dur", "Mount Doom",
  "Orodruin", "Cirith Ungol", "Shelob's Lair", "Tower of Cirith Ungol",
  "Ithilien", "Henneth Annun", "Minas Morgul", "Minas Ithil",
  "Minas Tirith", "Minas Anor", "Osgiliath", "Pelennor Fields",
  "Cair Andros", "Anduin", "Lebennin", "Lossarnach", "Anfalas",
  "Belfalas", "Dol Amroth", "Edhellond", "Lindon", "Grey Havens",
  "Mithlond", "Harlond", "Forlond", "Gulf of Lhun",
  "Erebor", "Lonely Mountain", "Dale", "Esgaroth", "Lake-town",
  "Iron Hills", "Grey Mountains", "Mount Gundabad", "Angmar",
  "Mirkwood", "Eryn Lasgalen", "Dol Guldur", "Thranduil's Halls",
  "Woodland Realm", "Beorn's House", "Carrock", "High Pass",
  "Goblin-town", "Eagles' Eyrie", "Anduin", "Old Forest Road",
  "Rohan", "Edoras", "Meduseld", "Helm's Deep", "Hornburg",
  "Dunharrow", "Harrowdale", "Paths of the Dead", "Dwimorberg",
  "Isengard", "Orthanc", "Fangorn", "Entwash", "Wellinghall",
  "Treebeard", "Quickbeam", "Skinbark", "Leaflock",
  "Gondor", "Minas Tirith", "Minas Anor", "Osgiliath", "Ithilien",
  "Minas Morgul", "Minas Ithil", "Cirith Ungol", "Mordor",
  "Barad-dur", "Mount Doom", "Orodruin", "Gorgoroth", "Nurn",
  "Black Gate", "Morannon", "Dead Marshes", "Dagorlad",
  "Harad", "Far Harad", "Khand", "Rhun", "Variags", "Wainriders",
  "Umbar", "Corsairs", "Belfalas", "Andrast", "Anfalas",
  "Forochel", "Icebay of Forochel", "Lossoth", "Snowmen",
  "Forodwaith", "Northern Waste", "Utumno", "Angband",
  "Thangorodrim", "Valinor", "Tirion", "Alqualonde", "Formenos",
  "Helcaraxe", "Aman", "Taniquetil", "Valmar", "Eldamar",
  "Avathar", "Ered Luin", "Blue Mountains", "Nogrod", "Belegost",
  "Númenor", "Andor", "Armenelos", "Meneltarma", "Romenna",
  "Romenna", "Andunie", "Nindamos", "Eldalonde", "Hyarmen",
  "Mittalmar", "Emerie", "Nisimaldar", "Hyarnustar",
  "Númenor", "Numenor", "Westernesse", "Andor", "Elenna"
];

// Check which candidates are NOT in source
console.log('\n=== Potential missing places from corpus (not in source) ===');
for (const candidate of knownMissingCandidates) {
  // Try to find a slug version
  const slug = candidate.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!sourceSlugs.has(slug)) {
    // Check if it appears in corpus
    const regex = new RegExp(candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    if (regex.test(allText)) {
      console.log(candidate + ' -> slug: ' + slug);
    }
  }
}
