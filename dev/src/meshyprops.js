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
