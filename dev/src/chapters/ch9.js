// Chapter 9 — THE ABACUS (Act 3 twist begins). docs/story/CHAPTERS.md.
// The old Harbour Exchange: the Abacus, the one place every record is in reach at once. Weil is here, LIVE. She records
// on the Abacus's recorder, writes herself in, and the player performs the last Root Access: every record tagged, one
// tick. The count runs down to 1. Then the rain stops.
import * as THREE from 'three';
import { bigSign, countBoard, deskLamp, scanArch } from '../kit2.js';
import { abacus, liveWall, plaque, floodMast, desks } from '../kit3.js';
import { G } from '../state.js';

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const count = () => G.wipeCount ?? (4118227 - (G.stats ? G.stats.kills : 0));
const world = {
  seed: 9061,
  zones: [
    { id: 'street', name: 'EXCHANGE STREET', kind: 'street', census: true, rects: [[-9, 9, -60, 24]], start: [0, 20], h: [12, 22], store: ['bar', 'pharmacy', 'mart', 'pawn'],
      props: [['car', 5.2, 8, 0.05], ['car', -5, -12, Math.PI], ['car', 5.4, -40, 0.1], ['barrier', -2, -24, 0.3], ['barrier', 2, -4, 1.3], ['trash', 7.6, 14, 0], ['trash', -7.6, -34, 0], ['box', 7.2, -20, 0], ['barrel', -6.8, 2, 0], ['crate', -6.9, -54, 0.2], ['drum', 6.9, -56, 0], ['utility', -8, -26, Math.PI / 2]] },
    { id: 'steps', name: 'THE EXCHANGE STEPS', kind: 'plaza', census: true, rects: [[-26, 26, -104, -60]], start: [0, -63], h: [14, 22],
      props: [['barrier', -12, -70, 0.2], ['barrier', 12, -72, -0.2], ['barrier', -6, -94, 1.4], ['crate', -22, -98, 0.1], ['crate', 23, -66, 0.4], ['barrel', 24, -98, 0], ['drum', -24, -66, 0], ['box', -17, -84, 0], ['box', 18, -84, 0], ['car', -19, -76, 0.3], ['car', 19, -92, 2.9]] },
    { id: 'floor', name: 'THE TRADING FLOOR', kind: 'hall', indoor: true, census: true, rects: [[-5, 5, -112, -104, { name: 'EXCHANGE DOORS' }], [-24, 24, -150, -112]], start: [0, -107], wallH: 10, colStep: 12, wall: 'granite_tile', wallTint: '#b8b0a2', keepClear: [[0, -132, 9]],
      props: [['crate', -22, -148, 0.2], ['crate', 22, -114, 0.4], ['barrel', 22, -148, 0], ['barrel', 21.4, -147.4, 1], ['box', -22, -114, 0], ['drum', 0, -148, 0], ['box', -12, -140, 0], ['box', 12, -124, 0]] },
    { id: 'abacus', name: 'THE ABACUS', kind: 'hall', indoor: true, warm: true, rects: [[-5, 5, -158, -150, { name: 'THE COUNTING HOUSE' }], [-16, 16, -188, -158, { pitch: 40, zoom: 1.22, ahead: 3 }]], start: [0, -153], wallH: 10, columns: false, wall: 'granite_tile', wallTint: '#a89a84', props: [] },
  ],
  gates: [
    { x0: -9, x1: 9, at: -60 },
    { x0: -5, x1: 5, at: -104 },
    { x0: -5, x1: 5, at: -150 },
  ],
  exit: [0, -176],
  build(C, H) {
    bigSign(C, H, 'HARBOUR EXCHANGE', '#ffd7a0', 0, 11, -103.6, 0, 11, 1.6, 'EST. 1871 · EVERY ACCOUNT SETTLED');
    liveWall(C, H, -25.6, 11, -82, Math.PI / 2, 14, 7, 'REGISTRAR C. WEIL · LIVE · FINAL COUNT');
    liveWall(C, H, 8.6, 9, -24, -Math.PI / 2, 8, 4.4, 'FINAL COUNT · DAWN · DAY FOUR');
    scanArch(C, H, 0, -104.4, 4);
    countBoard(C, H, 25.6, 9, -84, -Math.PI / 2, 14, 5, () => `${fmt(count())}\nFINAL COUNT`);
    // the trading floor: the old pit rails, desks, the boards
    desks(C, H, -23, 23, -148, -114, 5.6, 6, [[0, -132, 9], [0, -110, 4]]);
    const brass = new THREE.MeshStandardMaterial({ color: 0x6a5530, roughness: 0.35, metalness: 0.9 });
    const ring = H.mesh(new THREE.TorusGeometry(7, 0.08, 6, 48), brass, 0, 1.0, -132, 0, false); ring.rotation.x = Math.PI / 2;
    countBoard(C, H, -23.6, 7, -132, Math.PI / 2, 14, 4.6, () => `${fmt(count())}\nTHE ABACUS`);
    floodMast(C, H, -22, -116, 9, 0xd8f2ff, 2.4); floodMast(C, H, 22, -146, 9, 0xd8f2ff, -0.8);
    // the counting house: the Abacus, its recorder, the rail
    abacus(C, H, 0, -182, 18, 8);
    for (const [lx, lz] of [[-10, -164], [10, -164], [-10, -176], [10, -176], [0, -170]]) C.addSpot(lx, 6, lz, 0xffc27a, 10, 12, 2);
    deskLamp(C, H, -8, -176); deskLamp(C, H, 8, -176);
    plaque(C, H, 'THE ABACUS · ALL ACCOUNTS', 0, 0.62, -181.2, 0, 5, 0.55, '#ffd7a0', '#14100a');   // a brass nameplate on the plinth
    countBoard(C, H, 15.6, 6, -172, -Math.PI / 2, 10, 4, () => `${fmt(count())}`);
  },
};

export const CH9 = {
  num: 9, act: 3, title: 'THE ABACUS', place: 'THE HARBOUR EXCHANGE · CANTOR SOUND · DAWN, DAY FOUR', world,
  powers: 'all',
  zones: [
    { // 0 EXCHANGE STREET
      spawns: [[-7, -58], [7, -58], [0, -56], [7.5, -30], [-7.5, -18], [7.5, 0], [-7.5, 12]],
      enter: [['weil', 'Dawn, day four. Final Count. Cantor Sound, stand at your windows.'], ['rem', 'She\'s at the Exchange. LIVE.'], ['rook', 'Every officer in the city is between you and her. I\'ll keep the film rolling.']],
      steps: [
        { kind: 'wave', sub: 'THE RECOUNT', list: ['counter', 'counter', 'marksman', 'lobber', 'warden', 'clerk'],
          say: [['radio', 'All posts, Exchange Street. Final Count.']] },
        { kind: 'lamplighter', sub: 'EVERY LAMP IN THE CITY', list: ['lamplighter', 'warden', 'marksman', 'counter'] },
      ],
      clear: [['rem', 'The steps. She can see you now. Let her.']],
      next: 'THE EXCHANGE STEPS',
      frags: [[-8.4, 22, 'Exchange Street on a market morning. Paper tickets. Shouting. Everyone counting out loud.'], [8.4, -59, 'Your mother at the Exchange doors, 2048, selling the house. "It\'s only paper, love."']],
    },
    { // 1 THE EXCHANGE STEPS
      spawns: [[-24, -102], [24, -102], [0, -102], [-25, -80], [25, -80], [-25, -64], [25, -64]],
      enter: [['weil', 'Ninety-nine point nine nine nine seven. Twelve outliers left in the city. Twelve, Iris.'], ['null', 'Twelve.']],
      steps: [
        { kind: 'wave', sub: 'THE STEPS', list: ['warden', 'warden', 'lobber', 'marksman', 'counter', 'clerk'] },
        { kind: 'wave', sub: 'THE LAST POSTS', list: ['warden', 'marksman', 'marksman', 'lobber', 'counter', 'counter', 'clerk'],
          say: [['weil', 'When the count is final, no one is ever lost again. Not one. Not anyone.']] },
      ],
      clear: [['rem', 'Doors. She\'s on the floor.']],
      next: 'THE TRADING FLOOR',
      frags: [[25.4, -61, 'Weil, younger, on these steps with a boy\'s photo, asking everyone who passed. Nobody had seen him. Nobody could.']],
    },
    { // 2 THE TRADING FLOOR
      spawns: [[-23, -149], [23, -149], [-23, -113], [23, -113], [0, -149]],
      enter: [['weil', 'I lost a boy to a number once. A clerk\'s rounding. Never again. Not anyone.'], ['rem', 'Cameras. While they watch her she renews. Break the cameras, then her.']],
      steps: [
        { kind: 'boss', sub: 'REGISTRAR C. WEIL', boss: 'weil', at: [0, -134], list: ['camera', 'camera', 'camera', 'counter'], trickle: ['counter', 'marksman', 'warden', 'clerk'], every: 9, cap: 4,
          say: [['weil', 'Everybody is watching. Everybody always is.']] },
      ],
      clear: [['weil', '...Kit.'], ['null', 'I know. I have his policy. Next of kin: C. Weil.'], ['weil', 'Then you know why.'], ['null', 'I know why.'], ['rem', 'She died in fifty-five, at her desk. Nobody checked. In a city that can\'t lose anyone, nobody checks for death. Everyone watching her kept her on.'], ['rem', 'The counting house is through there.']],
      next: 'THE COUNTING HOUSE',
      onClear: 'weil',
      frags: [[23.4, -149.4, 'A policy in your pocket, folded so many times the creases are white. You never played it.']],
    },
    { // 3 THE ABACUS
      spawns: [[-15, -160], [15, -160]],
      enter: [['rem', 'Every record in reach at once.'], ['null', 'I\'ve stood here.'], ['rem', 'You have.']],
      steps: [
        { kind: 'search', sub: 'THE COUNTING HOUSE', label: 'TOUCH', list: [],
          spots: [[-8, -174.6, 'The Exchange\'s old wire recorder. You press RECORD and hear yourself say it: "If you\'re hearing this, I chose this."'],
            [8, -174.6, 'The Abacus rail. WRITE: CALLOWAY, I. Your own record, into your own chip. Nothing can take you out with the rest.']] },
        { kind: 'wipe', sub: 'ROOT ACCESS', list: [],
          go: [['rem', 'Every record in reach. One tick. You know how.'], ['null', '...']],
          out: [['null', '...'], ['rem', 'Listen.']] },
      ],
      clear: [['rem', 'It stopped raining.']],
      next: 'THE CHAIR',
      onClear: 'abacus',
      frags: [],
    },
  ],
  near: [],
  ending: [['moth', '...'], ['moth', 'It\'s stopped raining.'], ['null', 'Moth. What did I do?'], ['moth', 'Open the door.']],
  endingInformant: [],
  quote: 'If you\'re hearing this, I chose this.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'The Exchange had a dome.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The city wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
