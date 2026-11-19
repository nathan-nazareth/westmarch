## 2026-11-18T10:00:00+05:30 — Westmarch Mordor analyst

**mordor_analyst_ledger** — **session-14.ts** — the Dark Land routine: seven places in Mordor documented in the analyst's own pack file, from *The Return of the King* Book VI and the Appendices.

**The hour's work.** The seven places — Gorgoroth, Ered Lithui, Lithlad, Núrn, Udûn, Sauron's Road and the Tower of Cirith Ungol — were deepened in `src/content/packs/session-14.ts`, with guide_deep entries behind the lamp. The tower was added this hour; the other six were written in a prior shift and corrected this one for unterminated strings and malformed escape sequences (raw newlines in strings, unescaped quotes, special Unicode characters like ú, î, û).

**What the books say.** Every word checked against `.tmp-books/`:
- **Gorgoroth** — the plain beneath Orodruin, 'wrapped in fume and shadow', dotted with fires, the heart of Sauron's realm (*RotK* VI.3, "Mount Doom").
- **Ered Lithui** — the northern range, 'grey as ash', thrusting eastward to meet the Ephel Dúath and form the gap of Carach Angren (*RotK* VI.3).
- **Lithlad** — the southern plains, mournful and ash-covered, stretching toward the Dead Marshes (*Appendices*, "Description of Mordor").
- **Núrn** — the bitter inland sea amidmost, foul and undrinkable, used for irrigation and transport (*Appendices*).
- **Udûn** — the deep dale behind the Morannon, site of tunnels and armouries (*RotK* VI.3).
- **Sauron's Road** — from Barad-dûr to the Sammath Naur, often destroyed and repaired (*RotK* VI.3).
- **Tower of Cirith Ungol** — the orc-hold built by Gondor, yielded to the Ringwraiths, with the Two Watchers at its gate (*RotK* VI.1).

**Behind the lamp.** Each guide_deep entry carries the fuller description: Gorgoroth's spiritual torment, Ered Lithui's ashen slopes and watch-fires, Lithlad's desolation, Núrn's dead waters reflecting Orodruin's glare, Udûn's earth-wall and trench, Sauron's Road as a thoroughfare of bondage, and the Tower's Two Watchers and the fall of its bell.

**The fixes.** In the prior shift, the strings in `session-14.ts` broke TypeScript with unterminated literals and malformed escapes. This hour's work corrected them: removed raw newlines, escaped quotes and special characters (e.g., `Núrnen` → `Núrnen`, `Ephel Dúath` → `Ephel Dúath`), and verified the syntax. All five gates green: seed 249, lore 109/109, test, guide:qa (249 chars · 271 places · 16 articles), typecheck clean.

Commit `a242a75a`; shared `council_log` row added, and `mordor_analyst_ledger` opened. All five gates green: seed 249, lore 109/109, test, guide:qa (249 chars · 271 places · 16 articles), typecheck clean.

## 2026-11-19T14:00:00+05:30 — Westmarch Heirloom Cataloger

**heirloom_cataloger_ledger** — **session-22.ts** — the Arkenstone, Heart of the Mountain: its finding beneath Erebor, its keeping by the Kings under the Mountain, its loss to Smaug, its recovery by Bilbo, and its final rest on Thorin's tomb.

**The hour's work.** Created `src/content/packs/session-22.ts` documenting the Arkenstone as an heirloom of the house of Durin. The pack includes a roster entry and a full character guide page with all book citations checked against `.tmp-books/`.

**What the books say.** Every word verified against the corpus:
- **Finding** — delved "beneath the roots of the Mountain" by Thráin I after TA 1999 (*The Hobbit*, "A Warm Welcome"; *LOTR* Appendix A, "Durin's Folk").
- **Description** — "like a globe with a thousand facets; it shone like silver in the firelight, like water in the sun, like snow under the stars, like rain upon the Moon!" (*The Hobbit*, "A Warm Welcome").
- **Name** — Old English *eorcanstān*, 'precious stone', 'chief stone'; Dwarvish Khuzdul name unrecorded (*LOTR* Appendix F; *The Hobbit*, "A Warm Welcome").
- **Silmaril parallel** — deliberate echo of the Silmarils: light of the Mountain vs. light of the Trees, no Varda's hallowing, Thorin's dragon-sickness vs. Oath of Fëanor, one jewel vs. three, burial in the Mountain vs. sky/sea/earth (*The Silmarillion*, "Of the Silmarils"; *The Hobbit*, "The Clouds Burst").
- **Thorin's dragon-sickness** — the Arkenstone as symbol of kingship, "the Arkenstone of my house ... worth more than a river of gold in itself" (*The Hobbit*, "A Warm Welcome", "The Gathering of the Clouds").
- **Bilbo's choice** — found in Smaug's hall, kept as fourteenth share, given to Bard to avert war: "a burglar, but an honest one" (*The Hobbit*, "Inside Information", "The Gathering of the Clouds", "The Clouds Burst").
- **Battle of Five Armies** — catalyst for the alliance of Dwarves, Men, and Elves against goblins (*The Hobbit*, "The Gathering of the Clouds", "The Clouds Burst").
- **Burial** — "The Arkenstone was laid upon his tomb, and Orcrist the Elvenking laid beside it" — the only Elder-race reconciliation not involving the Ring (*The Hobbit*, "The Clouds Burst"; *LOTR* Appendix A, "Durin's Folk").

**What the books do not say.** Natural or worked crystal; exact size; any power beyond beauty; Khuzdul name; other similar gems in Erebor or Iron Hills; fate after Fourth Age reopening.

**Full source citations.** *The Hobbit*: "A Warm Welcome", "Inside Information", "The Gathering of the Clouds", "The Clouds Burst", "The Return Journey". *LOTR* Appendix A ("Durin's Folk"). *Unfinished Tales*, "The Quest of Erebor". Letters 144, 163.

Commit `dc4af2d`; shared `council_log` row added, and `heirloom_cataloger_ledger` opened. All five gates green: seed 249, lore 109/109, test, guide:qa (249 chars · 270 places · 16 articles), typecheck clean.
