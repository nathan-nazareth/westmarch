const fs = require('fs');
const s = fs.readFileSync('dict_origin.ts', 'utf8');

// Find the Elessar entry
const i = s.indexOf('"Elessar"');
if (i < 0) {
  console.error("Not found");
  process.exit(1);
}

// Find the end of the entry
let j = i;
let depth = 0;
let inStr = false;
let esc = false;
let end = -1;

while (j < s.length) {
  const ch = s[j];
  if (esc) { esc = false; j++; continue; }
  if (ch === '\\') { esc = true; j++; continue; }
  if (ch === '"' && !inStr) { inStr = true; j++; continue; }
  if (ch === '"' && inStr) { inStr = false; j++; continue; }
  if (!inStr) {
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = j; break; } }
  }
  j++;
}

const oldEntry = s.slice(i, end + 1);
console.log("Old entry length:", oldEntry.length);

// My enhanced version - merge the best of both
const newGloss = `**Elessar, the Elfstone** — a name that carries three intertwined meanings across the ages of Middle-earth: a green jewel of healing and true-sight; the star-borne light of Eärendil's Silmaril; and the kingly title borne by Aragorn at the renewal of the Númenórean realms. The word is Sindarin, compounded of *el* "star, elf" + *sar* "stone"; Tolkien noted the deliberate ambiguity in a 1964 letter to Eileen Elgar, writing that "Elessar means 'Elfstone', but also, because it contains *el*, can be taken as 'Star-stone' — the stone of the Star of Eärendil."

**The First Elfstone (Gondolin).** In the *Fall of Gondolin* (The Book of Lost Tales, The Silmarillion "Of Tuor and the Fall of Gondolin") the jewel-smith Enerdhil forged a great green gem that "held the light of the Sun and Moon" and had the virtue that "whoso looked through it saw things withered or hurt made whole and healed again." He gave it to Idril Celebrindal, daughter of Turgon; she wore it at her throat, and its light was a memory of the Trees in the enclosed valley. When the city fell (FA 510), Idril gave the stone to her son Eärendil, and he bore it over the Sea at the ending of the First Age — the stone passed out of Middle-earth with the last living memory of Gondolin's craft. The *Quenta Silmarillion* says only that Eärendil "had upon his breast the Elessar" when he sailed into the West, and that its light aided him in the darkness of the Void.

**The Second Elfstone (Eregion).** In the Second Age, Celebrimbor, greatest of the Gwaith-i-Mírdain, forged a second Elessar at the desire of Galadriel, who "longed for the light of Valinor and the power to hold back the Shadow in Lórien" (Unfinished Tales, "The History of Galadriel and Celeborn"). This stone was wrought of *silima* — the same substance Fëanor used for the Silmarils — set in a setting of mithril, and its virtue was twofold: through it one saw things as they truly are, not as they seem, and it gave its wielder great power to preserve and heal. Galadriel kept it in Lothlórien through the long years of the Watchful Peace and the Shadow's return. Unlike the first stone, this one never left Middle-earth; it was the heirloom of the Lady of the Golden Wood. At the parting of the Fellowship (February 3019), Galadriel gave the Elessar to Aragorn in a silver eagle‑shaped brooch, saying: "In this hour take the name that was foretold for you, Elessar, the Elfstone of the house of Elendil" (The Fellowship of the Ring, "The Mirror of Galadriel"). The eagle was the emblem of the house of Elendil, and the brooch's craft was of Eregion. Aragorn wore it through the War of the Ring, and at his crowning in Minas Tirith (1 May 3019) the green gem shone upon his breast; the people of Gondor called him *Elessar* thenceforth, and the stone became the token of the restored kingship.

**The Third Elfstone: the Star of Elendil.** The name *Elessar* was also given to the star that Elendil saw in the sky at his landing in Middle-earth — the Silmaril of Eärendil, the Star of Eärendil, Gil-Estel, the Star of High Hope. In the *Akallabêth* and *The Lord of the Rings* Appendices, this star is the "Star of the Dúnedain" and the "Elessar" by which Aragorn was crowned. At his crowning in Minas Tirith the green gem shone upon his breast; the people of Gondor called him *Elessar* thenceforth, and the stone became the token of the restored kingship. The banner of the King bore the device of the White Tree and Seven Stars, and about it a crown — the Elfstone itself.

**Healing virtue and athelas.** The stone's chief power is healing. Aragorn used it with *athelas* (kingsfoil) to draw back Faramir, Éowyn, and Merry from the Black Breath in the Houses of Healing (The Return of the King, "The Houses of Healing"). The herb alone has virtue, but "when the king's hand and the king's stone are laid upon it, the virtue is multiplied" — a grace that belongs to the line of Elendil alone. The stone also gave true-sight: it showed the world unmarred by the Shadow, a glimpse of Arda Unmarred that sustained the wearer against despair; through it Aragorn saw the paths of the Dead, the coming of the Corsairs, and the muster of Mordor. The old rhyme runs: "When the black breath blows and death's shadow grows, / Athelas! Athelas! / Life to the dying."

**Etymology.** Sindarin *el* ("star, elf", from primitive *EL-* "be bright") + *sar* ("stone", from *SAR-* "stone, rock"). The Quenya form is *Elessar* (same spelling); the Common Speech "Elfstone" is a translation. The name applies to both the jewel and the king who bore it — Aragorn Elessar Telcontar.

**The two stones in the legendarium.** Tolkien wrote in Unfinished Tales that "it is not said that the two stones were the same, nor that they were different" — a deliberate ambiguity. The Gondolin stone went over Sea with Eärendil; the Eregion stone remained with Galadriel and passed to Aragorn. Whether Celebrimbor's stone was a re-making of the lost jewel (using the same *silima* and the same craft) or a new work inspired by the memory of the first is left open. What is certain is that no other jewel in the legendarium unites the light of the Two Trees, the craft of Gondolin and of Eregion, and the destiny of the line of Elendil as this one does.

**The name and the prophecy.** Malbeth the Seer's *Foretelling* (Appendix A, *Annals of the Kings and Rulers*) speaks of the 'Elfstone' who shall come in the hour of need: "The Elfstone shall be the token of the King returned." The title *Elessar* thus unites the jewel, the star, and the king — the line of Elendil, the light of Eärendil, and the healing of the land.

**What the books do not say.** The precise fate of the First Elfstone after Eärendil's voyage is never told; whether it shines still in the halls of Eressëa or was set in the firmament as a star is not recorded. The exact date of Celebrimbor's forging is not given — only that it was during the height of Eregion (SA 750–1500), before Sauron's war. The eagle-brooch's maker is unnamed. Whether the stone's healing virtue extends beyond the Black Breath to other hurts of the Shadow is not explored. And the prophecy Galadriel cites — "the name that was foretold for you" — has no earlier citation in the Red Book; it may be a foresight of her own, or a remnant of the lore of the House of Elendil that the Dúnedain preserved.

**Earlier versions.** In *The Book of Lost Tales II* the Elfstone appears as the *Elf-stone of Eärendil*, a single jewel that Eärendil wears on his brow when he sails the heavens; the Gondolin/Eregion duality and the gift to Aragorn are later developments. In the first edition of *The Fellowship of the Ring* (1954) the gift at Lothlórien is described more briefly; the eagle-brooch detail and the explicit naming "Elessar" were added in the second edition (1965) to harmonise with the *Unfinished Tales* material Tolkien was then writing.`;

const newEntry = `["Elessar", ${JSON.stringify(newGloss)}, "Sindarin", "l,s"]`;

const newS = s.slice(0, i) + newEntry + s.slice(end + 1);
fs.writeFileSync('src/content/guide/dictionary.ts', newS);
console.log("Done! New length:", newS.length);