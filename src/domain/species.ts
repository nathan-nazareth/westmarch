// ─── Species definitions & aging rules ─────────────────────────────────────
// Vigor curves — how a warrior's AGE (as a fraction of their species'
// full lifespan) affects their combat effectiveness:
//
//   'I' immortal — power only GROWS with age, never declines.
//                  (Elves: young ones are weak, elders are mighty.
//                   Maiar, Valar, Ents, Dragons likewise.)
//   'T' tough     — rise to a long plateau, barely decline at the end.
//                  (Dwarves: total lifespan 700, and they usually die
//                   fighting, so old age barely slows them. Also trolls,
//                   orcs, eagles, long-lived beasts.)
//   'M' mortal    — peak around 30% of life, then decline.
//                  (Men, Hobbits — Númenóreans just live far longer.)

export type Vigor = "I" | "T" | "M";

export interface SpeciesDef {
  maxAge: number;
  vigor: Vigor;
}

export const SPECIES: Record<string, SpeciesDef> = {
  "Vala":         { maxAge: 60000, vigor: "I" },
  "Maia":         { maxAge: 50000, vigor: "I" },
  "Spirit":       { maxAge: 40000, vigor: "I" },
  "Half-Maia":    { maxAge: 12000, vigor: "I" },
  "Elf":          { maxAge: 4500,  vigor: "I" },  // curve reference: First Age heroes are near-full vigour; only the green are weak
  "Half-elf":     { maxAge: 12000, vigor: "I" },
  "Undead":       { maxAge: 15000, vigor: "I" },
  "Nazgûl":       { maxAge: 15000, vigor: "I" },
  "Ent":          { maxAge: 14000, vigor: "I" },
  "Huorn":        { maxAge: 13000, vigor: "I" },
  "Dragon":       { maxAge: 3000,  vigor: "I" },
  "Hound":        { maxAge: 3000,  vigor: "I" },
  "Petty-dwarf": { maxAge: 250,  vigor: "T" },
  "Drúedain":    { maxAge: 80,   vigor: "T" },
  "Dwarf":        { maxAge: 700,   vigor: "T" },  // per the lore keeper: total 700
  "Orc":          { maxAge: 200,   vigor: "T" },
  "Uruk":         { maxAge: 200,   vigor: "T" },
  "Troll":        { maxAge: 400,   vigor: "T" },
  "Olog":         { maxAge: 450,   vigor: "T" },
  "Spider":       { maxAge: 8000,  vigor: "T" },
  "Wolf":         { maxAge: 600,   vigor: "T" },
  "Warg":         { maxAge: 400,   vigor: "T" },
  "Fell beast":   { maxAge: 500,   vigor: "T" },
  "Eagle":        { maxAge: 8000,  vigor: "T" },
  "Creature":     { maxAge: 8000,  vigor: "T" },
  // Heirlooms: swords, crowns and gems that have a page in the Red Book but
  // cannot fight. They are kept in the roster so their pages and links work,
  // and the arena leaves them out of the duellable cast.
  "Relic":        { maxAge: 8000,  vigor: "T" },
  "Raven":        { maxAge: 200,   vigor: "T" },
  "Mearas":       { maxAge: 90,    vigor: "T" },
  "Man":          { maxAge: 90,    vigor: "M" },
  "Dúnedain":     { maxAge: 220,   vigor: "M" },
  "Númenórean":   { maxAge: 500,   vigor: "T" },  // grew not weary until late — plateau like dwarves
  "Skin-changer": { maxAge: 140,   vigor: "T" },
  "Hobbit":       { maxAge: 130,   vigor: "M" },
  "Pony":         { maxAge: 30,    vigor: "M" },
};

// ─── Text helpers ───────────────────────────────────────────────────────────

export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function slugify(name: string): string {
  return normalize(name)
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
