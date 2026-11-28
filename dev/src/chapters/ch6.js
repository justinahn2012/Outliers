// Chapter 6 — HALDEN INSTITUTE (Act 2 twist). docs/story/CHAPTERS.md.
// The island in the Sound, restarted, staffed by provisioned people who smile at her like they've met her. Intake
// keeps her consent form and the booth she sat in. The Protocol tries to drag her back down to the tick. In the old
// stone light (pre-2049, analog) there's a tape in her own voice. She erased herself on purpose, and Halden night
// deleted everyone on the island.
import * as THREE from 'three';
import { bigSign, deskLamp, scanArch, paperDrift } from '../kit2.js';
import { lighthouse, plaque, floodMast, desks, cabinets } from '../kit3.js';

const WHITE = '#e6e2da';
const world = {
  seed: 6059,
  lampCol: 0xd8f2ff,
  facade: { tex: 'plaster_wall', col: [0.92, 0.9, 0.86] },
  zones: [
    { id: 'dock', name: 'CHARTER DOCK', kind: 'pier', rects: [[-10, 10, -20, 26, { openW: true, openE: true, openS: true }]], start: [0, 21], h: [5, 7],
      props: [['crate', -7.5, 14, 0.2], ['crate', -6.8, 13.3, 1.1], ['barrel', 8, 4, 0], ['barrel', 7.4, 3.4, 1], ['box', -7, -8, 0], ['box', 7.6, -14, 0], ['barrier', 2, -2, 0.3], ['drum', -8, 22, 0]] },
    { id: 'lawn', name: 'THE LAWN', kind: 'island', rects: [[-26, 26, -66, -20]], start: [0, -23], h: [8, 12], wall: 'plaster_wall', wallTint: WHITE, noStore: true, census: true,
      props: [['barrier', -12, -30, 0.2], ['barrier', 12, -32, -0.2], ['crate', -22, -60, 0.1], ['crate', -21.3, -60.8, 1.2], ['barrel', 22, -60, 0], ['box', -16, -44, 0], ['box', 17, -46, 0], ['utility', 24.5, -40, -Math.PI / 2], ['trash', -24, -26, 0], ['car', -18, -36, 0.3]] },
    { id: 'intake', name: 'INTAKE', kind: 'hall', indoor: true, rects: [[-4, 4, -74, -66, { name: 'INTAKE DOORS' }], [-18, 18, -102, -74]], start: [0, -69], wallH: 6.5, colStep: 9, wall: 'plaster_wall', wallTint: '#bdb9b1', atmo: ['#8a9094', 0.32, 0.2, '#101416', 0.02, 1.05, 0.2, 4, 0.06], keepClear: [[-12, -80, 3], [12, -96, 3], [0, -88, 3]],
      props: [['box', -16, -100, 0], ['box', 16, -76, 0], ['trash', -16, -76, 0], ['bag', 15, -100, 0]] },
    { id: 'protocol', name: 'THE PROTOCOL ROOM', kind: 'hall', indoor: true, census: true, rects: [[-4, 4, -110, -102, { name: 'PROTOCOL CORRIDOR' }], [-16, 16, -138, -110]], start: [0, -105], wallH: 7, columns: false, wall: 'plaster_wall', wallTint: '#d8dde2',
      props: [['crate', -14, -136, 0.2], ['crate', 14, -112, 0.4], ['barrel', 14, -136, 0], ['box', -14, -112, 0]] },
    { id: 'light', name: 'THE OLD LIGHT', kind: 'island', rects: [[16, 24, -130, -122, { name: 'SEA DOOR' }], [24, 60, -152, -104, { openN: true, openE: true }]], start: [19, -126], h: [5, 7], noStore: true, lamps: false,
      props: [['crate', 28, -108, 0.2], ['crate', 28.7, -108.6, 1.1], ['barrel', 56, -108, 0], ['box', 30, -148, 0], ['drum', 40, -110, 0], ['barrier', 36, -128, 0.3]] },
  ],
  gates: [
    { x0: -10, x1: 10, at: -20 },
    { x0: -4, x1: 4, at: -66 },
    { x0: -4, x1: 4, at: -102 },
    { x0: -130, x1: -122, at: 16, alongZ: true },
  ],
  exit: [44, -142],
  water: true,
  build(C, H) {
    bigSign(C, H, 'HALDEN INSTITUTE', '#d8f2ff', 0, 8.4, -65.6, 0, 10, 1.4, 'FOR THE CITY · FOR EVERYONE · EST. 2050');
    plaque(C, H, 'HALDEN CHARTER · ARRIVALS', 0, 2.6, 25.6, Math.PI, 5, 0.8, '#d8f2ff', '#0e1418');
    floodMast(C, H, -8.8, -18, 10, 0xd8f2ff, 0.4); floodMast(C, H, 8.8, 10, 10, 0xd8f2ff, -2.6);
    // the lawn: white paths and clipped hedges (low boxes), cold lamps
    const hedge = new THREE.MeshStandardMaterial({ color: 0x1d3322, roughness: 0.9 });
    const turf = H.pbr('gravel_floor_02', 3, 2, { color: new THREE.Color(0.32, 0.5, 0.3) });
    for (const [x, z] of [[-15, -38], [15, -38], [-15, -54], [15, -54]]) {
      const bed = H.mesh(new THREE.BoxGeometry(11, 0.16, 7), turf, x, 0.08, z); bed.receiveShadow = true;
      for (const [hx, hz, w, d] of [[x, z - 3.6, 11, 0.7], [x + (x < 0 ? -5.6 : 5.6), z, 0.7, 7.9]]) { H.mesh(new THREE.BoxGeometry(w, 0.85, d), hedge, hx, 0.42, hz); H.stat(hx, 0.42, hz, w / 2, 0.42, d / 2); }
    }
    scanArch(C, H, 0, -66.4, 3.6);
    // intake: booths along the west wall, the chair log desk, the consent desk
    desks(C, H, -16, 16, -100, -76, 4.2, 5, [[-12, -80, 3], [12, -96, 3], [0, -88, 3], [0, -74, 4]]);
    cabinets(C, H, -17, -6, -101.2); cabinets(C, H, 6, 17, -101.2);
    deskLamp(C, H, -12, -80); deskLamp(C, H, 12, -96); deskLamp(C, H, 0, -88);
    const strap = new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: 0.7 }), chairM = new THREE.MeshStandardMaterial({ color: 0xd0ccc4, roughness: 0.4 });
    H.mesh(new THREE.BoxGeometry(0.9, 1.0, 0.9), chairM, 0, 0.5, -91); H.mesh(new THREE.BoxGeometry(0.9, 1.4, 0.15), chairM, 0, 1.2, -91.5); H.mesh(new THREE.BoxGeometry(1.1, 0.06, 0.12), strap, 0, 0.95, -90.7);
    paperDrift(C, H, [[-18, 18, -102, -74]], 40);
    // the old light, out on the rocks: stone, analog, the lantern still turning
    lighthouse(C, H, 50, -142, 15);
    const rock = new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 0.95 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, r = 4.2 + (k % 3) * 0.6; const m = H.mesh(new THREE.DodecahedronGeometry(0.8 + (k % 2) * 0.5), rock, 50 + Math.cos(a) * r, 0.3, -142 + Math.sin(a) * r, a); m.scale.y = 0.6; }
    floodMast(C, H, 26, -150, 9, 0xd8f2ff, 0.8);
    deskLamp(C, H, 46, -136);
  },
};
export const CH6 = {
  num: 6, act: 2, title: 'HALDEN INSTITUTE', place: 'HALDEN ISLAND · THE SOUND · 2061', world,
  powers: 'all',
  zones: [
    { // 0 CHARTER DOCK
      spawns: [[-8, -18], [8, -18], [0, -17], [-8, 0], [8, 8]],
      enter: [['null', 'Halden. I\'ve never been.'], ['rem', 'You keep saying that.'], ['halden', 'Welcome back. Welcome to Halden, sorry. Intake is straight up the lawn.'], ['null', 'Back?']],
      steps: [
        { kind: 'wave', sub: 'THE ORDERLIES', list: ['orderly', 'orderly', 'counter', 'orderly'],
          say: [['halden', 'Please don\'t run on the dock. We\'d hate for you to fall in again.']] },
        { kind: 'wave', sub: 'THE CHARTER GUARD', list: ['orderly', 'marksman', 'orderly', 'lobber', 'counter'] },
      ],
      clear: [['halden', 'Miss Calloway. Your booth\'s kept just as you left it.'], ['null', 'I\'ve never been here.'], ['halden', 'Of course.']],
      next: 'THE LAWN',
      frags: [[-9.4, 24, 'The ferry, 2059. A man in the seat beside you with cold hands. He held yours the whole way and counted the waves out loud.'], [9.4, -19, 'A white coat at the top of the dock. "Subject Zero. You\'re early."']],
    },
    { // 1 THE LAWN
      spawns: [[-24, -64], [24, -64], [0, -64], [-25, -40], [25, -40], [-25, -24], [25, -24]],
      enter: [['rem', 'Same staff every year. They never get older. Don\'t ask why yet.'], ['radio', 'Halden security. Wardens to the lawn.']],
      steps: [
        { kind: 'wave', sub: 'THE WHITE LAWN', list: ['warden', 'orderly', 'orderly', 'marksman'] },
        { kind: 'wave', sub: 'WARDENS', list: ['warden', 'warden', 'orderly', 'lobber', 'counter', 'clerk'],
          say: [['halden', 'Subject Zero is exhibiting. Please be gentle with her. She\'s expensive.']] },
      ],
      clear: [['rem', 'Intake. Your paperwork. Paper keeps.']],
      next: 'INTAKE',
      frags: [[-25.4, -21, 'A hedge you hid behind, smoking. Somebody else\'s cigarette. Someone laughing: "You\'ll get us both read."'], [25.4, -65, 'Your sister on the phone: "Where are you?" "Work." You\'d never lied to her before.']],
    },
    { // 2 INTAKE
      spawns: [[-17, -100], [17, -100], [-17, -76], [17, -76]],
      enter: [['null', 'I know this room.'], ['rem', 'You do.']],
      steps: [
        { kind: 'wave', sub: 'INTAKE STAFF', list: ['orderly', 'orderly', 'warden'] },
        { kind: 'search', sub: 'READ YOUR OWN FILE', label: 'READ', list: ['orderly'], trickle: ['orderly', 'marksman', 'warden'], every: 9, cap: 3,
          spots: [[-12, -78.6, 'Consent form, 2059. CALLOWAY, I. The signature is yours. WHY: FOR THE MONEY. The pen pressure on that line is somebody else\'s.'],
            [0, -89.6, 'Booth 7. A chair with straps. Nine scratches in the armrest. You count them without deciding to.'],
            [12, -94.6, 'The chair log. Subject One: D. OKORO, locked read-only. Subject Zero: I. CALLOWAY, 27 Hz. Then one red line: ALL RECORDS LOST, NIGHT OF THE 14TH. The log starts again on the 15th. Same staff. Same handwriting.']],
          say: [['halden', 'Those are private, Miss Calloway. They\'re yours, but they\'re private.']] },
      ],
      clear: [['null', 'Same staff. Same handwriting. The night after everything was lost.'], ['rem', 'Somebody wrote them back the next morning. Every smile on this island is a copy.'], ['null', 'Okoro. Subject One. That\'s the Auditor.'], ['rem', 'Dash. The suit answers "present" for him; it\'s all that keeps him on the tick. He wrote FOR THE MONEY on your form so nobody would read the real reason. His hand on the ferry, too.'], ['halden', 'The Protocol room is ready for you. It always is.']],
      next: 'THE PROTOCOL ROOM',
      onClear: 'consent',
      frags: [[17.4, -101.4, 'A man in the next booth with his eyes open, not blinking. "One," he said. "One." They wrote OKORO on his door.']],
    },
    { // 3 THE PROTOCOL ROOM
      spawns: [[-15, -137], [15, -137], [-15, -111], [15, -111], [0, -137]],
      relayAt: [[-10, -116], [10, -116], [-10, -132], [10, -132]],
      enter: [['halden', 'Protocol engaged. Subject Zero, please return to the tick.'], ['rem', 'It\'s pulling you down to nine. Break the pylons before it has you thinking at their speed.']],
      steps: [
        { kind: 'relays', sub: 'BREAK THE PROTOCOL', label: 'PYLONS', pull: [0, -124], pullK: 18, heat: 3, list: ['orderly', 'orderly', 'warden'], trickle: ['orderly', 'marksman', 'lobber', 'warden', 'clerk'], every: 6, cap: 6,
          say: [['halden', 'Nine times a second, Iris. Like everyone. It\'s restful.']] },
      ],
      clear: [['null', 'Three thoughts to their one. That\'s all I was to them.'], ['rem', 'That\'s all you were to Halden. Sea door\'s open. The old light.']],
      next: 'THE SEA DOOR',
      frags: [[15.4, -137.4, 'The Protocol hum, and under it your own voice counting backwards from twenty-seven.']],
    },
    { // 4 THE OLD LIGHT
      spawns: [[58, -106], [58, -150], [28, -106], [28, -150], [44, -106]],
      enter: [['rem', 'Stone. Older than the Act. Nothing in there votes.'], ['null', 'I\'ve been up there.']],
      steps: [
        { kind: 'wave', sub: 'THE ROCKS', list: ['orderly', 'warden', 'marksman', 'orderly', 'lobber'] },
        { kind: 'search', sub: 'THE TAPE', label: 'PLAY', list: [],
          spots: [[46, -137.4, 'A tape recorder on the lamp-room step. Your voice: "If you\'re hearing this, I chose this. I\'m going to take the island out of the count. Everyone who could keep me here. Don\'t come looking for why."']] },
      ],
      clear: [['null', 'That\'s me.'], ['rem', 'Halden night. Every file, every officer on this island. One tick.'], ['null', '...Everyone.'], ['rem', 'Maybe you\'re the villain.'], ['null', 'Then I\'d be the only one who could be.']],
      next: 'THE LAST CHARTER',
      onClear: 'tape',
      frags: [[59.4, -104, 'Weil on every screen in the city: FINAL COUNT · DAWN, DAY FOUR.']],
    },
  ],
  near: [[50, -138, 7, 4, [['rem', 'The lantern\'s still turning. Nobody\'s wound it in years.']]]],
  ending: [['moth', 'There\'s someone to see you.'], ['kid', 'For Aunt Iris.'], ['null', '...Hello.'], ['moth', '{MARKS}'], ['null', 'Moth. I did something on that island.'], ['moth', 'I know. Sit. Arm.']],
  endingInformant: [],
  quote: 'Then I\'d be the only one who could be.',
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'Those hedges were taller.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The island wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
