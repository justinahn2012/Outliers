// The night builder: turns a chapter's world spec (zones of axis-aligned rects + a kind each) into a playable district
// with the same kit as Chapter 1: facade blocks along every outside edge (low on the camera side), floors that take
// the wet pass, lamps, cables, quays and water, gates, props and per-chapter landmarks. Chapter 1 keeps its handmade
// world; every later night (and the parlor, and the present) is built here.
//
// zone: { id, name, kind, rects: [[x0, x1, z0, z1, opts]], start, floor, wall, h: [lo, hi], dark, census, pink, indoor,
//         lamps, atmo }   rect opts: openN/openS/openW/openE (water), noN/noS/noW/noE (no wall at all), pitch, name
// N = the z0 edge (far from the camera), S = the z1 edge (camera side), W = x0, E = x1.
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G, GRP, ALL } from './state.js';
import { pbr, makeGate, rnd, setSeed, signTexture, canvas, FACADE } from './level.js';
import { floodMast } from './kit3.js';

const FLOOR = {
  street: ['asphalt_02', 3.2, 1.0, 1.0], plaza: ['granite_tile', 2.6, 0.7, 0.45], yard: ['concrete_floor_worn_001', 3.0, 0.6, 0.7],
  hall: ['concrete_floor_worn_001', 3.0, 0.35, 0.1], pier: ['weathered_planks', 2.4, 0.45, 0.25], basin: ['gravel_floor_02', 2.6, 0.25, 0.35],
  island: ['pavement_03', 2.2, 0.5, 0.3], room: ['weathered_planks', 2.0, 0.1, 0], lane: ['cobblestone_embedded_asphalt', 2.4, 0.8, 0.8],
};
// atmosphere per kind: hemi colour, hemi, moon, fog colour, fog density, exposure, wetness, mist cards, mist opacity
const ATMO = {
  street: ['#3d5a66', 0.27, 0.42, '#0b1216', 0.022, 1.22, 1.0, 8, 0.07], plaza: ['#46606a', 0.32, 0.45, '#0d1418', 0.020, 1.18, 0.85, 6, 0.06],
  yard: ['#3d5a66', 0.27, 0.45, '#0c1316', 0.022, 1.18, 0.9, 8, 0.07], hall: ['#50707a', 0.24, 0.26, '#0e1a1f', 0.026, 1.12, 0.25, 6, 0.08],
  pier: ['#3a5866', 0.26, 0.58, '#0c1418', 0.028, 1.22, 1.0, 12, 0.10], basin: ['#2f4652', 0.20, 0.30, '#081014', 0.034, 1.25, 0.6, 12, 0.11],
  island: ['#5a7a84', 0.34, 0.55, '#10191d', 0.024, 1.14, 0.8, 10, 0.08], room: ['#6a4a30', 0.32, 0.0, '#120c08', 0.010, 1.10, 0.0, 0, 0.0],
  lane: ['#34505a', 0.14, 0.28, '#0a1013', 0.032, 1.20, 1.0, 6, 0.08],
};
export function atmoFor(Z) { return Z.atmo || ATMO[Z.kind] || ATMO.street; }

export function buildWorld(W, C) {
  const { scene, world, wet, block, sign, addSpot, groundMat, L, haloTex, lampSrc } = C;
  setSeed(W.seed || 7781);
  const Rs = []; W.zones.forEach((Z, zi) => Z.rects.forEach((r) => Rs.push({ zi, Z, x0: r[0], x1: r[1], z0: r[2], z1: r[3], o: r[4] || {} })));
  const mesh = (geo, mat, x, y, z, ry = 0, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; if (shadow) { m.castShadow = true; m.receiveShadow = true; } scene.add(m); return m; };
  const stat = (x, y, z, hx, hy, hz, ry = 0, mask = ALL) => {
    const b = new CANNON.Body({ mass: 0, material: groundMat, collisionFilterGroup: GRP.STATIC, collisionFilterMask: mask });
    b.addShape(new CANNON.Box(new CANNON.Vec3(hx, hy, hz))); b.position.set(x, y, z); if (ry) b.quaternion.setFromEuler(0, ry, 0); world.addBody(b); return b;
  };
  const statCyl = (x, y, z, r, h) => { const b = new CANNON.Body({ mass: 0, collisionFilterGroup: GRP.STATIC, collisionFilterMask: ALL }); b.addShape(new CANNON.Cylinder(r, r, h, 8)); b.position.set(x, y, z); world.addBody(b); return b; };
  const glowMat = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), toneMapped: false });
  const metal = new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 0.5, metalness: 0.75 });
  const rusty = new THREE.MeshStandardMaterial({ color: 0x2b2421, roughness: 0.8, metalness: 0.5 });
  const conc = pbr('concrete_wall_008', 4, 0.5);
  const decal = (tex, w, h, x, y, z, ry, opacity = 0.9, flat = false) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    if (flat) m.rotation.x = -Math.PI / 2; else m.rotation.y = ry; m.position.set(x, y, z); scene.add(m); return m;
  };
  const inRect = (x, z, m = 0) => Rs.some(R => x > R.x0 - m && x < R.x1 + m && z > R.z0 - m && z < R.z1 + m);
  const boxHitsPlay = (x0, x1, z0, z1) => Rs.some(R => x0 < R.x1 - 0.05 && x1 > R.x0 + 0.05 && z0 < R.z1 - 0.05 && z1 > R.z0 + 0.05);

  // ---- ground: one static body, one box per rect (no lip on water edges so things fall in)
  const ground = new CANNON.Body({ mass: 0, material: groundMat, collisionFilterGroup: GRP.GROUND, collisionFilterMask: ALL });
  let bx0 = 1e9, bx1 = -1e9, bz0 = 1e9, bz1 = -1e9;
  for (const R of Rs) {
    const pw = R.o.openW ? 0 : 1.6, pe = R.o.openE ? 0 : 1.6, pn = R.o.openN ? 0 : 1.6, ps = R.o.openS ? 0 : 1.6;
    const x0 = R.x0 - pw, x1 = R.x1 + pe, z0 = R.z0 - pn, z1 = R.z1 + ps;
    ground.addShape(new CANNON.Box(new CANNON.Vec3((x1 - x0) / 2, 0.5, (z1 - z0) / 2)), new CANNON.Vec3((x0 + x1) / 2, -0.5, (z0 + z1) / 2));
    bx0 = Math.min(bx0, R.x0); bx1 = Math.max(bx1, R.x1); bz0 = Math.min(bz0, R.z0); bz1 = Math.max(bz1, R.z1);
  }
  world.addBody(ground); G.groundBody = ground;
  L.bounds = { x0: bx0 - 30, x1: bx1 + 30, z0: bz0 - 40, z1: bz1 + 40 };
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(bx1 - bx0 + 120, bz1 - bz0 + 120), new THREE.MeshStandardMaterial({ color: W.fill ?? 0x0f1013, roughness: 1 }));
  fill.rotation.x = -Math.PI / 2; fill.position.set((bx0 + bx1) / 2, -0.03, (bz0 + bz1) / 2); scene.add(fill); wet.hide.push(fill);

  // ---- floors
  Rs.forEach((R, k) => {
    const [prefix, tile, reflect, puddles] = R.Z.floor ? [R.Z.floor, R.Z.tile || 2.6, R.Z.reflect ?? 0.6, R.Z.puddles ?? 0.4] : FLOOR[R.Z.kind] || FLOOR.street;
    const w = R.x1 - R.x0, d = R.z1 - R.z0;
    const ex = R.Z.tint ? { color: new THREE.Color(R.Z.tint) } : {};
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pbr(prefix, w / tile, d / tile, ex));
    const hh = (q) => { const v = Math.sin(R.x0 * 12.9898 + R.z0 * 78.233 + q * 37.719) * 43758.5453; return v - Math.floor(v); };
    if (!W.dry) wet.patch(m.material, { reflect, puddles, area: [R.x0 + hh(1) * 40, R.z0 + hh(2) * 40, 40, 40], gut: [0, 0, 0.3, 0] });
    else wet.patch(m.material, { reflect: 0, puddles: 0, area: [R.x0, R.z0, 40, 40], gut: [0, 0, 0.3, 0] });
    m.rotation.x = -Math.PI / 2; m.position.set((R.x0 + R.x1) / 2, 0.001 + k * 0.0004, (R.z0 + R.z1) / 2); m.receiveShadow = true; scene.add(m); wet.hide.push(m);
  });

  // ---- the outside edge: whatever no other rect covers gets a facade, a wall or a quay
  const sub = (segs, a, b) => { const out = []; for (const [s, e] of segs) { if (b <= s || a >= e) { out.push([s, e]); continue; } if (a > s) out.push([s, a]); if (b < e) out.push([b, e]); } return out; };
  const free = (R, side) => {
    let segs = side === 'W' || side === 'E' ? [[R.z0, R.z1]] : [[R.x0, R.x1]];
    const p = side === 'W' ? R.x0 - 0.3 : side === 'E' ? R.x1 + 0.3 : side === 'N' ? R.z0 - 0.3 : R.z1 + 0.3;
    for (const Q of Rs) { if (Q === R) continue;
      if (side === 'W' || side === 'E') { if (p > Q.x0 && p < Q.x1) segs = sub(segs, Q.z0, Q.z1); }
      else if (p > Q.z0 && p < Q.z1) segs = sub(segs, Q.x0, Q.x1); }
    return segs.filter(s => s[1] - s[0] > 0.6);
  };
  // any block with walkable ground just north of it stands between the camera (south, above) and that ground: keep it low
  const camLow = (x0, x1, z0) => Rs.some(Q => Q.x0 < x1 - 0.2 && Q.x1 > x0 + 0.2 && Q.z1 <= z0 + 0.5 && Q.z1 > z0 - 18);
  // ...and right behind a shallow passage (a connector a few metres deep) even 4.6 m hides her: keep it a parapet
  const camWall = (x0, x1, z0) => Rs.some(Q => Q.x0 < x1 - 0.2 && Q.x1 > x0 + 0.2 && Q.z1 <= z0 + 0.5 && Q.z1 > z0 - 5 && Q.z1 - Q.z0 <= 10);
  const quays = [], hallWalls = [], lampRuns = [];
  const hallMat = (Z) => pbr(Z.wall || 'concrete_wall_008', 2, 1, Z.wallTint ? { color: new THREE.Color(Z.wallTint) } : {});
  for (const R of Rs) {
    const Z = R.Z, interior = Z.kind === 'hall' || Z.kind === 'room';
    for (const side of ['N', 'S', 'W', 'E']) {
      if (R.o['no' + side]) continue;
      const open = R.o['open' + side];
      for (const [a, b] of free(R, side)) {
        if (open) { quays.push({ R, side, a, b }); continue; }
        if (interior) { hallWalls.push({ R, side, a, b }); continue; }
        facadeRow(R, side, a, b);
        if ((side === 'W' || side === 'E') && (Z.lamps ?? true)) lampRuns.push({ R, side, a, b });
        if (side === 'N' && R.x1 - R.x0 > R.z1 - R.z0 && (Z.lamps ?? true)) lampRuns.push({ R, side, a, b });
      }
    }
  }
  function heightFor(Z, side, R, p0, p1) {
    if (side === 'S') return Z.lowS ?? 4.6;
    // a north row with another area just beyond it sits between the camera and that area: keep it low
    if (side === 'N' && R && Rs.some(Q => Q !== R && Q.x0 < p1 && Q.x1 > p0 && Q.z1 <= R.z0 + 0.1 && Q.z1 > R.z0 - 26)) return Z.lowS ?? 4.6;
    const o = R && R.o['h' + side];
    if (o) return o[0] + rnd() * (o[1] - o[0]);
    const [lo, hi] = Z.h || (Z.kind === 'yard' ? [6, 10] : Z.kind === 'plaza' ? [11, 20] : Z.kind === 'basin' ? [5, 8] : Z.kind === 'island' ? [6, 11] : Z.kind === 'pier' ? [5, 9] : [9, 17]);
    return lo + rnd() * (hi - lo);
  }
  function facadeRow(R, side, a, b) {
    const Z = R.Z; let p = a;
    while (p < b - 0.5) {
      let w = Math.min(b - p, 7 + rnd() * 9); if (b - (p + w) < 5) w = b - p;
      let d = Z.depth || 9 + rnd() * 5;
      const h = heightFor(Z, side, R, p, p + w);
      const box = (dd) => side === 'W' ? [R.x0 - dd, R.x0, p, p + w] : side === 'E' ? [R.x1, R.x1 + dd, p, p + w] : side === 'N' ? [p, p + w, R.z0 - dd, R.z0] : [p, p + w, R.z1, R.z1 + dd];
      let bb = box(d); while (d > 2 && boxHitsPlay(...bb)) { d -= 1; bb = box(d); }
      if (!boxHitsPlay(...bb)) {
        const hh = (side === 'S' && R.z1 - R.z0 <= 10) || camWall(bb[0], bb[1], bb[2]) ? 1.2 : camLow(bb[0], bb[1], bb[2]) ? Math.min(h, Z.lowS ?? 4.6) : h;
        const face = side === 'W' ? '+x' : side === 'E' ? '-x' : side === 'N' ? '+z' : '-z';
        const o = { lit: W.empty ? 0 : Z.lit ?? 0.38, closed: W.empty || Z.closed ? [face] : undefined, skylights: side === 'S' || hh < 5 ? 2 : 0, bare: Z.bare, noStore: Z.noStore || W.empty ? [face] : (side === 'S' || w < 4) ? [face] : undefined };
        if (Z.store && side !== 'S') o.shop = { [face]: Z.store[Math.floor(rnd() * Z.store.length)] };
        FACADE.force = Z.facade || W.facade || null;
        block(bb[0], bb[1], bb[2], bb[3], hh, [face], o);
        FACADE.force = null;
      }
      p += w;
    }
  }
  // outer corners: fill the square where two facade rows meet so the city doesn't show its edge
  for (const R of Rs) {
    if (R.Z.kind === 'hall' || R.Z.kind === 'room') continue;
    const d = R.Z.depth || 10;
    for (const [cx, cz, sx, sz] of [[R.x0, R.z0, -1, -1], [R.x1, R.z0, 1, -1], [R.x0, R.z1, -1, 1], [R.x1, R.z1, 1, 1]]) {
      const x0 = sx < 0 ? cx - d : cx, x1 = sx < 0 ? cx : cx + d, z0 = sz < 0 ? cz - d : cz, z1 = sz < 0 ? cz : cz + d;
      const sideX = sx < 0 ? 'W' : 'E', sideZ = sz < 0 ? 'N' : 'S';
      if (R.o['open' + sideX] || R.o['open' + sideZ] || R.o['no' + sideX] || R.o['no' + sideZ]) continue;
      if (inRect((x0 + x1) / 2, (z0 + z1) / 2, 0.2) || boxHitsPlay(x0, x1, z0, z1)) continue;
      block(x0, x1, z0, z1, camWall(x0, x1, z0) || (sz > 0 && R.z1 - R.z0 <= 10) ? 1.2 : sz > 0 || camLow(x0, x1, z0) ? 4.6 : heightFor(R.Z, 'N'), [], { bare: true, collide: true });
    }
  }
  // interiors: plain tall walls, a low wall on the camera side so we can see in, columns and overhead beams
  for (const { R, side, a, b } of hallWalls) {
    const Z = R.Z, H = side === 'S' ? (Z.lowS ?? 1.1) : (Z.wallH || 7.5), t = 0.5, mat = hallMat(Z);
    const len = b - a, mid = (a + b) / 2;
    if (side === 'W' || side === 'E') { const x = side === 'W' ? R.x0 - t / 2 : R.x1 + t / 2; mesh(new THREE.BoxGeometry(t, H, len), mat, x, H / 2, mid); stat(x, 6, mid, t / 2 + 0.3, 6, len / 2); }
    else { const z = side === 'N' ? R.z0 - t / 2 : R.z1 + t / 2; mesh(new THREE.BoxGeometry(len, H, t), mat, mid, H / 2, z); stat(mid, 6, z, len / 2, 6, t / 2 + 0.3); }
  }
  for (const R of Rs) {
    const Z = R.Z; if (Z.kind !== 'hall' || Z.columns === false) continue;
    const step = Z.colStep || 7, cm = hallMat(Z);
    for (let x = R.x0 + step / 2; x < R.x1 - 1; x += step) for (let z = R.z0 + step / 2; z < R.z1 - 1; z += step) {
      if ((Z.keepClear || []).some(([qx, qz, qr]) => Math.hypot(qx - x, qz - z) < qr)) continue;
      mesh(new THREE.BoxGeometry(0.6, Z.wallH || 7.5, 0.6), cm, x, (Z.wallH || 7.5) / 2, z); stat(x, 3, z, 0.32, 3, 0.32);
    }
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6, metalness: 0.6 });
    // (no overhead beams: from the camera they read as black bars across the floor)
    void beamMat;
  }
  // hanging work lamps over every hall (warm and few in the dark ones): the pools are what you play in
  { const shade = new THREE.MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide });
    const wire = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.8 });
    for (const R of Rs) {
      const Z = R.Z; if (Z.kind !== 'hall' || Z.hallLamps === false || W.empty) continue;
      const w = R.x1 - R.x0, d = R.z1 - R.z0; if (w < 7 && d < 7) continue;
      const step = Z.lampStep || (Z.dark ? 11 : 9), y = (Z.wallH || 7.5) - 1.6, warm = Z.dark || Z.warm;
      const nx = Math.max(1, Math.round(w / step)), nz = Math.max(1, Math.round(d / step));
      for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
        const x = R.x0 + (i + 0.5) * w / nx, z = R.z0 + (k + 0.5) * d / nz;
        const sh = mesh(new THREE.ConeGeometry(0.42, 0.34, 18, 1, true), shade, x, y, z, 0, false); sh.userData.noBatch = true;
        const bulb = mesh(new THREE.SphereGeometry(0.09, 8, 6), glowMat(warm ? 3 : 2.6, warm ? 2.2 : 2.8, warm ? 1.3 : 3), x, y - 0.12, z, 0, false);
        mesh(new THREE.CylinderGeometry(0.012, 0.012, (Z.wallH || 7.5) - y, 4), wire, x, (y + (Z.wallH || 7.5)) / 2 + 0.17, z, 0, false);
        addSpot(x, y - 0.2, z, warm ? 0xffc27a : 0xd8f2ff, warm ? 16 : 22, warm ? 11 : 14, 2, Z.flicker ? 0.5 : 0);
      }
    }
  }
  // quays: coping, bollards and the water below
  let water = false;
  for (const { R, side, a, b } of quays) {
    water = true;
    const len = b - a, mid = (a + b) / 2;
    const cop = side === 'W' || side === 'E' ? new THREE.BoxGeometry(0.5, 0.25, len) : new THREE.BoxGeometry(len, 0.25, 0.5);
    const cx = side === 'W' ? R.x0 + 0.25 : side === 'E' ? R.x1 - 0.25 : mid, cz = side === 'N' ? R.z0 + 0.25 : side === 'S' ? R.z1 - 0.25 : mid;
    mesh(cop, conc, cx, 0.05, cz);
    const face = side === 'W' || side === 'E' ? new THREE.BoxGeometry(0.4, 1.4, len) : new THREE.BoxGeometry(len, 1.4, 0.4);
    mesh(face, conc, cx + (side === 'W' ? -0.3 : side === 'E' ? 0.3 : 0), -0.75, cz + (side === 'N' ? -0.3 : side === 'S' ? 0.3 : 0), 0, false);
    for (let u = a + 2; u < b - 1; u += 7) {
      const bx = side === 'W' ? R.x0 + 0.7 : side === 'E' ? R.x1 - 0.7 : u, bz = side === 'N' ? R.z0 + 0.7 : side === 'S' ? R.z1 - 0.7 : u;
      mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.6, 10), metal, bx, 0.3, bz); statCyl(bx, 0.3, bz, 0.2, 0.6);
    }
  }
  if (water || W.water) {
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(bx1 - bx0 + 300, bz1 - bz0 + 300), new THREE.MeshStandardMaterial({ color: W.waterCol ?? 0x020509, roughness: 0.06, metalness: 0.85, envMapIntensity: 1.5 }));
    wm.rotation.x = -Math.PI / 2; wm.position.set((bx0 + bx1) / 2, -1.1, (bz0 + bz1) / 2); scene.add(wm); wet.hide.push(wm); L.water = wm;
    G.waterY = -1.1;
  } else G.waterY = -50;

  // ---- lamps along the long edges (photoscanned posts, sodium pools)
  const lamps = [];
  for (const { R, side, a, b } of lampRuns) {
    if (W.empty || R.Z.lamps === false) continue;
    const step = R.Z.lampStep || 11;
    for (let u = a + step / 2; u < b - 2; u += step) {
      const lx = side === 'W' ? R.x0 + 2.3 : side === 'E' ? R.x1 - 2.3 : u, lz = side === 'N' ? R.z0 + 2.3 : u;
      if (lamps.some(([qx, qz]) => Math.hypot(qx - lx, qz - lz) < 7)) continue;
      if ((W.gates || []).some(g => (g.alongZ ? Math.hypot(g.at - lx, (g.x0 + g.x1) / 2 - lz) : Math.hypot((g.x0 + g.x1) / 2 - lx, g.at - lz)) < 5)) continue;
      lamps.push([lx, lz]);
    }
  }
  for (const [lx, lz] of lamps) {
    const lamp = lampSrc.clone(); lamp.position.set(lx, 0, lz); lamp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); lamp.userData.static = true; scene.add(lamp); L.lampPosts.push([lx, lz]);
    addSpot(lx, 3.45, lz, W.lampCol ?? 0xffbf80, 32, 16, 1.5);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: new THREE.Color(2.0, 1.4, 0.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.position.set(lx, 3.55, lz); halo.scale.setScalar(0.35); scene.add(halo);
    statCyl(lx, 1.9, lz, 0.16, 3.8);
  }

  // ---- overhead cables between facades across the streets (one merged ribbon mesh)
  const ribbonGeos = [], ribbonPts = [];
  const cable = (a, b, sag, width = 0.03, insulators = true) => {
    const n = 16, pos = [], idx = [], dir = new THREE.Vector3().subVectors(b, a), side = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(width / 2), pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n, p = a.clone().lerp(b, t); p.y -= sag * 4 * t * (1 - t); pts.push(p); pos.push(p.x - side.x, p.y, p.z - side.z, p.x + side.x, p.y, p.z + side.z); if (i) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); ribbonGeos.push(g);
    if (insulators) for (const e of [a, b]) ribbonPts.push(e);
    return pts;
  };
  L.finishCables = () => {
    if (!ribbonGeos.length) return;
    const m = new THREE.Mesh(mergeGeometries(ribbonGeos.map(g => g.toNonIndexed())), new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.35, metalness: 0.3, side: THREE.DoubleSide }));
    m.castShadow = true; m.userData.noBatch = true; scene.add(m);
    const ins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.08, 0.12), new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.5 }), ribbonPts.length);
    ribbonPts.forEach((p, i) => ins.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z))); scene.add(ins);
  };
  for (const R of Rs) {
    if (R.Z.cables === false || W.empty || R.Z.kind === 'hall' || R.Z.kind === 'room' || R.Z.kind === 'pier' || R.Z.kind === 'basin') continue;
    const ns = R.z1 - R.z0 > R.x1 - R.x0;
    const L0 = ns ? R.z1 - R.z0 : R.x1 - R.x0;
    for (let u = 6; u < L0 - 4; u += 9 + rnd() * 6) {
      if (ns) { const z = R.z0 + u, sh = (rnd() - 0.5) * 3; cable(new THREE.Vector3(R.x0 - 0.1, 7 + rnd() * 2, z), new THREE.Vector3(R.x1 + 0.1, 7 + rnd() * 2, z + sh), 0.6 + rnd() * 0.6); }
      else if (R.z1 - R.z0 < 20) { const x = R.x0 + u, sh = (rnd() - 0.5) * 3; cable(new THREE.Vector3(x, 7 + rnd() * 2, R.z0 - 0.1), new THREE.Vector3(x + sh, 5.2, R.z1 + 0.1), 0.5 + rnd() * 0.5); }
    }
  }

  // ---- gates in route order
  for (const g of W.gates || []) L.gates.push(makeGate(scene, world, groundMat, g.x0, g.x1, g.at, !!g.alongZ));

  // ---- per-night landmarks
  const H = { mesh, stat, statCyl, glowMat, metal, rusty, conc, decal, cable, canvas, signTexture, pbr, inRect, rnd, Rs };
  if (W.build) W.build(C, H);
  // big open ground gets two flood masts in opposite corners (the lamps only light the edges)
  if (!W.empty) for (const Z of W.zones) {
    if (!['plaza', 'yard', 'pier', 'island'].includes(Z.kind) || Z.dark || Z.masts === false) continue;
    const r = Z.rects[Z.rects.length - 1], [x0, x1, z0, z1] = r, o = r[4] || {};
    if ((x1 - x0) * (z1 - z0) < 650) continue;
    for (const [mx, mz, aim] of [[x1 - 1.4, z0 + 1.4, -0.785], [x0 + 1.4, z1 - 1.4, 2.36]]) {
      if ((mx === x1 - 1.4 && o.openE) || (mx === x0 + 1.4 && o.openW) || (mz === z0 + 1.4 && o.openN) || (mz === z1 - 1.4 && o.openS)) continue;
      if (L.lampPosts.some(([qx, qz]) => Math.hypot(qx - mx, qz - mz) < 4)) continue;
      if ((W.gates || []).some(g => (g.alongZ ? Math.abs(g.at - mx) < 4 && mz > g.x0 - 3 && mz < g.x1 + 3 : Math.abs(g.at - mz) < 4 && mx > g.x0 - 3 && mx < g.x1 + 3))) continue;
      floodMast(C, H, mx, mz, 11, W.lampCol ?? 0xd8f2ff, aim);
    }
    // ...and the middle gets a grid of lamp standards (pools of light across the square, not one flat wash)
    const col = Z.census ? 0xd8f2ff : (W.lampCol ?? 0xffbf80);
    const nx = Math.max(1, Math.round((x1 - x0 - 12) / 16)), nz = Math.max(1, Math.round((z1 - z0 - 12) / 16));
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
      const hx = x0 + 6 + (i + 0.5) * (x1 - x0 - 12) / nx, hz = z0 + 6 + (k + 0.5) * (z1 - z0 - 12) / nz;
      if ((Z.keepClear || []).some(([qx, qz, qr]) => Math.hypot(qx - hx, qz - hz) < qr + 1)) continue;
      if ((Z.props || []).some(p => Math.hypot(p[1] - hx, p[2] - hz) < 1.2)) continue;
      if (L.lampPosts.some(([qx, qz]) => Math.hypot(qx - hx, qz - hz) < 6)) continue;
      const lamp = lampSrc.clone(); lamp.position.set(hx, 0, hz); lamp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); lamp.userData.static = true; scene.add(lamp); L.lampPosts.push([hx, hz]);
      addSpot(hx, 3.45, hz, col, 32, 16, 1.5);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: new THREE.Color(2.0, 1.4, 0.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.position.set(hx, 3.55, hz); halo.scale.setScalar(0.35); scene.add(halo);
      statCyl(hx, 1.9, hz, 0.16, 3.8);
    }
  }
  L.exit = W.exit ? new THREE.Vector3(W.exit[0], 0, W.exit[1]) : null;
  return L;
}
