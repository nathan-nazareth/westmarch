// ─── Maintenance pack 48 — Three small corpus corrections on thin character pages ────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. BARROW-WIGHT — The deep text claims the wights "were sent by the Witch-king
//    of Angmar to haunt the downs of old Arnor." The corpus does not say this
//    explicitly. Tom's song says "A shadow came out of dark places far away, and
//    the bones were stirred in the mounds" and the Tale of Years notes the
//    Witch-king's invasions of Arnor (TA 1356, 1409, 1974) with Tyrn Gorthad
//    (the Barrow-downs) defended. Tighten the claim to what the books say:
//    the wights came after the Kings and graves ("Tom was here before the Kings
//    and the graves and the Barrow-wights") and a shadow stirred the bones.
//    Keep the safe summary as-is (it's accurate).
//
// 2. BILL FERNY — The deep text says he "fled south with the rest of the rats"
//    after the Scouring. The corpus says: when the hobbits returned, Bill Ferny
//    was at the new gate, Merry threatened him with steel, "the ruffian flung
//    [the key] at his head and then darted out into the darkness... and was
//    never heard of again." He did not flee south with ruffians — he vanished
//    into the night. Fix the deep ending to match the book.
//
// 3. GOLDBERRY — The deep text says Goldberry answers "he is the Master of
//    wood, water and hill — older than the Old Forest, and no fear in him."
//    The corpus has her say: "He is the Master of wood, water, and hill" and
//    "He has no fear. Tom Bombadil is master." Tom himself says "Tom was here
//    before the river and the trees... He was here before the Kings and the
//    graves and the Barrow-wights." The "older than the Old Forest" phrasing is
//    an inference; tighten to the exact book words: she calls him Master of
//    wood, water, and hill, with no fear. Keep the safe summary as-is.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-48",
  title: "Small corpus corrections: Barrow-wight origin, Bill Ferny's end, Goldberry's Tom quote",
  scope:
    "Three book-attested tightenings: Barrow-wight deep text removes unsourced 'sent by Witch-king' claim; Bill Ferny deep text corrected to 'vanished into the night, never heard again' per the Scouring chapter; Goldberry deep text uses her exact words ('Master of wood, water, and hill', 'He has no fear') instead of 'older than the Old Forest' inference.",

  characters: {
    "barrow-wight": ["l",
      "A cold spirit in the Barrow-downs that traps the hobbits in an ancient grave and starts chanting. Tom Bombadil breaks the spell — the first real hint that this world is very old.",
      "Tom Bombadil sang the wight out of its mound: 'Get out, you old Wight! Vanish in the sunlight! ... Come never here again! Leave your barrow empty!' and scattered the barrow's treasure on the grass so the spell could not be remade. Tom's own song tells that he 'was here before the Kings and the graves and the Barrow-wights'; a shadow from dark places stirred the bones in the mounds."],

    "bill-ferny": ["l",
      "A Bree ruffian and spy who sells the hobbits an overpriced pony and sneers about it. Small villains matter too.",
      "He sold intelligence to the Black Riders for silver and the hobbits a bag of bones for gold, and sneered them out of the gate for his troubles. In the Scouring his kind had their hour, bullying Bree under Sharkey's men — and when the King's justice came north, Merry threatened him with steel at the new Brandywine Bridge gate; the ruffian flung the key at Merry's head and darted out into the darkness, and was never heard of again."],

    "goldberry": ["l",
      "Tom Bombadil's wife, the River-daughter. She appears like spring itself in the middle of the Old Forest, and the hobbits never quite work out what she is either.",
      "When Frodo asks who Tom is, she answers: 'He is.' And again: 'He is the Master of wood, water, and hill... He has no fear. Tom Bombadil is master.' Tom himself says he was here before the river and the trees, before the Kings and the graves and the Barrow-wights. She and Tom remain beyond the War of the Ring entirely, untouched."],
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};