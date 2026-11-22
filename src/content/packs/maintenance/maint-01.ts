// ─── Maintenance pack 01 — guide entries: characters & places ─────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack is filled by the scheduled "maint-01" T3 Code pass (see
// docs/maintenance/prompt-01-guide-entries.md). Every entry here is merged
// OVER the shipped guide content, so a character or place can be deepened
// without touching the base files — but an entry here REPLACES the shipped
// one, so always copy the current text in full before you edit it.
//
// Shapes (see ../types.ts):
//   characters:  slug → [books, safe summary, ending behind the lamp]
//   places:      [slug, name, type, books, description]
//   placeDeep:   slug → the ending behind the lamp
//   placeRegions: "region heading" → [slugs filed under it]
//   placeAliases: slug → [other names the books give it]
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-01",
  title: "Guide entries: characters & places",
  scope:
    "Book-checked passes over the character and place pages: verify every claim against the corpus, keep the safe summary and the spoiler-gated ending apart, deepen thin pages, add the places that are missing.",
  characters: {
    "gwindor": ["s",
      "The Elf who escaped Angband alive, by secret tunnels the mining Elves sometimes used, and brought Túrin to Nargothrond. A small flame of endurance in the darkest chapters.",
      "He was captured at the Nirnaeth and laboured as a thrall fourteen years before escaping into Taur-nu-Fuin — where he found a raving man over a fresh grave, and that man was Túrin. He warned against the bridge and open war and was overruled. He died at Tumhalad, broken in body but free."],
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],
    "haldir": ["l",
      "The marchwarden who guides the Fellowship through Lothlórien's golden woods with his brothers Rúmil and Orophin — one of the few Elves to speak plainly with mortals.",
      "He and his brothers kept the fences of Lórien, meeting strangers rarely and enemies once. No tale tells his fate; the wardens' part in the later war is not written, and it is enough that he guided the Ring-bearer through the golden wood and spoke for its hospitality to mortals."],
    "thranduil": ["l,h",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "Son of Oropher, he rebuilt the Woodland Realm after the Last Alliance and held it through three thousand years of Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and lived on into the Fourth Age, king of a wood made green again east of Anduin."],
  }
  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
};
