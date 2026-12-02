// Chapter 3 — THE TALLYFIELD (Act 1 twist). docs/story/CHAPTERS.md.
// The old rail freight yard is the Census's counting ground now. Every morning the city watches the feed count the
// Tallyfield by sight. The 2052 tally office still has a paper printer nobody updated: the one record of what really
// happened to the Tidelines. Nobody flooded it. They just stopped looking.
import { truck, bigSign, scanArch, figure, countBoard, deskLamp, paperDrift } from '../kit2.js';
import { rails, boxcar, gantry, printer, cabinets, liveWall, plaque, floodMast, desks } from '../kit3.js';
import { G } from '../state.js';
import { A } from '../assets.js';

const OFFICES = [];
const world = {
  seed: 3052,
  zones: [
    { id: 'road', name: 'TALLY ROAD', kind: 'street', rects: [[-8, 8, -30, 30]], start: [0, 24], h: [9, 15], store: ['noodles', 'mart', 'laundry', 'repair', 'pharmacy'],
      props: [['car', 4.4, 10, 0.05], ['car', -4.2, -6, Math.PI], ['car', 4.6, -20, 0.1], ['barrier', -1, -12, 0.3], ['barrier', 2, 4, 1.3], ['trash', 6.6, 18, 0], ['trash', -6.6, -2, 0], ['bag', -6.4, 12, 0], ['box', 6.2, -8, 0], ['box', 6.5, -8.7, 1], ['barrel', -5.8, 22, 0], ['crate', -5.9, -24, 0.2], ['drum', 5.9, -26, 0], ['utility', -7, 6, Math.PI / 2], ['fire', 6.4, 26, 0]] },
    { id: 'ground', name: 'THE COUNTING GROUND', kind: 'plaza', rects: [[-26, 26, -74, -30]], start: [0, -33], census: true, h: [8, 13], floor: 'granite_tile',
      props: [['barrier', -12, -40, 0.2], ['barrier', 12, -40, -0.2], ['barrier', -6, -62, 1.4], ['barrier', 8, -58, 1.1], ['crate', -21, -66, 0.1], ['crate', -20.3, -66.8, 1.2], ['crate', 21, -36, 0.4], ['barrel', 22, -66, 0], ['barrel', 22.7, -66.5, 1], ['drum', -22, -36, 0], ['box', -16, -50, 0], ['box', 17, -50, 0], ['utility', 24.5, -52, -Math.PI / 2], ['trash', -24, -60, 0], ['car', -18, -44, 0.3], ['car', 18, -64, 2.9]] },
    { id: 'sidings', name: 'THE SIDINGS', kind: 'yard', rects: [[10, 22, -80, -74, { name: 'GATE 9' }], [0, 40, -116, -80]], start: [16, -77], h: [6, 10], floor: 'gravel_floor_02', lampStep: 16, atmo: ['#4a6470', 0.32, 0.45, '#0c1316', 0.02, 1.25, 0.9, 8, 0.07],
      props: [['crate', 4, -84, 0.2], ['crate', 4.7, -84.6, 1.1], ['crate', 3.5, -85.3, 0.5], ['barrel', 36, -84, 0], ['barrel', 36.6, -84.5, 1], ['drum', 37, -112, 0], ['box', 18, -112, 0], ['box', 18.7, -112.5, 1], ['barrier', 26, -90, 1.5], ['bag', 3, -112, 0], ['trash', 38, -98, 0]] },
    { id: 'office', name: 'THE TALLY OFFICE', kind: 'hall', indoor: true, warm: true, rects: [[-12, 0, -104, -98, { name: 'OFFICE DOOR' }], [-34, -12, -116, -90]], start: [-2, -101], wallH: 6, colStep: 7, wall: 'plaster_wall', wallTint: '#b8ad9a', keepClear: [[-23, -103, 4]], atmo: ['#7a6a58', 0.42, 0.2, '#14100c', 0.02, 1.2, 0.2, 4, 0.06],
      props: [['box', -32, -92, 0], ['box', -31.3, -92.6, 1], ['box', -14, -114, 0], ['crate', -32, -114, 0.2], ['bag', -20, -92, 0], ['trash', -14, -92, 0]] },
    { id: 'board', name: 'THE COUNT BOARD', kind: 'yard', census: true, rects: [[-26, -20, -122, -116, { name: 'BOARD STAIRS' }], [-46, 0, -160, -122]], start: [-23, -119], h: [8, 12], floor: 'concrete_floor_worn_001', atmo: ['#4a6470', 0.34, 0.45, '#0c1316', 0.02, 1.25, 0.9, 8, 0.07],
      props: [['crate', -42, -126, 0.2], ['crate', -41.3, -126.7, 1.1], ['barrel', -4, -126, 0], ['barrel', -3.4, -126.6, 1], ['drum', -43, -156, 0], ['drum', -3, -156, 0], ['barrier', -30, -140, 0.3], ['barrier', -14, -146, 1.3], ['box', -36, -150, 0], ['box', -10, -134, 0], ['car', -40, -140, 1.6], ['utility', -1.5, -142, -Math.PI / 2]] },
  ],
  gates: [
    { x0: -8, x1: 8, at: -30 },
    { x0: 10, x1: 22, at: -74 },
    { x0: -104, x1: -98, at: 0, alongZ: true },
    { x0: -26, x1: -20, at: -116 },
  ],
  exit: [-23, -157],
  build(C, H) {
    bigSign(C, H, 'TALLYFIELD · GATE 9', '#ffd7a0', 0, 9, -74.4, 0, 9, 1.3, 'MORNING COUNT · 06:00 · EVERYONE COUNTS');
    bigSign(C, H, 'STAND STILL TO BE COUNTED', '#ff9a1a', -14, 6.2, -29.6, Math.PI, 7, 0.8, 'CENSUS OF THE CITY OF CANTOR SOUND');
    truck(C, H, -4, 14, 0.04, 'CENSUS MORNING COUNT');
    // the counting ground: painted squares where the city stands, scan arches at its gates, Weil on the wall
    scanArch(C, H, -6, -31, 3.2); scanArch(C, H, 6, -31, 3.2);
    liveWall(C, H, 0, 8.5, -73.6, 0, 16, 8.5, 'REGISTRAR C. WEIL · MORNING COUNT REHEARSAL');
    // the sidings: four tracks, boxcars, three lit office cars (the waybills)
    for (const x of [6, 15, 25, 34]) rails(C, H, x, -114, x, -82);
    floodMast(C, H, 1.5, -88, 12, 0xd8f2ff, 0.8); floodMast(C, H, 38.5, -112, 12, 0xd8f2ff, -2.4); floodMast(C, H, 20, -115, 12, 0xffbf80, 3.14);
    floodMast(C, H, -44.5, -124, 12, 0xd8f2ff, 2.4); floodMast(C, H, -1.5, -150, 12, 0xffbf80, -1.2);
    boxcar(C, H, 6, -96, 0, 'CANTOR SOUND FREIGHT');
    OFFICES.push(boxcar(C, H, 15, -104, 0, 'TALLYFIELD OFFICE 1', true));
    OFFICES.push(boxcar(C, H, 25, -91, 0, 'TALLYFIELD OFFICE 2', true, 0x3a3a2c));
    boxcar(C, H, 34, -100, 0, 'CENSUS · CONVERTED', false, 0x2c3036);
    OFFICES.push(boxcar(C, H, 34, -86.5, Math.PI, 'TALLYFIELD OFFICE 3', true, 0x4a3324));
    // the tally office: cabinets, desks, the printer nobody updated
    cabinets(C, H, -33, -25, -90.8); cabinets(C, H, -21, -13, -90.8); cabinets(C, H, -33, -25, -115.2); cabinets(C, H, -21, -13, -115.2);
    desks(C, H, -33, -12, -110, -94, 3.4, 4.2, [[-23, -103, 3.5], [-16.4, -107.4, 2.2], [-30, -97.4, 2.2], [-12, -101, 3]]);
    printer(C, H, -23, -103, 0); deskLamp(C, H, -16, -108); deskLamp(C, H, -30, -98);
    paperDrift(C, H, [[-34, -12, -116, -90]], 70);
    plaque(C, H, 'TALLY OFFICE · EST. 1911', -12.4, 2.6, -101, -Math.PI / 2, 3.2, 0.8);
    // the count board: the live count over the yard, a gantry where someone watches
    countBoard(C, H, -23, 7.6, -159.6, 0, 18, 6.4, () => { const n = 4118227 - (G.stats ? G.stats.kills : 0); return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}\nMORNING COUNT`; });
    gantry(C, H, -156, -126, -2.5, 6.2, true);
    figure(C, H, 'auditor', -2.5, -138, -Math.PI / 2, { y: 6.35, model: A.gltf.auditor_m ? 'auditor_m' : 'auditor', clips: { idle: A.gltf.auditor_m ? 'auditor_m:aud_idle' : 'aud_idle' }, scale: A.gltf.auditor_m ? 0.92 : 1.0 });
  },
};

export const CH3 = {
  num: 3, act: 1, title: 'THE TALLYFIELD', place: 'TALLY ROAD · CANTOR SOUND · 2061', world,
  powers: 'all',
  zones: [
    { // 0 TALLY ROAD
      spawns: [[-4, -27], [4, -27], [0, -24], [6.5, -12], [-6.5, 4], [6.5, 14], [-6.5, 20]],
      enter: [['null', 'Gate nine. The pass in my coat says I\'ve stood here every morning for a year.'],
        ['rem', 'Everyone has. It\'s the Morning Count. You stand still in a square and the city counts you out loud.'],
        ['rook', 'I\'ll be on the roofs with a camera. If they count something that isn\'t there, film sees it.']],
      steps: [
        { kind: 'wave', sub: 'TALLY ROAD IS CLOSED', list: ['counter', 'counter', 'clerk', 'marksman'],
          say: [['radio', 'Tally Road. Heat, no Tally. Stamp everything she can throw.']] },
        { kind: 'wave', sub: 'THE CLERKS COME OUT', list: ['clerk', 'counter', 'lobber', 'clerk', 'counter', 'marksman'],
          say: [['rem', 'Two Clerks. Whatever they stamp stays put. Pick your throws before they do.']] },
      ],
      clear: [['rook', 'Through the gate is the counting ground. They\'re rehearsing tomorrow\'s count tonight.'], ['null', 'Rehearsing a headcount.'], ['rook', 'It\'s a show. Everyone watches it. Nobody checks it.']],
      next: 'THE COUNTING GROUND',
      frags: [[-7.2, 28, 'Standing in a painted square as a girl, your mother\'s hand on your shoulder. The screen said your name. You waved at it.'], [7.2, -28, 'A tram ticket in your coat. Tally Road to the Tidelines. The line\'s been gone for nine years.']],
    },
    { // 1 THE COUNTING GROUND
      spawns: [[-24, -72], [24, -72], [0, -72], [-25, -50], [25, -50], [-25, -34], [25, -34]],
      enter: [['radio', 'Rehearsal. Lamps up. Anyone the lamps find, count twice.'], ['rem', 'If a light sits on you it\'s a sighting. Sightings bring posts. Keep moving.']],
      steps: [
        { kind: 'wave', sub: 'THE REHEARSAL', list: ['counter', 'counter', 'marksman', 'warden', 'lobber'] },
        { kind: 'lamplighter', sub: 'LAMPS UP', list: ['lamplighter', 'counter', 'counter'],
          say: [['weil', 'Good morning, Cantor Sound. Stand still. Be counted. It only takes a moment.'], ['null', 'She does this every day.'], ['rem', 'Every day for twelve years. Never missed one.']] },
        { kind: 'lamplighter', sub: 'THE SECOND LAMP', list: ['lamplighter', 'marksman', 'lobber', 'warden'],
          say: [['radio', 'Second lamp. Find the heat.']] },
      ],
      clear: [['rook', 'My notebook\'s disagreed with their Ledger for six years. Little things. Today it\'s going to disagree with something big.'], ['rook', 'Gate nine\'s the sidings. Every car that came through this yard since forty-nine has a paper waybill in an office car.'], ['null', 'Nobody converted the freight.'], ['rook', 'Nobody thought freight would matter.']],
      next: 'THE SIDINGS',
      frags: [[-25.4, -31, 'The count on the screen going up by one when you were born. Your mother kept the clipping. Paper.'], [25.4, -73, 'Weil cutting a ribbon on this ground. You were in the crowd. Everyone was in the crowd.']],
    },
    { // 2 THE SIDINGS
      spawns: [[2, -114], [38, -114], [20, -114], [2, -82], [38, -82], [30, -112]],
      enter: [['rem', 'Three office cars, doors open. Read the waybills. They\'re paper, so they\'re true.'], ['null', 'I could print myself a Tally and walk in the front gate.'], ['rem', 'Then you\'d be countable. One more counted is one closer to final.']],
      steps: [
        { kind: 'search', sub: 'READ THE WAYBILLS', label: 'WAYBILLS', list: ['counter', 'marksman'], trickle: ['counter', 'marksman', 'lobber', 'clerk'], every: 8, cap: 4,
          spots: [[17.4, -101.8, 'WAYBILL 52-0412. Coal for the Tidelines gasworks. Delivered the week after the flood. Signed for.'],
            [27.4, -88.8, 'WAYBILL 52-0419. Bread, two hundred loaves, Tidelines Co-op. Signed for: M. (no surname).'],
            [31.6, -88.7, 'WAYBILL 52-0501. Returned to sender. Reason: NO HOLDER. Stamped: TALLY OFFICE.']],
          say: [['radio', 'Movement in the sidings. Office cars. Somebody is reading.']] },
      ],
      clear: [['null', 'They delivered coal to a town that drowned the week before.'], ['rem', 'And somebody signed for the bread.'], ['null', 'M. No surname.'], ['rook', 'The tally office. Old building, west side. Its printer\'s from fifty-two. Nobody ever updated it.']],
      next: 'THE TALLY OFFICE',
      frags: [[38.4, -115, 'A young man on a sea wall with bread under his arm, waving at a train. You\'ve never seen him. You can see him perfectly.']],
    },
    { // 3 THE TALLY OFFICE
      spawns: [[-33, -91], [-13, -115], [-33, -115], [-13, -91]], dark: false,
      enter: [['rem', 'Paper office. Nothing in here votes. Quiet, isn\'t it.'], ['null', 'The printer\'s on. Ten years and nobody switched it off.']],
      steps: [
        { kind: 'wave', sub: 'THE NIGHT DESK', list: ['counter', 'counter', 'warden'] },
        { kind: 'search', sub: 'READ WHAT THE PRINTER KEPT', label: 'READ', list: ['counter'], trickle: ['counter', 'marksman', 'warden'], every: 9, cap: 3,
          spots: [[-23, -101.6, 'THE 2052 PRINTOUT. 60,000 · Origin: TIDELINES · Removed from: DENOMINATOR · Reason: NO HOLDER · Authorised: (blank)'],
            [-16.4, -107.4, 'A memo, 2052. Re: the Tidelines discrepancy. Agreed account: FLOOD. The basin to be shown as sea.'],
            [-30, -97.4, 'In the margin of the memo, green ink, 2056: Not for release. C.W.']],
          say: [['radio', 'Tally office. Get her away from the printer.']] },
      ],
      clear: [['null', 'The flood never happened.'], ['rem', 'Nobody flooded. They just stopped looking.'], ['null', 'Every chip in the city kept a copy of them.'], ['rem', 'Keeping a copy isn\'t looking. Their own chips ran late, and nobody else looked.'], ['null', 'Sixty thousand people. And nobody ordered it.'], ['rook', 'She buried it, though. Her initials. The count board\'s south of here. She\'ll be on it at dawn.']],
      next: 'THE COUNT BOARD',
      onClear: 'printout',
      frags: [[-33.4, -112, 'Your mother saying the Tidelines were rough. "Don\'t go down to the basin, love." Then never saying the word again.']],
    },
    { // 4 THE COUNT BOARD
      spawns: [[-45, -158], [-1, -158], [-23, -158], [-45, -126], [-1, -126]],
      relayAt: [[-36, -148], [-10, -148], [-23, -154]],
      enter: [['radio', 'Count beacons on line. Morning Count in four hours. Hold the board.'], ['rem', 'Three beacons feed the board. Knock them out and the number has nobody to say it.'], ['null', 'Who\'s on the gantry?']],
      steps: [
        { kind: 'relays', sub: 'BREAK THE COUNT BEACONS', label: 'BEACONS', list: ['lamplighter', 'counter', 'counter'], trickle: ['counter', 'marksman', 'lobber', 'warden', 'clerk'], every: 6, cap: 6,
          say: [['weil', 'The last few of us are outliers. When the count is final, no one is ever lost again.']] },
        { kind: 'wave', sub: 'THE BOARD GOES DARK', list: ['warden', 'marksman', 'counter', 'counter', 'lobber'] },
      ],
      clear: [['auditor', '...One.'], ['null', 'He\'s not coming down.'], ['rem', 'He never files it. Remember that.'], ['rook', 'Got the board dark on film. Twelve years of mornings and it never once said zero.']],
      next: 'THE BOARD STAIRS',
      frags: [[-0.6, -159.4, 'A Halden intake card in your pocket. Somebody else\'s handwriting on the WHY line.']],
    },
  ],
  near: [[-6, -138, 9, 4, [['null', 'He\'s just watching.'], ['rem', 'Counting.']]]],
  ending: [['moth', 'You\'re late. Sit. Arm.'], ['null', 'There was no flood, Moth.'], ['moth', '...I was nineteen. I was down there. I know.'], ['moth', '{MARKS}'], ['null', 'Why didn\'t you tell me?'], ['moth', 'You\'d not have kept it. You keep what you find.']],
  endingInformant: [],
  quote: 'Nobody flooded. They just stopped looking.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'That sign was green.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The street wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
  lampFirst: [['rem', 'Lamp. Keep out of the pool.']],
};
