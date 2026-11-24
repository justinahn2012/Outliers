# Which recordings go into which game sound. Paths are relative to the download folder
# (/tmp/sfxdl: OpenGameArt packs by slug, Freesound previews under fs/<query>/<id>.mp3).
# A clip is 'path' | (path, start, end) | (path, 'ev', k)  [k-th silence-separated event]
# with an optional trailing dict: fade (s), rev, semi (pitch shift), gain (dB), hp/lp (Hz), max (s).
# Every slot has set A (default) and up to two alternates the player can pick in SOUND TEST.

K = 'sci-fi-sounds/x/Audio/'           # Kenney sci-fi sounds
KI = 'interface-sounds/x/Audio/'       # Kenney interface sounds
BF = '75-cc0-breaking-falling-hit-sfx/x/bfh1_'
S1 = '100-cc0-sfx/x/'
S2 = '100-cc0-sfx-2/x/sfx100v2_'
DG = '63-digital-sound-effects-lasers-phasers-space-etc/x/'
QB = 'impact/x/qubodupImpact/qubodupImpact'
HP = '37-hitspunches/x/hits/'
EL = 'electricity-game-sound-pack/'
WS = '40-cc0-water-splash-slime-sfx/x/'
SF = '50-cc0-sci-fi-sfx/x/'
def ev(p, *ks, **o): return [(p, 'ev', k, o) if o else (p, 'ev', k) for k in ks]

SLOTS = {
  # ---- physical
  'hit': {
    'A': ['fs/crate/667655.mp3', 'fs/crate/667654.mp3', QB + 'Wood.ogg', QB + 'Stone.ogg', S1 + 'hit_03.ogg', S1 + 'wooden_01.ogg'],
    'B': [BF + 'hit_06.ogg', BF + 'hit_07.ogg', BF + 'hit_08.ogg', BF + 'wood_hit_01.ogg', BF + 'wood_hit_03.ogg'],
    'C': [HP + 'hit19.mp3.flac', HP + 'hit21.mp3.flac', HP + 'hit35.mp3.flac', HP + 'hit37.mp3.flac'],
  },
  'hitMetal': {
    'A': ev('fs/impact_heavy/876237.mp3', 0, 2, 4, 6) + ['fs/metal_impact/650573.mp3', ('fs/dumpster/344592.mp3', 'ev', 0)],
    'B': [K + f'impactMetal_00{i}.ogg' for i in range(5)],
    'C': ['fs/dumpster/321482.mp3', 'fs/impact_heavy/626811.mp3', 'fs/impact_heavy/244983.mp3', BF + 'metal_hit_02.ogg', BF + 'metal_hit_04.ogg'],
  },
  'thud': {
    'A': ['fs/punch/162369.mp3', 'fs/punch/490769.mp3', ('fs/dumpster/812063.mp3', 0, 1.2)],
    'B': [BF + 'hit_02.ogg', BF + 'wood_hit_02.ogg', S2 + 'wood_hit_01.ogg'],
  },
  'tap': {
    'A': [BF + 'hit_05.ogg', BF + 'hit_09.ogg', BF + 'hit_10.ogg', BF + 'hit_11.ogg'],
    'B': [S1 + 'hit_01.ogg', S1 + 'hit_02.ogg', S2 + 'hit_03.ogg', S2 + 'wood_04.ogg'],
  },
  'boom': {
    'A': [('fs/explosion/482993.mp3', 0, 2.8), ('fs/explosion/568877.mp3', 0, 3.0), 'fs/explosion/446624.mp3', SF + 'explosion_01.ogg'],
    'B': [K + 'explosionCrunch_000.ogg', K + 'explosionCrunch_001.ogg', K + 'explosionCrunch_003.ogg', K + 'lowFrequency_explosion_000.ogg'],
    'C': [('fs/boom/804682.mp3', 0, 2.7), ('fs/glitch_hit/270654.mp3', 0, 2.6), 'explosion-0/explosion.wav'],
  },
  'debris': {
    'A': [('fs/debris/703248.mp3', 0, 2.4), ('fs/debris/703247.mp3', 0, 2.6)],
    'B': [BF + 'rock_falling_01.ogg', BF + 'rock_falling_03.ogg', BF + 'falling_04.ogg'],
  },
  'glass': {
    'A': ev('fs/glass_window/575211.mp3', 0, 2, 3, 4) + ['fs/glass_window/861043.mp3', 'fs/glass/221528.mp3'],
    'B': [BF + f'glass_breaking_0{i}.ogg' for i in range(1, 7)],
    'C': [S1 + 'glass_04.ogg', S1 + 'glass_05.ogg', S2 + 'glass_02.ogg', S2 + 'glass_03.ogg'],
  },
  'glassBig': {
    'A': [('fs/glass/336425.mp3', 'ev', 0), ('fs/glass_window/452667.mp3', 'ev', 0), 'fs/glass/758207.mp3', ('fs/glass/453499.mp3', 'ev', 0)],
    'B': ev('fs/glass_window/394039.mp3', 0, 3, 5, 8),
    'C': ['glass-break/glass_breaking.wav', ('fs/glass/583065.mp3', 'ev', 0), ('fs/glass/583065.mp3', 'ev', 4)],
  },
  'crack': {
    'A': [BF + 'glass_hit_01.ogg', BF + 'glass_hit_02.ogg', S1 + 'glass_01.ogg', S1 + 'glass_02.ogg'],
    'B': [S2 + 'glass_04.ogg', S2 + 'glass_01.ogg', S2 + 'glass_06.ogg'],
  },
  'splash': {
    'A': ev('fs/splash/737644.mp3', 0, 1, 2) + [('fs/splash/524524.mp3', 'ev', 2)],
    'B': [WS + f'splash_0{i}.ogg' for i in range(1, 6)],
    'C': [S1 + 'splash_01.ogg', S1 + 'splash_02.ogg'],
  },
  'slam': {
    'A': ['fs/impact_heavy/244983.mp3', 'fs/impact_heavy/626811.mp3', 'fs/metal_impact/650573.mp3'],
    'B': [('fs/boom/804682.mp3', 0, 1.8), ('fs/boom/719832.mp3', 0, 2.0)],
    'C': [('fs/boom/816376.mp3', 0, 2.2)],
  },
  'bodyfall': {
    'A': [('fs/bodyfall/417994.mp3', 0, 1.2), ('fs/body_hit/276600.mp3', 'ev', 0), ('fs/bodyfall2/504626.mp3', 'ev', 0)] + ev('fs/bodyfall2/853591.mp3', 0, 2),
    'B': [QB + 'Meat01.ogg', QB + 'Meat02.ogg', HP + 'hit20.mp3.flac'],
  },
  'countout': {
    'A': ev('fs/digital_transition/205991.mp3', 0, 1, 2, 3, 4),
    'B': [('fs/hologram/856168.mp3', 0, 1.3), 'fs/hologram/864527.mp3'],
    'C': [DG + 'phaserDown1.mp3', DG + 'phaserDown2.mp3', DG + 'phaserDown3.mp3'],
  },
  'hurt': {
    'A': ev('fs/punch/477413.mp3', 0, 1, 2),
    'B': [QB + 'Meat01.ogg', QB + 'Meat02.ogg'],
    'C': [HP + 'hit19.mp3.flac', HP + 'hit23.mp3.flac', HP + 'hit36.mp3.flac'],
  },
  'block': {
    'A': ['fs/ricochet/392975.mp3', ('fs/ricochet/523403.mp3', 'ev', 0), ('fs/ricochet/148827.mp3', 'ev', 0)],
    'B': [K + 'forceField_000.ogg', K + 'forceField_002.ogg', K + 'forceField_004.ogg'],
    'C': [(EL + 'shieldhit.wav', 0, 1.0)],
  },
  'windup': {
    'A': [('fs/charge_up/588242.mp3', 0, 0.6, {'fade': 0.12}), ('fs/charge_up/592573.mp3', 0, 0.6, {'fade': 0.12})],
    'B': [DG + 'phaserUp1.mp3', DG + 'phaserUp2.mp3', DG + 'phaserUp3.mp3'],
    'C': [('fs/charge/881271.mp3', 0, 0.62)],
  },
  'shot': {
    'A': ev('fs/plasma/331240.mp3', 0, 1, 2, 3, 4, 5),
    'B': [K + f'laserSmall_00{i}.ogg' for i in range(5)],
    'C': [('fs/blaster/466867.mp3', 'ev', 0), ('fs/blaster/478332.mp3', 'ev', 0), 'fs/plasma/683922.mp3'],
  },
  'shotHero': {
    'A': [('fs/gun_scifi/702000.mp3', 'ev', 0), ('fs/gun_scifi/867558.mp3', 'ev', 0)],
    'B': [K + f'laserLarge_00{i}.ogg' for i in range(5)],
    'C': [('fs/gun_scifi/517058.mp3', 'ev', 0)],
  },
  'spawn': {
    'A': [('fs/materialize/880773.mp3', 'ev', 0), 'fs/teleport/369062.mp3'],
    'B': [EL + 'teleport_1.wav', SF + 'teleport_01.ogg', SF + 'teleport_02.ogg'],
    'C': [('fs/teleport/241970.mp3', 0, 1.8)],
  },
  'stamp': {
    'A': ev('fs/stamp/448474.mp3', 0, 1, 2, 3, 4),
    'B': ['fs/stamp2/362622.mp3', 'fs/stamp2/362623.mp3', 'fs/stamp2/362624.mp3'],
    'C': ev('fs/stamp2/514486.mp3', 0, 1, 2, 3),
  },
  'beep': {
    'A': [('fs/beep_bomb/488813.mp3', 'ev', 0)],
    'B': [('fs/scan/202530.mp3', 0, 0.3)],
    'C': [SF + 'beep_01.ogg'],
  },
  'radio': {
    'A': ['fs/walkie/321906.mp3', 'fs/walkie/610398.mp3'],
    'B': ['fs/radio/47646.mp3', 'fs/radio/760245.mp3', ('fs/radio/524205.mp3', 0, 0.25)],
    'C': ev('fs/radio/731485.mp3', 0, 2, 3),
  },
  # ---- her powers
  'catch': {
    'A': [('fs/time_freeze/115141.mp3', 0, 0.85, {'fade': 0.25})],
    'B': [DG + 'phaseJump1.mp3', DG + 'phaseJump2.mp3', DG + 'phaseJump3.mp3'],
    'C': [DG + 'zap1.mp3', DG + 'zap2.mp3'],
  },
  'write': {
    'A': [('fs/hologram/856168.mp3', 0, 1.1, {'fade': 0.3})],
    'B': [DG + 'phaseJump4.mp3', DG + 'phaseJump5.mp3'],
    'C': ['fs/glitch_hit/375956.mp3'],
  },
  'tear': {
    'A': [('fs/debris/703247.mp3', 0, 1.6, {'fade': 0.4}), ('fs/debris/321478.mp3', 0, 0.8)],
    'B': [BF + 'rock_breaking_01.ogg', BF + 'rock_breaking_02.ogg'],
    'C': [('fs/glitch_hit/270654.mp3', 0, 1.6, {'fade': 0.4})],
  },
  'lift': {
    'A': ev('fs/digital_transition/205991.mp3', 5, 6, 7, 8),
    'B': [DG + 'phaserUp4.mp3', DG + 'phaserUp5.mp3', DG + 'phaserUp6.mp3'],
    'C': ['fs/hologram/864527.mp3'],
  },
  'throw': {
    'A': ev('fs/whoosh/342983.mp3', 1, 2, 3, 4, 5),
    'B': ev('fs/whoosh/256911.mp3', 0, 1, 2, 3),
    'C': [('fs/whoosh/449996.mp3', 0, 1.0), ('fs/whoosh/848212.mp3', 0, 1.4, {'fade': 0.3})],
  },
  'charge': {
    'A': [('fs/charge_up/592573.mp3', 0, 0.7, {'fade': 0.1})],
    'B': [('fs/charge_up/843330.mp3', 0, 0.8, {'fade': 0.15})],
    'C': [(EL + 'charge.wav', 0, 0.8, {'fade': 0.15})],
  },
  'surge': {
    'A': [('fs/plasma/881259.mp3', 'ev', 0)],
    'B': [('fs/energy_blast/873747.mp3', 'ev', 0)],
    'C': [('fs/glitch_hit/270654.mp3', 0, 2.4)],
  },
  'glitch': {
    'A': ['fs/glitch/666829.mp3', 'fs/glitch/458065.mp3', 'fs/glitch/832726.mp3', 'fs/glitch/834162.mp3'],
    'B': [DG + 'zap1.mp3', DG + 'zap2.mp3', DG + 'zapTwoTone.mp3'],
    'C': [(DG + 'spaceTrash1.mp3', 0, 0.9), (DG + 'spaceTrash2.mp3', 0, 0.9), (DG + 'spaceTrash3.mp3', 0, 0.9)],
  },
  'freeze': {
    'A': [('fs/time_freeze/381822.mp3', 0, 2.4, {'fade': 0.5})],
    'B': ['fs/time_freeze/115141.mp3'],
    'C': [('fs/reverse/446010.mp3', 'ev', 0)],
  },
  'tag': {
    'A': [KI + 'select_001.ogg', KI + 'select_002.ogg'],
    'B': [KI + 'tick_001.ogg', KI + 'tick_002.ogg'],
    'C': [('fs/scan/202530.mp3', 0, 0.3)],
  },
  'hang': {
    'A': [('fs/data/773832.mp3', 4, 6.2, {'fade': 0.5})],
    'B': [('fs/data/789056.mp3', 2, 4.2, {'fade': 0.5})],
    'C': [('fs/data/451343.mp3', 0, 2.2, {'fade': 0.5})],
  },
  'release': {
    'A': [('fs/boom/804682.mp3', 0, 2.7)],
    'B': [('fs/glitch_hit/270654.mp3', 0, 3.0)],
    'C': [('fs/boom/719831.mp3', 0, 3.0, {'fade': 0.8})],
  },
  'gate': {
    'A': ['fs/powerdown/159399.mp3'],
    'B': [('fs/powerdown/348249.mp3', 'ev', 0)],
    'C': [K + 'doorOpen_000.ogg', K + 'doorOpen_001.ogg'],
  },
  # ---- interface and story
  'rem': {
    'A': ['fs/chime/876010.mp3', 'fs/chime/876011.mp3'],
    'B': [KI + 'select_003.ogg', KI + 'select_004.ogg'],
    'C': [('fs/ui_confirm/542044.mp3', 0, 0.35)],
  },
  'levelup': {
    'A': [('fs/chime/878601.mp3', 'ev', 0)],
    'B': [KI + 'confirmation_004.ogg'],
    'C': [('fs/success/706753.mp3', 0, 2.4, {'fade': 0.6})],
  },
  'win': {
    'A': [('fs/success/706753.mp3', 'ev', 0)],
    'B': [('fs/success/438935.mp3', 'ev', 0)],
    'C': [('fs/chime/878601.mp3', 'ev', 0)],
  },
  'ink': {
    'A': [('fs/tattoo/714971.mp3', 2, 2.9, {'fade': 0.2})],
    'B': [('fs/ink_buzz/221589.mp3', 0, 0.9, {'fade': 0.2})],
    'C': [('fs/tattoo/867765.mp3', 0, 0.9, {'fade': 0.2})],
  },
  'ui': {
    'A': ['fs/ui_click/253168.mp3'],
    'B': [('fs/ui_click/546974.mp3', 0, 0.34)],
    'C': [KI + 'click_001.ogg', KI + 'click_002.ogg'],
  },
  'evict': {
    'A': [('fs/time_freeze/711356.mp3', 0, 1.8, {'fade': 0.5})],
    'B': [('fs/glitch_hit/843655.mp3', 0, 2.0, {'fade': 0.5})],
    'C': [('fs/glitch/371603.mp3', 'ev', 0)],
  },
}

# ambience beds: (path, start, seconds, crossfade); 'hum' is her hold texture (mono)
LOOPS = {
  'rain':  ('rain-gutter-loop/rain-gutter-loop_0.mp3', 6, 24, 2.0),
  'city':  ('scifi-city-ambient-loop/busy_cyberworld.ogg', 2, 20, 2.0),
  'water': ('100-cc0-sfx-2/x/sfx100v2_loop_water_03.ogg', 0.3, 7.6, 1.2),
  'hum':   ('fs/energy_hum/812392.mp3', 3, 8, 1.0),
}

# decode priority (higher first): beds, then the sounds of the first minute of play
PRIORITY = {'rain': 9, 'city': 9, 'hum': 8, 'ui': 7, 'lift': 7, 'throw': 7, 'hit': 7, 'hitMetal': 7, 'tap': 6, 'glass': 6, 'thud': 6,
            'shot': 6, 'hurt': 6, 'windup': 6, 'bodyfall': 6, 'countout': 6, 'radio': 5, 'catch': 5, 'shotHero': 5, 'spawn': 5}

# where each download came from (for docs/audio/CREDITS.md); every pack and sound is CC0
OGA = {
  '100-cc0-sfx': '100 CC0 SFX (rubberduck)', '100-cc0-sfx-2': '100 CC0 SFX #2 (rubberduck)',
  '75-cc0-breaking-falling-hit-sfx': '75 CC0 breaking/falling/hit sfx (rubberduck)', '50-cc0-sci-fi-sfx': '50 CC0 Sci-Fi SFX (rubberduck)',
  'sci-fi-sounds': 'Sci-fi Sounds (Kenney)', 'interface-sounds': 'Interface Sounds (Kenney)', 'impact': 'Impact (qubodup)',
  '37-hitspunches': '37 hits/punches (Independent.nu)', 'electricity-game-sound-pack': 'Electricity game sound pack',
  '63-digital-sound-effects-lasers-phasers-space-etc': '63 Digital sound effects (Kenney)', '40-cc0-water-splash-slime-sfx': '40 CC0 water/splash/slime SFX (rubberduck)',
  'glass-break': 'Glass Break', 'explosion-0': 'Explosion', 'rain-gutter-loop': 'Rain gutter loop', 'scifi-city-ambient-loop': 'Sci-fi city ambient loop (busy cyberworld)',
}
