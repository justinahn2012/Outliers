// Night 0 — MOTH'S PARLOR. The hub. The only dry room in the game: no window, the door kept shut, oil lamps,
// iron-gall ink and burnt coffee, the chair. The tally wall shows Moth's marks. The eleven come home as she brings
// them (the four from Cold Storage and the informant after Chapter 1, her sister's girl after Halden).
// docs/story/CHAPTERS.md "The parlor".
import * as THREE from 'three';
import { figure } from '../kit2.js';
import { placeModel } from '../meshyprops.js';

const world = {
  seed: 41, dry: true, fill: 0x07060a,
  zones: [
    { id: 'parlor', name: "MOTH'S PARLOR", kind: 'room', rects: [[-6, 6, -5, 5]], start: [-1.2, 1.6], wallH: 4.4, lowS: 0.9, wall: 'red_brick', wallTint: '#6b4a3e', floor: 'weathered_planks', tile: 2.0, reflect: 0.05, puddles: 0, lamps: false, cables: false, indoor: true,
      atmo: ['#9a7050', 0.95, 0.0, '#140d08', 0.004, 1.25, 0.0, 0, 0.0] },
  ],
  gates: [],
  build(C, H) {
    const { scene, addSpot, L } = C;
    const wood = new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.75 }), dark = new THREE.MeshStandardMaterial({ color: 0x1b1512, roughness: 0.8 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x4a1812, roughness: 0.55 }), brass = new THREE.MeshStandardMaterial({ color: 0x9a7a3a, roughness: 0.35, metalness: 0.8 });
    // the chair: a reclined tattoo chair on an iron pedestal, the right armrest out wide for the arm
    // the Meshy chair (oxblood leather, the right armrest out on its bracket, chrome pedestal) or the old stand-in
    if (!placeModel(C, 's_tattoochair', -1.6, 0, -0.6, { d: 1.85 }, 0.35)) {
      const chair = new THREE.Group();
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 0.5, 16), dark); ped.position.y = 0.25; chair.add(ped);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.7), leather); seat.position.set(0, 0.58, 0); chair.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.9), leather); back.position.set(0, 0.86, -0.68); back.rotation.x = -0.75; chair.add(back);
      const legs = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.7), leather); legs.position.set(0, 0.45, 0.62); legs.rotation.x = 0.35; chair.add(legs);
      for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, s > 0 ? 0.95 : 0.6), leather); a.position.set(s * (s > 0 ? 0.52 : 0.38), 0.74, -0.1); chair.add(a); }
      chair.position.set(-1.6, 0, -0.6); chair.rotation.y = 0.35; chair.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(chair);
    }
    H.stat(-1.6, 0.5, -0.6, 0.45, 0.5, 0.75, 0.35);
    // Moth's bench: ink, the coil machine, a lamp, paper
    // Moth's bench: the Meshy one carries its own ink bottles, coil machine, lamp and stencils
    if (!placeModel(C, 's_bench', 1.9, 0, -1.6, { w: 2.2 })) {
      H.mesh(new THREE.BoxGeometry(2.2, 0.08, 0.8), wood, 1.9, 0.92, -1.6);
      for (const [x, z] of [[0.9, -1.9], [2.9, -1.9], [0.9, -1.3], [2.9, -1.3]]) H.mesh(new THREE.BoxGeometry(0.07, 0.9, 0.07), wood, x, 0.45, z);
      const glass = new THREE.MeshStandardMaterial({ color: 0x120c0a, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.85 });
      for (let k = 0; k < 6; k++) H.mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.14 + (k % 3) * 0.04, 10), glass, 1.1 + k * 0.17, 1.03, -1.85 + (k % 2) * 0.12, 0, false);
      H.mesh(new THREE.BoxGeometry(0.5, 0.02, 0.36), new THREE.MeshStandardMaterial({ color: 0xe0d6bf, roughness: 0.9 }), 2.4, 0.97, -1.5, 0.2, false);
      H.mesh(new THREE.TorusGeometry(0.06, 0.025, 8, 16), brass, 2.0, 1.0, -1.4, 0, false);
    }
    H.stat(1.9, 0.5, -1.6, 1.15, 0.5, 0.45);
    const coffee = H.mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.22, 14), new THREE.MeshStandardMaterial({ color: 0x2a2624, roughness: 0.4, metalness: 0.6 }), 3.6, 0.62, 3.6);
    H.mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), dark, 3.6, 0.25, 3.6); H.stat(3.6, 0.3, 3.6, 0.36, 0.3, 0.36);
    // oil lamps: the warm, flickering light of a room the city can't see
    const lampAt = [[2.6, 1.15, -1.75], [-4.3, 2.0, -4.0], [4.3, 2.0, 2.0], [-1.2, 3.3, 0.6]];
    for (const [x, y, z] of lampAt) {
      const chim = H.mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.22, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: new THREE.Color(0.28, 0.16, 0.07), transparent: true, opacity: 0.7, side: THREE.DoubleSide }), x, y, z, 0, false);
      addSpot(x, y + 0.1, z, 0xffa860, 2.2, 6.5, 2, 0.25);
    }
    // fill: the plaster holds the lamplight (no visible source)
    addSpot(0.6, 3.6, -3.4, 0xffb070, 7, 9, 2); addSpot(-4.2, 3.2, 1.6, 0xffa060, 4, 8, 2); addSpot(4.2, 3.2, 2.2, 0xffa060, 4, 8, 2);
    // the tally wall: Moth's marks, inked straight onto the plaster (main.js redraws it from the save)
    const [tc, tx] = H.canvas(1024, 512); const tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace;
    const wallM = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.2), new THREE.MeshStandardMaterial({ map: tt, transparent: true, roughness: 0.9 }));
    wallM.position.set(0.6, 2.35, -4.97); scene.add(wallM); L.noBatch.push(wallM);
    L.tallyWall = (n) => {
      tx.clearRect(0, 0, 1024, 512); tx.strokeStyle = 'rgba(24,14,10,0.92)'; tx.lineCap = 'round';
      let seedv = 41; const r = () => { seedv = (seedv * 16807) % 2147483647; return seedv / 2147483647; };
      const per = 15, gw = 1024 / per;
      for (let i = 0; i < n; i++) {
        const g = Math.floor(i / 5), k = i % 5, col = g % per, row = Math.floor(g / per);
        const x0 = 20 + col * gw, y0 = 30 + row * 92;
        tx.lineWidth = 4 + r() * 2;
        if (k < 4) { const x = x0 + k * 11 + r() * 3; tx.beginPath(); tx.moveTo(x, y0 + r() * 4); tx.lineTo(x + (r() - 0.5) * 4, y0 + 66 + r() * 4); tx.stroke(); }
        else { tx.beginPath(); tx.moveTo(x0 - 6, y0 + 56); tx.lineTo(x0 + 46, y0 + 10); tx.stroke(); }
      }
      tt.needsUpdate = true;
    };
    // shelves of jars and paper on the west wall, a cot row at the back for the eleven
    for (let y = 0.7; y < 3.4; y += 0.85) { H.mesh(new THREE.BoxGeometry(0.4, 0.05, 3.6), wood, -5.75, y, -2.2, 0, false); for (let k = 0; k < 7; k++) H.mesh(new THREE.BoxGeometry(0.26, 0.22 + (k % 3) * 0.08, 0.3), k % 2 ? dark : new THREE.MeshStandardMaterial({ color: 0xcfc2a2, roughness: 0.9 }), -5.7, y + 0.15, -3.7 + k * 0.5, 0, false); }
    H.stat(-5.75, 1.5, -2.2, 0.25, 1.5, 1.85);
    const blanket = new THREE.MeshStandardMaterial({ color: 0x3e4a3a, roughness: 0.95 });
    for (const [x, z] of [[-4.6, 3.6], [-3.0, 3.8], [4.8, -3.8], [3.2, -4.1]]) { H.mesh(new THREE.BoxGeometry(0.8, 0.32, 1.9), blanket, x, 0.16, z, Math.PI / 2 * (x > 0 ? 1 : 0)); }
    // rugs
    const rugT = (() => { const [c, g] = H.canvas(256, 256); g.fillStyle = '#5a1f17'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c9a25a'; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228); g.strokeStyle = '#2a1410'; g.lineWidth = 3; for (let k = 0; k < 6; k++) g.strokeRect(34 + k * 12, 34 + k * 12, 188 - k * 24, 188 - k * 24); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.4), new THREE.MeshStandardMaterial({ map: rugT, roughness: 0.95 })); rug.rotation.x = -Math.PI / 2; rug.position.set(-0.8, 0.008, 0.6); scene.add(rug);
    // the door: shut, a chalk moth on it
    H.mesh(new THREE.BoxGeometry(0.12, 2.3, 1.1), wood, 5.95, 1.15, 0.8);
    const [dc, dx] = H.canvas(128, 128); dx.strokeStyle = 'rgba(235,230,220,0.85)'; dx.lineWidth = 3; dx.beginPath(); dx.ellipse(64, 64, 10, 26, 0, 0, 6.28); dx.moveTo(60, 50); dx.quadraticCurveTo(20, 20, 18, 60); dx.quadraticCurveTo(30, 80, 60, 70); dx.moveTo(68, 50); dx.quadraticCurveTo(108, 20, 110, 60); dx.quadraticCurveTo(98, 80, 68, 70); dx.stroke();
    const dm = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(dc), transparent: true })); dm.position.set(5.88, 1.5, 0.8); dm.rotation.y = -Math.PI / 2; scene.add(dm);
    L.door = new THREE.Vector3(5.4, 0, 0.8);
    // the people: Moth at his bench, and the eleven as they come home (main.js shows the ones the save has earned)
    figure(C, H, 'moth', 1.9, -0.9, Math.PI);
    figure(C, H, 'uncounted', -4.6, 2.6, 0.6, { pose: 'crouch', need: 0 });
    figure(C, H, 'uncounted', 4.6, -2.6, -2.4, { pose: 'crouch', need: 0, f: true });
    figure(C, H, 'uncounted', 3.2, 3.2, -2.2, { need: 0 });
    figure(C, H, 'uncounted', -3.4, -3.8, 0.4, { need: 0, f: true });
    figure(C, H, 'uncounted', -2.8, 3.8, 2.8, { pose: 'crouch', need: 1 });
    figure(C, H, 'uncounted', 4.2, 1.2, -1.4, { need: 1, f: true });
    figure(C, H, 'uncounted', 2.5, 4.0, 3.0, { pose: 'crouch', need: 1 });
    figure(C, H, 'uncounted', -4.9, 0.8, 1.2, { need: 1, f: true });
    figure(C, H, 'informant', 5.0, 3.9, -2.6, { pose: 'crouch', need: 1 });
    figure(C, H, 'kid', -0.2, -3.6, 0.2, { need: 6 });
  },
};

export const PARLOR = {
  num: 0, act: 0, title: "MOTH'S PARLOR", place: 'BELOW PIER 9', world, powers: 'all', hub: true,
  card: 'Below the old ferry terminal at the end of Pier 9. No window. The door stays shut. It smells of iron-gall ink and burnt coffee, and it is the only dry room you know.',
  zones: [{ spawns: [], enter: [], steps: [], clear: [], next: '', frags: [] }],
  near: [], ending: [], endingInformant: [], firstFragment: [], evictFirst: [], evict: [], driftNotice: [], armFirst: [['moth', 'Hold still. This one\'s important.']],
  reinforce: [], resupply: [], wardenShield: [], rewriteGate: [],
  // what Moth says when she taps him, by the last night she brought back
  talk: {
    0: [['moth', 'You\'re late. Sit. Arm.']],
    1: [['moth', 'You\'re late.'], ['moth', 'Rain\'s on your coat. It\'s always on your coat.'], ['moth', 'Claim 4471 again? Go and ask the paper. The Depository still has paper. For now.']],
    2: [['moth', 'Ebb Row. My mother\'s house had a blue door. I don\'t know why I\'m telling you.'], ['moth', 'The boy\'s policy. Keep it in your pocket.']],
    3: [['moth', 'Nobody flooded. I could have told you that. I was there.'], ['moth', 'You had to read it. Telling isn\'t remembering.']],
    4: [['moth', 'Your arm says HALDEN — DON\'T. I wrote that. You asked me to.'], ['moth', 'The Diagonal\'s all screens. Hard to remember anything with that much telling you what to.']],
    5: [['moth', 'You went down there. Under the sea.'], ['moth', '...Did the blue door hold?']],
    6: [['moth', 'She\'s been waiting for you. She draws you every day.'], ['kid', 'For Aunt Iris.']],
    7: [['moth', 'Four days to dawn. You keep saying that.'], ['moth', 'Rook\'s a good man. Good men are slow.']],
    8: [['moth', 'You wrote a dog back. I heard it barking.'], ['moth', 'That cost you something. I\'ll ink it.']],
    9: [['moth', 'It\'s stopped raining.'], ['moth', 'When you\'re ready. Not before.']],
    10: [['moth', 'You chose.'], ['moth', 'Sit as long as you like. The door\'s open.'], ['moth', 'I\'ll keep the ink warm. In case.']],
  },
};
