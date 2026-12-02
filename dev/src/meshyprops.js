import * as THREE from 'three';
import { A } from './assets.js';

// Place a Meshy-made set piece: scaled so its longest footprint side (or height) fits, grounded at y, centred on (x, z),
// casting shadows, kept out of the static batch (it is already one draw). Returns null if the model is missing, so the
// procedural stand-in can be built instead. fit: { w } footprint width along x, { d } along z, { h } height, or { s } raw scale.
export function placeModel(C, key, x, y, z, fit, ry = 0, tweak = null) {
  const src = A.gltf[key]; if (!src) return null;
  const g = src.scene.clone(true);
  g.updateMatrixWorld(true);
  const bb0 = new THREE.Box3().setFromObject(g), size = bb0.getSize(new THREE.Vector3());
  const s = fit.s ?? (fit.w ? fit.w / size.x : fit.d ? fit.d / size.z : fit.h / size.y);
  const pivot = new THREE.Group(); pivot.add(g);
  g.scale.setScalar(s); g.position.set(-(bb0.min.x + bb0.max.x) / 2 * s, -bb0.min.y * s, -(bb0.min.z + bb0.max.z) / 2 * s);
  pivot.position.set(x, y, z); pivot.rotation.y = ry;
  g.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true; o.userData.noBatch = true; C.L.noBatch.push(o);
    if (o.material) { o.material = o.material.clone(); o.material.envMapIntensity = 1.4; if (tweak) tweak(o.material); }
  });
  C.scene.add(pivot);
  pivot.userData.s = s; pivot.userData.size = size.clone().multiplyScalar(s);
  return pivot;
}

// Meshy geometry arrives quantized (normalized int attributes); anything that bakes a transform into it (merging) needs
// plain floats first or positions clip at +-1
export function dequantize(geo) {
  const g = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(geo.attributes)) {
    if (a.array instanceof Float32Array && !a.normalized && !a.isInterleavedBufferAttribute) { g.setAttribute(k, a.clone()); continue; }
    const out = new Float32Array(a.count * a.itemSize);
    for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) out[i * a.itemSize + c] = a.getComponent ? a.getComponent(i, c) : [a.getX(i), a.getY(i), a.getZ(i), a.getW(i)][c];
    g.setAttribute(k, new THREE.BufferAttribute(out, a.itemSize));
  }
  if (geo.index) g.setIndex(geo.index.clone());
  return g;
}

// A Meshy model as one baked geometry in metres: grounded at y 0, centred in xz, turned by ry, scaled to fit
// ({ w } widest footprint side, { d } along z after turning, { h } height). Cached per key + fit. For instancing.
const _geoCache = new Map();
export function modelGeo(key, fit, ry = 0) {
  const ck = key + JSON.stringify(fit) + ry; if (_geoCache.has(ck)) return _geoCache.get(ck);
  const src = A.gltf[key]; if (!src) return null;
  src.scene.updateMatrixWorld(true);
  let mesh = null; src.scene.traverse(o => { if (!mesh && o.isMesh) mesh = o; });
  const geo = dequantize(mesh.geometry); geo.applyMatrix4(mesh.matrixWorld);
  if (ry) geo.rotateY(ry);
  geo.computeBoundingBox(); let b = geo.boundingBox, sz = b.getSize(new THREE.Vector3());
  const s = fit.s ?? (fit.h ? fit.h / sz.y : fit.d ? fit.d / sz.z : fit.w / Math.max(sz.x, sz.z));
  geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); geo.scale(s, s, s);
  geo.computeBoundingBox(); geo.computeBoundingSphere();
  const mat = mesh.material.clone(); mat.envMapIntensity = 1.3;
  const out = { geo, mat, size: geo.boundingBox.getSize(new THREE.Vector3()) };
  _geoCache.set(ck, out); return out;
}
// many copies in one draw: list of [x, y, z, ry]
export function instanced(C, key, fit, list, ry0 = 0) {
  const M = modelGeo(key, fit, ry0); if (!M || !list.length) return null;
  const im = new THREE.InstancedMesh(M.geo, M.mat, list.length), Q = new THREE.Matrix4(), R = new THREE.Matrix4();
  list.forEach(([x, y, z, ry], i) => im.setMatrixAt(i, Q.makeTranslation(x, y, z).multiply(R.makeRotationY(ry || 0))));
  im.castShadow = im.receiveShadow = true; im.userData.noBatch = true; C.L.noBatch.push(im); C.scene.add(im);
  return im;
}
