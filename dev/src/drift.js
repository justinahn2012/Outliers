// Memory drift (docs/STORY.md §8 "Drift"). Every chapter is a memory REM rebuilds from what she still holds. Whatever she
// hasn't looked at lately is rebuilt from less of her, and comes back slightly wrong: shops trade places, names, colours
// and logos slip, windows change rooms, ads change, a tree goes missing, and the map's labels wander.
//
// Rules (so it stays subtle, fair and on-story):
//  - Nothing changes on screen. The only exception is one thing under an eviction's glitch, or a crowd render seam.
//  - What she's near stays warm (Rule 3 is least-recently-used): nothing within WARM m of her drifts.
//  - Only things she has already seen this run drift, so there's always something to notice.
//  - Analog things (ink, paper fragments, the chalk moth, the TIDELINES sign), the Census's amber (she watches it all
//    night) and anything that matters to play never register here, so they never drift.
//  - It grows: a little on the first run, more with every eviction and every replay (marks past 41).
import * as THREE from 'three';

const WARM = 7, COLD = 4.0, COOL = 12, NEAR = 70;
const WEIGHT = { shop: 3, blade: 2, billboard: 2, screen: 1.5, tree: 1, window: 1.5 };

export function makeDrift() {
  const D = { items: [], labels: [], t: 0, acc: 0, burst: 0, scanT: 0, level: 0, evicted: 0, changes: 0, log: [] };
  let seed = 1; const rng = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const fr = new THREE.Frustum(), PM = new THREE.Matrix4(), SPH = new THREE.Sphere(), V = new THREE.Vector3();

  D.add = (list) => { for (const it of list || []) { it.seen = -1e9; it.warm = -1e9; it.ever = false; it.vis = false; it.n = 0; D.items.push(it); } };
  // map labels: { r (a NAV rect), alts: [names] }; they drift for places at least two areas behind her
  D.addLabel = (r, alts) => { r.shown = null; D.labels.push({ r, alts }); };

  const change = (it, why) => { if (!it.drift(rng)) return false; it.n++; D.changes++; D.log.push([+D.t.toFixed(1), it.what, why]); if (D.log.length > 40) D.log.shift(); return true; };

  // a run starts. The more marks on her arm, the more of the city starts out already rebuilt.
  D.begin = (runs, marks) => {
    seed = 7781 + (runs | 0) * 131; D.level = Math.max(0, (marks | 0) - 41); D.evicted = 0; D.acc = 0; D.burst = 0;
    for (const it of D.items) { it.seen = it.warm = -1e9; it.ever = false; it.vis = false; }
    for (const L of D.labels) L.r.shown = null;
    const p0 = Math.min(0.45, 0.07 * D.level);
    if (p0 > 0) for (const it of D.items) if (rng() < p0) change(it, 'start');
  };
  // a corrupt recall rewinds: retries drift in small details (STORY §8)
  D.retry = () => { D.burst += 2; };

  const scan = (camera, hp) => {
    camera.updateMatrixWorld(); PM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); fr.setFromProjectionMatrix(PM);
    for (const it of D.items) {
      const d = Math.hypot(it.x - hp.x, it.z - hp.z); it.d = d;
      if (d < WARM) it.warm = D.t;
      if (d < 60) { SPH.center.set(it.x, it.y, it.z); SPH.radius = it.r; it.vis = fr.intersectsSphere(SPH); if (it.vis) { it.seen = D.t; it.ever = true; } }
      else it.vis = false;
    }
  };
  // pick a kind first (by weight, among kinds with a candidate), then one of that kind: 500 windows mustn't drown 30 shops
  const pick = (test) => {
    const by = {}; for (const it of D.items) if (test(it)) (by[it.what] = by[it.what] || []).push(it);
    const kinds = Object.keys(by); if (!kinds.length) return null;
    let tot = 0; for (const k of kinds) tot += WEIGHT[k] || 1;
    let r = rng() * tot; for (const k of kinds) { r -= WEIGHT[k] || 1; if (r <= 0) return by[k][Math.floor(rng() * by[k].length)]; }
    const L = by[kinds[kinds.length - 1]]; return L[Math.floor(rng() * L.length)];
  };
  const cold = (it) => it.ever && !it.vis && D.t - it.seen > COLD && D.t - it.warm > COOL && it.d < NEAR;

  D.rate = () => Math.min(6, 0.8 + 0.35 * D.level + 0.7 * D.evicted) / 60;   // changes per second
  D.update = (dt, camera, hp, active) => {
    D.t += dt; D.scanT -= dt;
    if (D.scanT <= 0) { D.scanT = 0.25; scan(camera, hp); }
    if (!active) return;
    D.acc = Math.min(2, D.acc + dt * D.rate());
    for (let k = 0; k < 4 && (D.acc >= 1 || D.burst > 0); k++) {
      const it = pick(cold); if (!it) break;
      change(it, D.burst > 0 ? 'burst' : 'drift'); if (D.burst > 0) D.burst--; else D.acc -= 1;
    }
  };
  // an eviction: a burst of cold changes, and one thing in plain sight changes under the glitch. Returns it.
  D.evict = () => {
    D.evicted++; D.burst += 4;
    const it = pick((q) => q.vis && q.d > 8 && q.what !== 'window');
    return it && change(it, 'seam') ? it : null;
  };
  // a crowd render seam can hide one change too, once she's started losing things
  D.seam = () => {
    if (D.level + D.evicted < 1 || rng() > 0.35) return null;
    const it = pick((q) => q.vis && q.d > 10); return it && change(it, 'seam') ? it : null;
  };
  // walking into a new area: places two or more behind her may relabel themselves on the map, or trade names
  D.zoneChanged = (zone) => {
    const back = D.labels.filter(L => L.r.zi <= zone - 2); if (!back.length) return;
    const p = Math.min(0.6, 0.12 + 0.06 * D.level + 0.1 * D.evicted);
    for (const L of back) if (rng() < p) L.r.shown = rng() < 0.25 ? null : L.alts[Math.floor(rng() * L.alts.length)];
    if (back.length > 1 && rng() < Math.min(0.35, 0.04 + 0.03 * D.level + 0.05 * D.evicted)) {
      const a = back[Math.floor(rng() * back.length)], b = back[Math.floor(rng() * back.length)];
      if (a !== b) { const na = a.r.shown || a.r.name; a.r.shown = b.r.shown || b.r.name; b.r.shown = na; D.log.push([+D.t.toFixed(1), 'map-swap', a.r.name + '<>' + b.r.name]); }
    }
  };
  D.stats = () => {
    const by = {}; for (const it of D.items) by[it.what] = (by[it.what] || 0) + 1;
    return { items: D.items.length, by, level: D.level, evicted: D.evicted, changes: D.changes, rate: +(D.rate() * 60).toFixed(2), log: D.log.slice(-10) };
  };
  D.force = (n = 1) => { let k = 0; for (let i = 0; i < n * 4 && k < n; i++) { const it = pick(() => true); if (it && change(it, 'force')) k++; } return k; };
  return D;
}
