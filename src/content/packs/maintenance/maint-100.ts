// ─── Maintenance pack 100 — Aegnor, Angrod, Amdir corrections ───────────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Aegnor: removed unverifiable Andreth claim (from Morgoth's Ring, not in corpus);
//   tightened safe summary and deep text to Silmarillion-attested facts only.
// Angrod: tightened deep text; added book chapter cites.
// Amdir (in elves.ts): corrected false claim that he married Idril and fathered
//   Aredhel — Silmarillion states Aredhel is Fingolfin's daughter. The maint-66
//   pack overrides Amdir with a correct LOTR-Appendix entry; this fixes the base.
//
// VERIFICATION: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-100",
  title: "Aegnor, Angrod, Amdir — corpus-verified corrections",
  scope:
    "Remove HoME-only Andreth claim from Aegnor; tighten Angrod with chapter cites; correct Amdir base entry (Aredhel is Fingolfin's daughter, not Amdir's).",

  characters: {
    // ─── Aegnor ───
    // Old safe summary: "One of Finarfin's sons, fair and brave in battle. He met his end in the Battle of Sudden Flame alongside his brother Angrod."
    // Old deep text included: "He loved the mortal woman Andreth, and would not wed her — the times were dark, an elf-lord had no certain hope to offer, and their story, told in Morgoth's Ring, is the rare tale of an Elf loving a mortal woman."
    // CORRECTION: Andreth is from Morgoth's Ring (HoME 10), not in Silmarillion/LOTR corpus. Remove entirely.
    // NEW: Silmarillion Ch. 13, 15, 18 — son of Finarfin, brother of Finrod/Orodreth/Angrod, stood with Fingon/Angrod for renewing the Siege, held Dorthonion with Angrod, slain in Dagor Bragollach.
    "aegnor": ["s",
      "Youngest son of Finarfin, brother of Finrod, Orodreth, and Angrod. He held the northern marches of Dorthonion with Angrod and urged Fingolfin to renew the Siege of Angband. Slain in the Dagor Bragollach.",
      "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he dwelt on the northern slopes of Dorthonion as vassal of Finrod, and alone among the chieftains they supported Fingolfin's plan to assault Angband (Ch. 15). In the Dagor Bragollach, Morgoth's flame broke over Ard-galen; the sons of Finarfin bore the brunt, and Angrod and Aegnor were slain (Ch. 18). No tale in the published books tells of a mortal love; the story of Andreth belongs to Morgoth's Ring, not the Silmarillion."],

    // ─── Angrod ───
    // Old text is mostly accurate but can be tightened with precise chapter cites.
    "angrod": ["s",
      "Finarfin's son, Finrod Felagund's brother. First of the Exiles to enter Doriath as Finrod's messenger; he won leave for the Noldor to dwell in Hithlum and Dorthonion. With Aegnor he held Dorthonion's northern marches and urged renewal of the Siege. Slain in the Dagor Bragollach.",
      "Angrod came to Menegroth as Finrod's messenger; he spoke truly and wisely, concealing the Kinslaying, and Thingol granted the Noldor Hithlum and Dorthonion (Ch. 13). At the Mithrim council he bitterly revealed the Alqualondë bloodshed when Caranthir insulted Finarfin's house (Ch. 13). He and Aegnor dwelt on Dorthonion's northern slopes, vassals of Finrod, and were the only chieftains besides Fingon to support Fingolfin's assault plan (Ch. 15). In the Dagor Bragollach they held the line against Morgoth's fire and were both slain (Ch. 18)."],

    // ─── Amdir (base entry in elves.ts) ───
    // Old entry falsely claimed: "Amdír of the House of Bëor was an Elf who married Idril, daughter of Fingolfin, and became the father of Aredhel."
    // CORRECTION: The Silmarillion (Ch. 13, 15) states Aredhel is the daughter of Fingolfin. No wife of Fingolfin is named; Amdir of Bëor does not appear in the Silmarillion or LOTR. The maint-66 pack overrides Amdir with a correct LOTR-Appendix entry (king of Lórien, fell at Dagorlad). This corrects the base entry to not contradict the books.
    "amdir": ["",
      "No Amdir of the House of Bëor appears in the Silmarillion or The Lord of the Rings. The published books name Aredhel as the daughter of Fingolfin (Ch. 13, 15); her mother is not named. A separate Amdír (Malgalad), king of Lórien, appears only in LOTR Appendix A as a leader at the Last Alliance."],
  },
};