# OUTLIERS: Overclock

Touch-first telekinesis brawler. Iris Calloway, codename **Null**, came out of the Halden overclock with no record and a chip that runs ahead of the city's clock, so she can write reality like data: she lifts, swings, flicks and shields with anything on a rain-soaked street while the Census tries to count her. Story bible: [`docs/STORY.md`](docs/STORY.md) (v3, closed loop); every player question and where the game answers it: [`docs/story/LEDGER.md`](docs/story/LEDGER.md); panel reports in `docs/story/panel/`; older drafts `docs/STORY_v2.md`, `docs/STORY_v1.md`.

The whole game: **Moth's parlor** (the hub, below Pier 9) and a chart of Cantor Sound to pick the night, then nine chapters in three acts and the present.
- **Act 1 · Uncounted** (the city): 1 Harrow St & Pier 9 · 2 The Depository · 3 The Tallyfield
- **Act 2 · Redacted** (+ her memory): 4 The Diagonal · 5 The Tidelines · 6 Halden Institute
- **Act 3 · Final Count** (+ the replay): 7 The Recount · 8 The Cold Room · 9 The Abacus
- **Now**: the dry, empty city, a walk to the Harbour Exchange, and the chair: COMMIT, DIVIDE BY ZERO, or (secret) LET REM.

Chapter 1 runs about 45–60 minutes, later chapters 20–30. Checkpoints per area, XP and levels, a skill tree inked on her arm, memory fragments in every area; progress saves on the device. Chapter map and scripts: [`docs/story/CHAPTERS.md`](docs/story/CHAPTERS.md); engineering plan and log: [`docs/GAME_PLAN.md`](docs/GAME_PLAN.md).

**Play:** open `index.html` (it loads `pack1.js`–`pack11.js` from the same folder (pack8–10 hold the Meshy cast and set pieces per act, pack11 Moth's people; each night fetches only what it uses); pack4 is the sound bank, pack5 the Act 1 music and theme, pack6 and pack7 the Act 2 and Act 3 scores). Deploys as-is on Cloudflare Pages / GitHub Pages from the repo root.

## Layout
- `index.html`, `pack1.js` … `pack11.js` — the playable build (everything flat at the root)
- `dev/` — source (`src/`), HTML template, build scripts and raw assets (`assets_src/`)

## Rebuild
```
cd dev && npm install
node build.js        # src/ -> ../index.html
python3 pack.py      # assets_src/ -> ../pack1.js..pack3.js + Meshy packs ../pack8.js..pack11.js (only when assets change)
python3 -I sfx/build_sfx.py /tmp/sfxdl   # sound picks -> assets_sfx/, src/sfx_manifest.js, ../pack4.js (needs the CC0 downloads)
python3 -I music/compose.py /tmp/sfxdl/fs && python3 -I music/build_music.py   # score -> ../pack5.js (pip: dawdreamer pedalboard)
ACT=2 python3 -I music/compose.py /tmp/sfxdl/fs && ACT=2 python3 -I music/build_music.py   # Act 2 score -> ../pack6.js (ACT=3 -> pack7.js)
```

## Asset credits
- Props, street/brick textures, night HDRI: Poly Haven (CC0)
- Null (Iris) and Census troopers + motion capture: Microsoft Rocketbox Avatar Library (MIT)
- Civilians (Moth's uncounted, the informant): Rocketbox Male_Adult_18 and Female_Adult_14 (MIT)
- Extra motion capture (angry idles, injured walk/run, crouch idles): Rocketbox animation library (MIT)
- Generated with Meshy on a paid plan (owned outright): the Archivist, Deputy Anand, Registrar Weil, the orderlies, the divers, Inspector Rook, Moth, Moth's uncounted, his sister's girl, Dash out of the suit, the informant, the Abacus frame, the pulping vat, the tally-office printer, the Old Light and the Pier 9 tug; the drones (sky drone, spinner, Lamplighter, Corrector, Clerk, camera), the four Census foot soldiers, Dash's Auditor suit, six street civilians, twelve throwables (ledgers, file trolley, churn, luggage, buoy, lobster pot, gurney, med cart, server rack, strongbox, ticker, barrier) and the boxcar, cabinets, desks, gas lamp, Moth's tattoo chair and bench; the eleven title paintings and Moth's painted chart (Meshy text-to-image / image-to-image). The characters play the Rocketbox clips through a load-time retarget (the Auditor suit plays the Mixamo clips the same way)
- Facades: Poly Haven large_red_bricks, factory_brick, painted_plaster_wall (CC0)
- Auditor heavy armour: Mixamo "Vanguard" (via three.js examples; Adobe Mixamo terms) — now only the fallback body and the source of the Auditor's clips
- Engine: three.js (MIT), cannon-es (MIT)
