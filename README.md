# OUTLIERS: Overclock

Touch-first telekinesis brawler. Iris Calloway, codename **Null**, came out of the Halden overclock with no record and a chip that runs ahead of the city's clock, so she can write reality like data: she lifts, swings, flicks and shields with anything on a rain-soaked street while the Census tries to count her. Story bible: [`docs/STORY.md`](docs/STORY.md) (v3, closed loop); every player question and where the game answers it: [`docs/story/LEDGER.md`](docs/story/LEDGER.md); panel reports in `docs/story/panel/`; older drafts `docs/STORY_v2.md`, `docs/STORY_v1.md`.

Chapter 1 *Uncounted* (about 45–60 minutes): Harrow Street → Checkpoint Plaza → Tram Cut → Pier 9 Market → Cold Storage → Gut Lane → Rail Yard → Container Yard → Pier 9 → Ferry Pier → below Pier 9. Checkpoints per area, XP and levels, and a skill tree inked on her arm; progress saves on the device.

**Play:** open `index.html` (it loads `pack1.js`–`pack5.js` from the same folder; pack4 is the sound bank, pack5 the music). Deploys as-is on Cloudflare Pages / GitHub Pages from the repo root.

## Layout
- `index.html`, `pack1.js`, `pack2.js`, `pack3.js`, `pack4.js`, `pack5.js` — the playable build (everything flat at the root)
- `dev/` — source (`src/`), HTML template, build scripts and raw assets (`assets_src/`)

## Rebuild
```
cd dev && npm install
node build.js        # src/ -> ../index.html
python3 pack.py      # assets_src/ -> ../pack1.js..pack3.js (only when assets change)
python3 -I sfx/build_sfx.py /tmp/sfxdl   # sound picks -> assets_sfx/, src/sfx_manifest.js, ../pack4.js (needs the CC0 downloads)
python3 -I music/compose.py /tmp/sfxdl/fs && python3 -I music/build_music.py   # score -> ../pack5.js (pip: dawdreamer pedalboard)
```

## Asset credits
- Props, street/brick textures, night HDRI: Poly Haven (CC0)
- Null (Iris) and Census troopers + motion capture: Microsoft Rocketbox Avatar Library (MIT)
- Civilians (Moth's uncounted, the informant): Rocketbox Male_Adult_18 and Female_Adult_14 (MIT)
- Extra motion capture (angry idles, injured walk/run, crouch idles): Rocketbox animation library (MIT)
- Facades: Poly Haven large_red_bricks, factory_brick, painted_plaster_wall (CC0)
- Auditor heavy armour: Mixamo "Vanguard" (via three.js examples; Adobe Mixamo terms)
- Engine: three.js (MIT), cannon-es (MIT)
