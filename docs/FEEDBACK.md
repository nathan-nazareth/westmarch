# Feedback Guidelines

We welcome feedback on the Westmarch project! This document explains how to submit feedback and what types of feedback are most helpful.

## 📝 Types of Feedback

### 1. **Suggestions**
- New character ideas or additions
- Improvements to existing content
- UI/UX suggestions
- Feature requests
- Content organization improvements

### 2. **Incorrect Information**
- Wrong facts about characters, places, or events
- Misattributed quotes or references
- Errors in blurbs or descriptions
- Corrections needed for accuracy

### 3. **Wrong Stats**
- Attribute values (STR, MENT, WEAPON, AGI, EXP) that don't match book descriptions
- Incorrect power calculations
- Wrong vigour curve assignments
- Age-related stat issues

### 4. **Wrong Duel Outcomes**
- Duels that contradict book-attested outcomes
- Canon duel notes that need updating or validation
- Arena verdicts that don't align with lore
- Issues with the lore regression suite

### 5. **Images That Don't Fit**
- Portrait images that don't match the character description
- Wrong character images used
- Art style mismatches
- Suggestions for better artwork

## 📚 Canon Source Requirements

**All feedback must be based on Tolkien's published texts only:**

- ✅ **The Silmarillion**
- ✅ **The Lord of the Rings**
- ✅ **The Hobbit**
- ✅ **Unfinished Tales**
- ✅ **Letters of J.R.R. Tolkien**
- ❌ **Movies and games** - consulted only for search aliases, never for stats or canonical outcomes
- ❌ **Tolkien Gateway or other fan sites** - use only as starting points for research, not as sources

When submitting feedback about stats, duel outcomes, or canon accuracy, please cite the specific book and passage if possible.

## 📋 How to Submit Feedback

### Option 1: GitHub Issues
- Create an issue in the repository
- Use the appropriate label ( `enhancement`, `bug`, `lore`, `content` )
- Include as much detail as possible

### Option 2: Direct Edit
- Fork the repository
- Make changes to the appropriate source files
- Submit a pull request

### Option 3: Feedback Form
- Fill out the form below and submit via your preferred method

## 📋 Feedback Form Template

```
## Feedback Type
- [ ] Suggestion
- [ ] Incorrect Information
- [ ] Wrong Stats
- [ ] Wrong Duel Outcome
- [ ] Image Issue
- [ ] Other

## Details
- **Character/Topic:** 
- **Issue Description:** 
- **Book Reference:** (cite specific book/passage if applicable)
- **Suggested Fix:** 
- **Additional Context:** 

## Canon Verification
- Have you verified this against the books? [ ] Yes [ ] No [ ] Unsure
- If yes, which book(s) support your feedback?
```

## 🔍 Verification Process

1. **Lore Check** - All stat and outcome changes will be checked against the lore regression suite (`bun run lore`)
2. **Canon Duels** - Book-attested duel notes are checked via `canon-duels.ts`
3. **Book Outcomes** - Outcomes recorded in `book-outcomes.ts` are the oracle
4. **Non-destructive** - Changes that don't break existing green checks are welcomed

## 🛠️ Workflow for Maintainers

1. Feedback is reviewed and categorized
2. Changes are made to source files (roster.ts, lore-checks.ts, canon-duels.ts, etc.)
3. `bun run lore` is run to ensure all checks remain green
4. `bun run test` is run to verify pairings and integrity
5. Changes are merged following standard pull request process

## 📂 Related Files

- `src/content/roster.ts` - Character data and stats
- `src/content/lore-checks.ts` - Canonical duel outcomes (65 checks)
- `src/content/book-outcomes.ts` - Book-attested fight outcomes
- `src/content/canon-duels.ts` - Book-attested duel notes
- `docs/LORE-AUDIT.md` - Current lore audit state and changes

## 💡 Example Feedback

**Title:** Boromir's stats incorrect - too high AGI

**Description:** Boromir's AGI is listed as 85, but in the books he's described as a skilled warrior but not particularly agile compared to characters like Legolas or Gimli. His strength and leadership are his defining traits.

**Book Reference:** _The Lord of the Rings_, Book II - Boromir's defense of the hobbits at the Ford of Bruinen and his death at the hands of orcs suggests moderate agility, not elite level.

**Suggested Fix:** Change AGI from 85 to 78 (aligned with other mortal men of Gondor)

**Verified:** Yes - checked against multiple book passages describing Boromir's capabilities.

---

*Thank you for helping keep Westmarch accurate to Tolkien's works!*