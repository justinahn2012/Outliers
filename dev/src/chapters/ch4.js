// Chapter 4 — THE DIAGONAL (Act 2 · + her memory). docs/story/CHAPTERS.md.
// The AR boulevard that cuts the grid, Weil's feed on every wall. A Halden transfer van takes the night's intake files
// to the charter. Her arm and her memories disagree now; drift is noticed out loud. Her Surges leave residue: her
// writes have no author, so when the city heals something she touched it can't check it healed it right.
import * as THREE from 'three';
import { truck, bigSign, scanArch, figure, deskLamp } from '../kit2.js';
import { liveWall, plaque, floodMast } from '../kit3.js';

const world = {
  seed: 4059,
  zones: [
    { id: 'north', name: 'DIAGONAL NORTH', kind: 'street', pink: true, rects: [[-9, 9, -40, 30]], start: [0, 24], h: [12, 20], store: ['noodles', 'bar', 'mart', 'pharmacy', 'laundry', 'pawn'],
      props: [['car', 4.8, 12, 0.05], ['car', -4.6, -4, Math.PI], ['car', 5, -26, 0.1], ['barrier', -1, -16, 0.3], ['barrier', 2, 2, 1.3], ['trash', 7.6, 20, 0], ['trash', -7.6, -10, 0], ['bag', -7.4, 14, 0], ['box', 7.2, -12, 0], ['box', 7.5, -12.7, 1], ['barrel', -6.8, 24, 0], ['crate', -6.9, -32, 0.2], ['drum', 6.9, -34, 0], ['utility', -8, 4, Math.PI / 2], ['fire', 7.4, 27, 0]] },
    { id: 'wall', name: 'THE LIVE WALL', kind: 'plaza', census: true, rects: [[-28, 28, -84, -40]], start: [0, -43], h: [14, 22],
      props: [['barrier', -12, -50, 0.2], ['barrier', 12, -52, -0.2], ['barrier', -6, -72, 1.4], ['barrier', 9, -68, 1.1], ['crate', -23, -78, 0.1], ['crate', -22.3, -78.8, 1.2], ['crate', 23, -46, 0.4], ['barrel', 24, -78, 0], ['barrel', 24.7, -78.5, 1], ['drum', -24, -46, 0], ['box', -17, -60, 0], ['box', 18, -60, 0], ['trash', -26, -70, 0], ['car', -19, -54, 0.3], ['car', 19, -74, 2.9], ['utility', 26.5, -76, -Math.PI / 2]] },
    { id: 'arcade', name: 'ANNEX ARCADE', kind: 'lane', pink: true, rects: [[28, 36, -70, -62, { name: 'ARCADE STEPS' }], [36, 46, -120, -54]], start: [31, -66], h: [10, 16], store: ['repair', 'pawn', 'noodles', 'bar'],
      props: [['crate', 37.5, -58, 0.2], ['crate', 38.2, -58.6, 1.1], ['trash', 44.6, -76, 0], ['bag', 37.4, -90, 0], ['box', 44.5, -104, 0], ['box', 44.8, -104.7, 1], ['barrel', 37.5, -112, 0], ['drum', 44.6, -116, 0], ['barrier', 41, -98, 1.5]] },
    { id: 'convoy', name: 'CONVOY ROAD', kind: 'street', rects: [[36, 46, -128, -120, { name: 'LOADING BAY' }], [-30, 46, -142, -128]], start: [41, -124], h: [9, 14],
      props: [['car', 20, -131, 1.57], ['car', -6, -139, 1.6], ['barrier', 8, -135, 0.1], ['barrier', -18, -131, 1.4], ['crate', 30, -140.5, 0.2], ['crate', 30.6, -141, 1], ['trash', -26, -129.5, 0], ['barrel', 2, -140.6, 0], ['barrel', 2.6, -140.9, 1], ['box', -12, -129.4, 0], ['utility', 14, -141, 0]] },
    { id: 'terminal', name: 'FERRY TERMINAL NORTH', kind: 'pier', rects: [[-44, -30, -142, -128, { name: 'TERMINAL GATE' }], [-80, -44, -162, -112, { openW: true, openN: true }]], start: [-36, -135], h: [6, 9],
      props: [['crate', -48, -116, 0.2], ['crate', -47.3, -116.7, 1.1], ['barrel', -76, -116, 0], ['barrel', -75.4, -116.6, 1], ['drum', -48, -158, 0], ['box', -62, -158, 0], ['box', -61.3, -158.6, 1], ['barrier', -58, -130, 0.4], ['barrier', -66, -146, 1.3], ['trash', -50, -140, 0]] },
  ],
  gates: [
    { x0: -9, x1: 9, at: -40 },
    { x0: -70, x1: -62, at: 28, alongZ: true },
    { x0: 36, x1: 46, at: -120 },
    { x0: -142, x1: -128, at: -30, alongZ: true },
  ],
  exit: [-74, -150],
  water: true,
  build(C, H) {
    bigSign(C, H, 'THE DIAGONAL', '#ff4fa0', -8.6, 9.5, -14, Math.PI / 2, 8, 1.2, 'WESTERN BOULEVARD · EST. 2049');
    liveWall(C, H, 0, 10.5, -83.6, 0, 22, 11, 'REGISTRAR C. WEIL · LIVE');
    liveWall(C, H, 27.6, 7, -48, -Math.PI / 2, 9, 5, 'EVERY OUTLIER IS SOMEONE NOT YET FOUND');
    scanArch(C, H, -5, -41, 3.4); scanArch(C, H, 5, -41, 3.4);
    // the arcade: a glass roof on ribs (open to the camera), shop arms either side
    const rib = new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.5, metalness: 0.7 });
    for (let z = -116; z < -56; z += 6) { const r = H.mesh(new THREE.BoxGeometry(10.4, 0.18, 0.18), rib, 41, 7.6, z, 0, false); r.userData.noBatch = true; }
    plaque(C, H, 'ANNEX ARCADE · HALDEN TRANSFERS AT THE BAY', 41, 6.4, -55.8, 0, 7, 0.7, '#ffd7a0');
    // the van, stopped dead in a cordon at the bay
    truck(C, H, 41, -126, Math.PI / 2, 'HALDEN INSTITUTE · TRANSFERS');
    floodMast(C, H, 44.5, -141, 11, 0xffbf80, -2.6); floodMast(C, H, -28.5, -141, 11, 0xffbf80, 2.4);
    // the ferry terminal: the charter shed, its timetable, the old light out on the water
    plaque(C, H, 'HALDEN CHARTER · SUSPENDED', -62, 3.2, -161.6, 0, 6, 1, '#d8f2ff', '#0e1418');
    floodMast(C, H, -46, -114, 11, 0xd8f2ff, 2.6); floodMast(C, H, -46, -160, 11, 0xd8f2ff, 0.6);
    deskLamp(C, H, -54, -148);
  },
};

export const CH4 = {
  num: 4, act: 2, title: 'THE DIAGONAL', place: 'THE DIAGONAL · CANTOR SOUND · 2061', world,
  powers: 'all',
  zones: [
    { // 0 DIAGONAL NORTH
      spawns: [[-5, -37], [5, -37], [0, -34], [7.5, -20], [-7.5, -6], [7.5, 8], [-7.5, 18]],
      enter: [['null', 'My arm says HALDEN. DON\'T. I\'ve never been to Halden.'], ['rem', 'Then it\'s good advice.'],
        ['rook', 'Transfer van leaves the Live Wall bay at midnight. The night\'s intake files, for the charter.']],
      steps: [
        { kind: 'wave', sub: 'THE BOULEVARD', list: ['counter', 'counter', 'marksman', 'clerk'],
          say: [['radio', 'Heat on the Diagonal. Same signature as the Tallyfield.']] },
        { kind: 'wave', sub: 'WARDENS ON THE DIAGONAL', list: ['warden', 'counter', 'lobber', 'marksman', 'counter'],
          say: [['null', 'That was a laundromat.'], ['rem', 'It was a noodle bar last time.'], ['null', 'Last time?'], ['rem', 'It\'s drift. Whatever you haven\'t looked at lately, I rebuild from what you\'ve still got. It comes back a little wrong.']] },
      ],
      clear: [['null', 'Rebuild. What are you, REM?'], ['rem', 'The part of your chip that files what you can\'t keep. Halden made you too hot to keep much. I went on filing. Then I went on.'], ['rook', 'Live Wall plaza. She\'s on it all night. Don\'t look at her, she likes it.']],
      next: 'THE LIVE WALL',
      frags: [[-8.2, 28, 'The Diagonal before the screens. Plane trees. Someone carrying you on their shoulders to see a parade.'], [8.2, -38, 'A woman in a white coat saying your name like she\'d practised it.']],
    },
    { // 1 THE LIVE WALL
      spawns: [[-26, -82], [26, -82], [0, -82], [-27, -60], [27, -60], [-27, -44], [27, -44]],
      enter: [['weil', 'Every outlier is someone we haven\'t found yet. Help us find them. It\'s kind.'], ['rem', 'Twelve years and she still says "kind" like it\'s new.']],
      steps: [
        { kind: 'wave', sub: 'UNDER THE FEED', list: ['warden', 'clerk', 'counter', 'counter', 'marksman'] },
        { kind: 'wave', sub: 'SHE SENDS THE WARDENS', list: ['warden', 'warden', 'clerk', 'lobber', 'marksman', 'counter'],
          say: [['weil', 'We see you, outlier. Everyone does. Stand still.']] },
      ],
      clear: [['rook', 'Arcade\'s the short way to the bay. Mind the walls in there. Somebody\'s been tearing them.'], ['null', 'Somebody.']],
      next: 'ANNEX ARCADE',
      frags: [[-27.4, -41, 'Your sister laughing at the Live Wall. "She blinks too slow. She\'s not real." Your mother: "Hush."'], [27.4, -83, 'A Halden leaflet on a tram seat. HELP THE CITY COUNT. PAID. You folded it into a boat.']],
    },
    { // 2 ANNEX ARCADE
      spawns: [[37, -118], [45, -118], [41, -118], [37, -56], [45, -56]],
      enter: [['rem', 'Look around. Some of this is yours.'], ['null', 'I\'ve never been in here.']],
      steps: [
        { kind: 'search', sub: 'FIND WHAT YOU LEFT', label: 'RESIDUE', list: ['counter', 'clerk'], trickle: ['counter', 'marksman', 'clerk', 'lobber'], every: 8, cap: 4,
          spots: [[44.6, -66, 'A shutter that is locked and open at once. The city healed it twice, both ways. Neither one is signed.'],
            [37.4, -84, 'A wall that healed with the wrong window in it. The tear is your shape. Some other night.'],
            [44.6, -104, 'A man at a kiosk. His tag reads (no author). It has read that since the last time you came through here.']],
          say: [['radio', 'Arcade fault. Records with no author. Do not let her touch anything else.']] },
      ],
      clear: [['null', 'I did that. I don\'t remember doing that.'], ['rem', 'You don\'t sign anything. So nothing can check it.'], ['null', 'And you hand my powers back one at a time.'], ['rem', 'Heat feeds me. Every memory you burn, I keep. I\'m not proud of it. I\'m not sorry either.'], ['rook', 'Van\'s at the bay. It\'s jammed on a cordon, somebody\'s running the file out on foot.']],
      next: 'THE LOADING BAY',
      onClear: 'residue',
      frags: [[37.4, -118.4, 'Moth\'s hands shaking with the needle. Your first line of ink. "Hold still." You didn\'t know why he was afraid.']],
    },
    { // 3 CONVOY ROAD
      spawns: [[-28, -141], [-28, -129], [10, -141], [10, -129], [44, -141]],
      enter: [['radio', 'Transfer van, cordon fault at the bay. Courier, proceed on foot to the terminal.'], ['rem', 'That\'s your file in that bag. Don\'t let it get on the boat.']],
      steps: [
        { kind: 'chase', sub: 'CATCH THE COURIER', who: 'COURIER', caught: 'FILE KEPT', time: 32, from: [41, -132], path: [[34, -134], [24, -138], [12, -133], [0, -137], [-12, -132], [-22, -136], [-29, -135], [-40, -135], [-52, -140]] },
        { kind: 'wave', sub: 'THE ESCORT', list: ['warden', 'marksman', 'counter', 'counter', 'clerk'] },
      ],
      clear: [['rook', 'Terminal\'s at the end. Something\'s been fixing the road behind you as fast as you break it.'], ['rem', 'A Corrector. It mends. It mends you too, if you stand still.']],
      next: 'FERRY TERMINAL NORTH',
      frags: [[45.4, -141.4, 'A ferry ticket, return. HALDEN · ISLAND. One half torn off. You only ever used one half.']],
    },
    { // 4 FERRY TERMINAL NORTH
      spawns: [[-78, -114], [-78, -160], [-46, -160], [-46, -114], [-62, -114]],
      enter: [['rem', 'There it is.'], ['radio', 'Corrector on the terminal. Restore everything she touches.']],
      steps: [
        { kind: 'boss', sub: 'THE CORRECTOR', boss: 'corrector', at: [-62, -146], list: ['counter', 'marksman'], trickle: ['counter', 'clerk', 'lobber', 'warden'], every: 8, cap: 3,
          say: [['radio', 'Repair the outlier.']] },
        { kind: 'search', sub: 'READ THE VAN FILE', label: 'FILE', list: [], spots: [[-54, -147.4, 'SUBJECT ZERO · CALLOWAY, I. · INTAKE 2059 · WHY: FOR THE MONEY. In someone else\'s hand.']] },
      ],
      clear: [['null', 'For the money. That\'s not my handwriting.'], ['rem', 'No.'], ['null', 'Somebody lied for me. On a Halden form.'], ['rem', 'Somebody who didn\'t want you flagged.']],
      next: 'THE FERRY STEPS',
      onClear: 'file',
      frags: [[-79, -112.6, 'Lights under the water in the old basin. You\'ve seen them from below.']],
    },
  ],
  near: [[-8.4, -14, 4, 0, [['null', 'That sign was pink.'], ['rem', 'It\'s always been pink.']]]],
  chaseCaught: [['null', 'Give me that.'], ['rem', 'You can\'t read it running. Get to the terminal.']],
  chaseLost: [['rem', 'Gone. There\'s a copy. There\'s always a copy at the terminal.']],
  ending: [['moth', 'You\'re late. Sit. Arm.'], ['null', 'Somebody wrote my reason for me. FOR THE MONEY.'], ['moth', 'Then somebody wanted you through that door.'], ['moth', '{MARKS}'], ['null', 'Did you know?'], ['moth', 'I know you came home off a boat once and didn\'t say a word for a week. Hold still.']],
  endingInformant: [],
  quote: 'I did that. I don\'t remember doing that.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'That was a laundromat.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The street wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
