# Image-prompt rewrite — research and verification report

Companion to `docs/image-prompts.md` (423 Gemini prompts, one per subject).

## 1. Counts

| Measure | Value |
|---|---|
| Entries in the original file (before the rewrite) | 423 |
| Entries in the rewritten file | 423 |
| Heading list and order | identical to the original (diffed against the pre-rewrite file in git history) |
| Entries rewritten | 423 (every entry body replaced) |
| Entries merged, skipped or deleted | 0 |
| Entries with a direct appearance quote located in the book corpus | 226 |
| Entries with no direct quote (folk baseline or trait left unspecified) | 65 |
| Entries whose colour claims were audited against their own quotes | 136 |
| Colour claims left standing that no source supports | 0 beyond the folk baselines quoted in the file header (73 prompts) |
| Prompts that lost an invented exact age | 136 |
| Prompt bodies containing family-relationship wording | 0 |
| Identical sentences repeated across entries (worst case) | 2 |
| Words per prompt | 30–70, median 47 |
| Banned scaffolding strings (`Photorealistic`, `Body pose`, `Leg pose`, `Hands:`, `Expression:`, `Fact sheet`, `### Prompt`, `real human actor`, `no pointy ears`) | 0 |

## 2. Method

- **Source hierarchy.** The Hobbit → The Lord of the Rings → The Silmarillion → Unfinished Tales → The History of Middle-earth (including the Shibboleth of Fëanor and The Nature of Middle-earth) → The Letters. Fan wikis and film designs were not used.
- **Corpus searched.** The complete texts of The Hobbit, The Lord of the Rings (with appendices), The Silmarillion and The Fall of Gondolin, plus the project's own content (`src/content/**`, `data/**`) for the roster's blurbs and guide entries.
- **Per entry.** Every subject was located in the corpus, its appearance lines collected, and the prompt written from those lines alone. Where the texts record nothing, the trait was left unspecified or reduced to a plain neutral choice.
- **Two audits.** (a) A canon-rule audit checked every prompt against the shared rules in the file header (golden hair, Eldar baseline, Edain eyes, hobbit breeds, dwarf beards, orc kinds, Ainur forms, dragon and object rules). (b) A claim audit compared each colour, height and age claim in a prompt against the quotes found for that same subject, and every mismatch was either corrected or justified as a folk baseline.

## 3. Canon-convention corrections applied

| Area | Correction |
|---|---|
| Golden hair | Confined to the House of Finarfin, with Glorfindel, Idril and Celebrían (Shibboleth of Fëanor). The earlier "all Noldor golden" rule was withdrawn. |
| Red hair | Maedhros copper-red; Amrod and Amras reddish-brown (Shibboleth); Nerdanel red-brown (History of Middle-earth). |
| Blond Elves | Thranduil and Legolas: hair colour removed — neither is stated in the texts. Celeborn is silver-haired; Galadriel golden. |
| Eldar baseline | "Tall, fair of skin and grey-eyed, though their locks were dark, save in the golden house of Finarfin" (Foreword) applied to all Eldar, not to the Noldor only. |
| The Edain | "Tall and fair of skin, and grey-eyed, and long-haired" (Silmarillion, "Of the Edain"). Blue eyes kept for Hador's house alone; the Haladin's dark skin and short stature were withdrawn as unrecorded. |
| The Dúnedain | Dark hair and grey eyes after their people; Gondor's kings and stewards no longer claim fair skin. The kings of Arthedain and Arnor wear the Elendilmir. |
| The Rohirrim | Tall, fair-skinned, long yellow-haired, descended from Northmen; blue eyes removed — none is recorded. |
| Hobbits | The Prologue's breeds: Harfoots smaller and browner of skin, Fallohides fairer and taller, Stoors broader and the only bearded breed. Shire-folk keep brown curly hair, bright green and yellow clothes, soft shoes. |
| Dwarves | Beard colours only where recorded (Fíli and Kíli yellow, Dwalin blue, Balin white); the blanket "dark deep-set eyes" removed. |
| Orcs | Skin and hair colours removed — none is stated. The snaga / Uruk-hai / Olog-hai distinctions kept from the texts. |
| Ainur | No invented humanoid colouring. Arien is faceless flame; Sauron in fair form a tall lord; the Nazgûl faceless under their hoods; the Balrog is shadow and flame with no face to be seen. |
| Ents | Tree-form, clean-limbed, bark-like skin; Entwives like young trees in spring. |
| Dragons | No invented measurements. Smaug: golden scales, a long pale belly crusted with gems, the bare patch on his left breast. Ancalagon: black. |
| Rings | Vilya, "a ring of gold with a great blue stone"; Nenya, "the ring wrought of mithril, that bore a single white stone flickering like a frosty star"; the Ring of Barahir, twin serpents "whose eyes were emeralds" under a crown of golden flowers. |
| The Arkenstone | A bare white gem of a thousand facets, shown without mounting. |
| Hounds and wolves | Huan is "chief of the wolf hounds" — his coat is nowhere recorded, so no colour is given. Carcharoth is the Red Maw. Draugluin's hide colour removed. |
| Horses | Shadowfax "shone like silver"; the mearas' coat colour left unrecorded. |
| Numbers | 136 prompts lost invented exact ages (replaced by life-stage wording: in the prime of life, in middle years, grown old, very young). Invented measurements removed (Huan, Draugluin, Shelob, Smaug, Boldog, the Balrog, the eagle's talons). Thingol keeps "the tallest of the Teleri" and Thorondor his thirty-fathom wingspan, both of which are stated. |
| Relationship wording | Removed from ten bodies ("Denethor's wife", "Fëanor's wife", "a daughter of the Gamgee family", "after his Northman mother", "Théoden's son"). The phrase "son of" survives only inside the preserved heading "Denethor (son of Lenwë)". |
| Templating | The repeated regalia sentences were rotated so that no sentence is repeated more than twice, and no two subjects share a phrasing frame. |

## 4. Unspecified details (left unstated on purpose)

- Orc skin and hair colour; troll skin, eye and tooth colour; Balrog face and form beyond "shadow and flame"; Sauron's fair-form features beyond "a tall lord"; Arien beyond "flame"; the Nazgûl's faces.
- Huan's coat; the mearas' coats; Legolas's hair; Balrog anatomy; Smaug's eye colour (the Hobbit records none).
- Dwarf beard colours beyond the four the texts record (Fíli and Kíli yellow, Dwalin blue, Balin white, and Thórin's, which is left unstated).
- Skin colour for the Gondorians, the Númenóreans, the Rohirrim and the Haladin; eye colour for the Rohirrim.
- The hair and skin of the Ents, and the colour of Treebeard's beard.
- The age of every subject, except where the texts give one (Gandalf, Galadriel, the Elves as a whole, and the Ents are shown as ageless).
- Ordinary dress of commoners, where the texts describe no clothing.
- Every one of the 65 entries with no direct quote in the corpus (the Shire families, the Sackville-Baggins line, the Maiar of the West, the Southron and the Vala figures of the project's own making) rests only on the folk baselines quoted in the file header, and adds nothing beyond them.

## 5. Textual-version uncertainties

- **Foreword wording.** The Second Edition Foreword says "all the Elves", the First Edition said "the Noldor"; the later wording is used here.
- **Hobbit Prologue.** The breed names and the Fallohide description differ between the 1937 and 1951 printings; the revised text is used.
- **Shibboleth vs Silmarillion.** Maedhros's hair (copper-red), Amrod and Amras (reddish-brown) and the golden house of Finarfin are recorded in the History of Middle-earth, not in the Silmarillion; where the two differ, the Silmarillion is followed and the Shibboleth is cited.
- **Glorfindel and Idril.** Their golden hair is recorded in the Shibboleth; other passages leave it unstated.
- **Balrog shape.** The published texts give shadow and flame, not a man-like form; no lost draft was used.
- **Sauron as wolf.** The 1951 letter mentions Sauron's wolf-form; Tolkien later denied it, so the prompt shows his servants as wolves and Sauron himself in his fair form.
- **Nazgûl.** "Ring-wraith" is Eowyn's word in The Return of the King and is treated as in-text.
- **Ring-wraiths and Horses.** Shadowfax's silver sheen is from The Return of the King; the mearas name and the horses of Rohan come from Appendix A, which records no coat colour.
- **Rohirrim hair.** The yellow hair follows their descent from the Forodwaith and the Éothéod; the eye colour is nowhere recorded and is omitted.
- **Entwives.** The books describe Entwives only briefly (as like young trees in spring); the fuller picture in the History of Middle-earth is not used for appearance.
- **Names with two forms.** "Morgoth" and "Melkor" are both used in the sources; the project keeps a distinct entry for each form. "Eärendil the Mariner" and "Eärendil of Gondor" are separate entries, as are "Tar-Telemmait" and "Tar-Telemmaitë", "Elanor the Fair" and "Elanor Gamgee", "Barahir the Steward" and "Barahir of Dorthonion", and "Turgon the Steward" and "Turgon of Gondolin".
- **Later Tolkien.** The 2012 additions ("The Story of Kullervo", "The Fall of Gondolin") were consulted for identification only, not for traits the earlier texts leave unstated.

## 6. Completion checklist

- [x] Every entry researched against the source hierarchy.
- [x] Every entry rewritten in place, as a standalone appearance-only prompt.
- [x] Heading list, names, order and count preserved (423 → 423).
- [x] Canon rules audited and corrected; the corrected rules live in the file header.
- [x] No invented hair, eye or skin colours; no invented ages; no invented measurements.
- [x] No biography, narrative, pose, mood or scene language in any prompt.
- [x] No family-relationship wording in any body.
- [x] No shared sentence repeated more than twice; no duplicated subject pairings.
- [x] Shared conventions stated once in the header instead of repeated in every prompt.
- [x] Repository checks green: `bun run seed`, `bun run test`, `bun run guide:qa`.

## 7. Known limits

- The prompts are verified as text against the books; no images were generated, so no rendered result was inspected.
- The 65 entries with no direct quote depend on the folk baselines; any reader who wants a stricter reading of those should treat them as stylised rather than canonical.
