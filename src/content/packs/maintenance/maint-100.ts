// ─── Maintenance pack 100 — Aegnor, Angrod + four guide fixes — corpus-verified ──────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Aegnor: removed unverifiable Andreth claim (from Morgoth's Ring, not in corpus);
//   tightened safe summary and deep text to Silmarillion-attested facts only.
// Angrod: tightened deep text; added book chapter cites.
// denethor-ii: DESC "Houses of the Dead" → "houses of the dead" (lowercase, per book).
// mablung-of-ithilien: tag "l,s" → "l" (Silmarillion Mablung is different person).
// barliman-butterbur: DEEP removed unattested "promised pipe-weed from King's gardens".
// halbarad: DEEP "unfurling it on the field at dawn" → "unfurling it at the Stone of Erech in the night".
//
// VERIFICATION: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-100",
  title: "Aegnor, Angrod, denethor-ii, mablung-of-ithilien, barliman-butterbur, halbarad — corpus-verified corrections",
  scope:
    "Remove HoME-only Andreth claim from Aegnor; tighten Angrod with chapter cites; fix four guide entries with book-attested corrections.",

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

    // denethor-ii: DESC said "Houses of the Dead" (capitalised) — the books say
    // "houses of the dead" (lowercase). Corrected.
    "denethor-ii": ["l",
      "The Steward of Gondor — a great man who spent too long staring into a Palantír that Sauron was also staring out of. By the end he is grief-mad, and the pyre in the houses of the dead nearly takes his living son with him.",
      "He was the last and mightiest of the Ruling Stewards — far-sighted, iron-willed, and lost; the palantír showed him true images selected by Sauron until all hope looked like despair. When Faramir lay dying and the beacons were lit, Denethor broke: he burned himself with the palantír clenched in his hands, denying the return of the King to the very end — and so the Stewardship passed even as the King returned."],

    // mablung-of-ithilien: tag was "l,s" but the Silmarillion's Mablung (of Doriath)
    // is a different man from the Third Age Ranger of Ithilien. Tag corrected to "l".
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun."],

    // barliman-butterbur: DEEP claimed he "was promised a pipe of the year's best
    // pipe-weed, from the King's gardens, every year" — this is not attested in the
    // books. Aragorn visits Bree before his coronation; no such promise is made.
    "barliman-butterbur": ["l",
      "The flustered innkeeper of the Prancing Pony at Bree — forgetful, loyal, and the reason the hobbits met Aragorn. 'One thing drives out another.'",
      "His forgotten letter nearly lost the Ring and his inn kept the secrets of kings in its corners. After the War he hosted the King himself at the Prancing Pony."],

    // halbarad: DEEP said he unfurled the standard "on the field at dawn" — the books
    // say it was unfurled at the Stone of Erech in the night ("in the darkness of
    // Mordor my hope rose... Halbarad unfurl the great standard... it was black, and
    // if there was any device upon it, it was hidden in the darkness"). Corrected.
    "halbarad": ["l",
      "Aragorn's kinsman and second-in-command of the Rangers of the North, who rides the Paths of the Dead carrying Arwen's banner.",
      "He came south with the Grey Company at Galadriel's word — thirty Rangers answering a summons out of a riddle — and bore the standard Arwen had wrought, unfurling it at the Stone of Erech in the night. He fell before the walls of Minas Tirith with the banner held up; where he fell, the King planted it."],
  },
};