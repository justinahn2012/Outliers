// Set pieces for the later nights, built from the same materials as Chapter 1. Each takes the level context C
// (scene, addSpot, sign, L ...) and the world helpers H (mesh, stat, statCyl, glowMat, canvas ...).
import * as THREE from 'three';
import { drawLedger } from './ledger.js';
import { placeModel } from './meshyprops.js';

const darkMetal = () => new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.55, metalness: 0.7 });
const texCache = new Map();
function textTex(H, text, opts = {}) {
  const key = text + JSON.stringify(opts); if (texCache.has(key)) return texCache.get(key);
  const [c, x] = H.canvas(opts.w || 512, opts.h || 128);
  x.fillStyle = opts.bg || '#1a1c1f'; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = opts.fg || '#d8d2c4'; x.font = `${opts.weight || 800} ${opts.size || 56}px "Bebas Neue", Impact, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, c.width / 2, c.height / 2 + (opts.dy || 0));
  if (opts.sub) { x.font = `700 ${Math.round((opts.size || 56) * 0.36)}px sans-serif`; x.fillText(opts.sub, c.width / 2, c.height * 0.82); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texCache.set(key, t); return t;
}
export { textTex };

// a panel that faces the camera (south) hangs between the camera and anyone who has walked past it: fade it out then
export function behindFade(C, meshes, z, ry) {
  if (Math.cos(ry) < 0.7) return;
  const mats = [], objs = []; for (const m of meshes) if (m && m.material) { const ms = Array.isArray(m.material) ? m.material : [m.material]; for (const q of ms) { mats.push(q); } objs.push(m); m.userData.noBatch = true; C.L.noBatch.push(m); }
  if (mats.length) C.L.fades.push({ objs, test: (c) => c.z < z - 0.8, low: 0, mats });
}
export function bigSign(C, H, text, color, x, y, z, ry, w, h, sub) {
  const r = C.sign(text, color, false, x, y, z, ry, w, h, sub);
  behindFade(C, r, z, ry);
  C.addSpot(x + Math.sin(ry) * 1.2, y - 0.6, z + Math.cos(ry) * 1.2, new THREE.Color(color).getHex(), 6, 9, 2);
  return r;
}

// a box truck: cab + body, the label on both flanks
export function truck(C, H, x, z, ry, label) {
  const g = new THREE.Group(); const m = darkMetal();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.7, 6.2), new THREE.MeshStandardMaterial({ color: 0x2c3036, roughness: 0.6, metalness: 0.4 })); body.position.set(0, 1.85, -0.6); g.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.0, 1.9), m); cab.position.set(0, 1.4, 3.4); g.add(cab);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.7, 0.05), new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.1, metalness: 0.9 })); glass.position.set(0, 1.9, 4.36); g.add(glass);
  for (const [wx, wz] of [[-1.15, 2.9], [1.15, 2.9], [-1.15, -2.2], [1.15, -2.2], [-1.15, -3.0], [1.15, -3.0]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.34, 14), new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.9 })); w.rotation.z = Math.PI / 2; w.position.set(wx, 0.46, wz); g.add(w); }
  const t = textTex(H, label, { fg: '#ff9a1a', bg: '#22252a', size: 58 });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.1), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: new THREE.Color(0.25, 0.12, 0.02), emissiveMap: t })); p.position.set(s * 1.215, 2.2, -0.6); p.rotation.y = s * Math.PI / 2; g.add(p); }
  g.position.set(x, 0, z); g.rotation.y = ry; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.userData.static = true; C.scene.add(g);
  H.stat(x, 1.4, z, 1.25, 1.4, 4.4, ry);
  C.addSpot(x + Math.sin(ry) * 4.6, 1.2, z + Math.cos(ry) * 4.6, 0xd8f2ff, 6, 8, 2);
}

// a conveyor between two points; overhead (y > 2) it's a gantry you walk under, low it's an obstacle
export function conveyor(C, H, x0, z0, x1, z1, y) {
  const len = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.25, len), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.8 }));
  belt.position.set(cx, y, cz); belt.rotation.y = ry; C.scene.add(belt);
  const side = darkMetal();
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.4, len), side); r.position.set(cx + Math.cos(ry) * s * 0.7, y + 0.1, cz - Math.sin(ry) * s * 0.7); r.rotation.y = ry; C.scene.add(r); }
  const n = Math.max(2, Math.round(len / 4));
  for (let k = 0; k <= n; k++) { const t = k / n, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t; const leg = new THREE.Mesh(new THREE.BoxGeometry(1.4, y, 0.14), side); leg.position.set(px, y / 2, pz); leg.rotation.y = ry; leg.castShadow = true; C.scene.add(leg); if (y < 2.2) H.stat(px, y / 2, pz, 0.75, y / 2, 0.2, ry); }
  // paper on the belt
  const sheet = new THREE.MeshStandardMaterial({ color: 0xd9d3c4, roughness: 0.9 });
  for (let k = 0; k < len / 1.4; k++) { const t = (k + 0.5) / (len / 1.4), p = new THREE.Mesh(new THREE.BoxGeometry(0.5 + Math.random() * 0.3, 0.06 + Math.random() * 0.12, 0.38), sheet); p.position.set(x0 + (x1 - x0) * t, y + 0.18, z0 + (z1 - z0) * t); p.rotation.y = ry + (Math.random() - 0.5) * 0.6; C.scene.add(p); }
  if (y < 2.2) H.stat(cx, y / 2 + 0.1, cz, 0.7, y / 2 + 0.1, len / 2, ry);
}

// the pulping vat: an iron tank glowing orange from the burner, paper churning in it
export function vat(C, H, x, z, r) {
  // the Meshy vat (riveted iron, valve wheel, gauge, rail) when it's there; the churning pulp and its glow stay live on top
  const M = placeModel(C, 'vat', x, 0, z, { w: r * 2 });
  if (M) {
    const s = M.userData.s;   // model units: pulp surface 0.41, inner rim radius 0.79, wall top 0.45
    return vatTop(C, H, x, z, r, 0.78 * s, 0.42 * s, 0.45 * s, true);
  }
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.05, 2.4, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2421, roughness: 0.75, metalness: 0.55, side: THREE.DoubleSide }));
  tank.position.set(x, 1.2, z); tank.castShadow = tank.receiveShadow = true; C.scene.add(tank);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.14, 8, 48), darkMetal()); rim.rotation.x = Math.PI / 2; rim.position.set(x, 2.4, z); C.scene.add(rim);
  return vatTop(C, H, x, z, r, r * 0.97, 1.9, 2.4);
}
function vatTop(C, H, x, z, r, pr, py, hh, model = false) {
  const [c, g] = H.canvas(256, 256);
  for (let i = 0; i < 900; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * 124; g.fillStyle = `rgba(${200 + Math.random() * 40},${190 + Math.random() * 40},${170 + Math.random() * 30},0.9)`; g.save(); g.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.rotate(Math.random() * 6); g.fillRect(-6, -4, 12, 8); g.restore(); }
  const pulpT = new THREE.CanvasTexture(c);
  const pulp = new THREE.Mesh(new THREE.CircleGeometry(pr, 40), new THREE.MeshStandardMaterial({ map: pulpT, color: 0xb8ab96, roughness: 0.95, emissive: new THREE.Color(0.5, 0.18, 0.04), emissiveIntensity: 0.28 }));
  pulp.rotation.x = -Math.PI / 2; pulp.position.set(x, py, z); pulp.userData.noBatch = true; C.L.noBatch.push(pulp);
  if (!model) C.scene.add(pulp);   // the model has its own sculpted pulp; it only gets the warm glow
  const glow = new THREE.Mesh((model ? new THREE.CircleGeometry(pr * 0.98, 40) : new THREE.RingGeometry(pr * 0.2, pr * 0.98, 40)), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 0.6, 0.15), transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.set(x, py + 0.03, z); C.scene.add(glow); C.L.noBatch.push(glow);
  H.statCyl(x, hh / 2, z, r, hh);
  const sp = C.addSpot(x, hh + 2.2, z, 0xff7a2a, 11, 14, 2, 0.4);
  const prev = C.L.updateExtra;
  C.L.updateExtra = (dt, center) => { if (prev) prev(dt, center); pulp.rotation.z += dt * 0.25; glow.material.opacity = (model ? 0.045 : 0.1) + Math.sin(G_t()) * (model ? 0.015 : 0.03); };
  return sp;
}
const G_t = () => (performance.now() / 1000) * 3.1;

// iron shelving in rows along x, aisles every `spacing` m, boxes of paper on four shelves
export function shelves(C, H, x0, x1, z0, z1, h, spacing, keep = []) {
  const unit = 2.4, rows = []; for (let z = z0 + 1; z < z1 - 0.5; z += spacing) rows.push(z);
  const frameM = darkMetal(), boxM = new THREE.MeshStandardMaterial({ color: 0x8a7a62, roughness: 0.9 }), boxM2 = new THREE.MeshStandardMaterial({ color: 0x6d6352, roughness: 0.9 });
  const units = [];
  for (const z of rows) for (let x = x0 + unit / 2; x < x1 - unit / 2 + 0.01; x += unit) {
    if (keep.some(([qx, qz, qr]) => Math.hypot(qx - x, qz - z) < (qr || 2.2))) continue;
    if (Math.abs(((x - x0) / unit) % 5 - 2) < 0.1) continue;   // a cross-aisle every five units
    units.push([x, z]);
  }
  const fG = new THREE.BoxGeometry(unit, 0.06, 1.0), postG = new THREE.BoxGeometry(0.06, h, 0.06), bG = new THREE.BoxGeometry(0.5, 0.36, 0.38);
  const nSh = 4, frames = new THREE.InstancedMesh(fG, frameM, units.length * nSh), posts = new THREE.InstancedMesh(postG, frameM, units.length * 2), boxes = new THREE.InstancedMesh(bG, boxM, units.length * nSh * 3), boxes2 = new THREE.InstancedMesh(bG, boxM2, units.length * nSh);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3(); let fi = 0, pi = 0, bi = 0, b2 = 0;
  for (const [x, z] of units) {
    for (let s = 0; s < nSh; s++) { const y = 0.25 + s * (h - 0.4) / (nSh - 1); M.compose(P.set(x, y, z), Q.identity(), S.set(1, 1, 1)); frames.setMatrixAt(fi++, M);
      for (let k = 0; k < 4; k++) { if (Math.random() < 0.18) continue; M.compose(P.set(x - 0.85 + k * 0.57, y + 0.21, z + (Math.random() - 0.5) * 0.2), Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (Math.random() - 0.5) * 0.2), S.set(1, 0.8 + Math.random() * 0.4, 1)); if (k === 3 && b2 < units.length * nSh) boxes2.setMatrixAt(b2++, M); else if (bi < units.length * nSh * 3) boxes.setMatrixAt(bi++, M); } }
    for (const sx of [-1, 1]) { M.compose(P.set(x + sx * unit / 2, h / 2, z), Q.identity(), S.set(1, 1, 1)); posts.setMatrixAt(pi++, M); }
  }
  boxes.count = bi; boxes2.count = b2;
  for (const im of [frames, posts, boxes, boxes2]) { im.castShadow = true; im.receiveShadow = true; C.scene.add(im); }
  // one collision box per run of units in a row
  for (const z of rows) { let run = null; const flush = () => { if (run) H.stat((run[0] + run[1]) / 2, h / 2, z, (run[1] - run[0]) / 2, h / 2, 0.55); run = null; };
    for (let x = x0 + unit / 2; x < x1 - unit / 2 + 0.01; x += unit) { const has = units.some(u => u[0] === x && u[1] === z); if (has) run = run ? [run[0], x + unit / 2] : [x - unit / 2, x + unit / 2]; else flush(); } flush(); }
}

// a reading desk under a green-shaded lamp: oil, analog, the warm thing in a cold room (a search target)
export function deskLamp(C, H, x, z) {
  const wood = new THREE.MeshStandardMaterial({ color: 0x3b2818, roughness: 0.7 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.9), wood); top.position.set(x, 0.95, z); top.castShadow = top.receiveShadow = true; C.scene.add(top);
  for (const [lx, lz] of [[-0.72, -0.38], [0.72, -0.38], [-0.72, 0.38], [0.72, 0.38]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.92, 0.07), wood); l.position.set(x + lx, 0.46, z + lz); C.scene.add(l); }
  const book = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.44), new THREE.MeshStandardMaterial({ color: 0x5b1c18, roughness: 0.8 })); book.position.set(x - 0.2, 1.03, z); book.rotation.y = 0.15; C.scene.add(book);
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.4), new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: 0.9, emissive: new THREE.Color(0.25, 0.22, 0.12) })); page.rotation.x = -Math.PI / 2; page.position.set(x - 0.2, 1.075, z); page.rotation.z = 0.15; C.scene.add(page);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.16, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x1f5a2c, roughness: 0.4, metalness: 0.3, side: THREE.DoubleSide, emissive: new THREE.Color(0.05, 0.2, 0.08) })); shade.position.set(x + 0.45, 1.42, z - 0.2); C.scene.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), H.glowMat(3, 2.4, 1.4)); bulb.position.set(x + 0.45, 1.36, z - 0.2); C.scene.add(bulb);
  C.addSpot(x + 0.45, 1.3, z - 0.2, 0xffc27a, 9, 6, 2);
  H.stat(x, 0.5, z, 0.85, 0.5, 0.5);
}

// an amber Census scan arch over a conveyor
export function scanArch(C, H, x, z, w = 2.2) {
  const m = darkMetal(), glow = H.glowMat(2.4, 1.0, 0.2);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.6, 0.3), m); p.position.set(x + s * w / 2, 1.3, z); C.scene.add(p); const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.2, 0.32), glow); l.position.set(x + s * (w / 2 - 0.12), 1.3, z); C.scene.add(l); H.stat(x + s * w / 2, 1.3, z, 0.14, 1.3, 0.18); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.3, 0.34), m); top.position.set(x, 2.65, z); C.scene.add(top);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.04, 0.36), glow); bar.position.set(x, 2.48, z); C.scene.add(bar);
  C.addSpot(x, 2.2, z, 0xff9a1a, 8, 6, 2);
}

// loose paper on the floor (one instanced draw)
export function paperDrift(C, H, rects, n) {
  const geo = new THREE.PlaneGeometry(0.21, 0.3); geo.rotateX(-Math.PI / 2);
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0x8f897c, roughness: 0.95, side: THREE.DoubleSide }), n);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) { const r = rects[i % rects.length]; M.compose(P.set(r[0] + Math.random() * (r[1] - r[0]), 0.012 + Math.random() * 0.01, r[2] + Math.random() * (r[3] - r[2])), Q.setFromAxisAngle(UP, Math.random() * 6.28), S.setScalar(0.8 + Math.random() * 0.4)); im.setMatrixAt(i, M); }
  im.receiveShadow = true; C.scene.add(im);
}

// a person who stands in the scene (Rook, Moth, the eleven): main.js gives them a body and an idle
export function figure(C, H, who, x, z, ry, extra = {}) { (C.L.npcs = C.L.npcs || []).push({ who, x, z, ry, ...extra }); }

// a giant board that counts: LEDGER digits on a dark panel, amber, live
export function countBoard(C, H, x, y, z, ry, w, h, getText) {
  const [c, g] = H.canvas(1024, Math.round(1024 * h / w));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, color: new THREE.Color(1.4, 1.4, 1.4) }));
  m.position.set(x, y, z); m.rotation.y = ry; C.scene.add(m); m.userData.noBatch = true; C.L.noBatch.push(m);
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, h + 0.4, 0.3), darkMetal()); back.position.set(x - Math.sin(ry) * 0.2, y, z - Math.cos(ry) * 0.2); back.rotation.y = ry; C.scene.add(back);
  let last = '';
  const draw = () => {
    const s = getText(); if (s === last) return; last = s;
    g.fillStyle = '#07080a'; g.fillRect(0, 0, c.width, c.height);
    const lines = s.split('\n');
    lines.forEach((ln, i) => { const sz = Math.min(i === 0 ? c.height * 0.42 / Math.max(1, lines.length - 0.6) : c.height * 0.15, c.width * 0.9 / Math.max(4, ln.length) * 1.3); drawLedger(g, ln, c.width / 2, c.height * (0.1 + 0.8 * (i + 0.5) / lines.length) - sz / 2, sz, i === 0 ? '#ff9a1a' : '#ffcf8a', { align: 'center' }); });
    t.needsUpdate = true;
  };
  draw();
  const prev = C.L.updateExtra; let acc = 0;
  C.L.updateExtra = (dt, center) => { if (prev) prev(dt, center); acc += dt; if (acc > 0.25) { acc = 0; draw(); } };
  C.addSpot(x + Math.sin(ry) * 5, y - h / 2, z + Math.cos(ry) * 5, 0xff9a1a, 6, 14, 2);
  behindFade(C, [m], z, ry);
  return m;
}
