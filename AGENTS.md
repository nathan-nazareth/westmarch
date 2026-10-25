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

### Lore Regression Suite

- **Suite**: 54 canonical outcomes in `src/lore.ts` that must stay green.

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

## Additional Information

- **Guide Content**: Make the Red Book content simple, mention related people with clickable words, and structure it well.
- **Vercel CLI**: Ensure the Vercel CLI is installed and run `vercel --prod` to verify the build passes.

## Conclusion

This file provides a comprehensive guide for coding agents working on the Westmarch project. Follow the workflows and rules to ensure the project remains consistent and canon-aligned.