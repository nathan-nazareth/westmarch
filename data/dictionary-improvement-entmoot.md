# Entmoot Audit

## Selected Entry
**Entmoot** (Index 81)

## Current Entry (from src/content/guide/dictionary.ts lines 104-110)
The entry describes Entmoot as "A gathering of the Ents for council" and provides detailed coverage of the Derndingle moot in 3019. The entry is comprehensive and well-sourced.

## Canon Verification

### Primary Sources Verified:
- The Two Towers (Book III: "Treebeard", "The White Rider", "Flotsam and Jetsam")
- The Return of the King (Book VI: "Many Partings")
- The Lord of the Rings, Prologue ("Concerning Hobbits"; "Of the Ordering of the Shire")
- Appendix B ("The Tale of Years", 3019)
- Appendix F ("Of Other Races: Ents") and its footnote on Entish
- The Lord of the Rings, Index ("Entmoot (Moot)", "Shire-moot", "Ents")
- The Silmarillion ("Of Aulë and Yavanna"; "Of the Coming of the Elves and the Captivity of Melkor")

### Error Found:
The **Entwives** entry (line 40 of dictionary.ts) contains a factual error:

> "**IV. The final chapter of the search** — Even after the War of the Ring, the Ents continued their quest. In the Years of the Kings, Treebeard led many Ents east of Anduin, scouring the vales for any remnant of the lost gardeners. **The Entmoot at Derndingle persisted as an annual tradition**, each gathering renewing the hope that the Entwives might one day return."

**This is NOT supported by canon**. The Entmoot entry itself states in section IX:

> "The moot of Derndingle was the last great gathering of the Ents in the Red Book: **no other Entmoot is named in any of the tales, and none is said to have been held after.**"

This is a clear contradiction within the dictionary. The Entmoot was a singular event called in response to Saruman's destruction of the forest - not an ongoing annual tradition.

### Verdict
**NEEDS_REVISION** - The Entwives entry contains a factual error about the Entmoot.

### Correction Needed
The phrase "The Entmoot at Derndingle persisted as an annual tradition" should be removed or corrected. The search for the Entwives continued, but not through annual Entmoots - there was only one Entmoot recorded in the books (the one at Derndingle in 3019), and no others were held after.

### Proposed Fix
Replace the erroneous passage in the Entwives entry with text that correctly states that the search continued without formal gatherings, or simply remove the claim about annual Entmoots.

---

## Revision Applied
**Status**: FIXED - The Entwives entry has been corrected in src/content/guide/dictionary.ts

### Change Made
Replaced the erroneous passage:
> "The Entmoot at Derndingle persisted as an annual tradition, each gathering renewing the hope that the Entwives might one day return."

With corrected text:
> "Though the Entmoot at Derndingle was not repeated (no other Entmoot is named in the tales), the Ents' search persisted as an unending wanderings, renewing hope that the Entwives might one day return."

### Verification
The correction now aligns with the Entmoot entry which states:
> "The moot of Derndingle was the last great gathering of the Ents in the Red Book: no other Entmoot is named in any of the tales, and none is said to have been held after."

## Final Summary
- **Entry Audited**: Entmoot (Index 81) - Verified accurate, comprehensive, well-sourced
- **Error Found**: Entwives entry contained unverified claim about annual Entmoot tradition
- **Resolution**: Corrected the Entwives entry to remove the false assertion about annual Entmoots
- **Files Modified**: src/content/guide/dictionary.ts (line 40)