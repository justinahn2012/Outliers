import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { retargetClip } from './retarget.js';

// All art is real: photoscanned CC0 props/textures/HDRI (Poly Haven), realistic rigged humans with
// motion-capture clips (Microsoft Rocketbox, MIT), heavy armour unit (Mixamo Vanguard), and Meshy-generated cast and
// set pieces (made on the owner's paid Meshy plan: privately owned, no attribution needed).
export const A = { gltf: {}, clips: {}, tex: {}, env: null, ready: false };

const MODELS = ['iris', 'counter', 'marksman', 'marksman2', 'lobber', 'auditor', 'civ_m', 'civ_f', 'trashcan', 'barrel_red', 'barrel_blue', 'crate', 'barrier', 'covered_car',
  'utility_box', 'trashbag', 'cardboard', 'hydrant', 'street_lamp', 'fire_barrel',
  // the Meshy-made cast and set pieces (rigged to a 3ds Max Biped; motion retargeted from the Rocketbox clips at load)
  'archivist', 'abacus', 'deputy', 'weil', 'orderly', 'diver', 'rook', 'moth', 'vat', 'lighthouse', 'printer', 'tug',
  'unc_m1', 'unc_m2', 'unc_f1', 'unc_f2', 'kid', 'dash', 'informant',
  // Meshy drones: the Lamplighter, the Clerk and the sky fliers fly every night; the Corrector and the LIVE camera only on theirs
  'lamplighter', 'clerk', 'skydrone', 'spinner', 'corrector', 'camera',
  // the Census foot soldiers (Meshy uniforms, one family); the Rocketbox bodies stay loaded as the clips' source and fallbacks
  'c_counter', 'c_marksman', 'c_lobber', 'c_warden',
  // each later night's own things to throw
  'p_ledgers', 'p_filecart', 'p_churn', 'p_luggage', 'p_barrier2', 'p_buoy', 'p_lobsterpot', 'p_gurney', 'p_medcart', 'p_serverrack', 'p_strongbox', 'p_ticker',
  // set pieces
  's_boxcar', 's_cabinet', 's_desk', 's_gaslamp', 's_tattoochair', 's_bench',
  // the city's people: three men and three women besides the two Rocketbox civilians (every night)
  'cm1', 'cm2', 'cm3', 'cf1', 'cf2', 'cf3',
  // Dash's refrigeration suit (the Auditor), playing the Mixamo clips through the retarget
  'auditor_m'];
// Meshy models are only parsed on the nights that use them (their textures are big; a phone shouldn't decode them all)
export const MESHY_MODELS = ['archivist', 'abacus', 'deputy', 'weil', 'orderly', 'diver', 'rook', 'moth', 'vat', 'lighthouse', 'printer', 'tug', 'unc_m1', 'unc_m2', 'unc_f1', 'unc_f2', 'kid', 'dash', 'informant', 'corrector', 'camera', 'p_ledgers', 'p_filecart', 'p_churn', 'p_luggage', 'p_barrier2', 'p_buoy', 'p_lobsterpot', 'p_gurney', 'p_medcart', 'p_serverrack', 'p_strongbox', 'p_ticker', 's_boxcar', 's_cabinet', 's_desk', 's_gaslamp', 's_tattoochair', 's_bench', 'auditor_m'];
// which Meshy packs a night fetches: pack8 Act 1 set, pack9 Act 2, pack10 Act 3, pack11 Moth's people (parlor, the Recount, the present)
const NIGHT_PACKS = { 0: ['pack11.js'], 1: ['pack8.js'], 2: ['pack8.js'], 3: ['pack8.js'], 4: ['pack9.js'], 5: ['pack9.js'], 6: ['pack9.js'], 7: ['pack10.js', 'pack11.js'], 8: ['pack10.js'], 9: ['pack10.js'], 10: ['pack11.js'] };
const NIGHT_MODELS = { 0: ['moth', 'unc_m1', 'unc_m2', 'unc_f1', 'unc_f2', 'kid', 'informant', 's_tattoochair', 's_bench'], 1: ['tug', 'informant', 'auditor_m'], 2: ['archivist', 'vat', 'rook', 'p_ledgers', 'p_filecart'], 3: ['printer', 'p_churn', 'p_luggage', 'p_filecart', 's_boxcar', 's_cabinet', 's_desk', 'auditor_m'], 4: ['corrector', 'p_barrier2'], 5: ['diver', 'p_buoy', 'p_lobsterpot', 's_gaslamp'], 6: ['orderly', 'lighthouse', 'p_gurney', 'p_medcart', 's_cabinet', 's_desk'],
  7: ['rook', 'unc_m1', 'unc_m2', 'unc_f1', 'unc_f2', 's_gaslamp'], 8: ['deputy', 'p_serverrack', 'p_filecart', 's_cabinet'], 9: ['weil', 'abacus', 'camera', 'p_strongbox', 'p_ticker', 'p_ledgers', 's_desk'], 10: ['moth', 'dash'] };
// Meshy characters: which Rocketbox body their clips are sampled from, and which clips they need
const MCLIPS = ['m_idle_angry_01', 'm_walk_cool_01', 'm_run_fast_01', 'm_walk_bruised', 'm_run_injured'], FCLIPS = ['f_idle_angry_01', 'f_walk_cool_01', 'f_run_fast_01', 'f_walk_bruised', 'f_run_injured'];
export const RETARGET = { archivist: { src: 'counter', clips: MCLIPS },
  c_counter: { src: 'counter', clips: MCLIPS }, c_lobber: { src: 'counter', clips: MCLIPS }, c_warden: { src: 'counter', clips: MCLIPS }, c_marksman: { src: 'civ_f', clips: FCLIPS }, orderly: { src: 'counter', clips: MCLIPS }, diver: { src: 'counter', clips: MCLIPS },
  deputy: { src: 'civ_f', clips: FCLIPS }, weil: { src: 'civ_f', clips: ['f_idle_neutral_01', ...FCLIPS.slice(1)] },
  rook: { src: 'counter', clips: ['m_idle_neutral_01', 'm_walk_cool_01'] }, moth: { src: 'counter', clips: ['m_idle_neutral_01', 'm_walk_cool_01', 'm_crouch_idle'] },
  unc_m1: { src: 'counter', clips: ['m_idle_neutral_01', 'm_crouch_idle', 'm_walk_cool_01'] }, unc_m2: { src: 'counter', clips: ['m_idle_neutral_01', 'm_crouch_idle', 'm_walk_cool_01'] },
  unc_f1: { src: 'civ_f', clips: ['f_idle_neutral_01', 'f_crouch_idle', 'f_walk_cool_01'] }, unc_f2: { src: 'civ_f', clips: ['f_idle_neutral_01', 'f_crouch_idle', 'f_walk_cool_01'] }, kid: { src: 'civ_f', clips: ['f_idle_neutral_01', 'f_crouch_idle'] },
  dash: { src: 'counter', clips: ['m_idle_neutral_01', 'm_crouch_idle'] },
  informant: { src: 'counter', clips: ['m_idle_neutral_01', 'm_walk_cool_01', 'm_run_fast_01', 'm_walk_bruised', 'm_run_injured', 'm_crouch_idle'] } };
const CIVM_RT = ['m_idle_neutral_01', 'm_walk_cool_01', 'm_run_fast_01', 'm_walk_bruised', 'm_run_injured', 'm_crouch_idle'];
const CIVF_RT = ['f_idle_neutral_01', 'f_walk_cool_01', 'f_run_fast_01', 'f_walk_bruised', 'f_run_injured', 'f_crouch_idle'];
for (const k of ['cm1', 'cm2', 'cm3']) RETARGET[k] = { src: 'counter', clips: CIVM_RT };
RETARGET.auditor_m = { src: 'auditor', clips: ['aud_idle', 'aud_walk', 'aud_run'] };
for (const k of ['cf1', 'cf2', 'cf3']) RETARGET[k] = { src: 'civ_f', clips: CIVF_RT };
// a civilian body: k picks from the pool (the two Rocketbox civilians plus the Meshy residents that are loaded)
const CIV_M = ['civ_m', 'cm1', 'cm2', 'cm3'], CIV_F = ['civ_f', 'cf1', 'cf2', 'cf3'];
export function civKey(fem, k) { const pool = (fem ? CIV_F : CIV_M).filter(x => A.gltf[x]); return pool[((k | 0) % pool.length + pool.length) % pool.length]; }
// the clip names for that body (the Meshy ones play retargeted copies)
export function civClips(key, clips) { if (key === 'civ_m' || key === 'civ_f') return clips; const o = {}; for (const [n, c] of Object.entries(clips)) o[n] = `${key}:${c}`; return o; }
export const isRocketCiv = (key) => key === 'civ_m' || key === 'civ_f';
export const MODEL_SEX = { rook: 'm', moth: 'm', dash: 'm', informant: 'm', kid: 'f', unc_m1: 'm', unc_m2: 'm', unc_f1: 'f', unc_f2: 'f' };
// clips for a Meshy body are made the first time that body is used (a night only pays for its own cast)
const _rtDst = {};
export function clipFor(ck) {
  if (A.clips[ck] || ck.indexOf(':') < 0) return A.clips[ck];
  const [key, clip] = ck.split(':'), r = RETARGET[key];
  if (!r || !A.gltf[key] || !A.gltf[r.src] || !A.clips[clip]) return null;
  const dst = _rtDst[key] || (_rtDst[key] = SkeletonUtils.clone(A.gltf[key].scene));
  return (A.clips[ck] = retargetClip(A.clips[clip], SkeletonUtils.clone(A.gltf[r.src].scene), dst, ck));
}
const ANIMS = ['f_idle_neutral_01', 'f_walk_cool_01', 'f_run_fast_01', 'm_idle_neutral_01', 'm_walk_cool_01', 'm_run_fast_01',
  'm_idle_angry_01', 'f_idle_angry_01', 'm_crouch_idle', 'f_crouch_idle', 'm_walk_bruised', 'm_run_injured', 'f_walk_bruised', 'f_run_injured'];
const TEXTURES = ['asphalt_02_d', 'asphalt_02_n', 'asphalt_02_arm', 'pavement_03_d', 'pavement_03_n', 'pavement_03_arm',
  'dark_brick_wall_d', 'dark_brick_wall_n', 'dark_brick_wall_arm', 'red_brick_d', 'red_brick_n', 'red_brick_arm', 'factory_brick_d', 'factory_brick_n', 'factory_brick_arm', 'plaster_wall_d', 'plaster_wall_n', 'plaster_wall_arm', 'concrete_wall_008_d', 'concrete_wall_008_n', 'concrete_wall_008_arm',
  ...['concrete_pavement', 'granite_tile', 'cobblestone_embedded_asphalt', 'concrete_floor_worn_001', 'gravel_floor_02', 'weathered_planks', 'tarred_gravel'].flatMap(k => [k + '_d', k + '_n', k + '_arm'])];   // one floor per zone (art panel)

// Asset bytes ship inside script "packs" (base64) so the game runs anywhere a plain page can —
// including hosts that won't serve .glb/.hdr. Falls back to fetching loose files.
const PACKS = ['pack1.js', 'pack2.js', 'pack3.js'];
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function b64ToBuf(b64) { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
async function getBuf(name) {
  const AP = window.__AP || {};
  if (AP[name]) { const b = b64ToBuf(AP[name]); AP[name] = null; return b; }
  const r = await fetch(name); if (!r.ok) throw new Error('missing ' + name); return r.arrayBuffer();
}

export async function loadAssets(onProgress, night) {
  const want = new Set(NIGHT_MODELS[night] || []), models = MODELS.filter(m => !MESHY_MODELS.includes(m) || want.has(m));
  const total = PACKS.length + models.length + ANIMS.length + TEXTURES.length + 1;
  let done = 0;
  const tick = () => { done++; onProgress && onProgress(done / total); };
  for (const p of PACKS) { try { await loadScript(p); } catch (e) { /* loose files fallback */ } tick(); }
  if (want.size) for (const pk of NIGHT_PACKS[night] || []) { try { await loadScript(pk); } catch (e) { /* loose files */ } }
  const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
  const tl = new THREE.TextureLoader();
  const parseGLB = async (name) => gl.parseAsync(await getBuf(name), '');
  const jobs = [];
  for (const m of models) jobs.push(parseGLB(`${m}.glb`).then(g => { A.gltf[m] = g; tick(); }));
  for (const a of ANIMS) jobs.push(parseGLB(`anim_${a}.glb`).then(g => { A.clips[a] = prepClip(g.animations[0], a); tick(); }));
  for (const t of TEXTURES) jobs.push(getBuf(`${t}.webp`).then(buf => {
    const url = URL.createObjectURL(new Blob([buf], { type: 'image/webp' }));
    return tl.loadAsync(url).then(tx => {
      URL.revokeObjectURL(url);
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
      if (t.endsWith('_d')) tx.colorSpace = THREE.SRGBColorSpace;
      A.tex[t] = tx; tick();
    });
  }));
  jobs.push(getBuf('env_night.hdr').then(buf => {
    const d = new HDRLoader().parse(buf);
    const tex = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type);
    tex.colorSpace = THREE.LinearSRGBColorSpace; tex.minFilter = tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false; tex.flipY = true; tex.needsUpdate = true;
    tex.mapping = THREE.EquirectangularReflectionMapping; A.env = tex; tick();
  }));
  await Promise.all(jobs);
  for (const c of A.gltf.auditor.animations) A.clips['aud_' + c.name.toLowerCase()] = c;
  A.ready = true;
}

// Motion-capture clips carry root travel; strip the horizontal drift so they play in place.
function prepClip(clip, name) {
  clip.name = name;
  for (const tr of clip.tracks) {
    if (!tr.name.endsWith('.position')) continue;
    const isRoot = /^Bip01\.position$/.test(tr.name) || /Bip01$/.test(tr.name.split('.')[0]);
    if (!isRoot) continue;
    const v = tr.values, n = v.length / 3;
    for (let c = 0; c < 3; c++) {
      let mn = Infinity, mx = -Infinity;
      for (let i = 0; i < n; i++) { mn = Math.min(mn, v[i * 3 + c]); mx = Math.max(mx, v[i * 3 + c]); }
      if (mx - mn > 0.22) { const v0 = v[c]; for (let i = 0; i < n; i++) v[i * 3 + c] = v0; }
    }
  }
  // drop the biped "Footsteps" helper
  clip.tracks = clip.tracks.filter(t => !/Footsteps/.test(t.name));
  return clip;
}

// Clone a skinned character and bind an animation mixer
export function makeCharacter(key, clipKeys) {
  const src = A.gltf[key];
  const obj = SkeletonUtils.clone(src.scene);
  const mats = [];
  obj.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
      o.material = o.material.clone(); mats.push(o.material);
      o.material.envMapIntensity = 1.1;
      if (o.material.roughness !== undefined) o.material.roughness *= 0.78; // rain-damp sheen
    }
  });
  const mixer = new THREE.AnimationMixer(obj);
  const actions = {};
  for (const [label, ck] of Object.entries(clipKeys)) {
    const clip = clipFor(ck);
    if (!clip) continue;
    const act = mixer.clipAction(clip); act.play(); act.setEffectiveWeight(label === 'idle' ? 1 : 0);
    actions[label] = act;
  }
  const bones = {};
  obj.traverse(o => { if (o.isBone || o.type === 'Bone' || /Bip01|mixamorig/.test(o.name)) bones[o.name] = o; });
  return { obj, mixer, actions, bones, mats };
}

// A fresnel rim in emissive: readable silhouettes from the top-down camera (violet on Null, amber on the Census)
export function addRim(mat, color, k = 0.6, pw = 2.4) {
  // uDis*: the deletion runs in world space, head first, in 11 cm cells that stick to the body (characters.md Fix 9)
  const u = { uRimCol: { value: new THREE.Color(color) }, uRimK: { value: k }, uRimP: { value: pw }, uDis: { value: 0 }, uDisCol: { value: new THREE.Color(2.6, 1.25, 0.32) },
    uDisO: { value: new THREE.Vector3() }, uDisA: { value: new THREE.Vector3() }, uDisD: { value: new THREE.Vector3(0, -1, 0) }, uDisL: { value: 1.9 } };
  mat.userData.rim = u;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vDisW;')
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\nvDisW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimCol; uniform float uRimK; uniform float uRimP; uniform float uDis; uniform vec3 uDisCol; uniform vec3 uDisO; uniform vec3 uDisA; uniform vec3 uDisD; uniform float uDisL; varying vec3 vDisW;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float fr = 1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0); totalEmissiveRadiance += uRimCol * smoothstep(uRimP, 1.0, fr) * uRimK; }\nif (uDis > 0.0) { vec3 cell = floor((vDisW - uDisO) / 0.11); float dn = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453); float th = clamp(dot(vDisW - uDisA, uDisD) / uDisL, 0.0, 1.0) * 0.65 + dn * 0.35; if (th < uDis) discard; if (th < uDis + 0.08) totalEmissiveRadiance += uDisCol * 1.4; }');
  };
  mat.customProgramCacheKey = () => 'rim2';
  mat.needsUpdate = true;
}

let _blob = null;
export function blobShadow(size) {
  if (!_blob) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(0.5, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); _blob = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: _blob, transparent: true, depthWrite: false, opacity: 0.8 }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 3; return m;
}

export function findBone(bones, ...names) {
  for (const n of names) {
    const k = Object.keys(bones).find(b => b === n || b.replace(/[_\s:]/g, '') === n.replace(/[_\s:]/g, ''));
    if (k) return bones[k];
  }
  return null;
}
