# Music

The score is original, written as code in `dev/music/compose.py`: every melodic part is a Faust synth rendered with DawDreamer, effects from pedalboard, hats synthesised. `dev/music/build_music.py` encodes it into `pack5.js` (Act 1 stems, theme, stings), `pack6.js` (Act 2 stems) and `pack7.js` (Act 3 stems).

**One score per act** (`ACT=2 python3 -I music/compose.py /tmp/sfxdl/fs`, then `ACT=2 python3 -I music/build_music.py`; same for 3):
- Act 1, the city: F minor, 120 BPM, Fm9 | Dbmaj7 | Bbm9 | C7sus4-C7.
- Act 2, her memory: D minor, 104 BPM, the dominant turned minor (… | Cm7) so it never resolves, sparse arps all the way through, a sighing lead; the engine adds a slight tape wow and a darker filter.
- Act 3, the replay: G minor, 128 BPM, i - bVII - bVI - V (Fm | Eb | Db | C7), an urgent arpeggiated lead that climbs to the top of the V.
- The parlor uses Act 1 and the theme; the present has no score at all.
 Drum one-shots (all CC0):

- Freesound #871043: "909 Kick 4" by CAT-FOX_ALEX — https://freesound.org/s/871043/
- Freesound #860911: "Industrial Hardtechno Kick 1" by CAT-FOX_ALEX — https://freesound.org/s/860911/
- Freesound #451654: "Gated Reverb Snare.aif" by HenryRichard — https://freesound.org/s/451654/
- Freesound #422679: "80's Power Snare" by YellowTree — https://freesound.org/s/422679/
- Freesound #165326: "909 Snare + Clap" by ani_music — https://freesound.org/s/165326/
- Freesound #158676: "808crash.WAV" by stomachache — https://freesound.org/s/158676/
- Freesound #743638: "Normalized 909 Crash Cymbal" by 3nderium — https://freesound.org/s/743638/
- Freesound #387344: "80s Tom" by Hard3eat — https://freesound.org/s/387344/
- Freesound #741357: "Metal Clank (Hitting the Lid of the Pan)" by Mish7913 — https://freesound.org/s/741357/
- Freesound #270589: "Anvil Hit 1" by michorvath — https://freesound.org/s/270589/
- Freesound #270588: "Anvil Hit 2" by michorvath — https://freesound.org/s/270588/
- Freesound #520172: "TR08_RimShot01.WAV" by Karman_Lyne — https://freesound.org/s/520172/
