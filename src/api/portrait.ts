// ─── Generated portrait placeholder — one implementation, every platform ────
// When a fighter has no picture in images/, this SVG is served instead:
// a species-coloured monogram card, deterministic per character.
import { kindOf } from "../domain/gender.js";

export const SVG_PALETTES: Record<string, [string, string]> = {
  Vala: ["#2c1e4a", "#7c6bd9"], Maia: ["#2f2b14", "#d9c76b"], Spirit: ["#123a35", "#6bd9b3"],
  "Half-Maia": ["#3a1e33", "#d96bab"], Elf: ["#0f3a26", "#6bd996"], "Half-elf": ["#1c3a4a", "#6bcfd9"],
  Dwarf: ["#3a2410", "#d9a06b"], Man: ["#3a2410", "#d9836b"], "Dúnedain": ["#2c2433", "#9a7bd9"],
  "Númenórean": ["#24304a", "#6b9dd9"], Hobbit: ["#38300f", "#d9c46b"], Orc: ["#26301a", "#8fb34d"],
  Uruk: ["#1f2a12", "#7a9a3d"], Troll: ["#2b2b2b", "#8a8a5a"], Olog: ["#22261a", "#6b7a3d"],
  Dragon: ["#3d1206", "#e07b3a"], Spider: ["#1c1226", "#7a5a9a"], Wolf: ["#33302c", "#a89c8a"],
  Warg: ["#2c2320", "#9a6b5a"], "Fell beast": ["#1a1420", "#6b4a7a"], Ent: ["#1e3018", "#7ab34d"],
  Huorn: ["#1a2812", "#5f8a3d"], Eagle: ["#3a2e14", "#d9b96b"], Undead: ["#16262e", "#5a9ab0"],
  "Nazgûl": ["#14141a", "#4a4a6b"], "Skin-changer": ["#3a2c1a", "#b3894a"], Mearas: ["#2e2e38", "#c9c9d9"],
  Pony: ["#3a3026", "#c9a76b"], Raven: ["#1c1c22", "#5a5a7a"], Creature: ["#12242e", "#4a8a9a"],
  "Petty-dwarf": ["#33261a", "#b3894a"], "Drúedain": ["#2c3320", "#7a9a5a"],
  Hound: ["#33261a", "#c9986b"],
};

/**
 * Escape a name for XML text.
 * The fighter's name and faction are written into the card as they stand, and
 * a name carrying "&" or "<" would otherwise make the whole SVG invalid XML —
 * which the browser refuses to draw, so the reader gets no portrait at all.
 */
const xmlEscape = (s: string): string =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * The placeholder card for a character without a picture.
 * Note the subtitle: a woman of Men reads "Woman" — kindOf does that.
 */
export function portraitSVG(c: { slug: string; name: string; species: string; faction: string }): string {
  const [dark, light] = SVG_PALETTES[c.species] ?? ["#222", "#999"];
  const hue = hashCode(c.slug) % 36 - 18; // slight per-character variation
  const initials = xmlEscape(c.name
    .split(/[\s-]+/)
    .filter((w) => !["of", "the"].includes(w.toLowerCase()))
    .map((w) => w[0]).slice(0, 2).join("").toUpperCase());
  const name = xmlEscape(c.name);
  const faction = xmlEscape(c.faction);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${dark}"/>
      <stop offset="1" stop-color="${light}" stop-opacity="0.55"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.38" r="0.5">
      <stop offset="0" stop-color="${light}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${light}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="480" fill="#0d0b08"/>
  <rect width="400" height="480" fill="url(#g)" transform="rotate(${hue} 200 240) scale(1.4)" transform-origin="200 240"/>
  <rect width="400" height="480" fill="url(#glow)"/>
  <circle cx="200" cy="210" r="105" fill="none" stroke="${light}" stroke-opacity="0.5" stroke-width="3"/>
  <text x="200" y="252" text-anchor="middle" font-family="Georgia, serif" font-size="120" fill="${light}" fill-opacity="0.9">${initials}</text>
  <text x="200" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#f0e6d2">${name}</text>
  <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${light}" fill-opacity="0.8">${kindOf(c.slug, c.species)} · ${faction}</text>
</svg>`;
}
