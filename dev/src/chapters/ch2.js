// Chapter 2 — THE DEPOSITORY (Act 1 · the city). docs/story/CHAPTERS.md.
// Her arm says CLAIM 4471, property does not exist. The Harbour Depository on Customs Quay holds the city's last
// paper: deeds, policies and registers from before the Act. The Census is converting it tonight: scan, then pulp.
// Paper can't be edited (Rule 5), so once the original is pulp the scan is the only truth. She can't lift paper
// either: she reads it. The squads come through the doors of the stacks (paper isn't in the Ledger, so there is
// no counted floor to post anyone onto).
import { shelves, conveyor, vat, truck, deskLamp, bigSign, paperDrift, scanArch, figure } from '../kit2.js';

const world = {
  seed: 2052,
  zones: [
    { id: 'quay', name: 'CUSTOMS QUAY', kind: 'street', rects: [[-8, 8, -30, 28, { openW: true }]], start: [2, 22], h: [8, 13], store: ['bar', 'pawn', 'repair', 'mart'],
      props: [['car', 4.2, 8, 0.05], ['car', -3.5, -14, Math.PI], ['barrier', 1, -4, 0.2], ['barrier', -2, 12, 1.4], ['utility', 7, -22, -Math.PI / 2], ['crate', -5.6, 16, 0.2], ['crate', -6.2, 15.3, 1.1], ['trash', 6.6, 2, 0], ['trash', 6.4, -18, 0], ['barrel', -5.5, -6, 0], ['barrel', -6, -6.8, 1], ['bag', 6.5, 14, 0], ['box', -4.8, 1, 0], ['drum', 5.5, -10, 0], ['fire', -6.4, 22, 0]] },
    { id: 'yard', name: 'DEPOSITORY YARD', kind: 'yard', rects: [[-22, 22, -64, -30]], start: [0, -33], census: true, h: [7, 11],
      props: [['crate', -14, -40, 0.1], ['crate', -13.2, -40.6, 1.2], ['crate', -14.4, -41.4, 0.5], ['box', 12, -44, 0], ['box', 12.8, -44.6, 1], ['barrel', 16, -58, 0], ['barrel', 16.7, -58.4, 1], ['drum', -17, -60, 0], ['barrier', -4, -46, 0.3], ['barrier', 6, -38, 1.2], ['car', -16, -52, 1.57], ['trash', 19, -36, 0], ['bag', -19, -34, 0], ['utility', 21, -50, -Math.PI / 2]] },
    { id: 'stacks', name: 'THE STACKS', kind: 'hall', dark: true, indoor: true, rects: [[2, 8, -74, -64, { name: 'RECEIVING' }], [-12, 22, -104, -74]], start: [5, -66], wallH: 8, columns: false, wall: 'factory_brick', wallTint: '#9a8f86',
      props: [['crate', 16, -80, 0.2], ['crate', 16.6, -80.7, 1.1], ['box', -8, -78, 0], ['box', -7.2, -78.5, 1], ['box', 18, -100, 0], ['drum', -9, -100, 0], ['barrel', 10, -100, 0], ['barrel', 10.7, -100.5, 1]] },
    { id: 'sorting', name: 'SORTING HALL', kind: 'hall', indoor: true, census: true, rects: [[22, 28, -92, -86, { name: 'CATWALK DOOR' }], [28, 56, -104, -74]], start: [30, -89], wallH: 8, colStep: 9, keepClear: [[42, -90, 6]],
      props: [['crate', 32, -78, 0.2], ['crate', 32.7, -78.6, 1], ['box', 52, -78, 0], ['box', 52.6, -78.7, 1], ['box', 51, -100, 0], ['barrel', 33, -100, 0], ['barrel', 33.6, -100.6, 1], ['drum', 48, -96, 0], ['trash', 54, -88, 0], ['bag', 30, -96, 0]] },
    { id: 'pulp', name: 'THE PULPING ROOM', kind: 'hall', indoor: true, census: true, rects: [[38, 44, -114, -104, { name: 'CHUTE PASSAGE' }], [26, 58, -142, -114]], start: [41, -107], wallH: 9, colStep: 10, keepClear: [[42, -130, 8]],
      props: [['crate', 30, -118, 0.2], ['crate', 30.6, -118.7, 1.1], ['barrel', 54, -118, 0], ['barrel', 54.7, -118.6, 1], ['drum', 29, -138, 0], ['drum', 55, -138, 0], ['box', 50, -126, 0], ['box', 34, -126, 0]] },
  ],
  gates: [
    { x0: -8, x1: 8, at: -30 },
    { x0: 2, x1: 8, at: -64 },
    { x0: -92, x1: -86, at: 22, alongZ: true },
    { x0: 38, x1: 44, at: -104 },
  ],
  exit: [53, -139],
  water: true,
  build(C, H) {
    const { scene } = C;
    bigSign(C, H, 'HARBOUR DEPOSITORY', '#ffd7a0', -10, 8.6, -63.6, 0, 11, 1.6, 'RECORDS OF CANTOR SOUND · SINCE 1888');
    bigSign(C, H, 'CONVERSION IN PROGRESS', '#ff9a1a', 15, 5.8, -63.6, 0, 7, 0.7, 'CONVERT · DON\'T LOSE');
    truck(C, H, -10, -48, 0.2, 'CENSUS CONVERSION'); truck(C, H, 10, -56, Math.PI - 0.15, 'CENSUS CONVERSION');
    conveyor(C, H, -20, -38, 20, -38, 3.2); conveyor(C, H, 4.8, -62, 4.8, -38, 2.4);
    // the stacks: rows of iron shelving, boxes of paper, green-shaded reading lamps (oil, analog)
    shelves(C, H, -10, 20, -102, -77, 4.2, 6.6, [[5, -68], [5, -90, 3], [-6, -82, 2.6], [15, -96, 2.6], [12, -80, 2.4]]);
    deskLamp(C, H, -6, -82); deskLamp(C, H, 15, -96); deskLamp(C, H, 12, -80);
    // sorting: conveyors through amber scan arches (the scan is the Census's copy); Rook's camera table
    conveyor(C, H, 30, -80, 54, -80, 1.1); conveyor(C, H, 30, -98, 54, -98, 1.1);
    scanArch(C, H, 38, -80); scanArch(C, H, 46, -98);
    deskLamp(C, H, 42, -90);
    // pulping room: the vat, the chute, the burner mouth
    vat(C, H, 42, -130, 5.2);
    conveyor(C, H, 41, -108, 41, -124, 3.6);
    paperDrift(C, H, [[-10, 20, -102, -76], [28, 56, -104, -74], [26, 58, -142, -114]], 140);
    figure(C, H, 'rook', 44.2, -90.6, -2.4);
  },
};

export const CH2 = {
  num: 2, act: 1, title: 'THE DEPOSITORY', place: 'CUSTOMS QUAY · CANTOR SOUND · 2061', world,
  powers: 'all',
  zones: [
    { // 0 CUSTOMS QUAY
      spawns: [[-4, -27], [4, -27], [0, -24], [6.5, -12], [6.5, 6], [-6.5, -2], [6.5, 20]],
      enter: [['null', 'Claim 4471. Property does not exist. My arm keeps saying it like it\'s a question.'],
        ['rook', 'Old band, nobody logs it. The Depository night clerk owes me. The pulpers start at two.'],
        ['rem', 'Paper. You can\'t write it and they can\'t read it. That\'s why they\'re burning it.']],
      steps: [
        { kind: 'wave', sub: 'THE QUAY IS SWEPT', list: ['counter', 'counter', 'marksman'],
          say: [['radio', 'Customs Quay, heat signature, no Tally. Same as Harrow. Count it.']] },
        { kind: 'wave', sub: 'THEY KNOW WHERE YOU\'RE GOING', list: ['counter', 'lobber', 'counter', 'marksman', 'clerk'],
          say: [['rem', 'Clerk. It stamps things so you can\'t hold them. Throw it, or wait it out.']] },
      ],
      clear: [['rook', 'Yard gate\'s on the yard\'s own relays. Knock them over and it lapses.'], ['null', 'You\'re very calm about this, Inspector.'], ['rook', 'I write things down. It helps. Your edits come up on the band with no author. Author NULL. That\'s what they call you now.'], ['null', 'Null.'], ['rem', 'Suits you. Nobody can pick you out of a list.']],
      next: 'INTO THE YARD',
      frags: [[-6.6, 26, 'Moth at your office door, 2058. Rain on his hat. A paper policy for a house the Ledger says was never there.'], [6.6, -28, 'Counting stairs as a kid. Fourteen. Always fourteen. Always someone saying you\'d got it wrong.']],
    },
    { // 1 DEPOSITORY YARD
      spawns: [[-18, -60], [18, -60], [0, -62], [-19, -40], [19, -42], [-10, -36], [10, -34]],
      relayAt: [[-14, -55], [14, -50], [-2, -42]],
      enter: [['rem', 'Three relays renewing the yard. You know this one. Hit them with something heavy: an accident sticks.'], ['null', 'Or I lift myself over the fence.'], ['rem', 'One jump, one memory. Everything you write on yourself goes straight into your head. Walls are cheaper.']],
      steps: [
        { kind: 'relays', sub: 'BREAK THE YARD RELAYS', list: ['counter', 'counter', 'warden'], trickle: ['counter', 'marksman', 'lobber', 'clerk'], every: 6, cap: 5,
          say: [['radio', 'Depository yard. Hold the relays. Conversion is on schedule.']] },
        { kind: 'wave', sub: 'THE CONVERSION CREW', list: ['warden', 'counter', 'counter', 'marksman', 'lobber'] },
      ],
      clear: [['rook', 'Receiving door\'s open. Inside it\'s all paper. Nothing in there is in their Ledger, so they can\'t post anyone onto it. They\'ll come through the doors.']],
      next: 'THE STACKS',
      frags: [[-20.6, -32, 'A truck marked CONVERSION. You remember thinking: convert to what?'], [20.6, -62, 'Your mother saying the city was a choir. Everyone singing the same note, nine times a second. And you, humming.']],
    },
    { // 2 THE STACKS
      spawns: [[-11, -103], [21, -103], [-11, -75], [21, -75], [5, -103]], dark: true,
      enter: [['rem', 'No record in here. Your heat\'s the brightest thing in the building.'], ['null', 'Registers. Tidelines, 2051. If the houses were real, somebody wrote them down.']],
      steps: [
        { kind: 'search', sub: 'READ THE REGISTERS', list: ['counter', 'counter'], trickle: ['counter', 'marksman', 'warden'], every: 9, cap: 4,
          spots: [
            [-6, -82, 'TIDELINES PROPERTY REGISTER, 2051. Ward by ward, street by street. Sixty thousand lines in a clerk\'s copperplate. The houses were real.'],
            [15, -96, 'POLICY 4471. Calloway & Hesketh, adjusters. One house, Ebb Row. Holder: M. (no surname). Next of kin: none. It\'s Moth\'s.'],
            [12, -80, 'A Tidelines policy, 2051. A young man\'s room over a chandler\'s. Holder: KIT (street name). Next of kin: C. WEIL.'],
          ],
          say: [['radio', 'Squads to the Depository stacks. Doors only. There\'s no floor in there for us.']] },
      ],
      clear: [['null', 'C. Weil.'], ['rem', 'Lots of Weils.'], ['null', 'Not on a policy for a room over a chandler\'s.'], ['rook', 'Sorting hall. I\'ve brought a camera. Film. They can\'t touch film.']],
      next: 'THE SORTING HALL',
      onClear: 'policy',
      frags: [[20.6, -76, 'Weil on a screen when you were small: "No one in this city is ever lost again." Your mother switching it off.']],
    },
    { // 3 SORTING HALL
      spawns: [[55, -103], [55, -75], [29, -103], [29, -75], [42, -103]],
      enter: [['rook', 'Forty-five seconds. Keep them off me and off the register.'], ['rem', 'He trusts his eyes. One chip that trusts its own eyes. That\'s one fewer pushing back.']],
      steps: [
        { kind: 'hold', sub: 'KEEP THEM OFF ROOK', at: [42, -90], r: 7, time: 45, list: ['counter', 'counter', 'marksman'], trickle: ['counter', 'marksman', 'lobber', 'warden', 'clerk'], every: 5, cap: 6,
          say: [['radio', 'Unregistered device in the sorting hall. Analog. We can\'t see what it\'s seeing.']] },
      ],
      clear: [['rook', 'Got it. Every page. Sixty thousand houses on a roll of film the size of my thumb.'], ['null', 'Get it out. I\'m going after the original.'], ['rook', 'The pulping room. They\'ll have sent someone who likes fire.']],
      next: 'THE PULPING ROOM',
      frags: [[29, -75.5, 'A darkroom. Rook\'s, maybe. Red light. A face coming up out of white paper like it was being remembered.']],
    },
    { // 4 THE PULPING ROOM
      spawns: [[27, -141], [57, -141], [27, -115], [57, -115], [42, -141]],
      enter: [['archivist', 'Convert, don\'t lose. The scan is the original now.'], ['rem', 'He\'s burning it to make it true.']],
      steps: [
        { kind: 'boss', sub: 'THE ARCHIVIST', boss: 'archivist', at: [42, -136], list: ['counter', 'marksman'], trickle: ['counter', 'lobber', 'clerk'], every: 8, cap: 3,
          say: [['radio', 'Archivist on the pulping floor. Finish the conversion.']] },
      ],
      clear: [['null', 'The register\'s gone into the vat.'], ['rook', 'The film isn\'t.'], ['rem', 'And you kept the policy. In your pocket. Paper.'], ['null', 'Morning Count\'s at the Tallyfield. Everyone watches it. I want to see what they count.']],
      next: 'THE ROOF STAIRS',
      frags: [[57, -141.4, 'A pass in your coat. MORNING COUNT · TALLYFIELD · GATE 9. You don\'t remember being given it.']],
    },
  ],
  near: [],
  ending: [['null', 'Moth. Your house was real. Ebb Row.'], ['moth', 'I know.'], ['moth', '{MARKS}'], ['moth', 'Sit. Arm. What else did you bring?'], ['null', 'A policy. A young man with a street name. Next of kin: C. Weil.'], ['moth', '...Keep it in your pocket. Paper keeps.']],
  endingInformant: [],
  firstFragment: [['rem', 'Oh. That one was in my pile. Keep it.']],
  evictFirst: [['null', 'Something just went.'], ['rem', 'Got it.']],
  evict: [['rem', 'Got it.']],
  driftNotice: [['null', 'That was a different shop.'], ['rem', 'Eyes front.']],
  armFirst: [['moth', 'Hold still.']],
  rewriteGate: [['rem', 'Renewed. Every officer on station writes it back.']],
  reinforce: [['radio', 'Re-post at station.']],
  resupply: [['rem', 'The street wants its bins back.']],
  wardenShield: [['rem', 'The shield carries its own order. Surge it, or hit it from the side.']],
};
