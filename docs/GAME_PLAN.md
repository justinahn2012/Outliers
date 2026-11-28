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
- [x] engine refactor + Ch1 regression (chapter registry, per-night checkpoints, generic exit, zone flags dark/cold/indoor)
- [x] world builder (`src/world.js`) + set pieces (`src/kit2.js`, `src/kit3.js`)
- [x] parlor + chart + flow (night 0; OVERCLOCK opens the chart; OPEN THE DOOR after night 9)
- [x] Ch2 The Depository (waves, yard relays, register search, Rook's film hold, the Archivist)
- [x] Ch3 The Tallyfield (Clerks, two Lamplighters, waybills, the 2052 printout, count beacons; the Auditor watches)
- [x] Ch4 The Diagonal (Live Wall, residue search, courier chase, the Corrector, the van file)
- [x] Ch5 The Tidelines (write the sea down, divers, the square, house 4471, outrun the flood)
- [x] Ch6 Halden Institute (orderlies, intake file, Protocol pylons that pull her to the tick, the tape)
- [x] Ch7 The Recount (sight cones, escort the eleven, Rook's roof)
- [x] Ch8 The Cold Room (the Denominator, the dog written back at a cost, Deputy Anand's live cordons)
- [x] Ch9 The Abacus (Weil + LIVE cameras, the recorder, the wipe: last Root Access, the count runs to one, the rain stops)
- [x] The present + endings (dry dawn walk, Dash "One.", REM gives the memory back, the chair: COMMIT / DIVIDE BY ZERO / LET REM, credits)
- [x] music per act (Act 2 a semitone down with tape wow, Act 3 a semitone up, the present silent); upscaler + dynamic resolution
- [x] docs, playthrough tests (`play.py N` for every night, `present.py`, `wipe.py`), publish

## Testing notes
- Headless (SwiftShader) runs at ~2 fps; `/home/claude/undertow/test/play.py N` drives a night start to finish with `__dbg.finishStep()`,
  `night.py N '[shots]'` screenshots zones, `present.py` walks night 10 and picks an ending, `wipe.py` runs the Abacus sequence.
- Overlapping rects break zone order (`zoneAt` returns the first match): connectors must abut, never overlap, the previous area.
- Never stand a sign, gantry or board between the camera (south) and the play: put them on side walls or the far (north) wall.

## Quality pass (2026-11-28, "get everything to a 10/10")
Method: audit every zone of every night (`audit.py`: entry + centre screenshots, draw calls, errors), fix what the sheets show, re-audit.
- [x] Generated nights dressed to Chapter 1's density: scattered liftable clutter, street furniture, flood masts, more lamps, a touch more ambient.
- [x] Camera never inside a building or behind a wall: low blocks south of walkable ground, parapets behind shallow connectors.
- [x] Signs, boards and live walls that face the camera fade once she has walked past them; no hall beams.
- [x] Blown highlights fixed (vat, gas lamps, flood masts, dry rooms, intake, parlor lamps); Denominator cells re-lit cold.
- [x] Halden is white plaster with turf beds; Rook's roof is a roof; the present's dust is soft and sparse.
- [x] Enemies: orderlies restrain, divers rise and tackle, Archivist tank weak point, boss XP; act scaling of HP and damage.
- [x] Sound for every set piece; a separate score for Acts 2 and 3 (pack6, pack7).
- [x] Every "ACT" promise in the ledger is now a line on screen (LEDGER.md rows point at the chapter).
- [x] UX: per-night title cards, chapter in pause, BACK TO THE CHAIR, no lift tutorial after night one, memories per night on the chart.
- [x] Bugs: world-builder TDZ, fade entries, test helpers (cages, Auditor queue).
