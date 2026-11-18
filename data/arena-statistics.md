# The arena's own numbers

The duellist statistician's notebook: what the arena's tapes, the coverage
report and the audit say about the engine, measured hour by hour.

## 2026-11-18 10:37 IST — the tape that was fought under two rosters

**The run.** The live arena was driven with random matchups for four minutes
(6,001 duels, no errors), and the canon sweep then fought every pairing the
project can judge against the books — 138 pairings, both ways round, 276 more
duels. One tape, 6,277 duels, 5,957 distinct pairings, 243 distinct winners.
The coverage check found every book-settled pairing exercised (39 of 39), every
canon-duel note reachable (59 of 59), and the audit closed with no faults.

**The finding — the audit could not tell a stale verdict from a wrong one.**
The first audit of the very same tape reported **121 faults**: 45 power
mismatches, 45 prose mismatches, 31 engine drifts. Every one of them was an
alarm about the wrong thing, and all of them came from a single fighter.

The tape was written between 10:40 and 10:44. At 10:44 another hand was
retuning Eorl's row in the roster — his age changed from thirty to sixty, and
his effective power fell from ⚡83.8 to ⚡64.6 (99% vigour to 76%). The audit
re-resolves every taped verdict against the roster *as it stands now*, so all
it could see was that the tape and the roster disagreed. It called that
`engine-drift`: as if the engine had changed its mind between 10:40 and 10:47.

So the count is small and exact: **46 duels across 45 pairings, one fighter,
121 phantom faults.** Nothing was wrong with the engine; the ground had moved
under the tape.

**The fix.** A duel tape records the powers the engine gave at the time, so
the audit can now compare each taped power with the roster's current power
before it judges anything. When they differ, the fighter's power changed after
the tape was written: the verdict is **stale**, not wrong, and it is reported
as such — named fighter, taped power, present power, and a word to re-tape it.
Those duels are left unchecked rather than counted as faults, because a
verdict fought under another roster cannot be judged against this one. The
same tape now audits clean, and says what it did not check.

**What else the tape held.**

*The margin.* Most duels are decided outright; a few are decided by a hair.

| Margin of victory | Duels | Share |
| --- | ---: | ---: |
| 6 points and more | 4,678 | 74.5% |
| 3.0 to 5.9 | 744 | 11.9% |
| 1.0 to 2.9 | 573 | 9.1% |
| under 1 point | 267 | 4.3% |
| an exact tie in power | 15 | 0.2% |

*Thirteen pairings ended level on power*, and each was settled by the engine's
own tie-break: raw talent first, then muscle, then the alphabet. Two are
worth the record. **Damrod and Mablung of Ithilien** are equal in every
measured thing — raw 73.620 to 73.620, strength 74 to 74 — so the arena names
Damrod the winner because his name comes first in the alphabet. **Voronwë and
Nimrodel** are separated by a hundredth of a point of raw talent (65.330 to
65.320) and nothing else at all. The engine is deterministic, and that is the
right thing for it to be; but a duel settled by the alphabet is the engine's
opinion wearing the clothes of a measurement, and the Red Book says so.

*The power curve.* The 247 fighters run from ⚡19.3 to ⚡97.4, with the
quartiles at 58.8, 70.9 and 80.4 — half the roster lies inside 21.6 points.
The scale is compressed, and the compression is not even: **82 fighters (a
third of the roster) share an effective power with at least one other**,
spread over 35 groups. Glorfindel, Thingol, Gil-galad and Húrin all stand at
⚡84.8; Lúthien, Legolas and Boromir all at ⚡74.4; Azog, Erestor and Grimbeorn
all at ⚡76.2. A tie is therefore not a rarity in the roster but a common
shape of it — and when two such fighters meet, the arena's verdict rests on
which name comes first.

**Sources.** No canon text was touched this hour, so no book verification was
needed. Every number above comes from the arena's own tape, the roster in
`src/content/roster.ts`, and the engine in `src/domain/combat.ts`.

All five gates green: seed 247, lore 111/111, test, guide:qa, typecheck.
