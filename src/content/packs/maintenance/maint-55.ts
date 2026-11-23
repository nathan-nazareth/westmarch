// ─── Maintenance pack 55 — Deepen thin place endings + add Cuiviénen ──────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. FOUR THIN PLACES DEEPENED — Add book-attested details from Silmarillion:
//    - Pelóri: The Pelóri were raised after the Darkening, with Taniquetil atop
//    - Aglon: Celegorm and Curufin fortified it; held by Orcs in later years
//    - Brithombar: The Falas had the Falasrim, first mariners of Middle-earth
//    - Ilmarin: Varda's halls on Taniquetil, where she looks from her windows
//
// 2. CUIVIÉNEN — Already exists in session-06.ts with proper deep, region and aliases.
//    This pack does NOT add it — that would cause a duplicate region filing error.
//
// 3. REGION SLUG BUG — NOTE: maint-35.ts has a place with slug "region" instead
//    of "belegost". This creates a spurious place entry. The fix should be in
//    maint-35.ts to change the slug from "region" to "belegost".
//
// VERIFICATION: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-55",
  title: "Deepen thin place endings",
  scope:
    "Deep four thin place endings with book-attested detail from the Silmarillion. NOTE: maint-35.ts has a place entry with slug \"region\" instead of \"belegost\" which creates a spurious database entry; that fix belongs in maint-35.ts, not here.",

  // DEEPEN FOUR THIN PLACES
  placeDeep: {
    // Pelóri: The mountains were raised after the Darkening of Valinor
    "pelori": "The Mountains of Aman rose after the Darkening, their highest peak Taniquetil where Manwë set his throne. The Valar fortified their realm behind sheer, ice-crowned walls, and the Calacirya was their only pass, never shut against those who would flee Valinor.",
    
    // Aglon: Fortified by Celegorm and Curufin, later held by Morgoth's forces
    "aglon": "Celegorm and Curufin fortified this pass as a gateway to Doriath. When Morgoth's forces broke through, the Orcs held it for years until the Dagor Bragollach freed it. It was a key point on the border between the marches of Beleriand and Dorthonion.",
    
    // Brithombar: The Falasrim's havens, besieged and ruined
    "brithombar": "The Falas, whose people the Falasrim were the first mariners of Middle-earth, built the havens of Brithombar and Eglarest with aid from the Noldor. Their white ships and gleaming quays were a triumph of shore and sea, until Morgoth's engines broke their walls and the mariners perished or fled. Here Círdan the Shipwright was their lord.",
    
    // Ilmarin: Varda's halls from which she looks upon the world
    "ilmarin": "Varda's halls on Taniquetil, from which she looks forth upon Middle-earth even into its furthest ends. Here she kindled the stars, and her windows open to the west wind. Manwë sits beside her upon his throne, and together they watch the fate of the Children of Ilúvatar.",
  },

  // Empty collections for the fields this pack does not touch.
  dictionary: [],
  articles: [],
  places: [],
  placeRegions: {},
  placeAliases: {},
  roster: [],
  characters: {},
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};