// More set pieces for Acts 1-3 and the present: rail yards, boxcars, gantries, the tally-office printer, the agreed
// sea standing in walls, the Tidelines houses, the Denominator's cells, Weil's live wall, the Abacus, the old light.
// Same calling convention as kit2: (C = level context, H = world helpers, ...).
import * as THREE from 'three';
import { textTex, behindFade } from './kit2.js';
import { G } from './state.js';
import { A } from './assets.js';
import { placeModel, instanced, modelGeo } from './meshyprops.js';

const darkMetal = () => new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.55, metalness: 0.7 });
const tick = (C, fn) => { const prev = C.L.updateExtra; C.L.updateExtra = (dt, center) => { if (prev) prev(dt, center); fn(dt, center); }; };

// a straight run of track: two rails on sleepers (one instanced draw for the sleepers)
export function rails(C, H, x0, z0, x1, z1) {
  const len = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const steel = new THREE.MeshStandardMaterial({ color: 0x6a6660, roughness: 0.3, metalness: 0.9 });
  for (const s of [-0.72, 0.72]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, len), steel); r.position.set(cx + Math.cos(ry) * s, 0.08, cz - Math.sin(ry) * s); r.rotation.y = ry; r.receiveShadow = true; C.scene.add(r); }
  const n = Math.floor(len / 0.75), im = new THREE.InstancedMesh(new THREE.BoxGeometry(2.3, 0.1, 0.24), new THREE.MeshStandardMaterial({ color: 0x2a221c, roughness: 0.95 }), n);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), S = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; im.setMatrixAt(i, M.compose(P.set(x0 + (x1 - x0) * t, 0.03, z0 + (z1 - z0) * t), Q, S)); }
  im.receiveShadow = true; C.scene.add(im);
}

// a boxcar on its trucks; `office` opens a lit door on one flank (a waybill office: a search spot)
export function boxcar(C, H, x, z, ry, label, office = false, col = 0x4a2a22) {
  const g = new THREE.Group();
  if (A.gltf.s_boxcar) {
    // the Meshy boxcar (rusty riveted steel, ladder, bogies), long side along z, with its painted label and (office) lit door
    const M = modelGeo('s_boxcar', { d: 12.2 }, Math.PI / 2), m = new THREE.Mesh(M.geo, M.mat); m.userData.noBatch = true; C.L.noBatch.push(m); g.add(m);
    const hw = M.size.x / 2 + 0.03, tex = textTex(H, label, { fg: '#e6dccb', bg: '#3a2219', size: 46 });
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.7), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 })); p.position.set(s * hw, M.size.y * 0.72, -2.6); p.rotation.y = s * Math.PI / 2; g.add(p); }
    if (office) { const door = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, 0.55), toneMapped: false })); door.position.set(hw + 0.01, 2.0, 2.2); door.rotation.y = Math.PI / 2; g.add(door); }
    g.position.set(x, 0, z); g.rotation.y = ry; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); C.scene.add(g);
    H.stat(x, 2, z, 1.5, 2, 6.1, ry);
    if (office) { const ox = x + Math.cos(ry) * 2.4 + Math.sin(ry) * 2.2, oz = z - Math.sin(ry) * 2.4 + Math.cos(ry) * 2.2; C.addSpot(ox, 1.6, oz, 0xffc27a, 9, 7, 2); return [ox, oz]; }
    return null;
  }
  const shell = new THREE.MeshStandardMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), roughness: 0.5, metalness: 0.35 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.0, 12), shell); body.position.y = 2.25; g.add(body);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.16, 12.1), darkMetal()); roof.position.y = 3.83; g.add(roof);
  for (let k = -5; k <= 5; k += 1.25) { const rib = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.9, 0.07), shell); rib.position.set(0, 2.25, k); g.add(rib); }
  for (const tz of [-4.2, 4.2]) { const t = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 2.4), darkMetal()); t.position.set(0, 0.45, tz); g.add(t); }
  const tex = textTex(H, label, { fg: '#e6dccb', bg: '#3a2219', size: 46 });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 })); p.position.set(s * 1.47, 3.1, -2.6); p.rotation.y = s * Math.PI / 2; g.add(p); }
  if (office) {
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, 0.55), toneMapped: false })); door.position.set(1.47, 2.0, 2.2); door.rotation.y = Math.PI / 2; g.add(door);
  }
  g.position.set(x, 0, z); g.rotation.y = ry; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.userData.static = !office; C.scene.add(g);
  H.stat(x, 2, z, 1.5, 2, 6.1, ry);
  if (office) { const ox = x + Math.cos(ry) * 2.4 + Math.sin(ry) * 2.2, oz = z - Math.sin(ry) * 2.4 + Math.cos(ry) * 2.2; C.addSpot(ox, 1.6, oz, 0xffc27a, 9, 7, 2); return [ox, oz]; }
  return null;
}

// a steel gantry: legs at both ends, a deck, a rail; somebody can stand on it (npc y). Runs along x, or along z
// (alongZ: a0/a1 are z, c is x) so it never crosses between the camera and the play.
export function gantry(C, H, a0, a1, c, y = 6, alongZ = false) {
  const m = darkMetal(), w = a1 - a0, g = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, 2.2), m); deck.position.set(0, y, 0); deck.castShadow = true; g.add(deck);
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, 0.06), m); r.position.set(0, y + 1.05, s * 1.05); g.add(r); }
  for (let x = -w / 2 + 1; x < w / 2; x += 2.4) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, 0.05), m); p.position.set(x, y + 0.55, s * 1.05); g.add(p); }
  for (const lx of [-w / 2 + 0.4, w / 2 - 0.4]) for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, y, 0.3), m); l.position.set(lx, y / 2, s * 0.9); l.castShadow = true; g.add(l); }
  const mid = (a0 + a1) / 2;
  if (alongZ) { g.position.set(c, 0, mid); g.rotation.y = Math.PI / 2; } else g.position.set(mid, 0, c);
  C.scene.add(g);
  for (const la of [a0 + 0.4, a1 - 0.4]) for (const s of [-1, 1]) { if (alongZ) H.stat(c + s * 0.9, y / 2, la, 0.2, y / 2, 0.2); else H.stat(la, y / 2, c + s * 0.9, 0.2, y / 2, 0.2); }
  for (let u = a0 + 4; u < a1 - 2; u += 8) { const px = alongZ ? c : u, pz = alongZ ? u : c; const b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), H.glowMat(2.6, 2.8, 3)); b.position.set(px, y - 0.25, pz); C.scene.add(b); C.addSpot(px, y - 0.4, pz, 0xd8f2ff, 10, 10, 2); }
}

// the 2052 tally-office printer: a grey box nobody updated, a sheet in the tray
export function printer(C, H, x, z, ry = 0) {
  if (placeModel(C, 'printer', x, 0, z, { w: 1.7 }, ry)) { H.stat(x, 0.5, z, 0.85, 0.5, 0.55, ry); C.addSpot(x, 2.2, z + 0.4, 0xe8f0ff, 7, 6, 2); return; }
  const g = new THREE.Group();
  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 0.9), new THREE.MeshStandardMaterial({ color: 0x4a4a46, roughness: 0.6, metalness: 0.3 })); desk.position.y = 0.45; g.add(desk);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.6), new THREE.MeshStandardMaterial({ color: 0xb8b4aa, roughness: 0.55 })); box.position.set(-0.2, 1.11, 0); g.add(box);
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.5), new THREE.MeshStandardMaterial({ color: 0x8a867c })); tray.position.set(-0.2, 1.0, 0.45); tray.rotation.x = 0.3; g.add(tray);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.6), new THREE.MeshStandardMaterial({ color: 0xf0ead8, roughness: 0.9, emissive: new THREE.Color(0.35, 0.33, 0.28) })); sheet.position.set(-0.2, 1.03, 0.5); sheet.rotation.x = -Math.PI / 2 + 0.3; g.add(sheet);
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.01), H.glowMat(0.4, 3, 0.6)); led.position.set(0.15, 1.2, 0.305); g.add(led);
  g.position.set(x, 0, z); g.rotation.y = ry; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); C.scene.add(g);
  H.stat(x, 0.5, z, 0.95, 0.5, 0.5, ry);
  C.addSpot(x, 2.2, z + 0.4, 0xe8f0ff, 7, 6, 2);
}

// filing cabinets in a row along x (paper: she reads them, can't lift them)
export function cabinets(C, H, x0, x1, z, ry = 0) {
  {
    // the Meshy cabinet (dented grey steel, brass label holders), drawers to the camera, one draw for the row
    const n = Math.floor((x1 - x0) / 0.95), list = []; for (let i = 0; i < n; i++) list.push([x0 + 0.45 + i * 0.95, 0, z, (i * 7 % 3 - 1) * 0.03]);
    if (instanced(C, 's_cabinet', { h: 1.5 }, list)) { H.stat((x0 + x1) / 2, 0.75, z, (x1 - x0) / 2, 0.75, 0.36); return; }
  }
  const m = new THREE.MeshStandardMaterial({ color: 0x55594f, roughness: 0.55, metalness: 0.5 });
  const n = Math.floor((x1 - x0) / 0.95), im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 1.5, 0.7), m, n);
  for (let i = 0; i < n; i++) im.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x0 + 0.45 + i * 0.95, 0.75, z));
  im.castShadow = im.receiveShadow = true; C.scene.add(im);
  H.stat((x0 + x1) / 2, 0.75, z, (x1 - x0) / 2, 0.75, 0.36);
}

// the agreed sea stood up as a wall: a shader sheet with a live grid in it (the sea is a record too) and a bright lip
let _seaMat = null;
export function seaMat() {
  if (_seaMat) return _seaMat;
  _seaMat = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vU; varying vec3 vW; uniform float uT; void main(){ vU = uv; vec3 p = position; p.z += sin(p.y * 0.6 + uT * 1.3 + p.x * 0.15) * 0.35 * uv.y; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform float uT; varying vec2 vU; varying vec3 vW; float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } void main(){ float y = vU.y; vec3 deep = vec3(0.02, 0.1, 0.13), top = vec3(0.09, 0.34, 0.4); float sway = 0.5 + 0.5 * sin(vW.x * 0.7 + vW.z * 0.7 + vW.y * 0.9 - uT * 1.7); vec3 c = mix(deep, top, pow(y, 1.3)) * (0.8 + 0.35 * sway); float grid = step(0.94, fract(vW.y * 1.25 + uT * 0.05)) * 0.5 + step(0.97, fract(vW.x * 0.5 + vW.z * 0.5)) * 0.25; c += vec3(0.25, 0.65, 0.8) * grid * (0.4 + 0.6 * y); float lip = smoothstep(0.93, 1.0, y); c += vec3(0.5, 0.8, 0.9) * lip * (0.6 + 0.4 * hs(floor(vW.xz * 4.0) + floor(uT * 8.0))); gl_FragColor = vec4(c, 0.92); }',
  });
  const t0 = performance.now(); const loop = () => { _seaMat.uniforms.uT.value = (performance.now() - t0) / 1000; requestAnimationFrame(loop); }; loop();
  return _seaMat;
}
// a standing sheet of sea from a to b (h tall); returns the mesh
export function waterSheet(scene, ax, az, bx, bz, h = 9) {
  const L = Math.hypot(bx - ax, bz - az), m = new THREE.Mesh(new THREE.PlaneGeometry(L, h, Math.max(4, Math.round(L / 1.5)), 12), seaMat());
  m.rotation.y = Math.atan2(bz - az, -(bx - ax)) + Math.PI; m.position.set((ax + bx) / 2, h / 2 - 0.4, (az + bz) / 2); m.renderOrder = 3; scene.add(m); return m;
}
export function seaWalls(C, H, x0, x1, z0, z1, h = 9) {
  const out = [];
  for (const x of [x0, x1]) { const m = waterSheet(C.scene, x, z0, x, z1, h); C.L.noBatch.push(m); out.push(m); }
  return out;
}
export function seaPlane(C, H, ax, az, bx, bz, h = 9) { const m = waterSheet(C.scene, ax, az, bx, bz, h); C.L.noBatch.push(m); return m; }

// a Tidelines house front: brick and timber, a door, a lit window, the table still set (analog: nothing renders it)
export function tideHouse(C, H, x, z, ry, num, lit = true) {
  const g = new THREE.Group();
  const brick = H.pbr('red_brick', 2.5, 2.3);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.2, 0.4), brick); wall.position.set(0, 2.6, 0); g.add(wall);
  const wood = new THREE.MeshStandardMaterial({ color: 0x2c2018, roughness: 0.85 });
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 0.08), new THREE.MeshStandardMaterial({ color: num === 4471 ? 0x22406a : 0x3a2a1e, roughness: 0.7 })); door.position.set(-1.4, 1.05, 0.22); g.add(door);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), lit ? new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.85, 0.45), toneMapped: false }) : new THREE.MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.1, metalness: 0.8 })); win.position.set(1.2, 1.7, 0.21); g.add(win);
  for (const [w, h, px, py] of [[1.6, 0.1, 1.2, 2.35], [1.6, 0.1, 1.2, 1.05], [0.08, 1.3, 1.2, 1.7]]) { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), wood); f.position.set(px, py, 0.24); g.add(f); }
  const t = textTex(H, String(num), { fg: '#d8cfba', bg: '#1a1410', size: 64, w: 256, h: 128 });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 })); plate.position.set(-1.4, 2.4, 0.23); g.add(plate);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.25, 0.6), new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 0.8 })); sill.position.set(0, 5.3, 0.1); g.add(sill);
  g.position.set(x, 0, z); g.rotation.y = ry; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.userData.static = true; C.scene.add(g);
  H.stat(x, 2.6, z, 2.8, 2.6, 0.3, ry);
  if (lit) C.addSpot(x + Math.sin(ry) * 1.4 + Math.cos(ry) * 1.2, 1.6, z + Math.cos(ry) * 1.4 - Math.sin(ry) * 1.2, 0xffb070, 5, 6, 2);
}

// a table still set: cloth, plates, a cold teapot (inside house 4471, the parlor's twin)
export function tableSet(C, H, x, z) {
  const wood = new THREE.MeshStandardMaterial({ color: 0x3b2818, roughness: 0.7 }), cloth = new THREE.MeshStandardMaterial({ color: 0xcfc6b0, roughness: 0.95 }), china = new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.3 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 1.0), wood); top.position.set(x, 0.78, z); C.scene.add(top);
  const cl = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.01, 1.06), cloth); cl.position.set(x, 0.815, z); C.scene.add(cl);
  for (const [lx, lz] of [[-0.72, -0.42], [0.72, -0.42], [-0.72, 0.42], [0.72, 0.42]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.06), wood); l.position.set(x + lx, 0.39, z + lz); C.scene.add(l); }
  for (const [px, pz] of [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.025, 18), china); p.position.set(x + px, 0.83, z + pz); C.scene.add(p); }
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), china); pot.scale.y = 0.85; pot.position.set(x, 0.93, z); C.scene.add(pot);
  H.stat(x, 0.4, z, 0.82, 0.4, 0.52);
}

// rows of cold amber cells: the Denominator (where records go when nothing holds them). One instanced draw.
export function cells(C, H, x0, x1, z0, z1, rowStep = 3.2, keep = []) {
  const n0 = [];
  for (let z = z0 + 1; z < z1 - 1; z += rowStep) for (let x = x0 + 0.6; x < x1 - 0.6; x += 0.9) for (let y = 0; y < 2; y++) { if (keep.some(([qx, qz, qr]) => Math.hypot(qx - x, qz - z) < qr)) continue; n0.push([x, 0.45 + y * 0.9, z]); }
  // (a Meshy drawer model was tried here: under the stacks' amber light it read as cardboard; the dark glowing cells stay)
  const MC = null;
  const geo = MC ? MC.geo.clone().translate(0, -MC.size.y / 2, 0) : new THREE.BoxGeometry(0.6, 0.6, 0.66);
  const mat = MC ? Object.assign(MC.mat.clone(), { emissive: new THREE.Color(1, 0.55, 0.12), emissiveIntensity: 0.14 }) : new THREE.MeshStandardMaterial({ color: 0x2c1e12, roughness: 0.35, metalness: 0.55, emissive: new THREE.Color(1, 0.55, 0.12), emissiveIntensity: 0.14 });
  const im = new THREE.InstancedMesh(geo, mat, n0.length), M = new THREE.Matrix4(), col = new THREE.Color();
  n0.forEach((p, i) => { im.setMatrixAt(i, M.makeTranslation(p[0], p[1], p[2])); const k = Math.random(); im.setColorAt(i, MC ? col.setRGB(0.2 + k * 0.22, 0.23 + k * 0.24, 0.28 + k * 0.26) : col.setRGB(0.25 + k * 0.75, 0.22 + k * 0.6, 0.2 + k * 0.4)); });   // frosted steel, some rimed more than others
  im.castShadow = im.receiveShadow = true; C.scene.add(im);
  const frost = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ color: 0xcfe4f2, roughness: 0.6, transparent: true, opacity: 0.18, depthWrite: false })); frost.rotation.x = -Math.PI / 2; frost.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); C.scene.add(frost); C.L.noBatch.push(frost);
  for (let z = z0 + 1; z < z1 - 1; z += rowStep) { const runs = []; let a = null; for (let x = x0 + 0.6; x < x1 - 0.6; x += 0.9) { const k = keep.some(([qx, qz, qr]) => Math.hypot(qx - x, qz - z) < qr); if (!k) a = a ?? x; else if (a != null) { runs.push([a, x - 0.9]); a = null; } } if (a != null) runs.push([a, x1 - 1.5]); for (const [p, q] of runs) H.stat((p + q) / 2, 0.9, z, (q - p) / 2 + 0.45, 0.9, 0.48); }
  // a slow pulse runs along the rows: the cells are still counted, nobody holds them
  tick(C, () => { mat.emissiveIntensity = 0.12 + 0.05 * Math.sin(performance.now() / 700); });
  return im;
}

// a giant live screen (Weil's feed): scanlines, the LIVE bug, a face-shaped blur we never resolve, a caption
export function liveWall(C, H, x, y, z, ry, w, h, caption = 'REGISTRAR C. WEIL · LIVE') {
  const [c, g] = H.canvas(1024, Math.round(1024 * h / w));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, color: new THREE.Color(1.25, 1.25, 1.25) }));
  m.position.set(x, y, z); m.rotation.y = ry; C.scene.add(m); C.L.noBatch.push(m);
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.4), darkMetal()); back.position.set(x - Math.sin(ry) * 0.25, y, z - Math.cos(ry) * 0.25); back.rotation.y = ry; C.scene.add(back);
  let acc = 0;
  const draw = (tt) => {
    const W = c.width, Hh = c.height;
    const grd = g.createLinearGradient(0, 0, 0, Hh); grd.addColorStop(0, '#2a2f3a'); grd.addColorStop(1, '#0c0e12'); g.fillStyle = grd; g.fillRect(0, 0, W, Hh);
    // the Registrar: a soft figure, never a face
    const cx = W * 0.5 + Math.sin(tt * 0.3) * 6, cy = Hh * 0.55;
    const r = g.createRadialGradient(cx, cy - Hh * 0.1, 10, cx, cy, Hh * 0.45); r.addColorStop(0, 'rgba(230,222,208,0.9)'); r.addColorStop(0.35, 'rgba(160,150,140,0.55)'); r.addColorStop(1, 'rgba(20,20,24,0)'); g.fillStyle = r;
    g.beginPath(); g.ellipse(cx, cy - Hh * 0.12, Hh * 0.13, Hh * 0.17, 0, 0, 6.283); g.fill(); g.beginPath(); g.ellipse(cx, cy + Hh * 0.32, Hh * 0.32, Hh * 0.25, 0, Math.PI, 0); g.fill();
    for (let yy = 0; yy < Hh; yy += 4) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, yy, W, 2); }
    g.fillStyle = (Math.floor(tt * 1.6) % 2) ? '#ff2a2a' : '#7a1010'; g.beginPath(); g.arc(W * 0.06, Hh * 0.08, Hh * 0.025, 0, 6.283); g.fill();
    g.fillStyle = '#ffffff'; g.font = `800 ${Math.round(Hh * 0.06)}px sans-serif`; g.textAlign = 'left'; g.fillText('LIVE', W * 0.085, Hh * 0.1);
    g.fillStyle = 'rgba(8,10,14,0.85)'; g.fillRect(0, Hh * 0.84, W, Hh * 0.16);
    g.fillStyle = '#ff9a1a'; g.font = `800 ${Math.round(Hh * 0.07)}px "Bebas Neue", Impact, sans-serif`; g.textAlign = 'center'; g.fillText(caption, W / 2, Hh * 0.935);
    t.needsUpdate = true;
  };
  draw(0);
  tick(C, (dt) => { acc += dt; if (acc > 0.5) { acc = 0; draw(performance.now() / 1000); } });
  C.addSpot(x + Math.sin(ry) * 4, y - h * 0.3, z + Math.cos(ry) * 4, 0xe8eeff, 16, 18, 2);
  behindFade(C, [m, back], z, ry);
  return m;
}

// the Abacus: the Harbour Exchange's counting frame, rods of amber beads in a brass frame, every record in reach
export function abacus(C, H, x, z, w = 14, h = 7) {
  const src = A.gltf.abacus;
  if (!src) return abacusBoxes(C, H, x, z, w, h);
  // the Harbour Exchange's counting frame (Meshy model, 1.9 units wide): brass and cast iron, laurels, a dial on the crown.
  // Its recessed panel spans x +-0.72, y 0.22..0.70 (model units, from the ground), panel face at z -0.06.
  const s = (w * 0.95) / 1.9;
  const frame = src.scene.clone(true); frame.scale.setScalar(s); frame.position.set(x, 0, z); frame.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(frame); frame.position.y -= bb.min.y; frame.position.x -= (bb.min.x + bb.max.x) / 2 - x; frame.position.z -= (bb.min.z + bb.max.z) / 2 - z;
  frame.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.noBatch = true; C.L.noBatch.push(o); if (o.material) { o.material = o.material.clone(); o.material.envMapIntensity = 1.8; o.material.metalness = 0.55; o.material.roughness = 0.85; } } });
  C.scene.add(frame);
  const iw = 0.7 * s * 2, y0 = 0.25 * s, y1 = 0.67 * s, zr = z - 0.02 * s;
  const brass = new THREE.MeshStandardMaterial({ color: 0x7a6236, roughness: 0.3, metalness: 0.9 });
  const rods = 9, beads = [], M = new THREE.Matrix4(), R = 0.19, step = 0.44;
  for (let r = 0; r < rods; r++) { const y = y0 + r * (y1 - y0) / (rods - 1); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, iw, 6), brass); rod.rotation.z = Math.PI / 2; rod.position.set(x, y, zr); C.scene.add(rod); for (let k = 0; k < 10; k++) beads.push([r, k, y]); }
  const mat = new THREE.MeshStandardMaterial({ color: 0x2a1a0c, roughness: 0.3, metalness: 0.2, emissive: new THREE.Color(1, 0.55, 0.12), emissiveIntensity: 0.6 });
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(R, 12, 8), mat, beads.length); im.scale.set(1, 1, 1); C.scene.add(im); C.L.noBatch.push(im);
  const home = (k) => (k < 5 ? -iw / 2 + 0.35 + k * step : iw / 2 - 0.35 - (9 - k) * step);
  const pos = beads.map(([r, k]) => home(k));
  const place = () => beads.forEach(([r, k, y], i) => im.setMatrixAt(i, M.makeTranslation(x + pos[i], y, zr)));
  place(); im.instanceMatrix.needsUpdate = true;
  H.stat(x, 0.55 * s, z, w * 0.95 / 2, 0.55 * s, 0.09 * s);
  // beads drift along their rods: the count never sits still
  tick(C, (dt) => { if (Math.random() < 0.3) { const i = Math.floor(Math.random() * beads.length), k = beads[i][1]; const tgt = home(k) + (Math.random() < 0.5 ? 0 : (k < 5 ? 1 : -1) * iw * 0.3); pos[i] += (tgt - pos[i]) * 0.5; place(); im.instanceMatrix.needsUpdate = true; } mat.emissiveIntensity = (G.abacusGlow ?? 0.6); });
  C.addSpot(x, 0.55 * s, z + 3.5, 0xff9a1a, 18, 16, 2);
  C.addSpot(x, 1.25 * s, z + 3.5, 0xffd8a0, 26, 14, 2);   // a warm wash on the crown and its dial
  C.addSpot(x - 0.85 * s, 0.6 * s, z + 3, 0xffc890, 14, 10, 2); C.addSpot(x + 0.85 * s, 0.6 * s, z + 3, 0xffc890, 14, 10, 2);   // the columns
  return { im, mat };
}

// the earlier stand-in, kept as a fallback if the model is missing
function abacusBoxes(C, H, x, z, w, h) {
  const brass = new THREE.MeshStandardMaterial({ color: 0x6a5530, roughness: 0.35, metalness: 0.9 });
  const frame = [[w, 0.4, 0, h], [w, 0.4, 0, 0.4], [0.4, h, -w / 2, h / 2], [0.4, h, w / 2, h / 2]];
  for (const [fw, fh, fx, fy] of frame) { const b = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.5), brass); b.position.set(x + fx, fy, z); b.castShadow = true; C.scene.add(b); }
  const rods = 13, beads = [], M = new THREE.Matrix4();
  for (let r = 0; r < rods; r++) { const y = 1 + r * (h - 1.6) / (rods - 1); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, w, 6), brass); rod.rotation.z = Math.PI / 2; rod.position.set(x, y, z); C.scene.add(rod); for (let k = 0; k < 10; k++) beads.push([r, k, y]); }
  const mat = new THREE.MeshStandardMaterial({ color: 0x2a1a0c, roughness: 0.3, metalness: 0.2, emissive: new THREE.Color(1, 0.55, 0.12), emissiveIntensity: 0.6 });
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.26, 12, 8), mat, beads.length); C.scene.add(im); C.L.noBatch.push(im);
  const pos = beads.map(([r, k]) => (k < 5 ? -w / 2 + 0.6 + k * 0.56 : w / 2 - 0.6 - (9 - k) * 0.56));
  const place = () => beads.forEach(([r, k, y], i) => im.setMatrixAt(i, M.makeTranslation(x + pos[i], y, z)));
  place(); im.instanceMatrix.needsUpdate = true;
  H.stat(x, h / 2, z, w / 2, h / 2, 0.4);
  // beads drift along their rods: the count never sits still
  tick(C, (dt) => { if (Math.random() < 0.3) { const i = Math.floor(Math.random() * beads.length), k = beads[i][1]; const tgt = k < 5 ? -w / 2 + 0.6 + k * 0.56 + (Math.random() < 0.5 ? 0 : w * 0.35) : w / 2 - 0.6 - (9 - k) * 0.56 - (Math.random() < 0.5 ? 0 : w * 0.35); pos[i] += (tgt - pos[i]) * 0.5; place(); im.instanceMatrix.needsUpdate = true; } mat.emissiveIntensity = (G.abacusGlow ?? 0.6); });
  C.addSpot(x, h * 0.6, z + 3, 0xff9a1a, 18, 16, 2);
  return { im, mat };
}

// the old light: a pre-2049 stone lighthouse (analog), lantern turning
export function lighthouse(C, H, x, z, h = 16) {
  const M = placeModel(C, 'lighthouse', x, 0, z, { h: h + 2.5 });
  if (M) {
    // model units (1.9 tall): lantern room centred at 1.56, radius 0.17; the live lantern glows through it, the beam turns
    const k = M.userData.size.y / 1.9, ly = 1.56 * k, lr = 0.18 * k;
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr, 0.13 * k, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.0, 1.2), toneMapped: false, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    lantern.position.set(x, ly, z); C.scene.add(lantern); C.L.noBatch.push(lantern);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 26, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.8, 0.55), transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.geometry.translate(0, -13, 0); beam.geometry.rotateZ(Math.PI / 2); const pivot = new THREE.Group(); pivot.position.set(x, ly, z); pivot.add(beam); C.scene.add(pivot); C.L.noBatch.push(beam);
    H.statCyl(x, h / 2, z, 0.27 * k, h);
    tick(C, (dt) => { pivot.rotation.y += dt * 0.5; });
    C.addSpot(x, ly - 3, z + 3, 0xffd8a0, 10, 14, 2);
    return;
  }
  const stone = new THREE.MeshStandardMaterial({ color: 0xb4aea2, roughness: 0.9 });
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.6, h, 24), stone); tower.position.set(x, h / 2, z); tower.castShadow = tower.receiveShadow = true; C.scene.add(tower);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.5, 24), new THREE.MeshStandardMaterial({ color: 0x6a2a22, roughness: 0.8 })); band.position.set(x, h * 0.62, z); C.scene.add(band);
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.2, 24), darkMetal()); gal.position.set(x, h + 0.1, z); C.scene.add(gal);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.0, 1.2), toneMapped: false, transparent: true, opacity: 0.85 })); lantern.position.set(x, h + 1.0, z); C.scene.add(lantern);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.1, 12), darkMetal()); cap.position.set(x, h + 2.35, z); C.scene.add(cap);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 26, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.8, 0.55), transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.geometry.translate(0, -13, 0); beam.geometry.rotateZ(Math.PI / 2); const pivot = new THREE.Group(); pivot.position.set(x, h + 1.0, z); pivot.add(beam); C.scene.add(pivot); C.L.noBatch.push(beam);
  H.statCyl(x, h / 2, z, 2.5, h);
  tick(C, (dt) => { pivot.rotation.y += dt * 0.5; });
  C.addSpot(x, h - 2, z + 3, 0xffd8a0, 10, 14, 2);
}

// grey dust over everything (the present): a flat matte veil plus drifts against walls
export function dust(C, H, rects, n = 160) {
  const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2);
  const [cv, g] = H.canvas(128, 128);
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.35})`; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
  const tex = new THREE.CanvasTexture(cv);
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0x7c786f, roughness: 1, transparent: true, opacity: 0.24, alphaMap: tex, depthWrite: false }), n);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const r = rects[i % rects.length]; M.compose(P.set(r[0] + Math.random() * (r[1] - r[0]), 0.015 + i * 0.00002, r[2] + Math.random() * (r[3] - r[2])), Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6.28), S.set(0.8 + Math.random() * 2.4, 1, 0.5 + Math.random() * 1.4)); im.setMatrixAt(i, M); }
  im.receiveShadow = true; C.scene.add(im); C.L.noBatch.push(im);
}

// a row of slim posts with a hanging sign (pylons, timetables, plaques): text on a board
export function plaque(C, H, text, x, y, z, ry, w = 3, h = 1, fg = '#d8cfba', bg = '#1a1814') {
  const t = textTex(H, text, { fg, bg, size: 52 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: new THREE.Color(0.2, 0.18, 0.14), emissiveMap: t }));
  m.position.set(x, y, z); m.rotation.y = ry; C.scene.add(m);
  const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.06), darkMetal()); b.position.set(x - Math.sin(ry) * 0.04, y, z - Math.cos(ry) * 0.04); b.rotation.y = ry; C.scene.add(b);
  if (y > 3) behindFade(C, [m, b], z, ry);
  return m;
}

// a floodlight mast: tall pole, a head of cold lamps tilted down into the yard
export function floodMast(C, H, x, z, h = 11, col = 0xd8f2ff, aim = 0) {
  const m = darkMetal();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, h, 8), m); pole.position.set(x, h / 2, z); pole.castShadow = true; C.scene.add(pole);
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.4), m); head.position.set(x, h, z); head.rotation.y = aim; head.rotation.x = 0.5; C.scene.add(head);
  for (let k = -1; k <= 1; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), H.glowMat(3, 3.2, 3.4)); l.position.set(x + Math.cos(aim) * k * 0.5, h - 0.12, z - Math.sin(aim) * k * 0.5); l.rotation.x = Math.PI / 2 + 0.5; l.rotation.z = -aim; C.scene.add(l); }
  H.statCyl(x, h / 2, z, 0.22, h);
  C.addSpot(x + Math.sin(aim) * 5, 8.5, z + Math.cos(aim) * 5, col, 46, 30, 1.5);
}

// office desks in a grid (with a chair each), one instanced draw per part
export function desks(C, H, x0, x1, z0, z1, sx = 3.2, sz = 3.0, keep = []) {
  const pts = []; for (let x = x0 + sx / 2; x < x1; x += sx) for (let z = z0 + sz / 2; z < z1; z += sz) if (!keep.some(([qx, qz, qr]) => Math.hypot(qx - x, qz - z) < qr)) pts.push([x, z]);
  // the Meshy desk (grey steel, brown top, an old terminal, papers): one draw for the whole floor
  if (instanced(C, 's_desk', { w: 1.55 }, pts.map(([x, z], i) => [x, 0, z, (i % 3 - 1) * 0.06]))) return;
  const top = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 0.06, 0.8), new THREE.MeshStandardMaterial({ color: 0x4d3a28, roughness: 0.7 }), pts.length);
  const base = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.72, 0.7), new THREE.MeshStandardMaterial({ color: 0x3a3a36, roughness: 0.6, metalness: 0.4 }), pts.length);
  const chair = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.9, 0.45), new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.6 }), pts.length);
  const paper = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.05, 0.3), new THREE.MeshStandardMaterial({ color: 0xd8d0bc, roughness: 0.9 }), pts.length);
  const M = new THREE.Matrix4();
  pts.forEach(([x, z], i) => { top.setMatrixAt(i, M.makeTranslation(x, 0.76, z)); base.setMatrixAt(i, M.makeTranslation(x, 0.36, z)); chair.setMatrixAt(i, M.makeTranslation(x + 0.2, 0.45, z + 0.7)); paper.setMatrixAt(i, M.makeTranslation(x - 0.3, 0.81, z)); H.stat(x, 0.4, z, 0.75, 0.4, 0.42); });
  for (const im of [top, base, chair, paper]) { im.castShadow = im.receiveShadow = true; C.scene.add(im); }
}

// an old gas lamp (Tidelines, analog): iron post, a glass lantern, a warm pool
export function gasLamp(C, H, x, z) {
  if (placeModel(C, 's_gaslamp', x, 0, z, { h: 4.0 })) {
    // Meshy lamp: fluted iron post, a four-sided lantern at 83% of its height; the flame glows inside it
    // its panes are painted dark, so the lit glass is a tapered shell just outside them (2.98-3.38 m, 0.2 -> 0.29 m half-width); additive, so the iron frame still reads through
    const gm = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 0.5, 0.21), toneMapped: false, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.29 * Math.SQRT2, 0.2 * Math.SQRT2, 0.4, 4, 1, true), gm); glass.rotation.y = Math.PI / 4; glass.position.set(x, 3.18, z); C.scene.add(glass);
    if (C.L.noBatch) C.L.noBatch.push(glass);
    H.statCyl(x, 1.6, z, 0.14, 3.2); C.addSpot(x, 3.3, z, 0xffb070, 11, 12, 2); return;
  }
  const iron = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6, metalness: 0.7 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 3.2, 8), iron); post.position.set(x, 1.6, z); post.castShadow = true; C.scene.add(post);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.34), H.glowMat(2.6, 1.9, 1.0)); glass.position.set(x, 3.4, z); C.scene.add(glass);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 4), iron); cap.position.set(x, 3.75, z); cap.rotation.y = Math.PI / 4; C.scene.add(cap);
  H.statCyl(x, 1.6, z, 0.12, 3.2);
  C.addSpot(x, 3.3, z, 0xffb070, 11, 12, 2);
}
