// Chapter 8 — THE COLD ROOM (Act 3). docs/story/CHAPTERS.md.
// Under the Registry, the Denominator: where records go when nothing holds them. Rows of cold amber cells, sixty
// thousand of them from one night in 2052. She writes one back as a test (a dog), and it costs her. Deputy Registrar
// Anand writes cordons live in the deep vault. A service tunnel runs on to the Harbour Exchange.
import * as THREE from 'three';
import { bigSign, deskLamp, scanArch } from '../kit2.js';
import { cells, plaque, floodMast, liveWall, cabinets } from '../kit3.js';

const COLD = ['#6a8a9a', 0.36, 0.1, '#0c161c', 0.03, 1.25, 0.0, 10, 0.12];
const world = {
  seed: 8052,
  zones: [
    { id: 'steps', name: 'REGISTRY STEPS', kind: 'plaza', census: true, rects: [[-24, 24, -50, -6]], start: [0, -9], h: [14, 22],
      props: [['barrier', -12, -16, 0.2], ['barrier', 12, -18, -0.2], ['barrier', -6, -38, 1.4], ['barrier', 8, -34, 1.1], ['crate', -20, -44, 0.1], ['crate', -19.3, -44.8, 1.2], ['crate', 21, -12, 0.4], ['barrel', 21, -44, 0], ['barrel', 21.7, -44.5, 1], ['drum', -21, -12, 0], ['box', -15, -28, 0], ['box', 16, -28, 0], ['car', -17, -22, 0.3], ['car', 17, -40, 2.9], ['utility', 22.5, -30, -Math.PI / 2]] },
    { id: 'lifts', name: 'LIFT HALL', kind: 'hall', indoor: true, census: true, rects: [[-4, 4, -58, -50, { name: 'REGISTRY DOORS' }], [-16, 16, -84, -58]], start: [0, -53], wallH: 8, colStep: 8, wall: 'concrete_wall_008', wallTint: '#a8aeb4',
      props: [['crate', -14, -82, 0.2], ['crate', 14, -60, 0.4], ['barrel', 14, -82, 0], ['box', -14, -60, 0], ['trash', 0, -82, 0]] },
    { id: 'stacks', name: 'THE COLD STACKS', kind: 'hall', indoor: true, dark: true, cold: true, rects: [[-4, 4, -92, -84, { name: 'LIFT 3 · B9' }], [-22, 22, -130, -92]], start: [0, -87], wallH: 7, columns: false, hallLamps: false, wall: 'concrete_wall_008', wallTint: '#8a9aa4', atmo: COLD,
      props: [['box', -20, -128, 0], ['crate', 20, -94, 0.4], ['barrel', -20, -94, 0]] },
    { id: 'vault', name: 'THE DEEP VAULT', kind: 'hall', indoor: true, cold: true, census: true, rects: [[-4, 4, -138, -130, { name: 'VAULT DOOR' }], [-18, 18, -168, -138]], start: [0, -133], wallH: 8, columns: false, wall: 'concrete_wall_008', wallTint: '#9aa4ac', atmo: COLD,
      props: [['crate', -16, -166, 0.2], ['crate', 16, -140, 0.4], ['barrel', 16, -166, 0], ['barrel', 15.4, -165.4, 1], ['box', -16, -140, 0], ['drum', 0, -166, 0]] },
    { id: 'tunnel', name: 'SERVICE TUNNEL', kind: 'hall', indoor: true, dark: true, rects: [[-3, 3, -204, -168]], start: [0, -171], wallH: 4.5, columns: false, hallLamps: false, wall: 'concrete_wall_008', wallTint: '#7a8288', atmo: COLD,
      props: [['crate', -2.2, -184, 0.2], ['barrel', 2.2, -192, 0], ['box', -2.2, -198, 0]] },
  ],
  gates: [
    { x0: -4, x1: 4, at: -50 },
    { x0: -4, x1: 4, at: -84 },
    { x0: -4, x1: 4, at: -130 },
    { x0: -3, x1: 3, at: -168 },
  ],
  exit: [0, -200],
  build(C, H) {
    bigSign(C, H, 'THE REGISTRY', '#d8f2ff', 0, 10, -49.6, 0, 9, 1.4, 'CITY OF CANTOR SOUND · EVERYONE COUNTS');
    liveWall(C, H, -23.6, 9, -28, Math.PI / 2, 10, 5.4, 'REGISTRAR C. WEIL · FINAL COUNT · DAY FOUR');
    floodMast(C, H, -22.5, -8, 11, 0xd8f2ff, 2.4); floodMast(C, H, 22.5, -8, 11, 0xd8f2ff, -2.4); floodMast(C, H, 22.5, -46, 11, 0xffbf80, -0.8);
    scanArch(C, H, 0, -50.5, 3.6);
    // lift hall: three shafts on the north wall, cages lit
    const cage = new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: 0.5, metalness: 0.8 });
    for (const x of [-10, 0, 10]) { H.mesh(new THREE.BoxGeometry(4, 7.6, 0.3), cage, x, 3.8, -83.7); C.addSpot(x, 3, -82, 0xd8f2ff, 8, 8, 2); }
    plaque(C, H, 'LIFT 3 · B1-B8', 10, 5.4, -83.4, 0, 3, 0.6, '#d8f2ff', '#101418');
    cabinets(C, H, -15, -6, -59); cabinets(C, H, 6, 15, -59);
    // the Denominator: rows of cold amber cells under frost
    cells(C, H, -21, 21, -128, -94, 4.2, [[0, -110, 2.6], [-14, -104, 2.2], [14, -122, 2.2], [18, -98, 2.2], [0, -96, 3], [-12, -96, 2]]);
    for (const [x, z] of [[-12, -100], [12, -100], [-12, -120], [12, -120], [0, -110]]) C.addSpot(x, 4.5, z, 0xffa040, 10, 12, 2);
    for (const [x, z] of [[-14, -104], [14, -122], [18, -98]]) deskLamp(C, H, x, z);
    // the deep vault: Anand's desk, ledgers, the feed
    deskLamp(C, H, 0, -164); cabinets(C, H, -17, -6, -167.2); cabinets(C, H, 6, 17, -167.2);
    floodMast(C, H, -16, -140, 7, 0xd8f2ff, 2.4); floodMast(C, H, 16, -166, 7, 0xd8f2ff, -0.8);
    // the tunnel: caged bulbs
    for (let z = -176; z > -204; z -= 7) C.addSpot(0, 3.2, z, 0xd8f2ff, 8, 8, 2);
    plaque(C, H, 'SERVICE · HARBOUR EXCHANGE', 0, 2.8, -203.6, 0, 4, 0.6, '#d8f2ff', '#101418');
  },
};

export const CH8 = {
  num: 8, act: 3, title: 'THE COLD ROOM', place: 'THE REGISTRY · CANTOR SOUND · DAY FOUR', world,
  powers: 'all',
  zones: [
    { // 0 REGISTRY STEPS
      spawns: [[-22, -48], [22, -48], [0, -48], [-23, -28], [23, -28], [-23, -10], [23, -10]],
      enter: [['weil', 'Day four. The Registry is open to everyone, as always.'], ['rem', 'Under it is where records go when nothing holds them.'], ['rook', 'I can\'t come in there with you. I\'ll be at the Exchange. Come out the service tunnel.']],
      steps: [
        { kind: 'wave', sub: 'THE REGISTRY GUARD', list: ['warden', 'warden', 'marksman', 'lobber', 'counter', 'counter'],
          say: [['radio', 'Registry steps. All posts. Final Count holds.']] },
        { kind: 'lamplighter', sub: 'A LAMP ON THE STEPS', list: ['lamplighter', 'counter', 'marksman', 'clerk'] },
      ],
      clear: [['rem', 'Doors. Lift three goes further down than the plans say.']],
      next: 'LIFT HALL',
      frags: [[-23.4, -7, 'Queueing on these steps for your first Tally card. Your mother squeezing your hand at the scan.'], [23.4, -49, 'The Registry clock stopped at nine past four. Nobody fixed it. Nobody noticed.']],
    },
    { // 1 LIFT HALL
      spawns: [[-15, -82], [15, -82], [-15, -60], [15, -60]],
      enter: [['radio', 'Lift hall. She\'s going down. Nobody goes down.']],
      steps: [
        { kind: 'wave', sub: 'THE LIFT HALL', list: ['counter', 'warden', 'clerk', 'marksman'] },
        { kind: 'wave', sub: 'NOBODY GOES DOWN', list: ['warden', 'lobber', 'counter', 'counter', 'clerk'] },
      ],
      clear: [['null', 'B9. It isn\'t on the panel.'], ['rem', 'You\'ve pressed it before.']],
      next: 'LIFT 3 · B9',
      frags: [[15.4, -83.4, 'A lift going down past B8, counting floors that aren\'t there. Your breath on the cold steel.']],
    },
    { // 2 THE COLD STACKS
      spawns: [[-21, -129], [21, -129], [0, -129]], dark: true,
      enter: [['null', 'It\'s cold.'], ['rem', 'Nothing\'s warm when nobody looks at it.']],
      steps: [
        { kind: 'search', sub: 'THE DENOMINATOR', label: 'READ', list: ['counter'], trickle: ['counter', 'warden', 'marksman'], every: 10, cap: 3,
          spots: [[-14, -102.4, 'The Tidelines index. Sixty thousand cells, one night in 2052. Filed under one word: DENOMINATOR.'],
            [14, -120.4, 'A cell under a street name: KIT. Room 2, over the chandler\'s. The cell is cold. It\'s still counted. Nobody has looked at it in nine years.'],
            [18, -96.4, 'A small cell at the end of a row. DOG, NO NAME, TIDELINES. You write it back, just to see.', { write: 'WRITTEN BACK · DOG', say: [['rem', 'It shook itself. It looked at you. Then it trotted off up the row like it had somewhere to be.'], ['null', 'Something went with it.']] }]],
          say: [['radio', 'There is movement in the Denominator. There is never movement in the Denominator.']] },
      ],
      clear: [['null', 'It worked.'], ['rem', 'It cost you.'], ['null', 'What did it cost?'], ['rem', 'You won\'t miss it till you look for it.'], ['null', 'Sixty thousand of those.'], ['rem', 'You haven\'t got sixty thousand of anything.']],
      next: 'THE DEEP VAULT',
      onClear: 'dog',
      frags: [[-21.4, -93, 'A dog you had as a girl? You don\'t think you had a dog. You can feel the shape of where one was.']],
    },
    { // 3 THE DEEP VAULT
      spawns: [[-17, -167], [17, -167], [-17, -139], [17, -139]],
      enter: [['deputy', 'Deputy Registrar Anand. You\'re in my vault, Miss Calloway.'], ['deputy', 'Everything down here is filed. You\'re about to be.']],
      steps: [
        { kind: 'boss', sub: 'DEPUTY ANAND', boss: 'deputy', at: [0, -160], list: ['counter', 'marksman'], trickle: ['counter', 'clerk', 'warden', 'lobber'], every: 8, cap: 3,
          say: [['rem', 'She writes cordons live. Don\'t stand where she\'s about to be right.']] },
      ],
      clear: [['deputy', '...She\'ll finish it without me. Dawn.'], ['null', 'Where?'], ['deputy', 'Where else. The Abacus. Every record in reach at once.']],
      next: 'THE SERVICE TUNNEL',
      frags: [[17.4, -167.4, 'Anand at a desk in 2052, younger, signing nothing. "Agreed account," she said. "It\'s kinder."']],
    },
    { // 4 SERVICE TUNNEL
      spawns: [[0, -202], [-2, -202], [2, -202]], dark: true,
      enter: [['rem', 'The old Harbour Exchange. Every record in reach at once.']],
      steps: [
        { kind: 'wave', sub: 'THE TUNNEL', list: ['counter', 'counter', 'marksman'] },
        { kind: 'walk', sub: 'TO THE EXCHANGE', to: [0, -199], r: 2.6, list: [] },
      ],
      clear: [['null', 'The Abacus.'], ['rem', 'You\'ve touched it before.']],
      next: 'THE HARBOUR EXCHANGE',
      frags: [[2.4, -203, 'THE ABACUS · HARBOUR EXCHANGE. A brass frame, a hall of beads. Your hand on the rail, warm.']],
    },
  ],
  near: [],
  ending: [['moth', 'You\'re cold.'], ['null', 'I wrote a dog back, Moth.'], ['moth', 'Did it know you?'], ['null', 'It knew where it was going.'], ['moth', '{MARKS}'], ['moth', 'Arm.']],
  endingInformant: [],
  quote: 'You haven\'t got sixty thousand of anything.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'Those steps were stone.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The Registry wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
