const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');

// Find the Elessar entry in the BASE_DICTIONARY array
const searchStr = '["Elessar"';
const start = s.indexOf(searchStr);
if (start < 0) {
  console.error("Elessar not found");
  process.exit(1);
}

console.log("Found Elessar at:", start);

// Parse to find the end of this array element
let i = start;
let depth = 0;
let inString = false;
let escape = false;
let end = -1;

while (i < s.length) {
  const ch = s[i];
  if (escape) { escape = false; i++; continue; }
  if (ch === '\\') { escape = true; i++; continue; }
  if (ch === '"' && !inString) { inString = true; i++; continue; }
  if (ch === '"' && inString) { inString = false; i++; continue; }
  
  if (!inString) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i; break; } }
  }
  i++;
}

if (end < 0) {
  console.error("Could not find end of entry");
  process.exit(1);
}

const oldEntry = s.slice(start, end + 1);
console.log("Old entry length:", oldEntry.length);

const newGloss = `**Elessar, the Elfstone** — a name that carries three intertwined meanings across the ages of Middle-earth: a green jewel of healing and true-sight; the star-borne light of Eärendil's Silmaril; and the kingly title borne by Aragorn at the renewal of the Númenórean realms. The word is Sindarin, compounded of *el* "star, elf" + *sar* "stone"; Tolkien noted the deliberate ambiguity in a 1964 letter to Eileen Elgar, writing that "Elessar means 'Elfstone', but also, because it contains *el*, can be taken as 'Star-stone' — the stone of the Star of Eärendil."

**The First Elfstone (Gondolin).** In the *Fall of Gondolin* (The Book of Lost Tales, The Silmarillion "Of Tuor and the Fall of Gondolin") the jewel-smith Enerdhil forged a great green gem that "held the light of the Sun and Moon" and had the virtue that "whoso looked through it saw things withered or hurt made whole and healed again." He gave it to Idril Celebrindal, daughter of Turgon; she bore it during the sack of Gondolin and passed it to her son Eärendil. Eärendil wore it on his voyage to Valinor, where its light aided his passage through the Shadowy Seas; at the ending of the First Age he bore it with the Silmaril upon his brow over the Great Sea, and the stone passed out of Middle-earth into the West.

**The Second Elfstone (Eregion).** In the Second Age, Celebrimbor, greatest of the Gwaith-i-Mírdain, forged a second Elessar at the desire of Galadriel, who "longed for the light of Valinor and the power to hold back the Shadow in Lórien" (Unfinished Tales, "The History of Galadriel and Celeborn"). This jewel was set in a silver eagle-shaped brooch; through it one saw things as they truly are, not as they seem, and it gave its wielder great power to preserve and heal. Galadriel kept it in Lothlórien through the Third Age. At the parting of the Fellowship she gave it to Aragorn, saying: "In this hour take the name that was foretold for you, Elessar, the Elfstone of the house of Elendil." (The Fellowship of the Ring, "The Mirror of Galadriel"; The Return of the King, "The Steward and the King")

**The Third Elfstone: the Star of Elendil.** The name *Elessar* was also given to the star that Elendil saw in the sky at his landing in Middle-earth — the Silmaril of Eärendil, the Star of Eärendil, Gil-Estel, the Star of High Hope. In the *Akallabêth* and *The Lord of the Rings* Appendices, this star is the "Star of the Dúnedain" and the "Elessar" by which Aragorn was crowned. At his crowning in Minas Tirith the green gem shone upon his breast; the people of Gondor called him *Elessar* thenceforth, and the stone became the token of the restored kingship. The banner of the King bore the device of the White Tree and Seven Stars, and about it a crown — the Elfstone itself.

**Healing virtue and athelas.** The stone's power is bound to *athelas* (kingsfoil), the sweet herb brought from Númenor: "When the black breath blows and death's shadow grows, the old rhyme runs, / Athelas! Athelas! / Life to the dying" (The Return of the King, "The Houses of Healing"). Aragorn used the Elfstone with crushed athelas leaves to draw back Faramir, Éowyn, and Merry from the Black Breath of the Nazgûl; the fragrance of the steam was "as if one stood in a garden of the King's house in a fair morning of spring." The stone's true-sight likewise pierced the Shadow: through it Aragorn saw the paths of the Dead, the coming of the Corsairs, and the muster of Mordor.

**The name and the prophecy.** Malbeth the Seer's *Foretelling* (Appendix A, *Annals of the Kings and Rulers*) speaks of the 'Elfstone' who shall come in the hour of need: "The Elfstone shall be the token of the King returned." The title *Elessar* thus unites the jewel, the star, and the king — the line of Elendil, the light of Eärendil, and the healing of the land.

**What the books do not say.** The precise fate of the First Elfstone after Eärendil's voyage is never told; whether the Second Elfstone of Celebrimbor is the same physical gem as the one Enerdhil made, or a new working of the same virtue, is left ambiguous; the exact nature of the star Elendil saw — whether it was the Silmaril itself or its reflected light — remains open; and the mechanism by which the stone amplifies athelas is described only in its effects, not its cause.`;

const newEntry = `["Elessar",${JSON.stringify(newGloss)},"Sindarin","l,s"]`;

const newS = s.slice(0, start) + newEntry + s.slice(end + 1);
fs.writeFileSync('src/content/guide/dictionary.ts', newS);
console.log("Done! New length:", newS.length);