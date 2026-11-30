// Comprehensive book tag audit script
// Extracts all book tags from content files and verifies against corpus

import { readFileSync, readdirSync } from "fs";
import { join } from "path";

// Load corpus
const corpusDir = ".tmp-books";
const corpusFiles = readdirSync(corpusDir).filter(f => f.endsWith(".txt"));

const corpusMap = new Map<string, string>();
for (const file of corpusFiles) {
  const content = readFileSync(join(corpusDir, file), "utf-8");
  corpusMap.set(file, content.toLowerCase());
}

// Book file classification
// Every book the Red Book may cite, and the corpus file that carries it.
// The file need not be in the corpus yet: drop it in and the tag lights up.
type BookTag = "h" | "l" | "s" | "u" | "c" | "b" | "g" | "t";

const FILE_TAGS: Record<string, BookTag[]> = {
  "hobbit.txt": ["h"],
  "silmarillion.txt": ["s"],
  "unfinished-tales.txt": ["u"],
  "children-of-hurin.txt": ["c"],
  "beren-and-luthien.txt": ["b"],
  "fall-of-gondolin.txt": ["g"],
  "tolkien-letters.txt": ["t"],
};

function classifyFile(file: string): BookTag[] {
  const named = FILE_TAGS[file.toLowerCase()];
  if (named) return named;
  if (file === "fot.txt" || file.includes("Two Towers") || file.includes("Return") || file.includes("lotr")) return ["l"];
  return [];
}

function searchCorpus(term: string): Record<BookTag, boolean> {
  const lowerTerm = term.toLowerCase();
  const results: Record<BookTag, boolean> = { h: false, l: false, s: false, u: false, c: false, b: false, g: false, t: false };
  
  for (const [file, content] of corpusMap) {
    if (content.includes(lowerTerm)) {
      const tags = classifyFile(file);
      for (const tag of tags) results[tag] = true;
    }
  }
  return results;
}

// Normalize name for searching (remove accents, etc.)
function normalizeForSearch(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove diacritics
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Get search variants for a name
function getSearchVariants(name: string): string[] {
  const normalized = normalizeForSearch(name);
  const variants = new Set<string>();
  variants.add(normalized);
  // Also try without titles
  const noTitle = normalized.replace(/^(the |lord |lady |king |queen |prince |princess |captain |master )/g, "");
  variants.add(noTitle);
  // Try first last name only for multi-word names
  const words = normalized.split(" ");
  if (words.length > 1) {
    variants.add(words[words.length - 1]); // Last word (surname)
    variants.add(words[0]); // First word
  }
  return Array.from(variants);
}

function checkNameInCorpus(name: string): Record<BookTag, boolean> {
  const variants = getSearchVariants(name);
  const combined: Record<BookTag, boolean> = { h: false, l: false, s: false, u: false, c: false, b: false, g: false, t: false };
  
  for (const variant of variants) {
    if (variant.length < 3) continue; // Skip very short terms
    const result = searchCorpus(variant);
    for (const tag of Object.keys(combined) as BookTag[]) combined[tag] = combined[tag] || result[tag];
  }
  
  return combined;
}

// Test
console.log("=== Corpus search tests ===");
console.log("Underhill:", checkNameInCorpus("Underhill"));
console.log("Baggins:", checkNameInCorpus("Baggins"));
console.log("Bilbo Baggins:", checkNameInCorpus("Bilbo Baggins"));
console.log("Frodo Baggins:", checkNameInCorpus("Frodo Baggins"));
console.log("Sauron:", checkNameInCorpus("Sauron"));
console.log("Morgoth:", checkNameInCorpus("Morgoth"));
console.log("Gandalf:", checkNameInCorpus("Gandalf"));
console.log("Galadriel:", checkNameInCorpus("Galadriel"));
console.log("Lothlórien:", checkNameInCorpus("Lothlórien"));
console.log("Minas Tirith:", checkNameInCorpus("Minas Tirith"));
console.log("Tol Sirion:", checkNameInCorpus("Tol Sirion"));
console.log("Ungoliant:", checkNameInCorpus("Ungoliant"));
console.log("Ancalagon:", checkNameInCorpus("Ancalagon"));
console.log("Gwaihir:", checkNameInCorpus("Gwaihir"));
console.log("Landroval:", checkNameInCorpus("Landroval"));
console.log("Bolg:", checkNameInCorpus("Bolg"));
console.log("Rhûn:", checkNameInCorpus("Rhûn"));
console.log("Forodwaith:", checkNameInCorpus("Forodwaith"));
console.log("Harad:", checkNameInCorpus("Harad"));
console.log("Black Gate:", checkNameInCorpus("Black Gate"));
console.log("Morannon:", checkNameInCorpus("Morannon"));
console.log("Tom Bombadil:", checkNameInCorpus("Tom Bombadil"));
console.log("Goldberry:", checkNameInCorpus("Goldberry"));
console.log("Barrow-wight:", checkNameInCorpus("Barrow-wight"));
console.log("Old Man Willow:", checkNameInCorpus("Old Man Willow"));
console.log("Treebeard:", checkNameInCorpus("Treebeard"));
console.log("Quickbeam:", checkNameInCorpus("Quickbeam"));
console.log("Skinbark:", checkNameInCorpus("Skinbark"));
console.log("Leaflock:", checkNameInCorpus("Leaflock"));
console.log("Huorn:", checkNameInCorpus("Huorn"));
console.log("Ent:", checkNameInCorpus("Ent"));
console.log("Shelob:", checkNameInCorpus("Shelob"));
console.log("Watcher in the Water:", checkNameInCorpus("Watcher in the Water"));
console.log("Carcharoth:", checkNameInCorpus("Carcharoth"));
console.log("Draugluin:", checkNameInCorpus("Draugluin"));
console.log("Huan:", checkNameInCorpus("Huan"));
console.log("Thorondor:", checkNameInCorpus("Thorondor"));
console.log("Glaurung:", checkNameInCorpus("Glaurung"));
console.log("Smaug:", checkNameInCorpus("Smaug"));
console.log("Scatha:", checkNameInCorpus("Scatha"));
console.log("Azog:", checkNameInCorpus("Azog"));
console.log("Dáin Ironfoot:", checkNameInCorpus("Dáin Ironfoot"));
console.log("Thorin Oakenshield:", checkNameInCorpus("Thorin Oakenshield"));
console.log("Thrór:", checkNameInCorpus("Thrór"));
console.log("Thráin:", checkNameInCorpus("Thráin"));
console.log("Náin:", checkNameInCorpus("Náin"));
console.log("Gimli:", checkNameInCorpus("Gimli"));
console.log("Legolas:", checkNameInCorpus("Legolas"));
console.log("Glorfindel:", checkNameInCorpus("Glorfindel"));
console.log("Ecthelion:", checkNameInCorpus("Ecthelion"));
console.log("Gothmog:", checkNameInCorpus("Gothmog"));
console.log("Durin's Bane:", checkNameInCorpus("Durin's Bane"));
console.log("Durin the Deathless:", checkNameInCorpus("Durin the Deathless"));
console.log("Fëanor:", checkNameInCorpus("Fëanor"));
console.log("Fingolfin:", checkNameInCorpus("Fingolfin"));
console.log("Finarfin:", checkNameInCorpus("Finarfin"));
console.log("Finrod Felagund:", checkNameInCorpus("Finrod Felagund"));
console.log("Maedhros:", checkNameInCorpus("Maedhros"));
console.log("Maglor:", checkNameInCorpus("Maglor"));
console.log("Celegorm:", checkNameInCorpus("Celegorm"));
console.log("Caranthir:", checkNameInCorpus("Caranthir"));
console.log("Curufin:", checkNameInCorpus("Curufin"));
console.log("Amrod:", checkNameInCorpus("Amrod"));
console.log("Amras:", checkNameInCorpus("Amras"));
console.log("Fingon:", checkNameInCorpus("Fingon"));
console.log("Turgon:", checkNameInCorpus("Turgon"));
console.log("Aredhel:", checkNameInCorpus("Aredhel"));
console.log("Idril:", checkNameInCorpus("Idril"));
console.log("Beleg:", checkNameInCorpus("Beleg"));
console.log("Mablung:", checkNameInCorpus("Mablung"));
console.log("Thingol:", checkNameInCorpus("Thingol"));
console.log("Lúthien:", checkNameInCorpus("Lúthien"));
console.log("Eöl:", checkNameInCorpus("Eöl"));
console.log("Maeglin:", checkNameInCorpus("Maeglin"));
console.log("Celebrimbor:", checkNameInCorpus("Celebrimbor"));
console.log("Gil-galad:", checkNameInCorpus("Gil-galad"));
console.log("Círdan:", checkNameInCorpus("Círdan"));
console.log("Oropher:", checkNameInCorpus("Oropher"));
console.log("Aegnor:", checkNameInCorpus("Aegnor"));
console.log("Angrod:", checkNameInCorpus("Angrod"));
console.log("Orodreth:", checkNameInCorpus("Orodreth"));
console.log("Gwindor:", checkNameInCorpus("Gwindor"));
console.log("Dior Eluchíl:", checkNameInCorpus("Dior Eluchíl"));
console.log("Olwë:", checkNameInCorpus("Olwë"));
console.log("Voronwë:", checkNameInCorpus("Voronwë"));
console.log("Eärendil:", checkNameInCorpus("Eärendil"));
console.log("Elwing:", checkNameInCorpus("Elwing"));
console.log("Elrond:", checkNameInCorpus("Elrond"));
console.log("Celeborn:", checkNameInCorpus("Celeborn"));
console.log("Thranduil:", checkNameInCorpus("Thranduil"));
console.log("Haldir:", checkNameInCorpus("Haldir"));
console.log("Elladan:", checkNameInCorpus("Elladan"));
console.log("Elrohir:", checkNameInCorpus("Elrohir"));
console.log("Arwen:", checkNameInCorpus("Arwen"));
console.log("Amroth:", checkNameInCorpus("Amroth"));
console.log("Nimrodel:", checkNameInCorpus("Nimrodel"));
console.log("Gildor Inglorion:", checkNameInCorpus("Gildor Inglorion"));
console.log("Erestor:", checkNameInCorpus("Erestor"));
console.log("Amdír:", checkNameInCorpus("Amdír"));
console.log("Beren:", checkNameInCorpus("Beren"));
console.log("Húrin:", checkNameInCorpus("Húrin"));
console.log("Túrin:", checkNameInCorpus("Túrin"));
console.log("Tuor:", checkNameInCorpus("Tuor"));
console.log("Huor:", checkNameInCorpus("Huor"));
console.log("Barahir:", checkNameInCorpus("Barahir"));
console.log("Bëor:", checkNameInCorpus("Bëor"));
console.log("Haleth:", checkNameInCorpus("Haleth"));
console.log("Morwen:", checkNameInCorpus("Morwen"));
console.log("Aerin:", checkNameInCorpus("Aerin"));
console.log("Brandir:", checkNameInCorpus("Brandir"));
console.log("Hador Lórindol:", checkNameInCorpus("Hador Lórindol"));
console.log("Galdor the Tall:", checkNameInCorpus("Galdor the Tall"));
console.log("Marach:", checkNameInCorpus("Marach"));
console.log("Bor the Faithful:", checkNameInCorpus("Bor the Faithful"));
console.log("Ulfang the Black:", checkNameInCorpus("Ulfang the Black"));
console.log("Uldor the Accursed:", checkNameInCorpus("Uldor the Accursed"));
console.log("Nienor:", checkNameInCorpus("Nienor"));
console.log("Andróg:", checkNameInCorpus("Andróg"));
console.log("Finduilas:", checkNameInCorpus("Finduilas"));
console.log("Saeros:", checkNameInCorpus("Saeros"));
console.log("Elros:", checkNameInCorpus("Elros"));
console.log("Elendil:", checkNameInCorpus("Elendil"));
console.log("Isildur:", checkNameInCorpus("Isildur"));
console.log("Anárion:", checkNameInCorpus("Anárion"));
console.log("Tar-Ancalimë:", checkNameInCorpus("Tar-Ancalimë"));
console.log("Tar-Míriel:", checkNameInCorpus("Tar-Míriel"));
console.log("Tar-Minastir:", checkNameInCorpus("Tar-Minastir"));
console.log("Tar-Atanamir:", checkNameInCorpus("Tar-Atanamir"));
console.log("Ar-Pharazôn:", checkNameInCorpus("Ar-Pharazôn"));
console.log("Tar-Aldarion:", checkNameInCorpus("Tar-Aldarion"));
console.log("Erendis:", checkNameInCorpus("Erendis"));
console.log("Herumor:", checkNameInCorpus("Herumor"));
console.log("Berúthiel:", checkNameInCorpus("Berúthiel"));
console.log("Aragorn:", checkNameInCorpus("Aragorn"));
console.log("Boromir:", checkNameInCorpus("Boromir"));
console.log("Faramir:", checkNameInCorpus("Faramir"));
console.log("Denethor II:", checkNameInCorpus("Denethor II"));
console.log("Théoden:", checkNameInCorpus("Théoden"));
console.log("Éomer:", checkNameInCorpus("Éomer"));
console.log("Éowyn:", checkNameInCorpus("Éowyn"));
console.log("Erkenbrand:", checkNameInCorpus("Erkenbrand"));
console.log("Elfhelm:", checkNameInCorpus("Elfhelm"));
console.log("Gamling:", checkNameInCorpus("Gamling"));
console.log("Háma:", checkNameInCorpus("Háma"));
console.log("Déorwine:", checkNameInCorpus("Déorwine"));
console.log("Imrahil:", checkNameInCorpus("Imrahil"));
console.log("Beregond:", checkNameInCorpus("Beregond"));
console.log("Finduilas of Dol Amroth:", checkNameInCorpus("Finduilas of Dol Amroth"));
console.log("Lothíriel:", checkNameInCorpus("Lothíriel"));
console.log("Forlong:", checkNameInCorpus("Forlong"));
console.log("Angbor:", checkNameInCorpus("Angbor"));
console.log("Damrod:", checkNameInCorpus("Damrod"));
console.log("Mablung of Ithilien:", checkNameInCorpus("Mablung of Ithilien"));
console.log("Bard the Bowman:", checkNameInCorpus("Bard the Bowman"));
console.log("Girion:", checkNameInCorpus("Girion"));
console.log("Brand:", checkNameInCorpus("Brand"));
console.log("Beorn:", checkNameInCorpus("Beorn"));
console.log("Grimbeorn:", checkNameInCorpus("Grimbeorn"));
console.log("Eorl the Young:", checkNameInCorpus("Eorl the Young"));
console.log("Fram:", checkNameInCorpus("Fram"));
console.log("Helm Hammerhand:", checkNameInCorpus("Helm Hammerhand"));
console.log("Wulf:", checkNameInCorpus("Wulf"));
console.log("Fréaláf:", checkNameInCorpus("Fréaláf"));
console.log("Castamir:", checkNameInCorpus("Castamir"));
console.log("Eldacar:", checkNameInCorpus("Eldacar"));
console.log("Eärnur:", checkNameInCorpus("Eärnur"));
console.log("Gríma:", checkNameInCorpus("Gríma"));
console.log("Barliman Butterbur:", checkNameInCorpus("Barliman Butterbur"));
console.log("Bill Ferny:", checkNameInCorpus("Bill Ferny"));
console.log("Harry Goatleaf:", checkNameInCorpus("Harry Goatleaf"));
console.log("Master of Lake-town:", checkNameInCorpus("Master of Lake-town"));
console.log("Halbarad:", checkNameInCorpus("Halbarad"));
console.log("Théodred:", checkNameInCorpus("Théodred"));
console.log("Bergil:", checkNameInCorpus("Bergil"));
console.log("Ioreth:", checkNameInCorpus("Ioreth"));
console.log("Ghân-buri-Ghân:", checkNameInCorpus("Ghân-buri-Ghân"));
console.log("Samwise Gamgee:", checkNameInCorpus("Samwise Gamgee"));
console.log("Meriadoc Brandybuck:", checkNameInCorpus("Meriadoc Brandybuck"));
console.log("Peregrin Took:", checkNameInCorpus("Peregrin Took"));
console.log("Gollum:", checkNameInCorpus("Gollum"));
console.log("Déagol:", checkNameInCorpus("Déagol"));
console.log("Bandobras Took:", checkNameInCorpus("Bandobras Took"));
console.log("Gerontius Took:", checkNameInCorpus("Gerontius Took"));
console.log("Lobelia Sackville-Baggins:", checkNameInCorpus("Lobelia Sackville-Baggins"));
console.log("Farmer Maggot:", checkNameInCorpus("Farmer Maggot"));
console.log("Hamfast Gamgee:", checkNameInCorpus("Hamfast Gamgee"));
console.log("Fatty Bolger:", checkNameInCorpus("Fatty Bolger"));
console.log("Rosie Cotton:", checkNameInCorpus("Rosie Cotton"));
console.log("Old Noakes:", checkNameInCorpus("Old Noakes"));
console.log("Will Whitfoot:", checkNameInCorpus("Will Whitfoot"));
console.log("Ted Sandyman:", checkNameInCorpus("Ted Sandyman"));
console.log("Durin the Deathless:", checkNameInCorpus("Durin the Deathless"));
console.log("Thorin Oakenshield:", checkNameInCorpus("Thorin Oakenshield"));
console.log("Balin:", checkNameInCorpus("Balin"));
console.log("Dwalin:", checkNameInCorpus("Dwalin"));
console.log("Fíli:", checkNameInCorpus("Fíli"));
console.log("Kíli:", checkNameInCorpus("Kíli"));
console.log("Dís:", checkNameInCorpus("Dís"));
console.log("Óin:", checkNameInCorpus("Óin"));
console.log("Glóin:", checkNameInCorpus("Glóin"));
console.log("Dori:", checkNameInCorpus("Dori"));
console.log("Nori:", checkNameInCorpus("Nori"));
console.log("Ori:", checkNameInCorpus("Ori"));
console.log("Bifur:", checkNameInCorpus("Bifur"));
console.log("Bofur:", checkNameInCorpus("Bofur"));
console.log("Bombur:", checkNameInCorpus("Bombur"));
console.log("Thráin I:", checkNameInCorpus("Thráin I"));
console.log("Thráin II:", checkNameInCorpus("Thráin II"));
console.log("Thrór:", checkNameInCorpus("Thrór"));
console.log("Dáin Ironfoot:", checkNameInCorpus("Dáin Ironfoot"));
console.log("Náin:", checkNameInCorpus("Náin"));
console.log("Grór:", checkNameInCorpus("Grór"));
console.log("Gimli:", checkNameInCorpus("Gimli"));
console.log("Azaghâl:", checkNameInCorpus("Azaghâl"));
console.log("Telchar:", checkNameInCorpus("Telchar"));
console.log("Mîm:", checkNameInCorpus("Mîm"));
console.log("Azog:", checkNameInCorpus("Azog"));
console.log("Bolg:", checkNameInCorpus("Bolg"));
console.log("Great Goblin:", checkNameInCorpus("Great Goblin"));
console.log("Golfimbul:", checkNameInCorpus("Golfimbul"));
console.log("Grishnákh:", checkNameInCorpus("Grishnákh"));
console.log("Uglúk:", checkNameInCorpus("Uglúk"));
console.log("Mauhúr:", checkNameInCorpus("Mauhúr"));
console.log("Shagrat:", checkNameInCorpus("Shagrat"));
console.log("Gorbag:", checkNameInCorpus("Gorbag"));
console.log("Bert:", checkNameInCorpus("Bert"));
console.log("Tom:", checkNameInCorpus("Tom"));
console.log("William Huggins:", checkNameInCorpus("William Huggins"));
console.log("Cave-troll of Moria:", checkNameInCorpus("Cave-troll of Moria"));
console.log("Olog-hai:", checkNameInCorpus("Olog-hai"));
console.log("Mountain-troll of Gorgoroth:", checkNameInCorpus("Mountain-troll of Gorgoroth"));
console.log("Glaurung:", checkNameInCorpus("Glaurung"));
console.log("Ancalagon:", checkNameInCorpus("Ancalagon"));
console.log("Smaug:", checkNameInCorpus("Smaug"));
console.log("Scatha:", checkNameInCorpus("Scatha"));
console.log("Fire-drake of Gondolin:", checkNameInCorpus("Fire-drake of Gondolin"));
console.log("Shelob:", checkNameInCorpus("Shelob"));
console.log("Watcher in the Water:", checkNameInCorpus("Watcher in the Water"));
console.log("Carcharoth:", checkNameInCorpus("Carcharoth"));
console.log("Draugluin:", checkNameInCorpus("Draugluin"));
console.log("Huan:", checkNameInCorpus("Huan"));
console.log("Gwaihir:", checkNameInCorpus("Gwaihir"));
console.log("Landroval:", checkNameInCorpus("Landroval"));
console.log("Meneldor:", checkNameInCorpus("Meneldor"));
console.log("Thorondor:", checkNameInCorpus("Thorondor"));
console.log("Great Warg:", checkNameInCorpus("Great Warg"));
console.log("Fell Beast:", checkNameInCorpus("Fell Beast"));
console.log("Roäc:", checkNameInCorpus("Roäc"));
console.log("Shadowfax:", checkNameInCorpus("Shadowfax"));
console.log("Bill the Pony:", checkNameInCorpus("Bill the Pony"));
console.log("Treebeard:", checkNameInCorpus("Treebeard"));
console.log("Quickbeam:", checkNameInCorpus("Quickbeam"));
console.log("Skinbark:", checkNameInCorpus("Skinbark"));
console.log("Leaflock:", checkNameInCorpus("Leaflock"));
console.log("Great Huorn:", checkNameInCorpus("Great Huorn"));
console.log("Old Man Willow:", checkNameInCorpus("Old Man Willow"));
console.log("Melkor:", checkNameInCorpus("Melkor"));
console.log("Manwë:", checkNameInCorpus("Manwë"));
console.log("Tulkas:", checkNameInCorpus("Tulkas"));
console.log("Oromë:", checkNameInCorpus("Oromë"));
console.log("Ulmo:", checkNameInCorpus("Ulmo"));
console.log("Aulë:", checkNameInCorpus("Aulë"));
console.log("Mandos:", checkNameInCorpus("Mandos"));
console.log("Varda:", checkNameInCorpus("Varda"));
console.log("Yavanna:", checkNameInCorpus("Yavanna"));
console.log("Nienna:", checkNameInCorpus("Nienna"));
console.log("Irmo:", checkNameInCorpus("Irmo"));
console.log("Vairë:", checkNameInCorpus("Vairë"));
console.log("Nessa:", checkNameInCorpus("Nessa"));
console.log("Vána:", checkNameInCorpus("Vána"));
console.log("Estë:", checkNameInCorpus("Estë"));
console.log("Eönwë:", checkNameInCorpus("Eönwë"));
console.log("Sauron:", checkNameInCorpus("Sauron"));
console.log("Gandalf:", checkNameInCorpus("Gandalf"));
console.log("Saruman:", checkNameInCorpus("Saruman"));
console.log("Radagast:", checkNameInCorpus("Radagast"));
console.log("Alatar:", checkNameInCorpus("Alatar"));
console.log("Pallando:", checkNameInCorpus("Pallando"));
console.log("Gothmog:", checkNameInCorpus("Gothmog"));
console.log("Durin's Bane:", checkNameInCorpus("Durin's Bane"));
console.log("Melian:", checkNameInCorpus("Melian"));
console.log("Arien:", checkNameInCorpus("Arien"));
console.log("Tilion:", checkNameInCorpus("Tilion"));
console.log("Ossë:", checkNameInCorpus("Ossë"));
console.log("Uinen:", checkNameInCorpus("Uinen"));
console.log("Ilmarë:", checkNameInCorpus("Ilmarë"));
console.log("Salmar:", checkNameInCorpus("Salmar"));
console.log("Thuringwethil:", checkNameInCorpus("Thuringwethil"));
console.log("Witch-king of Angmar:", checkNameInCorpus("Witch-king of Angmar"));
console.log("Nazgûl:", checkNameInCorpus("Nazgûl"));
console.log("Mouth of Sauron:", checkNameInCorpus("Mouth of Sauron"));
console.log("King of the Dead:", checkNameInCorpus("King of the Dead"));
console.log("Barrow-wight:", checkNameInCorpus("Barrow-wight"));
console.log("Tom Bombadil:", checkNameInCorpus("Tom Bombadil"));
console.log("Goldberry:", checkNameInCorpus("Goldberry"));