// ─── Species lifespan & vigour rules + string normalization ─────────────────

export type Vigor = "I" | "T" | "M";

export const SPECIES: Record<string, { maxAge: number; vigor: Vigor }> = {
  Vala: { maxAge: 60000, vigor: "I" },
  Maia: { maxAge: 40000, vigor: "I" },
  Spirit: { maxAge: 40000, vigor: "I" },
  Elf: { maxAge: 4500, vigor: "I" },
  "Half-elf": { maxAge: 8000, vigor: "M" },
  "Half-Maia": { maxAge: 12000, vigor: "I" },
  Dwarf: { maxAge: 350, vigor: "T" },
  "Petty-dwarf": { maxAge: 250, vigor: "T" },
  Man: { maxAge: 90, vigor: "M" },
  "Dúnedain": { maxAge: 220, vigor: "M" },
  "Númenórean": { maxAge: 500, vigor: "T" },
  "Drúedain": { maxAge: 80, vigor: "T" },
  Hobbit: { maxAge: 100, vigor: "M" },
  Orc: { maxAge: 200, vigor: "T" },
  Uruk: { maxAge: 200, vigor: "T" },
  Troll: { maxAge: 400, vigor: "T" },
  Olog: { maxAge: 450, vigor: "T" },
  Dragon: { maxAge: 3000, vigor: "I" },
  Spider: { maxAge: 8000, vigor: "T" },
  Wolf: { maxAge: 600, vigor: "T" },
  Warg: { maxAge: 400, vigor: "T" },
  Hound: { maxAge: 3000, vigor: "I" },
  Eagle: { maxAge: 8000, vigor: "T" },
  Creature: { maxAge: 8000, vigor: "T" },
  Raven: { maxAge: 200, vigor: "T" },
  "Fell beast": { maxAge: 500, vigor: "T" },
  "Skin-changer": { maxAge: 140, vigor: "T" },
  Ent: { maxAge: 14000, vigor: "I" },
  Huorn: { maxAge: 13000, vigor: "I" },
  Mearas: { maxAge: 90, vigor: "T" },
  Pony: { maxAge: 30, vigor: "M" },
  Horse: { maxAge: 100, vigor: "M" },
  Undead: { maxAge: 15000, vigor: "I" },
  "Nazgûl": { maxAge: 12000, vigor: "I" },
  Relic: { maxAge: 8000, vigor: "T" },
};

export function normalize(s: string): string {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function slugify(s: string): string {
  return normalize(s)
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
