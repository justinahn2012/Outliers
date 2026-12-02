import * as THREE from 'three';

// Retarget a Bip01 (Rocketbox) motion-capture clip onto another biped whose bones carry the same Bip01 names but a
// different rest pose and bone axes (the Meshy-made cast: rigged to a 3ds Max Biped, A-pose). Each bone keeps the
// source's world-space motion relative to its rest; the target rest is first swung so every bone points the way the
// source's does at rest (A-pose arms -> source arms), so poses match. Pelvis height scales with leg length.
const BONES = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'L_Clavicle', 'L_UpperArm', 'L_Forearm', 'L_Hand', 'R_Clavicle', 'R_UpperArm', 'R_Forearm', 'R_Hand',
  'L_Thigh', 'L_Calf', 'L_Foot', 'L_Toe0', 'R_Thigh', 'R_Calf', 'R_Foot', 'R_Toe0'];
const CHILD = { Pelvis: 'Spine', Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head',
  L_Clavicle: 'L_UpperArm', L_UpperArm: 'L_Forearm', L_Forearm: 'L_Hand', R_Clavicle: 'R_UpperArm', R_UpperArm: 'R_Forearm', R_Forearm: 'R_Hand',
  L_Thigh: 'L_Calf', L_Calf: 'L_Foot', L_Foot: 'L_Toe0', R_Thigh: 'R_Calf', R_Calf: 'R_Foot', R_Foot: 'R_Toe0' };
const INHERIT = { Head: 'Neck', L_Hand: 'L_Forearm', R_Hand: 'R_Forearm', L_Toe0: 'L_Foot', R_Toe0: 'R_Foot' };

// Mixamo names (the Auditor's clips) map onto the same biped slots
const MIXAMO = { Hips: 'Pelvis', Spine: 'Spine', Spine1: 'Spine1', Spine2: 'Spine2', Neck: 'Neck', Head: 'Head',
  LeftShoulder: 'L_Clavicle', LeftArm: 'L_UpperArm', LeftForeArm: 'L_Forearm', LeftHand: 'L_Hand', RightShoulder: 'R_Clavicle', RightArm: 'R_UpperArm', RightForeArm: 'R_Forearm', RightHand: 'R_Hand',
  LeftUpLeg: 'L_Thigh', LeftLeg: 'L_Calf', LeftFoot: 'L_Foot', LeftToeBase: 'L_Toe0', RightUpLeg: 'R_Thigh', RightLeg: 'R_Calf', RightFoot: 'R_Foot', RightToeBase: 'R_Toe0' };
function boneMap(root) {
  const m = {};
  root.traverse(o => {
    const n = o.name.replace(/[\s:]/g, '_'); let k = null;
    if (/^Bip0+1_/.test(n)) k = n.replace(/^Bip0+1_/, ''); else if (/^mixamorig_?/.test(n)) k = MIXAMO[n.replace(/^mixamorig_?/, '')];
    if (k && BONES.includes(k) && !m[k]) m[k] = o;
  });
  return m;
}
const wq = (o) => o.getWorldQuaternion(new THREE.Quaternion());
const wp = (o) => o.getWorldPosition(new THREE.Vector3());

// src/dst: scene roots (cloned, unparented, identity transform). Returns a new AnimationClip for dst.
export function retargetClip(clip, src, dst, name, fps = 30) {
  const S = boneMap(src), D = boneMap(dst);
  const names = BONES.filter(b => S[b] && D[b]);
  src.updateMatrixWorld(true); dst.updateMatrixWorld(true);
  const Qs0 = {}, Qt0 = {}, C = {};
  for (const b of names) { Qs0[b] = wq(S[b]); Qt0[b] = wq(D[b]); }
  for (const b of names) {
    const c = CHILD[b];
    if (c && S[c] && D[c]) {
      const ds = wp(S[c]).sub(wp(S[b])).normalize(), dt = wp(D[c]).sub(wp(D[b])).normalize();
      C[b] = new THREE.Quaternion().setFromUnitVectors(dt, ds);
    }
  }
  for (const b of names) if (!C[b]) C[b] = (INHERIT[b] && C[INHERIT[b]]) ? C[INHERIT[b]].clone() : new THREE.Quaternion();
  const Qt0a = {}; for (const b of names) Qt0a[b] = C[b].clone().multiply(Qt0[b]);
  const inv0 = {}; for (const b of names) inv0[b] = Qs0[b].clone().invert();
  // the dst pelvis's parent (static) and leg-length ratio for root height
  const pPar = D.Pelvis.parent; pPar.updateMatrixWorld(true);
  const parQ = wq(pPar), parInv = pPar.matrixWorld.clone().invert();
  const legS = wp(S.Pelvis).y, legT = wp(D.Pelvis).y, k = legT / Math.max(0.01, legS);
  const parentKey = {}; for (const b of names) { let p = D[b].parent; let key = null; while (p) { const n = names.find(x => D[x] === p); if (n) { key = n; break; } p = p.parent; } parentKey[b] = key; }
  // sample the source
  const have = new Set(); src.traverse(o => have.add(o.name));
  const used = new THREE.AnimationClip(clip.name, clip.duration, clip.tracks.filter(t => have.has(t.name.slice(0, t.name.lastIndexOf('.')))));
  const mixer = new THREE.AnimationMixer(src); const act = mixer.clipAction(used); act.play();
  const n = Math.max(2, Math.round(clip.duration * fps) + 1), times = new Float32Array(n);
  const vals = {}; for (const b of names) vals[b] = new Float32Array(n * 4);
  const pos = new Float32Array(n * 3);
  const Qt = {}, tmp = new THREE.Quaternion(), L = new THREE.Quaternion(), P = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const t = Math.min(clip.duration, i / fps); times[i] = t;
    act.time = t; mixer.update(0); src.updateMatrixWorld(true);
    for (const b of names) Qt[b] = wq(S[b]).multiply(inv0[b]).multiply(Qt0a[b]);
    for (const b of names) {
      const pk = parentKey[b];
      const PQ = pk ? Qt[pk] : parQ;
      L.copy(PQ).invert().multiply(Qt[b]);
      // keep quaternion sign continuous for clean interpolation
      if (i > 0) { const v = vals[b]; tmp.set(v[(i - 1) * 4], v[(i - 1) * 4 + 1], v[(i - 1) * 4 + 2], v[(i - 1) * 4 + 3]); if (tmp.dot(L) < 0) L.set(-L.x, -L.y, -L.z, -L.w); }
      L.toArray(vals[b], i * 4);
    }
    P.copy(wp(S.Pelvis)).multiplyScalar(k).applyMatrix4(parInv); P.toArray(pos, i * 3);
  }
  act.stop(); mixer.uncacheRoot(src);
  // in place: a clip whose pelvis travels across the floor keeps its first x/z (the game moves the body)
  for (const c of [0, 2]) { let mn = Infinity, mx = -Infinity; for (let i = 0; i < n; i++) { mn = Math.min(mn, pos[i * 3 + c]); mx = Math.max(mx, pos[i * 3 + c]); } if (mx - mn > 0.22) for (let i = 1; i < n; i++) pos[i * 3 + c] = pos[c]; }
  // restore the source pose for the next clip
  const tracks = names.map(b => new THREE.QuaternionKeyframeTrack(`${D[b].name}.quaternion`, times, vals[b]));
  tracks.push(new THREE.VectorKeyframeTrack(`${D.Pelvis.name}.position`, times, pos));
  return new THREE.AnimationClip(name || clip.name, clip.duration, tracks);
}
