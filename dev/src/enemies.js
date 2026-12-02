import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { G, GRP, ALL, clamp, damp, rand } from './state.js';
import { makeCharacter, findBone, blobShadow, addRim, A, civKey, civClips } from './assets.js';
import { makeShieldVisual } from './shield.js';
import { drawLedger } from './ledger.js';
import { aimArm, twoBoneIK, blendLocomotion, softTex } from './hero.js';

// The Census: tactical "Counters" in black kit, visor-helmeted Marksmen, Lobbers with grenade packs,
// and the Auditor — a ceramic-armoured heavy.
// Census stand in an aggressive idle; below 40% health they limp (motion-captured injured walk/run)
const MALE = { idle: 'm_idle_angry_01', walk: 'm_walk_cool_01', run: 'm_run_fast_01', hwalk: 'm_walk_bruised', hrun: 'm_run_injured' };
const FEMALE = { idle: 'f_idle_angry_01', walk: 'f_walk_cool_01', run: 'f_run_fast_01', hwalk: 'f_walk_bruised', hrun: 'f_run_injured' };
const MESHY = (k) => ({ idle: `${k}:m_idle_angry_01`, walk: `${k}:m_walk_cool_01`, run: `${k}:m_run_fast_01`, hwalk: `${k}:m_walk_bruised`, hrun: `${k}:m_run_injured` });
const MESHYF = (k, idle = 'f_idle_angry_01') => ({ idle: `${k}:${idle}`, walk: `${k}:f_walk_cool_01`, run: `${k}:f_run_fast_01`, hwalk: `${k}:f_walk_bruised`, hrun: `${k}:f_run_injured` });
const CIVM = { idle: 'm_idle_neutral_01', walk: 'm_walk_cool_01', run: 'm_run_fast_01', hwalk: 'm_walk_bruised', hrun: 'm_run_injured' };
export const ETYPES = {
  counter:  { hp: 60,  speed: 3.9, mass: 80,  scale: 1.0,  model: 'c_counter',  clips: MESHY('c_counter'),   stagger: 14, grip: true, label: 'COUNTER', walkRef: 1.5, runRef: 5.0 },
  marksman: { hp: 50,  speed: 3.4, mass: 75,  scale: 0.99, model: 'c_marksman', clips: MESHYF('c_marksman'), stagger: 12, grip: true, label: 'MARKSMAN', walkRef: 1.45, runRef: 5.2 },
  lobber:   { hp: 55,  speed: 3.2, mass: 85,  scale: 1.0,  model: 'c_lobber',   clips: MESHY('c_lobber'),   stagger: 14, grip: true, label: 'LOBBER', walkRef: 1.5, runRef: 5.0 },
  auditor:  { hp: 520, speed: 2.5, mass: 650, scale: 1.45, model: 'auditor_m',  clips: { idle: 'auditor_m:aud_idle', walk: 'auditor_m:aud_walk', run: 'auditor_m:aud_run' }, stagger: 9999, grip: false, label: 'AUDITOR', walkRef: 1.3, runRef: 4.0 },
  warden:   { hp: 95,  speed: 2.7, mass: 110, scale: 1.03, model: 'c_warden', clips: MESHY('c_warden'),   stagger: 26, grip: true, label: 'WARDEN', walkRef: 1.5, runRef: 5.0, shield: true },
  informant:{ hp: 40,  speed: 5.6, mass: 70,  scale: 0.97, model: 'informant', clips: { idle: 'informant:m_idle_neutral_01', walk: 'informant:m_walk_cool_01', run: 'informant:m_run_fast_01', hwalk: 'informant:m_walk_bruised', hrun: 'informant:m_run_injured' },   stagger: 6,  grip: true, label: 'INFORMANT', walkRef: 1.5, runRef: 5.0 },
  clerk:    { hp: 26,  speed: 4.4, mass: 10,  scale: 1.0,  drone: 'clerk', stagger: 1, grip: true, label: 'CLERK', hover: 2.5 },
  lamplighter: { hp: 640, speed: 3.0, mass: 400, scale: 1.0, drone: 'lamp', stagger: 9999, grip: false, label: 'LAMPLIGHTER', hover: 7.5, boss: true },
  // later nights
  archivist: { hp: 460, speed: 2.6, mass: 260, scale: 1.14, model: 'archivist', clips: MESHY('archivist'), stagger: 70, grip: false, label: 'ARCHIVIST', walkRef: 1.5, runRef: 5.0, boss: true, heavy: true },
  deputy:    { hp: 520, speed: 3.0, mass: 240, scale: 1.07, model: 'deputy', clips: MESHYF('deputy'), stagger: 70, grip: false, label: 'DEPUTY ANAND', walkRef: 1.45, runRef: 5.2, boss: true },
  weil:      { hp: 700, speed: 2.4, mass: 300, scale: 1.05, model: 'weil', clips: MESHYF('weil', 'f_idle_neutral_01'), stagger: 9999, grip: false, label: 'REGISTRAR C. WEIL · LIVE', walkRef: 1.45, runRef: 5.2, boss: true },
  orderly:   { hp: 55,  speed: 3.8, mass: 78,  scale: 0.98, model: 'orderly',  clips: MESHY('orderly'),   stagger: 14, grip: true, label: 'ORDERLY', walkRef: 1.5, runRef: 5.0 },
  diver:     { hp: 70,  speed: 3.4, mass: 90,  scale: 1.0,  model: 'diver',    clips: MESHY('diver'),   stagger: 14, grip: true, label: 'DIVER', walkRef: 1.5, runRef: 5.0 },
  witness:   { hp: 30,  speed: 1.3, mass: 70,  scale: 0.97, model: 'civ_m',  clips: CIVM,   stagger: 6,  grip: true, label: 'WITNESS', walkRef: 1.5, runRef: 5.0, civilian: true },
  camera:    { hp: 40,  speed: 3.6, mass: 10,  scale: 1.0,  drone: 'clerk', stagger: 1, grip: true, label: 'LIVE', hover: 3.4 },
  corrector: { hp: 600, speed: 3.2, mass: 400, scale: 1.0, drone: 'lamp', stagger: 9999, grip: false, label: 'CORRECTOR', hover: 6.5, boss: true },
};

// Census drones: a small Clerk (stamps objects so they can't be lifted) and the big Lamplighter searchlight
// Meshy drone bodies. Model units (longest side 1.9): fan centres [x, y from the bottom, z, radius] measured from each
// mesh, a beacon/lens/tally where the model has one. The meshes' own blades can't turn, so each fan gets a spinning blur.
const DRONE_KEY = { lamplighter: 'lamplighter', corrector: 'corrector', clerk: 'clerk', camera: 'camera' };
const DRONE_MESHY = {
  lamplighter: { w: 4.0, ry: 0, fans: [[0.5, 0.79, 0.51, 0.3], [-0.5, 0.79, 0.5, 0.3], [0.57, 0.81, -0.49, 0.3], [-0.57, 0.81, -0.48, 0.3]], beacon: [0.01, 1.11, 0.07], lens: [0, 0.03, 0.41] },
  corrector: { w: 4.4, ry: Math.PI / 2, fans: [[-0.14, 0.78, 0.64, 0.2], [-0.14, 0.78, -0.64, 0.2], [0.57, 0.78, 0.64, 0.2], [0.57, 0.78, -0.64, 0.2]] },
  clerk: { w: 1.4, ry: 0, fans: [[0.61, 0.87, 0.5, 0.26], [-0.61, 0.87, 0.5, 0.26], [0.62, 0.87, -0.5, 0.26], [-0.61, 0.87, -0.5, 0.26]] },
  camera: { w: 1.5, ry: Math.PI / 2, fans: [[0.55, 0.5, 0.47, 0.32], [-0.57, 0.47, 0.35, 0.32], [0.55, 0.5, -0.49, 0.32], [-0.57, 0.47, -0.34, 0.32]], tally: [-0.5, 0.95, 0] },
};
function meshyDrone(type) {
  const key = DRONE_KEY[type], D = DRONE_MESHY[key], src = A.gltf[key];
  const g = new THREE.Group(), inner = new THREE.Group(); inner.rotation.y = D.ry; g.add(inner);
  const m = src.scene.clone(true); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3());
  const s = D.w / Math.max(sz.x, sz.z), H = sz.y * s;
  m.scale.setScalar(s); m.position.set(-(bb.min.x + bb.max.x) / 2 * s, -bb.min.y * s - H / 2, -(bb.min.z + bb.max.z) / 2 * s); inner.add(m);
  const mats = [];
  m.traverse(o => { if (!o.isMesh) return; o.castShadow = true; o.material = o.material.clone(); o.material.emissive = new THREE.Color(0); o.material.envMapIntensity = 1.5; mats.push(o.material); });
  const P = (v) => new THREE.Vector3(v[0] * s, v[1] * s - H / 2, v[2] * s);
  const bladeMat = new THREE.MeshBasicMaterial({ color: 0x15171a, transparent: true, opacity: 0.55, depthWrite: false });
  const blurMat = new THREE.MeshBasicMaterial({ color: 0x9aa0a8, transparent: true, opacity: 0.14, depthWrite: false });
  const rotors = [];
  for (const f of D.fans) {
    const r = f[3] * s, rot = new THREE.Group(); rot.position.copy(P(f)).y += 0.02; inner.add(rot);
    for (const a of [0, Math.PI / 2]) { const bl = new THREE.Mesh(new THREE.BoxGeometry(r * 1.8, 0.008, r * 0.16), bladeMat); bl.rotation.y = a; rot.add(bl); }
    const blur = new THREE.Mesh(new THREE.CircleGeometry(r * 0.95, 20), blurMat); blur.rotation.x = -Math.PI / 2; blur.position.y = 0.006; rot.add(blur);
    rotors.push(rot);
  }
  let beacon = null, beaconGlow = null;
  if (D.beacon) {
    beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 16), new THREE.MeshStandardMaterial({ color: 0x1a0c00, emissive: 0xffb040, emissiveIntensity: 0.6 }));
    beacon.position.copy(P(D.beacon)); inner.add(beacon);
    beaconGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.4, 1.2, 0.3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    beaconGlow.scale.setScalar(1.4); beaconGlow.position.copy(P(D.beacon)).y += 0.05; beaconGlow.renderOrder = 9; inner.add(beaconGlow);
  }
  if (D.lens) {
    // the searchlight's hot lens: faces forward and down, where the beam comes from
    const lens = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.6, 2.6, 2.4), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    lens.scale.setScalar(0.9); lens.position.copy(P(D.lens)).y += 0.15; lens.renderOrder = 9; inner.add(lens);
  }
  if (D.tally) {
    // LIVE: the red tally light on top of the camera
    const t = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.25, 0.2), toneMapped: false }));
    t.position.copy(P(D.tally)); inner.add(t);
    const tg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.4, 0.2, 0.15), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    tg.scale.setScalar(0.45); tg.position.copy(t.position); inner.add(tg);
  }
  return { g, mats, rotors, beacon, beaconGlow };
}

function droneVisual(kind) {
  const big = kind === 'lamp', S = big ? 2.6 : 1;
  const g = new THREE.Group(); const mats = [];
  const shell = new THREE.MeshStandardMaterial({ color: big ? 0x2a2e34 : 0x3a3f46, metalness: 0.75, roughness: 0.35, emissive: 0x000000 }); mats.push(shell);
  const dark = new THREE.MeshStandardMaterial({ color: 0x121417, metalness: 0.6, roughness: 0.5, emissive: 0x000000 }); mats.push(dark);
  const amber = new THREE.MeshStandardMaterial({ color: 0x221000, emissive: big ? 0xfff2dc : 0xff8a20, emissiveIntensity: big ? 0.6 : 1.6 }); mats.push(amber);
  const stripe = new THREE.MeshStandardMaterial({ color: 0x221000, emissive: 0xff8a20, emissiveIntensity: 1.4 }); mats.push(stripe);
  const glass = new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.9, roughness: 0.05, envMapIntensity: 2 });
  const add = (geo, mat, x, y, z, parent = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(x * S, y * S, z * S); m.castShadow = true; parent.add(m); return m; };
  // hull: an octagonal puck with a lit Census band and a dark sensor dome
  add(new THREE.CylinderGeometry(0.27 * S, 0.3 * S, 0.16 * S, 8), shell, 0, 0, 0);
  add(new THREE.CylinderGeometry(0.305 * S, 0.305 * S, 0.035 * S, 8), stripe, 0, -0.02, 0);
  add(new THREE.SphereGeometry(0.17 * S, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), dark, 0, 0.08, 0);
  // camera eye at the front, amber iris
  add(new THREE.SphereGeometry(0.075 * S, 12, 10), glass, 0, -0.01, 0.27);
  const iris = add(new THREE.TorusGeometry(0.06 * S, 0.012 * S, 6, 16), amber, 0, -0.01, 0.3); iris.castShadow = false;
  // four arms with guarded rotors; spinning blades, not discs
  const rotors = [];
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1a1c1f, metalness: 0.4, roughness: 0.6 });
  const blurMat = new THREE.MeshBasicMaterial({ color: 0x9aa0a8, transparent: true, opacity: 0.12, depthWrite: false });
  for (const [ax, az] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const arm = add(new THREE.BoxGeometry(0.42 * S, 0.04 * S, 0.06 * S), shell, ax * 0.3, 0.02, az * 0.3); arm.rotation.y = -Math.atan2(az, ax);
    add(new THREE.CylinderGeometry(0.045 * S, 0.05 * S, 0.08 * S, 10), dark, ax * 0.5, 0.04, az * 0.5);
    const guard = add(new THREE.TorusGeometry(0.21 * S, 0.014 * S, 6, 24), shell, ax * 0.5, 0.08, az * 0.5); guard.rotation.x = Math.PI / 2;
    const rot = new THREE.Group(); rot.position.set(ax * 0.5 * S, 0.09 * S, az * 0.5 * S); g.add(rot);
    for (const r of [0, Math.PI / 2]) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.36 * S, 0.006 * S, 0.035 * S), bladeMat); bl.rotation.y = r; rot.add(bl); }
    const blur = new THREE.Mesh(new THREE.CircleGeometry(0.19 * S, 20), blurMat); blur.rotation.x = -Math.PI / 2; blur.position.y = 0.004 * S; rot.add(blur);
    rotors.push(rot);
    // nav light on each arm tip: white at the front, amber behind
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.02 * S, 6, 4), new THREE.MeshBasicMaterial({ color: az > 0 ? new THREE.Color(2.2, 2.2, 2.4) : new THREE.Color(2.6, 1.0, 0.2), toneMapped: false }));
    nav.position.set(ax * 0.66 * S, 0.06 * S, az * 0.66 * S); g.add(nav);
  }
  let lamp;
  if (big) {
    // searchlight: a gimballed housing with a hot lens
    add(new THREE.BoxGeometry(0.1, 0.25, 0.4).scale(S, S, S), dark, 0, -0.12, 0);
    add(new THREE.CylinderGeometry(0.2 * S, 0.26 * S, 0.24 * S, 18), dark, 0, -0.2, 0);
    lamp = add(new THREE.CylinderGeometry(0.19 * S, 0.19 * S, 0.02 * S, 18), amber, 0, -0.32, 0);
  } else {
    // the stamp: a short piston with a glowing square pad
    add(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 8), shell, 0, -0.14, 0);
    lamp = add(new THREE.BoxGeometry(0.16, 0.035, 0.16), amber, 0, -0.23, 0);
    add(new THREE.BoxGeometry(0.19, 0.03, 0.19), dark, 0, -0.205, 0);
  }
  // from above (the camera's view) each drone needs its own mark: the Clerk wears a seal, the Lamplighter a beacon
  let beacon = null, beaconGlow = null;
  if (big) {
    beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x1a0c00, emissive: 0xffb040, emissiveIntensity: 0.6 }));
    beacon.position.y = 0.69; g.add(beacon);
    beaconGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.4, 1.2, 0.3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    beaconGlow.scale.setScalar(1.4); beaconGlow.position.y = 0.72; beaconGlow.renderOrder = 9; g.add(beaconGlow);
  } else {
    const seal = new THREE.MeshStandardMaterial({ color: 0x1a0c00, emissive: 0xff8a20, emissiveIntensity: 1.8 });
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 20), seal); t.rotation.x = Math.PI / 2; t.position.y = 0.25; g.add(t);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.01, 0.07), seal); b.position.y = 0.255; b.rotation.y = Math.PI / 4; g.add(b);
  }
  return { g, mats, rotors, beacon, beaconGlow };
}
let spotTex = null;
function spotTexture() {
  if (spotTex) return spotTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.8, 'rgba(255,255,255,0.16)'); gr.addColorStop(0.9, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.96, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return (spotTex = new THREE.CanvasTexture(c));
}

let ringTex = null;
// ring colour says what it is from above: brawler red, rifle amber, grenades green, shield steel, runner white, heavy crimson
const RING = { counter: [1.2, 0.26, 0.22], marksman: [1.3, 0.72, 0.14], lobber: [0.36, 1.2, 0.3], warden: [0.25, 1.15, 1.3], informant: [1.3, 1.25, 1.1], auditor: [1.4, 0.1, 0.08], clerk: [1.3, 0.7, 0.15], lamplighter: [1, 1, 1], archivist: [1.5, 0.45, 0.08], deputy: [1.3, 0.72, 0.14], weil: [1.5, 0.95, 0.35], orderly: [1.1, 1.15, 1.2], diver: [0.3, 0.9, 1.3], witness: [1.3, 1.25, 1.1], camera: [1.4, 0.2, 0.15], corrector: [1, 1, 1] };
const RING_SHAPE = { counter: 'solid', marksman: 'chevron', lobber: 'dash', warden: 'double', informant: 'dots', auditor: 'dial', clerk: 'diamond', lamplighter: 'solid', archivist: 'dial', deputy: 'dial', weil: 'dial', orderly: 'solid', diver: 'dash', witness: 'dots', camera: 'diamond', corrector: 'solid' };
const ringTexes = {};
function ringTexture(shape) {
  if (ringTexes[shape]) return ringTexes[shape];
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.clearRect(0, 0, S, S);
  const glowArc = (r, w, a0, a1) => { x.save(); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = w; x.shadowColor = '#fff'; x.shadowBlur = 6; x.beginPath(); x.arc(64, 64, r, a0, a1); x.stroke(); x.restore(); };
  const g = x.createRadialGradient(64, 64, 30, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.8, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
  if (shape === 'solid') glowArc(54, 4, 0, 6.29);
  else if (shape === 'double') { glowArc(56, 3, 0, 6.29); glowArc(47, 3, 0, 6.29); }
  else if (shape === 'dash') for (let k = 0; k < 12; k++) glowArc(54, 4, k / 12 * 6.283, k / 12 * 6.283 + 0.32);
  else if (shape === 'dots') for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283; x.fillStyle = '#fff'; x.beginPath(); x.arc(64 + Math.cos(a) * 54, 64 + Math.sin(a) * 54, 3.2, 0, 6.29); x.fill(); }
  else if (shape === 'dial') { glowArc(54, 3, 0, 6.29); for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283, l = k % 6 ? 6 : 12; x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); x.lineTo(64 + Math.cos(a) * (46 - l), 64 + Math.sin(a) * (46 - l)); x.stroke(); } }
  else if (shape === 'chevron') { glowArc(54, 3.5, 0, 6.29); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(64, 2); x.lineTo(54, 16); x.lineTo(64, 11); x.lineTo(74, 16); x.closePath(); x.fill(); }
  else if (shape === 'diamond') { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.shadowColor = '#fff'; x.shadowBlur = 6; x.beginPath(); x.moveTo(64, 8); x.lineTo(120, 64); x.lineTo(64, 120); x.lineTo(8, 64); x.closePath(); x.stroke(); x.restore(); }
  return (ringTexes[shape] = new THREE.CanvasTexture(c));
}
const ringBackTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 18, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.75, 'rgba(0,0,0,0.55)'); g.addColorStop(0.9, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function threatRing(scale, type) {
  if (!ringTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 30, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.74, 'rgba(255,255,255,0.2)'); g.addColorStop(0.87, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');   // white: the colour comes from the type
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); ringTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4 * scale, 1.4 * scale), new THREE.MeshBasicMaterial({ map: ringTexture(RING_SHAPE[type] || 'solid'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.2, 0.26, 0.22) }));
  if (type && RING[type]) m.material.color.setRGB(...RING[type]);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * scale, 1.5 * scale), new THREE.MeshBasicMaterial({ map: ringBackTex, transparent: true, depthWrite: false })); back.renderOrder = 3; back.position.z = -0.004; m.add(back);
  m.rotation.x = -Math.PI / 2; m.renderOrder = 4; m.userData.spin = RING_SHAPE[type] === 'dash' ? 1.2 : RING_SHAPE[type] === 'dial' ? 0.35 : 0; return m;
}
let barTex = null;
function bar() {
  if (!barTex) { const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 4, 4); barTex = new THREE.CanvasTexture(c); }
  const bg = new THREE.Sprite(new THREE.SpriteMaterial({ map: barTex, color: 0x000000, opacity: 0.6, transparent: true, depthTest: false }));
  const fg = new THREE.Sprite(new THREE.SpriteMaterial({ map: barTex, color: 0xff5050, depthTest: false }));
  bg.center.set(0, 0.5); fg.center.set(0, 0.5); bg.renderOrder = 20; fg.renderOrder = 21;
  return { bg, fg };
}
const rifleMat = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.7, roughness: 0.35 });
const rifleMat2 = new THREE.MeshStandardMaterial({ color: 0x2a2d31, metalness: 0.4, roughness: 0.6 });
const sightMat = new THREE.MeshStandardMaterial({ color: 0x221000, emissive: 0xff8a20, emissiveIntensity: 2.2 });
function makeRifle() {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; g.add(m); return m; };
  add(new THREE.BoxGeometry(0.065, 0.11, 0.36), rifleMat, 0, 0, 0.02);                      // receiver
  add(new THREE.BoxGeometry(0.06, 0.085, 0.26), rifleMat2, 0, 0.005, 0.3);                  // handguard
  add(new THREE.CylinderGeometry(0.016, 0.016, 0.5, 8), rifleMat, 0, 0.012, 0.66, Math.PI / 2); // barrel: long enough to read as a line from above
  add(new THREE.BoxGeometry(0.04, 0.04, 0.08), rifleMat, 0, 0.012, 0.93);                    // muzzle
  add(new THREE.BoxGeometry(0.05, 0.1, 0.26), rifleMat2, 0, -0.025, -0.28);                 // stock
  add(new THREE.BoxGeometry(0.04, 0.15, 0.07), rifleMat, 0, -0.12, 0.08, 0.25);              // magazine
  add(new THREE.BoxGeometry(0.035, 0.11, 0.05), rifleMat2, 0, -0.09, -0.08, -0.3);           // grip
  add(new THREE.CylinderGeometry(0.024, 0.024, 0.2, 10), rifleMat, 0, 0.095, 0.03, Math.PI / 2); // scope
  add(new THREE.BoxGeometry(0.02, 0.02, 0.01), sightMat, 0, 0.095, 0.135);                   // amber lens
  return g;
}
const padMat = new THREE.MeshStandardMaterial({ color: 0x150b00, emissive: 0xffa040, emissiveIntensity: 1.8 });

// the Meshy cast only loads on its own nights; anywhere else (a debug spawn) they fall back to their old bodies
const FALLBACK = { auditor: ['auditor', { idle: 'aud_idle', walk: 'aud_walk', run: 'aud_run' }], counter: ['counter', MALE], marksman: ['marksman2', FEMALE], lobber: ['lobber', MALE], warden: ['marksman', MALE], archivist: ['marksman', MALE], deputy: ['marksman2', FEMALE], weil: ['civ_f', { idle: 'f_idle_neutral_01', walk: 'f_walk_cool_01', run: 'f_run_fast_01', hwalk: 'f_walk_bruised', hrun: 'f_run_injured' }], orderly: ['counter', MALE], diver: ['lobber', MALE], informant: ['civ_m', CIVM] };
export function spawnEnemy(type, x, z) {
  const def = ETYPES[type];
  if (def.drone) return spawnDrone(type, def, x, z);
  let [mk, mc] = !A.gltf[def.model] && FALLBACK[type] ? FALLBACK[type] : [def.model, def.clips];
  // witnesses are whoever lives there: any of the city's people
  if (type === 'witness') { const fem = Math.random() < 0.5; mk = civKey(fem, Math.floor(Math.random() * 4)); mc = civClips(mk, fem ? { idle: 'f_idle_neutral_01', walk: 'f_walk_cool_01', run: 'f_run_fast_01', hwalk: 'f_walk_bruised', hrun: 'f_run_injured' } : CIVM); }
  const c = makeCharacter(mk, mc);
  const s = def.scale;
  const root = new THREE.Group(); const model = new THREE.Group(); root.add(model); model.add(c.obj);
  c.obj.scale.setScalar(s * (type === 'auditor' ? 1 : 1));
  // per-type silhouettes (characters.md Fix 10): Security cap brim (Marksman), fire helmet + air cylinder (Lobber), riot
  // visor + bulk (Warden); hide the gear each model carries that isn't ours
  if (type === 'warden' && mk === 'marksman') c.obj.scale.set(s * 1.055, s, s * 1.055);   // the old body needed widening
  const HIDE = { marksman: /pistol/, lobber: /flashlight/, warden: /machinegun|shotgun|pistol/ }[type];
  // colour the later nights' people: Halden whites, divers in black rubber, the Archivist sooted, Weil in Registrar grey
  const TINT = { witness: [1.0, 0.95, 0.9] }[type];
  if (TINT) c.obj.traverse(o => { if (o.isMesh && o.material && o.material.color && !(o.material.alphaTest > 0)) { o.material = o.material.clone(); o.material.color.multiply(new THREE.Color(...TINT)); } });
  if (HIDE) c.obj.traverse(o => { if (o.isMesh && HIDE.test(o.material.name)) o.visible = false; });
  model.position.y = -0.85 * s;
  const B = c.bones;
  const bones = type === 'auditor' && mk === 'auditor'
    ? { rU: findBone(B, 'mixamorigRightArm'), rF: findBone(B, 'mixamorigRightForeArm'), rH: findBone(B, 'mixamorigRightHand'), lU: findBone(B, 'mixamorigLeftArm'), lF: findBone(B, 'mixamorigLeftForeArm'), lH: findBone(B, 'mixamorigLeftHand'), spine: findBone(B, 'mixamorigSpine2'), lT: findBone(B, 'mixamorigLeftUpLeg'), rT: findBone(B, 'mixamorigRightUpLeg'), lC: findBone(B, 'mixamorigLeftLeg'), rC: findBone(B, 'mixamorigRightLeg'), head: findBone(B, 'mixamorigHead') }
    : { head: findBone(B, 'Bip01_Head'), rU: findBone(B, 'Bip01_R_UpperArm'), rF: findBone(B, 'Bip01_R_Forearm'), rH: findBone(B, 'Bip01_R_Hand'), lU: findBone(B, 'Bip01_L_UpperArm'), lF: findBone(B, 'Bip01_L_Forearm'), lH: findBone(B, 'Bip01_L_Hand'), spine: findBone(B, 'Bip01_Spine2'), lT: findBone(B, 'Bip01_L_Thigh'), rT: findBone(B, 'Bip01_R_Thigh'), lC: findBone(B, 'Bip01_L_Calf'), rC: findBone(B, 'Bip01_R_Calf') };
  const hb = bar(); root.add(hb.bg); root.add(hb.fg);
  G.scene.add(root);
  const ring = threatRing(s, type); G.scene.add(ring);
  const blob = blobShadow(1.3 * s); G.scene.add(blob);
  // gear: stun-gauntlet glow (counter), rifle (marksman), grenade canisters (lobber), eye (auditor)
  const gear = {};
  if (type === 'counter' || type === 'auditor') {
    gear.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: type === 'auditor' ? new THREE.Color(2.2, 0.3, 0.2) : new THREE.Color(2.2, 1.1, 0.25), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
    gear.glow.scale.setScalar(type === 'auditor' ? 0.6 : 0.32); G.scene.add(gear.glow);
  }
  if (type === 'auditor') {
    // Dash Okoro: the armour is a freezer, he runs hot (characters.md). Cold enamel plates, a red visor, a back counter
    // that ticks constantly and freezes on 0001 while he targets her ("counts her as one"), two hot vents, steam.
    if (mk === 'auditor') c.obj.traverse(o => { if (!o.isMesh) return; if (/visor/i.test(o.name)) { o.material.emissive = new THREE.Color(0xff2a1a); o.material.emissiveIntensity = 2.0; o.material.color.setRGB(0.2, 0.02, 0.02); } else o.material.color.multiply(new THREE.Color(0.8, 0.86, 0.92)); });
    const [cc, cx] = (() => { const c2 = document.createElement('canvas'); c2.width = 128; c2.height = 48; return [c2, c2.getContext('2d')]; })();
    const ct = new THREE.CanvasTexture(cc);
    const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.12), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false, transparent: true }));
    G.scene.add(cm); gear.counter = cm; gear.counterPaint = (txt) => { cx.fillStyle = '#0a0604'; cx.fillRect(0, 0, 128, 48); drawLedger(cx, txt, 64, 8, 32, '#ffb040', { ghost: 0.12, align: 'center' }); ct.needsUpdate = true; };
    gear.counterPaint('4118');
    const vm = new THREE.MeshStandardMaterial({ color: 0x1a0804, emissive: 0xff5a20, emissiveIntensity: 1.5 });
    gear.vents = [0, 1].map(() => { const v = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.02), vm); G.scene.add(v); return v; });
    if (mk !== 'auditor') {
      // the Meshy suit: its visor slit glows red from the head bone; the counter sits out on the deeper back unit
      gear.visor = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(1.7, 0.12, 0.08), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
      gear.visor.scale.set(0.3, 0.08, 1); G.scene.add(gear.visor); gear.counterBack = 0.36;
    }
  }
  if (type === 'archivist') {
    // the incinerator (Meshy model: twin fuel tanks on his back, respirator, apron). He carries a lance in his right
    // hand, pilot light always burning; an amber gauge light on the tanks marks the weak point from behind.
    const tm = new THREE.MeshStandardMaterial({ color: 0x24201c, metalness: 0.6, roughness: 0.5 });
    const lance = new THREE.Group(); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.8, 8), tm); rod.position.y = 0.3; rod.castShadow = true; lance.add(rod);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.12, 10), tm); nozzle.position.y = 0.7; lance.add(nozzle);
    const pilot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.2, 0.3), toneMapped: false })); pilot.position.y = 0.79; lance.add(pilot);
    G.scene.add(lance); gear.lance = lance; gear.pilot = pilot;
    gear.gauge = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.4, 1.1, 0.25), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
    gear.gauge.scale.setScalar(0.16); G.scene.add(gear.gauge);
  }
  if (type === 'warden') {
    // pauldrons widen his shoulder line ~0.2 m: "heavy" from above, with a cyan edge (characters.md Fix 10)
    const pm = new THREE.MeshStandardMaterial({ color: 0x1c1f24, metalness: 0.35, roughness: 0.45 }), em = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.0, 1.15), toneMapped: false });
    gear.pauldrons = [0, 1].map(() => { const g = new THREE.Group(); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), pm); cap.scale.set(1, 0.55, 1.15); cap.castShadow = true; g.add(cap);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 4, 20), em); rim.rotation.x = Math.PI / 2; rim.scale.set(1, 1.15, 1); g.add(rim); G.scene.add(g); return g; });
  }
  if (type === 'counter') {
    // stun baton in the right hand: a red rod you can see from above (characters.md Fix 5); origin at the grip, along +Y
    const bt = new THREE.Group();
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9 })); grip.position.y = 0.07; bt.add(grip);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.28, 8), new THREE.MeshStandardMaterial({ color: 0x121316, metalness: 0.3, roughness: 0.6 })); shaft.position.y = 0.28; bt.add(shaft);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0x1a0503, emissive: 0xff3b2f, emissiveIntensity: 1.2 })); tip.position.y = 0.49; bt.add(tip);
    bt.traverse(o => { if (o.isMesh) o.castShadow = true; });
    gear.baton = bt; gear.batonTip = tip; G.scene.add(bt);
    gear.glow.material.color.setRGB(2.4, 0.45, 0.35);
  }
  if (type === 'marksman') { gear.rifle = makeRifle(); G.scene.add(gear.rifle); c.obj.traverse(o => { if (o.isMesh && /machinegun/.test(o.material.name)) o.visible = false; }); }   // she carries ours, not the slung one
  // the informant is a civilian with Moth's address glowing on a phone in his hand
  if (type === 'informant') {
    gear.pad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.015, 0.15), padMat); G.scene.add(gear.pad);
    gear.padGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(2.4, 1.3, 0.35), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); gear.padGlow.scale.setScalar(0.5); G.scene.add(gear.padGlow);
  }
  // guns that came without textures render as flat placeholder yellow: make them gunmetal
  for (const m of c.mats) if (/pistol|shotgun/.test(m.name)) { m.map = null; m.color.set(0x1c1e22); m.metalness = 0.65; m.roughness = 0.42; m.needsUpdate = true; }
  const civ = /^(civ_|cm\d|cf\d|informant)/.test(mk);
  for (const m of c.mats) addRim(m, type === 'auditor' ? 0xff5a30 : 0xff9a1a, civ || m.alphaTest > 0 ? 0 : 0.3, 0.8);
  if (type === 'lobber') {
    // three green caps that face the camera: grenades, from above (characters.md Fix 5)
    gear.pack = new THREE.Group(); const tilt = new THREE.Group(); tilt.rotation.x = 0.25; gear.pack.add(tilt);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.05), new THREE.MeshStandardMaterial({ color: 0x1b1d20, metalness: 0.4, roughness: 0.6 })); plate.position.z = 0.03; tilt.add(plate);
    const canMat = new THREE.MeshStandardMaterial({ color: 0x2f3a28, metalness: 0.5, roughness: 0.45 }), capMat = new THREE.MeshStandardMaterial({ color: 0x0a1a06, emissive: 0x58ff40, emissiveIntensity: 1.8 });
    for (const k of [-1, 0, 1]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.34, 10), canMat); m.position.set(k * 0.14, 0, -0.05); m.castShadow = true; tilt.add(m);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.067, 0.067, 0.025, 10), capMat); cap.position.set(k * 0.14, 0.18, -0.05); tilt.add(cap);
    }
    G.scene.add(gear.pack);
  }
  const body = new CANNON.Body({ mass: def.mass, material: G.charMat, fixedRotation: true, linearDamping: 0.05, angularDamping: 0.3, collisionFilterGroup: GRP.ENEMY, collisionFilterMask: ALL, allowSleep: false });
  body.addShape(new CANNON.Sphere(0.38 * s), new CANNON.Vec3(0, -0.47 * s, 0));
  body.addShape(new CANNON.Sphere(0.36 * s), new CANNON.Vec3(0, 0.33 * s, 0));
  body.position.set(x, 0.85 * s + 0.02, z);
  G.world.addBody(body);
  const e = {
    kind: 'enemy', type, def, root, model, char: c, bones, gear, hb, ring, blob, body, stepT: 0, mass: def.mass, radius: 0.85 * s, hh: 0.85 * s,
    hp: def.hp * (G.hpScale || 1), maxHp: def.hp * (G.hpScale || 1), state: 'spawn', stateT: 0, atkCD: rand(0.6, 1.6), yaw: 0,
    dead: false, alive: true, held: null, thrown: false, thrownT: 0, antiGrav: 0,
    lastHit: new Map(), prev: new THREE.Vector3(x, 0.85, z), stuckT: 0, sideSteer: 0, flinch: 0, hpShow: 0,
    downT: 0, fade: 1, strafe: Math.random() < 0.5 ? -1 : 1, spawnT: 0, charge: null, slamRing: null, laser: null, stun: 0,
    glowMats: c.mats.map(m => { m.userData.base = (m.emissive || new THREE.Color()).clone(); m.userData.baseI = m.emissiveIntensity ?? 1; return m; }), glow: 0, flailPh: Math.random() * 6,
  };
  body.userData = e;
  model.scale.setScalar(0.01);
  if (def.shield) {
    const sh = makeShieldVisual();       // curved glass, cyan top edge, CENSUS stencil (shield.js)
    root.add(sh); e.shield = sh; e.shieldUp = true;
  }
  G.enemies.push(e);
  if (type === 'marksman') {
    e.laser = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.4, 0.2), transparent: true, opacity: 0, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    e.laser.renderOrder = 12; G.scene.add(e.laser);
  }
  return e;
}

function spawnDrone(type, def, x, z) {
  const V = (DRONE_KEY[type] && A.gltf[DRONE_KEY[type]]) ? meshyDrone(type) : droneVisual(def.drone);
  const root = new THREE.Group(); root.add(V.g); G.scene.add(root);
  const hb = bar(); root.add(hb.bg); root.add(hb.fg);
  const s = def.drone === 'lamp' ? 2.6 : 1;
  const ring = threatRing(def.drone === 'lamp' ? 2.4 : 0.8, type); G.scene.add(ring);
  const blob = blobShadow(def.drone === 'lamp' ? 3 : 1.1); G.scene.add(blob);
  const body = new CANNON.Body({ mass: def.mass, material: G.charMat, fixedRotation: true, linearDamping: 0.2, angularDamping: 0.4, collisionFilterGroup: GRP.ENEMY, collisionFilterMask: ALL, allowSleep: false });
  body.addShape(new CANNON.Sphere(def.drone === 'lamp' ? 1.35 : 0.36));
  body.position.set(x, def.hover, z); G.world.addBody(body);
  const gear = {};
  if (def.drone !== 'lamp') {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1, 4, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.75, 0.2), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    G.scene.add(t); gear.tether = t;
  }
  if (def.drone === 'lamp') {
    const spot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: spotTexture(), color: new THREE.Color(0.95, 1.0, 1.1), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    spot.rotation.x = -Math.PI / 2; spot.renderOrder = 6; G.scene.add(spot); gear.spot = spot;
    // how far the count has got: an amber arc filling round the rim of the light
    // + a thin amber scanline sweeping the disc every 1.2 s: the count (lighting_vfx.md Fix 9)
    const arc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { uProg: { value: 0 }, uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: 'varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uProg; uniform float uT; varying vec2 vP; void main(){ float r = length(vP); float a = atan(vP.y, vP.x) / 6.2832 + 0.5; float k = smoothstep(0.88, 0.9, r) * (1.0 - smoothstep(0.97, 0.99, r)) * step(a, uProg); float sx = fract(uT / 1.2) * 2.0 - 1.0; float scan = (1.0 - smoothstep(0.0, 0.02, abs(vP.y - sx))) * step(r, 0.9) * 0.8; gl_FragColor = vec4(vec3(2.4, 1.2, 0.3) * (k + scan), 1.0); }' }));
    arc.rotation.x = -Math.PI / 2; arc.renderOrder = 7; G.scene.add(arc); gear.arc = arc;
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1, 1, 24, 1, true), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uCol: { value: new THREE.Color(0.8, 0.85, 1.0) } },
      vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 uCol; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float e = pow(abs(dot(vN, vV)), 1.4); gl_FragColor = vec4(uCol * 0.11 * (0.3 + vY) * e, 1.0); }',
    }));
    cone.renderOrder = 14; G.scene.add(cone); gear.cone = cone;
  }
  const e = {
    kind: 'enemy', type, def, root, model: V.g, char: null, bones: null, gear, hb, ring, blob, body, stepT: 0, mass: def.mass, radius: def.drone === 'lamp' ? 1.5 : 0.45, hh: 0.3 * s,
    hp: def.hp * (G.hpScale || 1), maxHp: def.hp * (G.hpScale || 1), state: 'spawn', stateT: 0, atkCD: rand(1, 2), yaw: 0, fly: true, rotors: V.rotors, beacon: V.beacon, beaconGlow: V.beaconGlow,
    dead: false, alive: true, held: null, thrown: false, thrownT: 0, antiGrav: 0,
    lastHit: new Map(), prev: new THREE.Vector3(x, def.hover, z), stuckT: 0, sideSteer: 0, flinch: 0, hpShow: 0,
    downT: 0, fade: 1, strafe: Math.random() < 0.5 ? -1 : 1, spawnT: 0, stun: 0, spotP: new THREE.Vector3(x, 0, z), countT: 0,
    glowMats: V.mats.map(m => { m.userData.base = (m.emissive || new THREE.Color()).clone(); m.userData.baseI = m.emissiveIntensity ?? 1; return m; }), glow: 0, flailPh: 0,
  };
  body.userData = e;
  V.g.scale.setScalar(0.01);
  G.enemies.push(e);
  return e;
}

export function removeEnemy(e) {
  e.alive = false;
  G.scene.remove(e.root); G.world.removeBody(e.body); G.scene.remove(e.ring); G.scene.remove(e.blob);
  for (const k in e.gear) { const g = e.gear[k]; if (Array.isArray(g)) for (const q of g) G.scene.remove(q); else G.scene.remove(g); }
  if (e.beamSpot) e.beamSpot.k = 0;
  if (e.laser) G.scene.remove(e.laser);
  const i = G.enemies.indexOf(e); if (i >= 0) G.enemies.splice(i, 1);
}

export function setEnemyGlow(e, g) {
  e.glow = g;
  const white = (e.pop || 0) > 0;
  for (const m of e.glowMats) {
    if (!m.emissive) continue;
    if (white) { m.emissive.setRGB(1, 1, 1); m.emissiveIntensity = 1.6; }
    else if (g > 0.01) { m.emissive.setRGB(0.42 * g, 0.2 * g, 1.0 * g); m.emissiveIntensity = 0.8; }
    else { m.emissive.copy(m.userData.base); m.emissiveIntensity = m.userData.baseI; }
  }
}

export function setRagdoll(e, on) {
  const b = e.body;
  if (on) {
    if (!b.fixedRotation) return;
    b.fixedRotation = false; b.updateMassProperties();
    b.angularDamping = 0.25; b.linearDamping = 0.08; b.material = null;
  } else {
    b.fixedRotation = true; b.updateMassProperties();
    b.angularVelocity.set(0, 0, 0); b.material = G.charMat; b.linearDamping = 0.05;
  }
}

const _q = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _p = new THREE.Vector3(), _t = new THREE.Vector3(), _f = new THREE.Vector3();
const _bt = new THREE.Vector3(), _grey = new THREE.Color(0.35, 0.35, 0.35);
const _e = new THREE.Euler();

export function updateEnemyVisual(e, dt) {
  if (e.def.drone) return updateDroneVisual(e, dt);
  const b = e.body, B = e.bones, s = e.def.scale;
  e.root.position.set(b.position.x, b.position.y - (e.type === 'diver' && e.state === 'rise' ? (1 - Math.min(1, e.stateT / 0.7)) * 1.9 : 0), b.position.z);
  // glitch: the body stutters sideways and drops frames, like corrupted video
  if (e.glitchT > 0) {
    e.glitchT -= dt;
    if (e.glitchT <= 0) e.root.visible = true;
    else {
      const q = Math.floor(G.rt * 30);
      if (q !== e._gq) { e._gq = q; e._gx = (Math.random() - 0.5) * 0.34; e._gz = (Math.random() - 0.5) * 0.34; e._gv = Math.random() > 0.2; }
      e.root.position.x += e._gx; e.root.position.z += e._gz; e.root.visible = e._gv;
    }
  }
  if (b.fixedRotation) { _q.setFromAxisAngle(_up, e.yaw); e.root.quaternion.slerp(_q, damp(12, dt)); }
  else e.root.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);
  const limp = e.state === 'gripped' || e.state === 'ragdoll' || e.state === 'getup';
  const sp = Math.hypot(b.velocity.x, b.velocity.z);
  const moving = (e.state === 'move' || e.state === 'charge') ? sp : 0;
  blendLocomotion(e.char, limp ? 0 : moving, dt, e.def.walkRef, e.def.runRef);
  const A = e.char.actions;
  if (A.hwalk && A.hrun) {
    const want = !e.dead && e.hp < e.maxHp * 0.4 ? 1 : 0;
    e.hurtK = (e.hurtK || 0) + (want - (e.hurtK || 0)) * Math.min(1, dt * 3);
    const h = e.hurtK, ww = A.walk.getEffectiveWeight(), rw = A.run.getEffectiveWeight();
    A.walk.setEffectiveWeight(ww * (1 - h)); A.run.setEffectiveWeight(rw * (1 - h));
    A.hwalk.setEffectiveWeight(ww * h); A.hrun.setEffectiveWeight(rw * h);
    A.hwalk.timeScale = A.walk.timeScale * 0.9; A.hrun.timeScale = A.run.timeScale;
  }
  e.char.mixer.update(limp ? dt * 0.15 : dt);
  e.root.updateMatrixWorld(true);

  // procedural combat poses layered over the mocap
  const hp = G.hero.body.position;
  const fx = Math.sin(e.yaw), fz = Math.cos(e.yaw);
  if (!limp && !e.dead) {
    if ((e.type === 'counter' || e.type === 'warden' || e.type === 'lobber') && (e.state === 'windup' || e.state === 'strike' || e.state === 'throw')) {
      // torso: wind back on the windup, drive through on the strike (twist about up + lean)
      const wind = e.state === 'windup' ? Math.min(1, e.stateT / 0.35) : e.state === 'throw' ? Math.max(0, 1 - e.stateT / 0.3) : 0;
      const drive = e.state === 'strike' ? Math.sin(Math.min(1, e.stateT / 0.3) * Math.PI) : e.state === 'throw' ? Math.max(0, Math.min(1, (e.stateT - 0.3) / 0.25)) : 0;
      if (B.spine && B.rU && B.lU) {
        B.rU.getWorldPosition(_rs); B.lU.getWorldPosition(_ls);
        const rx = _rs.x - _ls.x, rz = _rs.z - _ls.z, sgn = -Math.sign(rz * fx - rx * fz) || 1;
        bendBone(B.spine, _up, sgn * (0.55 * wind - 0.6 * drive));
        _f.set(fz, 0, -fx); bendBone(B.spine, _f, -0.18 * wind + 0.28 * drive);
      }
    }
    if ((e.type === 'counter' || e.type === 'warden') && (e.state === 'windup' || e.state === 'strike')) {
      B.rU.getWorldPosition(_p); B.lU.getWorldPosition(_ls);
      _left.copy(_ls).sub(_p); _left.y = 0; _left.normalize();
      if (e.state === 'windup') {
        // stun-baton fist cocked back beside the head, elbow high and behind
        const k = Math.min(1, e.stateT / 0.25);
        _t.set(_p.x - fx * 0.22 - _left.x * 0.1, _p.y + 0.12, _p.z - fz * 0.22 - _left.z * 0.1);
        _pole.set(_p.x - _left.x * 0.4 - fx * 0.5, _p.y + 0.1, _p.z - _left.z * 0.4 - fz * 0.5);
        twoBoneIK(B.rU, B.rF, B.rH, _t, _pole, k);
      } else { _t.set(hp.x, 1.1, hp.z); aimArm(B.rU, B.rF, B.rH, _t, 1, 0.9); }
    }
    if (e.type === 'orderly' && (e.state === 'grab' || e.state === 'strike') && B.rU && B.lU) {
      // both hands reach for her arm, then close
      const k = e.state === 'grab' ? Math.min(1, e.stateT / 0.35) : Math.max(0, 1 - e.stateT / 0.6);
      _t.set(hp.x, 1.15, hp.z); aimArm(B.rU, B.rF, B.rH, _t, k, 0.95); aimArm(B.lU, B.lF, B.lH, _t, k, 0.95);
      if (B.spine) { _f.set(fz, 0, -fx); bendBone(B.spine, _f, 0.22 * k); }
    }
    if (e.type === 'diver' && B.spine) {
      // crouch low before the tackle, drive flat through it
      const c = e.state === 'crouch' ? Math.min(1, e.stateT / 0.3) : e.state === 'lunge' ? 1 : e.state === 'rise' ? Math.max(0, 1 - e.stateT / 0.7) : 0;
      if (c > 0) { _f.set(fz, 0, -fx); bendBone(B.spine, _f, (e.state === 'lunge' ? 0.75 : 0.5) * c); }
      if (e.state === 'lunge' && B.rU && B.lU) { _t.set(hp.x, 0.9, hp.z); aimArm(B.rU, B.rF, B.rH, _t, 1, 0.9); aimArm(B.lU, B.lF, B.lH, _t, 1, 0.9); }
    }
    if (e.shield && e.shieldUp) shieldPose(e, fx, fz);
    if (e.type === 'marksman' && e.gear.rifle && B.rU && B.lU) {
      const aiming = e.state === 'aim' || e.state === 'recover' || e.state === 'burst';
      e.aimK = (e.aimK || 0) + ((aiming ? 1 : 0) - (e.aimK || 0)) * Math.min(1, dt * 8);
      B.rU.getWorldPosition(_rs); B.lU.getWorldPosition(_ls);
      _left.copy(_ls).sub(_rs); _left.y = 0; _left.normalize();
      // aim straight at her when aiming; otherwise low ready, muzzle down
      _d1.set(hp.x - _rs.x, 1.2 - _rs.y, hp.z - _rs.z).normalize();
      _d2.set(fx + _left.x * 0.35, -0.75, fz + _left.z * 0.35).normalize();
      _dir.copy(_d2).lerp(_d1, e.aimK).normalize();
      const R = e.gear.rifle;
      R.position.copy(_rs).addScaledVector(_dir, 0.3).addScaledVector(_left, 0.07); R.position.y -= 0.04;
      R.lookAt(_t.copy(R.position).add(_dir));
      _g1.set(0, -0.09, -0.08).applyQuaternion(R.quaternion).add(R.position);   // trigger hand on the grip
      _g2.set(0, -0.05, 0.19).applyQuaternion(R.quaternion).add(R.position);    // support hand on the handguard
      _pole.copy(_rs).addScaledVector(_left, -0.45); _pole.y -= 0.6;
      twoBoneIK(B.rU, B.rF, B.rH, _g1, _pole, 1);
      _pole.copy(_ls).addScaledVector(_left, 0.3).addScaledVector(_dir, 0.2); _pole.y -= 0.6;
      twoBoneIK(B.lU, B.lF, B.lH, _g2, _pole, 1);
      if (B.head) { _f.set(_dir.z, 0, -_dir.x).normalize(); bendBone(B.head, _f, 0.12 * e.aimK); }   // cheek down to the stock
    }
    if (e.type === 'lobber' && e.state === 'throw') {
      B.rU.getWorldPosition(_p);
      const k = e.stateT / 0.55;
      _t.set(_p.x - fx * (0.6 - k * 1.6), _p.y + 1.2 - k * 0.6, _p.z - fz * (0.6 - k * 1.6));
      aimArm(B.rU, B.rF, B.rH, _t, 1);
    }
    if (e.type === 'auditor' && (e.state === 'slamWind' || e.state === 'slam' || e.state === 'chargeWind')) {
      B.rU.getWorldPosition(_p);
      const up = e.state !== 'slam';
      _t.set(_p.x + fx * (up ? 0.2 : 1.5), _p.y + (up ? 1.6 : -1.0), _p.z + fz * (up ? 0.2 : 1.5));
      aimArm(B.rU, B.rF, B.rH, _t, 1);
      B.lU.getWorldPosition(_p); _t.set(_p.x + fx * (up ? 0.2 : 1.5), _p.y + (up ? 1.6 : -1.0), _p.z + fz * (up ? 0.2 : 1.5));
      aimArm(B.lU, B.lF, B.lH, _t, 1);
    }
  } else if (B.rU && e.dead) {
    // dead: a limp body that folds (characters.md Fix 9) - knees and hips flex, head and spine slump, arms trail
    e.limpK = Math.min(1, (e.limpK || 0) + dt / 0.15); const k = e.limpK;
    _f.set(1, 0, 0).applyQuaternion(e.root.quaternion);
    if (B.spine) bendBone(B.spine, _f, 0.35 * k); if (B.head) bendBone(B.head, _f, 0.45 * k);
    if (B.lT) bendBone(B.lT, _f, -0.55 * k); if (B.rT) bendBone(B.rT, _f, -0.85 * k);
    if (B.lC) bendBone(B.lC, _f, 0.9 * k); if (B.rC) bendBone(B.rC, _f, 0.6 * k);
    const v = e.body.velocity;
    for (const [U, F, H] of [[B.rU, B.rF, B.rH], [B.lU, B.lF, B.lH]]) { if (!U) continue; U.getWorldPosition(_p); _t.set(_p.x - v.x * 0.12, _p.y - 0.35 - v.y * 0.12, _p.z - v.z * 0.12); aimArm(U, F, H, _t, 0.85 * k); }
  } else if (B.rU) {
    // limp / flailing: arms thrown out, legs kicking
    e.flailPh += dt * (e.state === 'gripped' ? 11 : 4);
    const a = e.state === 'gripped' ? 1 : 0.6;
    for (const [U, F, H, sgn] of [[B.rU, B.rF, B.rH, 1], [B.lU, B.lF, B.lH, -1]]) {
      if (!U) continue;
      U.getWorldPosition(_p);
      _f.set(sgn, 0.4 + Math.sin(e.flailPh + sgn) * 0.6 * a, Math.cos(e.flailPh * 1.3 + sgn) * 0.6 * a).applyQuaternion(e.root.quaternion);
      _t.copy(_p).add(_f);
      aimArm(U, F, H, _t, 0.85);
    }
    if (B.lT && B.rT) { B.lT.rotation.z += Math.sin(e.flailPh) * 0.25 * a; B.rT.rotation.z -= Math.cos(e.flailPh) * 0.25 * a; }
  }
  // gear placement
  if (e.gear.glow && B.rH) { B.rH.getWorldPosition(_p); e.gear.glow.position.copy(_p); e.gear.glow.material.opacity = e.dead ? 0 : (e.state === 'windup' || e.state === 'slamWind' ? 1 : 0.45) * (0.8 + Math.sin(G.rt * 20) * 0.2); }
  if (e.gear.visor && B.head) { B.head.getWorldPosition(_p); _f.set(0, 0, 1).applyQuaternion(e.root.quaternion); e.gear.visor.position.copy(_p).addScaledVector(_f, 0.16 * e.def.scale); e.gear.visor.position.y += 0.02 * e.def.scale; _t.copy(G.camera.position).sub(_p); e.gear.visor.visible = e.fade > 0.3 && !e.dead && _t.dot(_f) > 0.25 * _t.length(); }
  if (e.gear.counter && B.spine) {
    B.spine.getWorldPosition(_p); _f.set(0, 0, 1).applyQuaternion(e.root.quaternion);
    const cm = e.gear.counter; cm.position.copy(_p).addScaledVector(_f, -(e.gear.counterBack || 0.2) * e.def.scale); cm.position.y += 0.05 * e.def.scale; cm.quaternion.copy(e.root.quaternion); cm.rotateY(Math.PI); cm.scale.setScalar(e.def.scale); cm.visible = e.fade > 0.3;
    const lock = !e.dead && (e.state === 'chargeWind' || e.state === 'slamWind' || e.state === 'charge' || e.state === 'slam' || e.state === 'aim');
    const txt = lock ? '0001' : String(4118 + Math.floor(G.rt * 7) % 5800).padStart(4, '0');
    if (txt !== e.counterTxt) { e.counterTxt = txt; e.gear.counterPaint(txt); }
    const hot = e.hp < e.maxHp * 0.5 ? 1.8 : 1, pulse = 0.6 + 0.4 * Math.sin(G.rt * 5.03);
    _t.set(1, 0, 0).applyQuaternion(e.root.quaternion);
    e.gear.vents.forEach((v, k) => { v.position.copy(cm.position).addScaledVector(_f, -0.01).addScaledVector(_t, (k ? 1 : -1) * 0.12 * e.def.scale); v.position.y += 0.14 * e.def.scale; v.quaternion.copy(cm.quaternion); v.scale.setScalar(e.def.scale); v.material.emissiveIntensity = 1.5 * pulse * hot; v.visible = cm.visible; });
    e.steamT = (e.steamT || 0) - dt;
    if (e.steamT <= 0 && !e.dead && G.fx && B.lU && B.rU) { e.steamT = 0.5; for (const U of [B.lU, B.rU]) { U.getWorldPosition(_t); G.fx.smoke.emit(_t.x, _t.y + 0.2, _t.z, rand(-0.2, 0.2), rand(0.6, 1.2), rand(-0.2, 0.2), 0.6, 0.62, 0.66, rand(0.8, 1.4), 0.15, 0.6, -0.1, 0.4, 0.4); } }
  }
  if (e.gear.pauldrons && B.lU && B.rU) {
    [B.lU, B.rU].forEach((U, k) => { const pd = e.gear.pauldrons[k]; U.getWorldPosition(_p); pd.position.set(_p.x, _p.y + 0.06, _p.z); pd.quaternion.copy(e.root.quaternion); pd.visible = e.fade > 0.3; });
  }
  if (e.gear.lance) {
    const fy = Math.sin(e.yaw || 0), fz = Math.cos(e.yaw || 0), y0 = e.body.position.y;
    if (B.rH) { B.rH.getWorldPosition(_p); e.gear.lance.position.copy(_p); } else e.gear.lance.position.set(e.body.position.x + fy * 0.4, y0 + 0.3, e.body.position.z + fz * 0.4);
    _bt.set(fy, 0.25, fz).normalize(); e.gear.lance.quaternion.setFromUnitVectors(_up, _bt); e.gear.lance.visible = e.fade > 0.3;
    e.gear.pilot.scale.setScalar(e.state === 'flame' ? 2.4 : e.state === 'windup' ? 1.6 : 1);
    if (e.gear.gauge) {
      // between the tanks, at shoulder-blade height: pulses, and flares when the tanks are hit (main.js tankHitT)
      if (B.spine) { B.spine.getWorldPosition(_p); } else _p.set(e.body.position.x, y0 + 0.5, e.body.position.z);
      e.gear.gauge.position.set(_p.x - fy * 0.3 * e.def.scale, _p.y - 0.05, _p.z - fz * 0.3 * e.def.scale);
      const hit = Math.max(0, e.tankHitT || 0); e.tankHitT = hit - dt;
      e.gear.gauge.material.opacity = e.dead ? 0 : 0.35 + 0.15 * Math.sin(G.rt * 5) + hit * 1.5;
      e.gear.gauge.scale.setScalar(0.14 + hit * 0.9); e.gear.gauge.visible = e.fade > 0.3 && !e.dead;
    }
  }
  if (e.gear.baton && B.rH && B.rF) {
    B.rH.getWorldPosition(_p); B.rF.getWorldPosition(_bt);
    _bt.subVectors(_p, _bt).normalize().lerp(_up, 0.55).normalize();
    const bt = e.gear.baton; bt.position.copy(_p).addScaledVector(_bt, -0.05); bt.quaternion.setFromUnitVectors(_up, _bt); bt.visible = e.fade > 0.3;
    const hotK = e.state === 'windup' || e.state === 'strike';
    e.gear.batonTip.material.emissiveIntensity = e.dead ? 0.2 : hotK ? 4.0 : 1.2;
    if (e.gear.glow) { e.gear.glow.position.copy(bt.position).addScaledVector(_bt, 0.49); e.gear.glow.scale.setScalar(hotK ? 0.42 : 0.28); }
  }
  if (e.gear.rifle && B.rH && (limp || e.dead)) { B.rH.getWorldPosition(_p); e.gear.rifle.position.copy(_p); e.gear.rifle.quaternion.copy(e.root.quaternion); }
  if (e.gear.pack && B.spine) {
    B.spine.getWorldPosition(_p); e.gear.pack.position.set(_p.x - fx * 0.18, _p.y + 0.04, _p.z - fz * 0.18);
    e.gear.pack.quaternion.copy(e.root.quaternion); e.gear.pack.visible = e.fade > 0.3;
  }
  if (e.flinch > 0 && !limp && !e.dead && B.spine && e.hitDir) {
    const k = Math.sin(Math.min(1, e.flinch / 0.22) * Math.PI) * (e.type === 'auditor' ? 0.18 : 0.42);
    _f.set(e.hitDir.z, 0, -e.hitDir.x).normalize();          // bend axis: perpendicular to the hit, in the ground plane
    bendBone(B.spine, _f, k); if (B.head) bendBone(B.head, _f, k * 0.7);
  }
  if (e.shield) placeShield(e, fx, fz, limp);
  if (e.gear.pad && B.rH) {
    B.rH.getWorldPosition(_p); e.gear.pad.position.copy(_p); e.gear.pad.quaternion.copy(e.root.quaternion);
    e.gear.padGlow.position.copy(_p); e.gear.padGlow.material.opacity = e.dead ? 0 : 0.55 + Math.sin(G.rt * 9) * 0.25; e.gear.pad.visible = !e.dead;
  }
  if (e.flinch > 0) e.flinch -= dt;
  // spawn / death scale
  if (e.state === 'spawn') e.model.scale.setScalar(Math.min(1, e.spawnT / 0.5));
  else e.model.scale.setScalar(e.pop > 0 ? 1.07 : 1);
  if (e.dead) {
    const d = Math.min(1, 1 - e.fade);
    if (d !== e._dis && e.char) { e._dis = d; for (const m of e.char.mats) if (m.userData.rim) m.userData.rim.uDis.value = d; }
    for (const k in e.gear) if (e.gear[k].visible !== undefined && e.gear[k].isObject3D) e.gear[k].visible = d < 0.45;
    if (e.shield) e.shield.visible = d < 0.45;
  }
  // threat ring
  e.ring.position.set(b.position.x, 0.025, b.position.z);
  if (e.ring.userData.spin) e.ring.rotation.z += dt * e.ring.userData.spin;
  if (e.pop > 0) { e.pop -= dt; if (e.pop <= 0) setEnemyGlow(e, e.glow); }
  const tele = e.state === 'windup' || e.state === 'aim' || e.state === 'throw' || e.state === 'slamWind' || e.state === 'chargeWind' || e.state === 'grab' || e.state === 'crouch' || e.state === 'flameWind';
  e.tele = (e.tele || 0) + ((tele ? 1 : 0) - (e.tele || 0)) * Math.min(1, dt * 10);
  if (e.dead) { e.ringDie = Math.max(0, (e.ringDie ?? 0.2) - dt); if (e.ring.material.color) e.ring.material.color.lerp(_grey, Math.min(1, dt * 12)); }
  e.ring.material.opacity = e.dead ? 0.8 * Math.max(0, e.ringDie / 0.2) : (e.state === 'spawn' ? Math.min(1, e.spawnT * 2) : 0.85 + e.tele * 0.6);
  e.ring.scale.setScalar(1 + e.tele * (0.18 + Math.sin(G.rt * 22) * 0.08));
  e.ring.visible = e.ring.material.opacity > 0.01;
  const air = Math.max(0, b.position.y - 0.85 * s);
  e.blob.position.set(b.position.x, 0.02, b.position.z); e.blob.material.opacity = 0.8 * e.fade * Math.max(0, 1 - air / 3); e.blob.scale.setScalar(1 + air * 0.3);
  if (moving > 0.8 && !limp && G.fx) { e.stepT -= dt * (moving > 3 ? 1.6 : 1); if (e.stepT <= 0) { e.stepT = 0.38; for (let k = 0; k < 3; k++) G.fx.add.emit(b.position.x + rand(-0.15, 0.15), 0.04, b.position.z + rand(-0.15, 0.15), rand(-0.5, 0.5), rand(0.6, 1.4), rand(-0.5, 0.5), 0.5, 0.56, 0.68, 0.3, 0.07, 0.02, 9, 0, 0.55); } }
  // health bar
  e.hpShow = Math.max(0, e.hpShow - dt);
  const show = !e.dead && e.state !== 'spawn' && (e.hpShow > 0 || e.type === 'auditor' || e.hp < e.maxHp);
  e.hb.bg.visible = e.hb.fg.visible = show && !G.cyber;     // the cyber layer's ID tags carry health now
  if (show) {
    const w = e.type === 'auditor' ? 1.8 : 0.9;
    const top = 1.25 * s;
    _q.copy(e.root.quaternion).invert();
    const off = _t.set(-w / 2, top, 0).applyQuaternion(_q);
    e.hb.bg.position.copy(off); e.hb.fg.position.copy(off);
    e.hb.bg.scale.set(w, 0.08, 1); e.hb.fg.scale.set(w * clamp(e.hp / e.maxHp, 0, 1), 0.08, 1);
    e.hb.fg.material.color.set(e.type === 'auditor' ? 0xff3030 : 0xffd0d0);
  }
}

// rotate a bone about a WORLD axis (Object3D.rotateOnWorldAxis assumes an unrotated parent; bones never have one)
const _bq = new THREE.Quaternion(), _bpq = new THREE.Quaternion(), _bdq = new THREE.Quaternion();
export function bendBone(bone, axis, ang) {
  bone.getWorldQuaternion(_bq); _bdq.setFromAxisAngle(axis, ang); _bq.premultiply(_bdq);
  bone.parent.getWorldQuaternion(_bpq).invert(); bone.quaternion.copy(_bpq.multiply(_bq));
  bone.updateMatrixWorld(true);
}
// Warden: left forearm across the chest, shield strapped to it and squared to the front
const _d1 = new THREE.Vector3(), _d2 = new THREE.Vector3(), _dir = new THREE.Vector3(), _g1 = new THREE.Vector3(), _g2 = new THREE.Vector3();
const _ls = new THREE.Vector3(), _rs = new THREE.Vector3(), _left = new THREE.Vector3(), _pole = new THREE.Vector3(), _hand = new THREE.Vector3(), _fore = new THREE.Vector3(), _sq = new THREE.Quaternion(), _sy = new THREE.Quaternion();
function shieldPose(e, fx, fz) {
  const B = e.bones; if (!B.lU || !B.rU) return;
  B.lU.getWorldPosition(_ls); B.rU.getWorldPosition(_rs);
  _left.copy(_ls).sub(_rs); _left.y = 0; const sw = _left.length() || 0.3; _left.normalize();
  const cx = (_ls.x + _rs.x) / 2, cz = (_ls.z + _rs.z) / 2, sy = (_ls.y + _rs.y) / 2;
  _t.set(cx + fx * 0.31 + _left.x * sw * 0.12, sy - 0.32, cz + fz * 0.31 + _left.z * sw * 0.12);
  _pole.set(_ls.x + _left.x * 0.5 - fx * 0.1, _ls.y - 0.5, _ls.z + _left.z * 0.5 - fz * 0.1);
  twoBoneIK(B.lU, B.lF, B.lH, _t, _pole, 1);
}
function placeShield(e, fx, fz, limp) {
  const B = e.bones, sh = e.shield;
  sh.scale.copy(e.model.scale);
  sh.visible = !e.dead || e.fade > 0.3;
  if (!B.lH || !B.lF) return;
  B.lH.getWorldPosition(_hand); B.lF.getWorldPosition(_fore);
  // center the shield just in front of the forearm, a little above the grip
  const p = _p.copy(_hand).lerp(_fore, 0.35);
  if (limp) { e.root.worldToLocal(p); sh.position.copy(p); return; }
  p.x += fx * 0.13; p.z += fz * 0.13; p.y += 0.12;
  e.root.worldToLocal(p); sh.position.copy(p);
  sh.quaternion.setFromAxisAngle(_up, 0); sh.rotateX(-0.06);
}

function updateDroneVisual(e, dt) {
  const b = e.body, big = e.def.drone === 'lamp';
  e.root.position.set(b.position.x, b.position.y, b.position.z);
  if (b.fixedRotation) { const tilt = Math.min(0.35, Math.hypot(b.velocity.x, b.velocity.z) * 0.05); _q.setFromEuler(_e.set(b.velocity.z * 0.03 * (big ? 0.3 : 1), e.yaw, -b.velocity.x * 0.03 * (big ? 0.3 : 1))); e.root.quaternion.slerp(_q, damp(8, dt)); if (tilt < 0) e.root.quaternion.identity(); }
  else e.root.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);
  for (const r of e.rotors) r.rotation.y += dt * (e.dead ? 4 : 40);
  if (e.beacon) { const on = !e.dead && ((G.rt * 1.2) % 1) >= 0.5; e.beacon.material.emissiveIntensity = e.dead ? 0 : 0.6 + (on ? 2.4 : 0); e.beaconGlow.material.opacity = on ? 0.85 : 0; }
  if (e.state === 'spawn') e.model.scale.setScalar(Math.min(1, 0.01 + e.spawnT * 2));
  else e.model.scale.setScalar(Math.max(0.01, e.fade));
  if (e.glitchT > 0) { e.glitchT -= dt; e.root.visible = e.glitchT <= 0 || Math.random() > 0.2; if (e.glitchT > 0) { e.root.position.x += (Math.random() - 0.5) * 0.3; } } else e.root.visible = true;
  // health bar
  const show = e.hpShow > 0 || big;
  e.hpShow -= dt;
  const w = big ? 3.2 : 0.8, k = clamp(e.hp / e.maxHp, 0, 1);
  e.hb.bg.visible = e.hb.fg.visible = show && !e.dead && !G.cyber;
  if (show) {
    const y = big ? 1.9 : 0.6;
    _q.copy(e.root.quaternion).invert();
    e.hb.bg.position.set(-w / 2, y, 0).applyQuaternion(_q); e.hb.fg.position.set(-w / 2, y, 0).applyQuaternion(_q);
    e.hb.bg.scale.set(w, big ? 0.16 : 0.08, 1); e.hb.fg.scale.set(w * k, big ? 0.16 : 0.08, 1);
  }
  e.ring.position.set(b.position.x, 0.025, b.position.z); e.ring.material.opacity = e.dead ? 0 : 0.5 * e.fade; e.ring.visible = !big;
  e.blob.position.set(b.position.x, 0.02, b.position.z); e.blob.material.opacity = (big ? 0.5 : 0.75) * e.fade;
  if (e.gear.tether) {        // whose ring is that: a thin line from the hull down to it
    const h = Math.max(0.1, b.position.y - 0.25); e.gear.tether.position.set(b.position.x, h / 2, b.position.z); e.gear.tether.scale.set(1, h, 1);
    e.gear.tether.visible = !e.dead && e.state !== 'spawn';
  }
  if (big && e.gear.spot) {
    const sp = e.spotP, R = e.spotR || 2.6;
    e.gear.spot.position.set(sp.x, 0.05, sp.z); e.gear.spot.scale.setScalar(R * 2);
    const hot = e.countT > 0 ? Math.min(1, e.countT / 1.4) : 0;
    e.gear.spot.material.color.setRGB(0.95 + hot * 1.4, 1.0 - hot * 0.7, 1.15 - hot * 0.95);
    e.gear.spot.visible = e.gear.cone.visible = !e.dead && e.state !== 'spawn';
    if (e.gear.arc) { e.gear.arc.position.set(sp.x, 0.06, sp.z); e.gear.arc.scale.setScalar(R * 2); e.gear.arc.material.uniforms.uProg.value = hot; e.gear.arc.material.uniforms.uT.value = G.rt; e.gear.arc.visible = e.gear.spot.visible; }
    // a real light in the pool only when the beam is near her (12 m), so it can light her up without costing a slot otherwise
    if (G.level && G.level.addSpot) {
      if (!e.beamSpot) e.beamSpot = G.level.addSpot(sp.x, 2.4, sp.z, 0xffe2b0, 16, 9, 2);
      e.beamSpot.p.set(sp.x, 2.4, sp.z);
      const hp = G.hero && G.hero.body ? G.hero.body.position : null;
      e.beamSpot.k = (!e.dead && e.gear.spot.visible && hp && Math.hypot(hp.x - sp.x, hp.z - sp.z) < 12) ? 1.6 : 0;
    }
    const top = new THREE.Vector3(b.position.x, b.position.y - 0.6, b.position.z), bot = new THREE.Vector3(sp.x, 0, sp.z);
    const len = top.distanceTo(bot);
    e.gear.cone.position.copy(top).lerp(bot, 0.5); e.gear.cone.scale.set(R, len, R);
    e.gear.cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), bot.sub(top).normalize());
    e.gear.cone.material.uniforms.uCol.value.setRGB(0.8 + hot, 0.85 - hot * 0.5, 1.0 - hot * 0.7);
  }
}
