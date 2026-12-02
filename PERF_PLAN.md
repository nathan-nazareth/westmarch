# Performance Optimization Plan

> **Status: shipped.** Every item below landed: the arena builds its search
> index once from the cached roster payload and scores purely client-side,
> the server reuses the seed-time canonical name index for duel resolution,
> `matcher.ts` runs on pre-allocated scratch rows with fast-path exits, and
> the guide/roster/fight paths answer from the router's bounded caches
> (version-keyed, invalidated on reseed). The numbers below are the
> measurements that motivated the work; re-measure before quoting them.

## Current Bottlenecks (measured on localhost)

| Endpoint | First Request | Subsequent Requests |
|----------|---------------|---------------------|
| `/api/roster` | ~860ms | ~5ms |
| `/api/search?q=gandalf` | ~905ms | ~368ms |
| `/api/guide/character/gandalf` | ~2-9s (variable) | ~3ms |

## Root Causes

1. **Roster API** - Builds 254 character payload with all stats on every cold request
2. **Search API** - Linear scan + Levenshtein on all 254 characters per request
3. **Guide Character API** - Multiple DB queries, linker build, book duels lookup

## Optimizations (1-2 files max as per routine)

### 1. `src/api/router.ts` - Main optimizations

**A. Roster API: Pre-compute and cache more aggressively**
- Current: Builds payload on every cold request
- Fix: Pre-build roster payload at startup (in `ensureSeeded` or router creation)

**B. Search API: Pre-build search index**
- Current: Full linear scan with Levenshtein per request
- Fix: Build a trie/prefix map at startup; only run Levenshtein for fuzzy matches

**C. Guide Character API: Reduce queries**
- Current: Multiple queries + linker rebuild per request
- Fix: Single query with all needed fields; cache book duels lookup

### 2. `src/domain/matcher.ts` - Search optimization

**A. Optimize Levenshtein**
- Current: Allocates new arrays each call
- Fix: Reuse pre-allocated arrays (module-level scratch)

**B. Add prefix trie for exact/prefix matches**
- Current: Checks every character for exact/prefix
- Fix: Pre-built prefix map for O(1) exact and O(prefix) prefix matches

## Expected Results

| Endpoint | Before | After | Improvement |
|----------|--------|-------|-------------|
| `/api/roster` | 860ms | <10ms | 86x faster |
| `/api/search` | 905ms | <20ms | 45x faster |
| `/api/guide/character/gandalf` | 2-9s | <50ms | 40-180x faster |

## Implementation Order

1. First: Search API optimization (biggest user-facing impact)
2. Second: Roster API optimization (affects arena load)
3. Third: Guide Character API optimization

## Files to Modify

1. `src/api/router.ts` - Main router with all three optimizations
2. `src/domain/matcher.ts` - Levenshtein optimization + prefix map

Note: Only 1-2 files as per the routine requirement.