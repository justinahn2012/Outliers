// Chapter 5 — THE TIDELINES (Act 2). docs/story/CHAPTERS.md.
// The agreed sea over the old basin. She writes a path down through it: under the sea the Tidelines stand dry in the
// mud, brick and timber that nothing can edit, tables still set. Then every holder writes the sea back and she runs.
import * as THREE from 'three';
import { deskLamp, paperDrift } from '../kit2.js';
import { seaWalls, seaPlane, tideHouse, tableSet, plaque, gasLamp } from '../kit3.js';
import { G } from '../state.js';

// under the sea: no rain, teal gloom, the old lamps still lit
const UNDER = ['#3a7a86', 0.55, 0.12, '#0a2228', 0.03, 1.35, 0.0, 10, 0.1];
const world = {
  seed: 5052,
  zones: [
    { id: 'wall', name: 'BASIN WALL', kind: 'street', rects: [[-24, 24, -14, 8, { noN: true }]], start: [0, 4], h: [8, 13], store: ['bar', 'pawn', 'repair'], floor: 'concrete_pavement',
      props: [['car', -16, 2, 1.6], ['barrier', -6, -6, 0.2], ['barrier', 8, -4, 1.3], ['crate', 20, 4, 0.2], ['crate', 20.6, 3.3, 1.1], ['trash', -22, 5, 0], ['barrel', 14, -10, 0], ['barrel', 14.6, -10.5, 1], ['bag', -18, -10, 0], ['box', 4, 5, 0], ['utility', 22.5, -4, -Math.PI / 2]] },
    { id: 'drowned', name: 'THE DROWNED STREET', kind: 'basin', dark: true, indoor: true, bare: true, lamps: false, cables: false, atmo: UNDER, rects: [[-4.5, 4.5, -74, -14, { noW: true, noE: true, noS: true }]], start: [0, -17], h: [5, 7],
      props: [['crate', -3.4, -30, 0.2], ['barrel', 3.4, -40, 0], ['barrel', 2.9, -40.6, 1], ['box', -3.3, -52, 0], ['box', -3.5, -52.7, 1], ['drum', 3.4, -64, 0]] },
    { id: 'square', name: 'TIDELINES SQUARE', kind: 'basin', dark: true, indoor: true, bare: true, cables: false, lampStep: 13, atmo: UNDER, rects: [[-24, 24, -110, -74]], start: [0, -77], h: [6, 9], noStore: true,
      props: [['crate', -20, -80, 0.2], ['crate', -19.3, -80.7, 1.1], ['barrel', 20, -104, 0], ['barrel', 20.6, -104.5, 1], ['box', -12, -100, 0], ['box', 14, -86, 0], ['drum', -21, -106, 0], ['bag', 10, -106, 0]] },
    { id: 'house', name: 'HOUSE 4471', kind: 'room', dark: true, indoor: true, atmo: ['#7a5a3a', 0.45, 0.0, '#140d08', 0.012, 1.2, 0.0, 0, 0.0], rects: [[-6, 6, -124, -110]], start: [0, -112], wallH: 4.2, lamps: false, wall: 'plaster_wall', wallTint: '#a89a86', hallLamps: false, props: [] },
    { id: 'closing', name: 'THE CLOSING', kind: 'basin', dark: true, indoor: true, bare: true, lamps: false, cables: false, atmo: UNDER, rects: [[-4, 4, -204, -124, { noW: true, noE: true }]], start: [0, -127], h: [5, 7],
      props: [['crate', -2.9, -150, 0.2], ['barrel', 2.9, -166, 0], ['box', -2.9, -182, 0], ['drum', 2.9, -192, 0]] },
  ],
  gates: [
    { x0: -4.5, x1: 4.5, at: -14 },
    { x0: -4.5, x1: 4.5, at: -74 },
    { x0: -5, x1: 5, at: -110 },
    { x0: -4, x1: 4, at: -124 },
  ],
  exit: [0, -200],
  build(C, H) {
    // the sea at the wall: a curtain from one side of the quay to the other. When she writes it down it parts.
    const curtain = [seaPlane(C, H, -24, -14.2, -4.7, -14.2, 10), seaPlane(C, H, -4.7, -14.2, 4.7, -14.2, 10), seaPlane(C, H, 4.7, -14.2, 24, -14.2, 10)];
    const mid = curtain[1];
    const prev = C.L.updateExtra;
    C.L.updateExtra = (dt, center) => { if (prev) prev(dt, center); const open = (G.unlocked || 0) >= 1 || G.zone >= 1; mid.position.y += ((open ? -11 : 4.6) - mid.position.y) * Math.min(1, dt * 1.5); mid.visible = mid.position.y > -10; };
    // the drowned street and the closing: walls of sea either side of the path she wrote
    seaWalls(C, H, -4.55, 4.55, -74, -14, 11);
    seaWalls(C, H, -4.05, 4.05, -204, -124, 11);
    for (let z = -24; z > -72; z -= 12) { tideHouse(C, H, -4.3, z, Math.PI / 2, 4400 + Math.round(-z), z % 24 === 0); tideHouse(C, H, 4.3, z - 6, -Math.PI / 2, 4401 + Math.round(-z), z % 36 === 0); }
    // the square: houses standing in the mud, the lamps still lit (lights under the water)
    const fronts = [[-18, -109.6, 0, 4462], [-8, -109.6, 0, 4468], [10, -109.6, 0, 4473], [18, -109.6, 0, 4475], [-23.6, -92, Math.PI / 2, 4450], [-23.6, -82, Math.PI / 2, 4452], [23.6, -96, -Math.PI / 2, 4480], [23.6, -84, -Math.PI / 2, 4482]];
    for (const [x, z, ry, n] of fronts) tideHouse(C, H, x, z, ry, n, n % 3 !== 0);
    for (const [x, z] of [[-14, -78], [14, -78], [-20, -96], [20, -90], [-6, -104], [8, -104], [4, -94]]) gasLamp(C, H, x, z);
    for (let z = -20; z > -72; z -= 13) gasLamp(C, H, (z % 26 === 0 ? -3.4 : 3.4), z);
    for (let z = -134; z > -200; z -= 16) gasLamp(C, H, (z % 32 === 0 ? -3.2 : 3.2), z);
    plaque(C, H, 'TIDELINES · EBB ROW', 0, 4.6, -109.3, 0, 4, 0.8);
    deskLamp(C, H, -14, -88); deskLamp(C, H, 16, -100); deskLamp(C, H, 12, -80);
    paperDrift(C, H, [[-24, 24, -110, -74]], 60);
    // house 4471: the parlor's twin. A table still set, a stove, the policy framed, a photo.
    tableSet(C, H, 0, -117);
    const stove = H.mesh(new THREE.BoxGeometry(1.2, 1.1, 0.8), new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.6, metalness: 0.5 }), -4.6, 0.55, -122.8); H.stat(-4.6, 0.55, -122.8, 0.6, 0.55, 0.4);
    plaque(C, H, 'POLICY 4471 · EBB ROW', -4.6, 2.4, -123.7, 0, 1.6, 0.6, '#3a2a1c', '#e8dcc4');
    deskLamp(C, H, 4.2, -121.6);
    C.addSpot(0, 3.2, -117, 0xffb070, 10, 9, 2);
  },
};

export const CH5 = {
  num: 5, act: 2, title: 'THE TIDELINES', place: 'THE OLD BASIN · CANTOR SOUND · 2061', world,
  powers: 'all',
  zones: [
    { // 0 BASIN WALL
      spawns: [[-22, 6], [22, 6], [-22, -10], [22, -10], [0, 7]],
      enter: [['rem', 'The old basin. Lights under the water.'], ['null', 'I\'ve seen them from below.'], ['rem', 'Have you.'],
        ['rook', 'There\'s nothing down there, Calloway. It\'s the sea. It\'s been the sea for nine years.']],
      steps: [
        { kind: 'wave', sub: 'THE HARBOUR WALL', list: ['counter', 'marksman', 'lobber', 'clerk', 'counter'],
          say: [['radio', 'Heat on the basin wall. She\'s looking at the water.']] },
        { kind: 'hold', sub: 'WRITE THE SEA DOWN', label: 'WRITING', hum: 'seaWrite', at: [0, -10], r: 5, time: 16, list: ['counter', 'counter'], trickle: ['counter', 'marksman', 'lobber', 'warden'], every: 5, cap: 5,
          say: [['rem', 'Stand at the edge and disagree with it. Louder than they agree.'], ['radio', 'She\'s writing the basin. Every officer on the wall, write it back.']] },
      ],
      clear: [['null', 'It moved.'], ['rem', 'It\'s agreed. You disagreed louder. Go, before they agree again.']],
      next: 'DOWN THROUGH THE SEA',
      frags: [[-23.4, 7.4, 'Looking up through green water at a street lamp. Breath held. A hand round your ankle.'], [23.4, -13, 'Moth\'s chair creaking. "Again?" "Again."']],
    },
    { // 1 THE DROWNED STREET
      spawns: [[-3, -72], [3, -72], [0, -70], [-3, -46], [3, -36]],
      enter: [['rem', 'Don\'t touch the walls. They\'re the sea, and they know it.'], ['null', 'Brick. Timber. Nothing down here renders. It\'s just here.']],
      steps: [
        { kind: 'wave', sub: 'DIVERS', list: ['diver', 'diver', 'counter', 'diver'],
          say: [['radio', 'Divers down. Bring her up.']] },
        { kind: 'wave', sub: 'MORE DIVERS', list: ['diver', 'diver', 'diver', 'marksman', 'lobber'] },
      ],
      clear: [['rem', 'The square\'s ahead. Everything they had is still where they left it.']],
      next: 'TIDELINES SQUARE',
      frags: [[-3.6, -16, 'A girl with a skipping rope counting to a hundred. She got to ninety-nine every time.']],
    },
    { // 2 TIDELINES SQUARE
      spawns: [[-22, -108], [22, -108], [0, -108], [-22, -76], [22, -76]],
      enter: [['null', 'Washing on a line. Under the sea. It\'s dry.'], ['rem', 'Read what they wrote down. Paper doesn\'t drown.']],
      steps: [
        { kind: 'search', sub: 'READ THE TIDELINES', label: 'READ', list: ['diver', 'counter'], trickle: ['diver', 'diver', 'marksman', 'lobber'], every: 8, cap: 4,
          spots: [[-14, -87.4, 'A school register, 2052. Form 3. Thirty-one names, every one marked present on the last day.'],
            [16, -99.4, 'A shop ledger. Hesketh, chandler. Credit to KIT: one loaf, one candle. Paid next week. It never says paid.'],
            [12, -79.4, 'A lodging book. Room 2, over the chandler\'s: a young man under his street name. In the margin, a woman\'s hand has written his real one, and scratched it out.']],
          say: [['radio', 'There is no square in the basin. Divers, report.'], ['radio', '...Report.']] },
      ],
      clear: [['null', 'They were all here. All of them at once. And then nobody looked.'], ['rem', 'Ebb Row is the north side. Blue door.']],
      next: 'HOUSE 4471',
      onClear: 'lodging',
      frags: [[23.4, -76, 'A woman in green ink, writing her son\'s name in a margin. Then the scratch of the nib, through it.']],
    },
    { // 3 HOUSE 4471
      spawns: [[0, -123]], dark: true,
      enter: [['null', 'Moth\'s house.'], ['rem', 'His mother\'s.']],
      steps: [
        { kind: 'search', sub: 'EBB ROW, NUMBER 4471', label: 'LOOK', list: [],
          spots: [[-4.6, -121.6, 'The policy\'s twin, framed over the stove. 4471, Ebb Row. Calloway & Hesketh, adjusters.'],
            [4.2, -120.4, 'A photograph on the mantel: a boy with ink on his fingers, on this step. On the back, M., 2041.']] },
      ],
      clear: [['rem', 'Sixty thousand. Chips ran late down here: salt, old iron, too many people like you. The city stopped waiting for them.'],
        ['rem', 'Every tick it went on without them, a little more, until there was nobody left to wait for.'],
        ['rem', 'Everything built after forty-nine is made to match its record. A body too. Close the record and the body has nothing left to match.'],
        ['rem', 'It needed a story for the gap. It agreed on a flood.'], ['null', 'And Moth?'], ['rem', 'Nothing in him to delete. He walked up out of the sea with his mother\'s policy.'],
        ['radio', 'All holders. Write the basin back. Now.'], ['null', '...Back door.']],
      next: 'THE BACK DOOR',
      onClear: 'house',
      frags: [[5.4, -111, 'A blue door. A woman painting it, a boy with the tin.']],
    },
    { // 4 THE CLOSING
      spawns: [[-2.5, -202], [2.5, -202], [0, -200], [-2.5, -180], [2.5, -170]],
      enter: [['rem', 'Run.']],
      steps: [
        { kind: 'flood', sub: 'OUTRUN THE SEA', x0: -4, x1: 4, from: -121, to: [0, -199], speed: 4.2, wait: 2.5, dmg: 9, list: ['diver', 'diver'], trickle: ['diver', 'diver'], every: 7, cap: 3,
          go: [['radio', 'Every holder. The basin is sea. The basin has always been sea.']], out: [['null', 'Out.']] },
      ],
      clear: [['rem', 'They\'ll say it was a tide.'], ['rook', 'Calloway? You\'re soaked. There\'s a Halden timetable pinned in my office. Same one as fifty-nine. The boat still runs.']],
      next: 'THE BASIN STAIR',
      frags: [[3.2, -203, 'The Halden charter timetable. Departures 06:00, 18:00. In the margin, your handwriting: "One way."']],
    },
  ],
  near: [],
  ending: [['moth', 'You\'re wet.'], ['null', 'I found your house, Moth. Ebb Row. The blue door.'], ['moth', '...My mother painted it. I held the tin.'], ['moth', '{MARKS}'], ['null', 'You signed for the bread.'], ['moth', 'Somebody had to. Arm.']],
  endingInformant: [],
  quote: 'Tables still set.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'That door was green.'], ['rem', 'It\'s blue. It\'s always been blue.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The street wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
