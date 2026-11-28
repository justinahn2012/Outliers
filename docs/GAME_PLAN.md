# The whole game — build plan (Justin, 2026-11-27: "continue building the entire game, do not stop until complete")

Canon: `docs/STORY.md` v3.1 + `docs/story/LEDGER.md`. Defaults in STORY §15 are canon (motive = a reboot priced wrong; officers = provisioned).
Detailed chapter scripts live in `docs/story/CHAPTERS.md`. This file is the engineering plan and the progress log.

## Structure
- **Title** → first ever START plays Chapter 1 (it is replay 42). Afterwards START = CONTINUE → **Moth's parlor** (hub).
- **Parlor (chapter 0)**: the only dry room. Moth, the chair, the tally wall (marks), oil lamps, the eleven (as they come home), the door (kept shut).
  Buttons: OVERCLOCK (city map: pick the night), THE ARM, MOTH (talk). Lines change with progress.
- **City map**: Cantor Sound drawn as a chart; one pin per night; lit = unlocked. Each chapter's last fragment opens the next.
  The Abacus (9) opens when enough of Act 3 is taken back (all three Act 3 chapters done).
- **Chapters** 1-9 (three acts), then **the present** (10): the dry, empty city, a walk to the Harbour Exchange shell, the choice.
- **Endings**: COMMIT · DIVIDE BY ZERO · LET REM (secret: REM holds more than she does = fragments missed > fragments taken back).
- Loading a night = `localStorage['outliers.night']` + reload (the packs are cached; the scene is built fresh; no teardown code).

## Engine work
1. Chapter registry `src/chapters/index.js`; `CH` chosen at boot; `ZONES`/`GATES` filled from the chapter; Chapter 1 code paths
   guarded (`CH.num === 1`): its handmade world, landmarks, furniture, crowd lanes, MAP_ALTS, zone-index checks.
2. Generic world builder `src/world.js` (`buildWorld(CH, ctx)`): zone archetypes (street, plaza, yard, hall, pier, basin, island,
   room), auto-placed facade blocks along exterior rect edges (low on lane-south edges), floors, lamps, cables, water, gates,
   per-chapter landmark hooks, rain/dry, present mode (no grain: no LEDs, signs dead, grey dust).
3. New mission kinds: `search` (reach analog objects and read them while waves come), `hold` (survive/protect a progress bar),
   `escort` (lead NPCs to an exit), `sight` (stay out of witness view cones), `flood` (outrun the closing sea), `boss` (scripted
   phases), `wipe` (the final Root Access over the Ledger), `walk` (present: no enemies).
4. New enemies: `archivist` (incinerator heavy), `orderly` (Halden staff), `witness` (civilian whose look raises SIGHTING),
   `weil` (the Registrar, provisioned: invulnerable while LIVE feed drones watch her), `diver` (Tidelines), `protocol` pylons.
5. Progression: `PROG.nights` {n: {done, frags[]}}, unlocks, marks/runs persist across nights.
6. Music per act (compose.py parameters), parlor theme, present = no score; FSR-1 upscale + dynamic resolution.

## Progress log
- [ ] engine refactor + Ch1 regression
- [ ] world builder
- [ ] parlor + map + flow
- [ ] Ch2 The Depository
- [ ] Ch3 The Tallyfield
- [ ] Ch4 The Diagonal
- [ ] Ch5 The Tidelines
- [ ] Ch6 Halden Institute
- [ ] Ch7 The Recount
- [ ] Ch8 The Cold Room
- [ ] Ch9 The Abacus
- [ ] The present + endings
- [ ] music per act, FSR/dynamic res
- [ ] docs, full playthrough test, publish
