// Chapter 7 — THE RECOUNT (Act 3 · + the replay). docs/story/CHAPTERS.md.
// Weil calls Final Count for dawn on the fourth day: a lockdown of the whole city that never lifts. A sighting by
// anyone is a sighting by everyone, and officers search rooms, Pier 9's dry rooms included. She gets the eleven out
// and down into the dry rooms under the sea, where nothing can post. Rook has turned one more witness.
import * as THREE from 'three';
import { figure, countBoard, bigSign, deskLamp } from '../kit2.js';
import { liveWall, plaque, gasLamp, floodMast } from '../kit3.js';
import { G } from '../state.js';

const world = {
  seed: 7061,
  zones: [
    { id: 'under', name: 'UNDER PIER 9', kind: 'room', indoor: true, warm: true, rects: [[-8, 8, -12, 12]], start: [0, 9], wallH: 4.4, wall: 'factory_brick', wallTint: '#8a7a6a', hallLamps: false, lamps: false,
      atmo: ['#7a5a3a', 0.5, 0.0, '#140d08', 0.012, 1.2, 0.0, 0, 0.0], props: [['crate', -6.5, -9, 0.2], ['crate', -5.8, -9.7, 1.1], ['barrel', 6.5, 10, 0], ['box', 6.4, -10, 0], ['bag', -6.6, 6, 0]] },
    { id: 'harrow', name: 'HARROW, LOCKED', kind: 'street', census: true, rects: [[-9, 9, -84, -12]], start: [0, -15], h: [9, 15], store: ['noodles', 'mart', 'laundry', 'repair', 'pawn'],
      props: [['car', 5.2, -26, 0.05], ['car', -5, -46, Math.PI], ['car', 5.4, -66, 0.1], ['barrier', -2, -36, 0.3], ['barrier', 2, -56, 1.3], ['trash', 7.6, -20, 0], ['trash', -7.6, -60, 0], ['box', 7.2, -42, 0], ['barrel', -6.8, -30, 0], ['crate', -6.9, -76, 0.2], ['utility', -8, -50, Math.PI / 2]] },
    { id: 'plaza', name: 'THE PLAZA COUNT', kind: 'plaza', census: true, rects: [[-26, 26, -128, -84]], start: [0, -87], h: [12, 20],
      props: [['barrier', -12, -96, 0.2], ['barrier', 12, -98, -0.2], ['barrier', -6, -116, 1.4], ['crate', -22, -122, 0.1], ['crate', 23, -90, 0.4], ['barrel', 24, -122, 0], ['drum', -24, -90, 0], ['box', -17, -106, 0], ['box', 18, -106, 0], ['car', -19, -100, 0.3], ['car', 19, -118, 2.9]] },
    { id: 'roof', name: 'ROOK\'S ROOF', kind: 'yard', rects: [[26, 32, -112, -104, { name: 'FIRE STAIR' }], [32, 56, -124, -96]], start: [28, -108], h: [2.5, 5], floor: 'tarred_gravel', lamps: false, noStore: true, bare: true, lit: 0.15, cables: false, masts: false,
      props: [['crate', 34, -98, 0.2], ['crate', 34.7, -98.6, 1.1], ['barrel', 54, -98, 0], ['box', 54, -122, 0], ['drum', 34, -122, 0], ['bag', 44, -122, 0]] },
  ],
  gates: [
    { x0: -8, x1: 8, at: -12 },
    { x0: -9, x1: 9, at: -84 },
    { x0: -112, x1: -104, at: 26, alongZ: true },
  ],
  exit: [50, -104],
  build(C, H) {
    // the dry rooms under Pier 9: cots, oil lamps, the eleven's things
    for (const [x, z] of [[-5, -4], [5, -4], [-5, 4]]) { H.mesh(new THREE.BoxGeometry(2, 0.4, 0.9), new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.9 }), x, 0.2, z); H.stat(x, 0.2, z, 1, 0.2, 0.45); }
    for (const [x, z] of [[-6, 0], [6, 0], [0, -9], [0, 8], [-5, 8], [5, -8]]) C.addSpot(x, 3.0, z, 0xffb070, 9, 10, 2);
    deskLamp(C, H, 4.6, 6.4);
    figure(C, H, 'uncounted', -2, 1, 0.3); figure(C, H, 'uncounted', 2.4, -1, -0.4, { f: true }); figure(C, H, 'uncounted', -4, -7, 0.1, { pose: 'crouch' });
    // Harrow under lockdown: the feed on the buildings, FINAL COUNT everywhere
    bigSign(C, H, 'FINAL COUNT · DAWN · DAY FOUR', '#ff9a1a', -8.6, 7.8, -64, Math.PI / 2, 9, 1.0, 'STAY INDOORS · STAND AT YOUR WINDOW · BE COUNTED');
    liveWall(C, H, 8.6, 9, -40, -Math.PI / 2, 8, 4.4, 'REGISTRAR C. WEIL · FINAL COUNT');
    // the plaza: the count, the basin steps down at the north-west corner
    countBoard(C, H, 0, 9.2, -127.6, 0, 16, 5.6, () => { const n = 4118227 - (G.stats ? G.stats.kills : 0); return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}\nFINAL COUNT`; });
    const step = new THREE.MeshStandardMaterial({ color: 0x4a4844, roughness: 0.85 });
    for (let k = 0; k < 6; k++) H.mesh(new THREE.BoxGeometry(6, 0.12, 0.6), step, -19, -0.06 - k * 0.18, -122 - k * 0.6, 0, false);
    plaque(C, H, 'BASIN STEPS · NO ACCESS', -19, 2.2, -127.3, 0, 3.6, 0.7);
    gasLamp(C, H, -23, -120);
    // Rook's roof: a tarpaper roof with skylights, the camera on a tripod, one more witness beside him
    floodMast(C, H, 55, -124, 7, 0xffbf80, -0.8);
    // roof furniture: a water tank on legs, vents, an AC bank, a parapet on the street side
    const zinc = new THREE.MeshStandardMaterial({ color: 0x4a4e52, roughness: 0.5, metalness: 0.7 });
    H.mesh(new THREE.CylinderGeometry(1.4, 1.4, 2.2, 18), new THREE.MeshStandardMaterial({ color: 0x3a2c20, roughness: 0.85 }), 36, 2.6, -100); H.statCyl(36, 1.5, -100, 1.5, 3);
    for (const [lx, lz] of [[35, -101], [37, -101], [35, -99], [37, -99]]) H.mesh(new THREE.BoxGeometry(0.15, 1.5, 0.15), zinc, lx, 0.75, lz);
    for (const [vx, vz] of [[42, -98.5], [45, -98.5], [53, -116], [53, -119]]) { H.mesh(new THREE.BoxGeometry(1.1, 0.9, 1.1), zinc, vx, 0.45, vz); H.stat(vx, 0.45, vz, 0.55, 0.45, 0.55); }
    H.mesh(new THREE.BoxGeometry(24, 0.9, 0.35), new THREE.MeshStandardMaterial({ color: 0x5a5650, roughness: 0.9 }), 44, 0.45, -123.8); H.stat(44, 0.45, -123.8, 12, 0.45, 0.18);
    figure(C, H, 'rook', 48, -110, -2.2); figure(C, H, 'uncounted', 49.6, -111.2, -2.6, { f: true });
    deskLamp(C, H, 46.4, -112.4);
  },
};

const ELEVEN = [[-3, 2], [3, 2], [-1, 5], [1.6, 5.4], [-4, 6], [4, 6.2], [0, 8], [-2.6, -2], [2.6, -2.4], [-5, -6], [5, -6]];
export const CH7 = {
  num: 7, act: 3, title: 'THE RECOUNT', place: 'UNDER PIER 9 · CANTOR SOUND · DAY FOUR', world,
  powers: 'all',
  zones: [
    { // 0 UNDER PIER 9
      spawns: [[0, -11], [-7, -11], [7, -11]], dark: true,
      enter: [['weil', 'Final Count. Dawn, day four. A sighting by anyone is a sighting by everyone. Stand at your window and be counted.'],
        ['moth', 'They\'re searching rooms. Ours too. Get them to the basin, the steps under the plaza. Nothing can post down there.'],
        ['null', 'Eleven people across a city that\'s looking.'], ['rem', 'You\'ve done harder. You don\'t remember it, but you have.'], ['moth', 'When it seals, that\'s it. Nobody new, nobody back, nobody dies, and nothing that happened before is kept. They\'ll never find us after that. Nobody will look.']],
      steps: [
        { kind: 'wave', sub: 'THEY\'RE IN THE DRY ROOMS', list: ['counter', 'counter', 'marksman'],
          say: [['radio', 'Pier 9 dry rooms. Heat. Search it all.']] },
      ],
      clear: [['null', 'Up. Quietly. Stay behind me.']],
      next: 'HARROW, LOCKED',
      frags: [[7.4, 11.4, 'A tally on the parlor wall you don\'t remember starting. Forty-one marks. Then forty-two.']],
    },
    { // 1 HARROW, LOCKED
      spawns: [[-7, -82], [7, -82], [0, -80], [7.5, -40], [-7.5, -28]],
      enter: [['rem', 'Everyone at a window is a camera now. Stay out of their eyes. If the bar fills, everyone sees you.'], ['null', 'I go first. Then them.']],
      steps: [
        { kind: 'sight', sub: 'HARROW IS LOOKING', to: [0, -80], r: 3.5, range: 8.5, list: [],
          witnesses: [[-7.6, -24, 1.2], [7.6, -32, -1.6], [-7.6, -42, 1.9], [7.4, -52, -1.2], [-7.6, -62, 1.4], [7.6, -70, -2.0], [0, -48, 3.14]],
          posts: ['counter', 'counter', 'marksman'], sighted: [['radio', 'Sighting, Harrow. Every post.']] },
      ],
      clear: [['rem', 'Nobody saw you. Everybody nearly did.'], ['null', 'Plaza next. Bring them.']],
      next: 'THE PLAZA COUNT',
      frags: [[-8.4, -13, 'A woman at a window, looking straight at you. She didn\'t report it. She drew her curtain.']],
    },
    { // 2 THE PLAZA COUNT
      spawns: [[-24, -126], [24, -126], [0, -126], [-25, -100], [25, -100], [-25, -86], [25, -86]],
      enter: [['moth', 'Basin steps, far corner. Keep them moving and keep the officers off them.'], ['rem', 'Four million one hundred and eighteen thousand. Look at it. It doesn\'t include them.']],
      steps: [
        { kind: 'escort', sub: 'BRING THE ELEVEN ACROSS', to: [-19, -121], r: 5, party: ELEVEN.map(([x, z]) => [x, z - 88]), list: ['counter', 'marksman'], trickle: ['counter', 'counter', 'marksman', 'lobber', 'warden', 'clerk'], every: 6, cap: 5,
          out: [['moth', 'Down. Go on. All the way down.'], ['rem', 'Nothing can post down there. They\'re safe as long as nobody looks.']] },
      ],
      clear: [['null', 'Eleven.'], ['moth', 'Twelve. You\'re one of us whether you like it or not. Go and see Rook.'], ['rem', 'Fire stair on the east side.']],
      next: 'ROOK\'S ROOF',
      frags: [[25.4, -127, 'The plaza count when you were twelve. Four million, two hundred. It used to go up.']],
    },
    { // 3 ROOK'S ROOF
      spawns: [[55, -98], [55, -122], [33, -98], [33, -122]],
      enter: [['rook', 'Calloway. Up here. I\'ve got someone you should meet.']],
      steps: [
        { kind: 'wave', sub: 'THEY FOUND THE ROOF', list: ['counter', 'marksman', 'warden', 'counter', 'lobber'] },
        { kind: 'walk', sub: 'TALK TO ROOK', to: [47, -108.4], r: 2.4, list: [] },
      ],
      clear: [['rook', 'Showed her the film. The Tidelines register, every page. She believes her own eyes now. It works. One at a time.'],
        ['null', 'We don\'t have the time.'], ['rook', 'Then stop it. Pull the Auditor off the board. Black out her feed. Smash the Abacus.'], ['null', 'The Recount doesn\'t need an Auditor. The seal belongs to the office, not to her. And every chip in the city keeps the Ledger. Break one and nine thousand others still have it.'], ['rook', 'You\'ve got the policy in your pocket. The boy\'s. Weil\'s son.'],
        ['rem', 'Play it on every screen and she stops. Maybe.'], ['null', '...No. Not like that.'], ['rook', 'Then what?'], ['null', 'The Cold Room. Where they keep what nobody\'s looking at.']],
      next: 'THE COLD ROOM',
      onClear: 'witness',
      frags: [[55.4, -123, 'A frozen door under the Registry. COLD ROOM. Your hand on the handle. You\'ve already been in.']],
    },
  ],
  near: [],
  ending: [['moth', 'They\'re down. All eleven.'], ['moth', '{MARKS}'], ['null', 'Moth, how many times have I sat here?'], ['moth', 'Arm.'], ['null', 'How many?'], ['moth', '...More than I like. Hold still.']],
  endingInformant: [],
  quote: 'It works. One at a time. We don\'t have the time.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'The plaza was bigger.'], ['rem', 'It was never bigger.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The city wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
