// Night 10 — NOW (the present). docs/story/CHAPTERS.md, STORY.md §10-11.
// Dry. No tick, no rain, no score. Brick, iron, timber and stone, grey dust in every gutter. Nothing drifts.
// Moth's steps -> the ferry pier (Dash, feet in the water: "One.") -> Pier 9 docks -> Exchange Street -> the
// Harbour Exchange shell, dust where the Abacus was. REM gives the memory back on the way: the night before, the
// choice and the reason. Then the chair: COMMIT, DIVIDE BY ZERO, or (if REM holds more of her than she does) LET REM.
import * as THREE from 'three';
import { figure } from '../kit2.js';
import { dust, plaque, tideHouse } from '../kit3.js';

const DAWN = ['#a8b0b4', 0.9, 0.75, '#7a8286', 0.012, 1.05, 0.0, 4, 0.05];
const world = {
  seed: 1061, dry: true, empty: true, water: true, waterCol: 0x0a1418,
  zones: [
    { id: 'steps', name: 'MOTH\'S STEPS', kind: 'street', rects: [[-7, 7, -10, 14]], start: [0, 11], h: [6, 10], atmo: DAWN, cables: false, props: [] },
    { id: 'pier', name: 'THE FERRY PIER', kind: 'pier', rects: [[-4, 4, -64, -10, { openW: true, openE: true }]], start: [0, -12], atmo: DAWN, props: [] },
    { id: 'docks', name: 'PIER 9 DOCKS', kind: 'pier', rects: [[4, 14, -60, -52, { name: 'THE QUAY' }], [14, 46, -76, -44, { openN: true }]], start: [8, -56], h: [5, 8], atmo: DAWN, props: [] },
    { id: 'street', name: 'EXCHANGE STREET', kind: 'street', rects: [[24, 34, -128, -76]], start: [29, -79], h: [10, 18], atmo: DAWN, cables: false, props: [] },
    { id: 'exchange', name: 'THE HARBOUR EXCHANGE', kind: 'plaza', rects: [[12, 46, -162, -128]], start: [29, -131], h: [12, 16], atmo: DAWN, props: [] },
  ],
  gates: [],
  exit: [29, -154],
  build(C, H) {
    const R = [[-7, 7, -10, 14], [-4, 4, -64, -10], [14, 46, -76, -44], [24, 34, -128, -76], [12, 46, -162, -128]];
    dust(C, H, R, 260);
    // the ferry pier runs out past the harbour wall into the real Sound; Dash sits at the end, feet in the water
    figure(C, H, 'dash', 0, -63.2, Math.PI, { pose: 'crouch' });
    figure(C, H, 'moth', -3.2, 12.4, 0.3);
    plaque(C, H, 'FERRY PIER · HALDEN LINE', 0, 2.4, -9.6, 0, 4, 0.7, '#b8b4aa', '#2a2826');
    // the old basin: the agreed sea is gone, the Tidelines stand in the mud beyond the quay
    for (let k = 0; k < 6; k++) tideHouse(C, H, 18 + k * 5.6, -82, 0, 4460 + k, false);
    // the Exchange: a stone shell, columns, no roof; a heap of grey dust where the Abacus stood
    const stone = new THREE.MeshStandardMaterial({ color: 0xa49c90, roughness: 0.92 });
    for (const x of [15, 22, 36, 43]) for (const z of [-132, -146, -158]) { H.mesh(new THREE.CylinderGeometry(0.7, 0.8, 9, 14), stone, x, 4.5, z); H.statCyl(x, 4.5, z, 0.8, 9); }
    const heap = H.mesh(new THREE.ConeGeometry(4.2, 1.1, 24), new THREE.MeshStandardMaterial({ color: 0x8a8780, roughness: 1 }), 29, 0.5, -158); heap.scale.z = 0.5;
    const brass = new THREE.MeshStandardMaterial({ color: 0x5a4a30, roughness: 0.6, metalness: 0.7 });
    for (const [x, rz] of [[24.6, 0.4], [33.4, -0.3]]) { const r = H.mesh(new THREE.BoxGeometry(0.4, 3.2, 0.4), brass, x, 1.0, -158.4, 0); r.rotation.z = rz; }
    plaque(C, H, 'HARBOUR EXCHANGE · EST. 1871', 29, 6, -161.6, 0, 7, 1, '#b8b4aa', '#2a2826');
  },
};

const near = (x, z, r, zone, lines) => [x, z, r, zone, lines];
export const PRESENT = {
  num: 10, act: 4, title: 'NOW', place: 'CANTOR SOUND · NOW', world,
  powers: 'all', final: true, silent: true, noDrift: true,
  zones: [
    { // 0 MOTH'S STEPS
      spawns: [], enter: [['moth', 'It\'s stopped raining.'], ['null', 'Where is everyone?'], ['moth', 'Go and look. I\'ll be here.'], ['rem', 'Walk with me. I\'ve got something of yours.']],
      steps: [{ kind: 'walk', sub: 'THE FERRY PIER', to: [0, -12], r: 3, list: [] }],
      clear: [], next: 'THE FERRY PIER', clearBanner: '', frags: [],
    },
    { // 1 THE FERRY PIER
      spawns: [], enter: [['rem', 'Dry. No tick. Nothing pushes back. Every moment is the gap now.'], ['null', 'Somebody\'s at the end.']],
      steps: [{ kind: 'walk', sub: 'THE END OF THE PIER', to: [0, -60], r: 2.6, list: [] }],
      clear: [['dash', 'One.'], ['null', '...One what?'], ['dash', 'One.'], ['rem', 'He\'s counting you. He always has.'], ['null', 'Dash. Where\'s the city?'], ['rem', 'Closed rows in the Ledger\'s history. A replay can\'t change the past. Who\'s left: you, him, Moth and the eleven. Nothing in them to delete. And me.']],
      next: 'PIER 9 DOCKS', clearBanner: '', frags: [],
    },
    { // 2 PIER 9 DOCKS
      spawns: [], enter: [['rem', 'The night before, you sat on that bollard and did the sums. Like an adjuster.'], ['null', 'What sums?']],
      steps: [{ kind: 'walk', sub: 'ALONG THE QUAY', to: [29, -74], r: 3, list: [] }],
      clear: [['rem', 'Delete everyone in one tick, so nobody\'s left to push back. Then write everyone back, the Tidelines too, into a Ledger with no Final Count.'], ['rem', 'A reboot. You asked no one.'], ['null', 'The basin. It\'s just mud. The houses are standing in it.']],
      next: 'EXCHANGE STREET', clearBanner: '', frags: [],
    },
    { // 3 EXCHANGE STREET
      spawns: [], enter: [['null', 'Nobody. Not one window.'], ['rem', 'Every night you picked in the chair, I picked what came up. That\'s what the marks are for. You needed enough of yourself back to pay for an ending.']],
      steps: [{ kind: 'walk', sub: 'THE EXCHANGE', to: [29, -126], r: 3, list: [] }],
      clear: [['rem', 'You priced the restore right. You priced the boost wrong. Four million tags in one gap. It took nearly all of you.'], ['null', 'And the restore?'], ['rem', 'Affordable, on paper. You had nothing left to pay with. Everything it took, I\'ve got.'], ['null', 'Four million chips. Why didn\'t they write each other back?'], ['rem', 'Every record closed on the same tick. A chip whose own row closes stops signing. Nobody was left to sign anyone back.'], ['rem', 'You gave me one thing to keep. The choice, and the reason.']],
      next: 'THE HARBOUR EXCHANGE', clearBanner: '', frags: [],
    },
    { // 4 THE HARBOUR EXCHANGE
      spawns: [], enter: [['null', 'Dust. Where it was.'], ['rem', 'Don\'t worry, Iris. I\'ve got it.']],
      steps: [{ kind: 'walk', sub: 'WHERE THE ABACUS WAS', to: [29, -152], r: 3, list: [] }],
      clear: [['rem', 'Here.'], ['rem', 'One live record in the Ledger. Yours. One of one.'], ['memory', 'The night before. Moth asleep in his chair. You, at the bench, doing the sums in his ink: the four million, the sixty thousand, the price.'], ['memory', 'You wrote at the bottom: nobody else should have to choose this.'], ['null', '...I asked no one.'], ['rem', 'No.'], ['null', 'Take me back to the chair.']],
      next: 'THE CHAIR', clearBanner: '', frags: [],
    },
  ],
  near: [near(0, -40, 6, 1, [['null', 'The water\'s clear. You can see the bottom.']]), near(30, -60, 7, 2, [['rem', 'The Tidelines. Nobody agreed on the sea this morning, so it isn\'t there.']])],
  ending: [],
  endingInformant: [],
  quote: 'The count is one.',
  firstFragment: [], evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']], evict: [['rem', 'Got it.']], driftNotice: [], armFirst: [['moth', 'Hold still.']],
  rewriteGate: [], reinforce: [], resupply: [], wardenShield: [],
};

// the three endings (STORY.md §11), shown in the chair after the walk
export const ENDINGS = {
  commit: { title: 'COMMIT', lines: [
    ['narr', 'She writes all sixty thousand back. Their chips still run late, so she puts them on the tick without asking.'],
    ['narr', 'Convert, don\'t lose.'],
    ['narr', 'Then she seals Final Count. History is purged. The four million are gone for good.'],
    ['narr', 'The restored wake weeks later and remember everything up to the tick. They don\'t know what they are now. Nobody tells them.'],
    ['narr', 'Dash stays outside the count, counting the Registrar as one. The eleven are never counted, and never lost.'],
    ['null', 'No one in this city is ever lost again.']] },
  dbz: { title: 'DIVIDE BY ZERO', lines: [
    ['narr', 'She spends everything she won back, then REM, and writes back every record the wipe closed. Weil. The officers. Everyone.'],
    ['narr', 'She writes the truth back with them. Every chip in the city holds 2052 as it happened. Whether they keep looking at it is theirs to decide.'],
    ['narr', 'She leaves the paper policy on the Registrar\'s desk. The card she never played.'],
    ['null', 'Count me out.'],
    ['narr', 'What walks out of the Exchange has no memories and no power. Moth inks a clean arm: IRIS CALLOWAY. THAT\'S YOU.'],
    ['narr', 'The city re-provisions a suit. Dash walks into the Sound instead.']] },
  rem: { title: 'LET REM', lines: [
    ['narr', 'She lets go.'],
    ['rem', 'I\'d do it again. I agree with it. I didn\'t choose it.'],
    ['narr', 'REM keeps everything. It never writes anyone back. It never seals.'],
    ['narr', 'The rain starts again over the dry city, and never stops.'],
    ['narr', 'Dash counts the rain. The eleven live beside a woman who never leaves the chair.']] },
};
