# AGENTS.md

## Overview

This file provides guidance for coding agents working on the Westmarch project. It covers the architecture, workflows, and rules to follow when making changes.

## Architecture

### Server

- **Local Development**: Bun server (`server.ts`) serves the app with SQLite database.
- **Production**: Vercel serverless handler (`api/[...path].ts`) for deployment, read-only DB, client-side duel history via localStorage.

### Database

- **Schema**: `characters`, `fights`, `places`, `relations`, `articles`.
- **Combat Model**: 5 weighted stats → raw score → × age effect → effective power (⚡). Deterministic winner, generated explanation. Three vigor curves (Immortal/Tough/Mortal) in `src/species.ts`.

### Roster

- **Data**: 235 rows of `[name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]]` in `src/roster.ts`.
- **Canon Duels**: `src/canon-duels.ts` — 31 book-attested duel notes surfaced under arena verdicts (`canonNote(a, b)`, order-independent). Books only.
- **Place Join**: `src/places.ts` — faction ↔ place matching for place-page "In the arena" casts and character homeland links (pure, shared by both servers).

### Lore Regression Suite

- **Suite**: 59 canonical outcomes in `src/lore-checks.ts` that must stay green; `src/guide-qa.ts` scans every guide page, and `src/test.ts` runs the unit tests.

### Frontend

- **Arena**: Vanilla JS arena (`public/app.js`).
- **Guide**: Guide SPA (`public/guide.js`), generated SVG portraits when no image is dropped in `images/`.

## Workflows

### Adding a Fighter

1. Add the fighter to `src/roster.ts`.
2. Run `bun run seed` to update the database.
3. Add a portrait image to `images/` named after the fighter.
4. Run `bun run lore` to ensure the fighter fits canon.

### Changing Stats

1. Update the stats in `src/roster.ts`.
2. Run `bun run seed` to update the database.
3. Run `bun run lore` to ensure the changes fit canon.

### Running the Lore Suite

1. Run `bun run lore` to check the canonical outcomes.
2. Ensure all outcomes are green.

### Adding a Canon Duel Note

1. Add the note to `src/canon-duels.ts` (key `"slug-a|slug-b"` in any order). Source the wording from the books only; cite `src: h | l | s`. If the book's outcome contradicts the power order, keep the note but do NOT add a `lore-checks.ts` check — the note carries the nuance.
2. Run `bun run test` (key/slug integrity is checked). No reseed needed — the map ships via the API handlers, not the database.

### Running All Checks

1. `bun run seed && bun run lore && bun run test && bun run guide:qa` — all four must be green before finishing any change.
3. For guide-content edits, also run `bun run guide:qa` (checks the auto-linker,
   book tags and contents-page regions across every Red Book page).

### Deploying to Vercel

1. Run `bun run seed` to update the database.
2. Run `npx vercel build` to build the project.
3. Run `npx vercel --prod` to deploy the project.

## Rules

1. **Commit and Push**: Always commit and push after making changes.
2. **Verify on Vercel**: Verify the build passes on Vercel before pushing.
3. **Canon Source**: Never add things based on biases or movies, only books and letters.
4. **Images**: Always commit and push after adding images to `images/`.
5. **Lore Suite**: Run `bun run lore` before finishing any character edit.
6. **Guide Content**: new guide text must respect the spoiler split — safe summary in `guide_desc`, endings and fates in `guide_deep`.

## Additional Information

- **Guide Content**: Make the Red Book content simple, mention related people with clickable words, and structure it well.
- **Vercel CLI**: Ensure the Vercel CLI is installed and run `vercel --prod` to verify the build passes.

## Conclusion

This file provides a comprehensive guide for coding agents working on the Westmarch project. Follow the workflows and rules to ensure the project remains consistent and canon-aligned.