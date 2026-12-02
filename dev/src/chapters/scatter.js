// Street clutter for the generated nights. Chapter 1's streets carry about one liftable thing every 23 m^2 (bins on the
// kerbs, bags, crates, drums); a telekinesis game lives on that. This tops every generated zone up to a similar density
// along its edges and in its corners, keeping clear of the story spots, spawn columns, gates and the start.
const KERB = [['trash', 'bag'], ['trashR', 'bag', 'bag'], ['trash', 'box'], ['trash'], ['trashR', 'box', 'bag']];
const YARD = [['crate', 'crate'], ['barrel', 'barrel', 'barrel'], ['drum', 'drum'], ['crate', 'box'], ['trash', 'bag'], ['barrel', 'drum'], ['box', 'box', 'bag']];
const HALL = [['crate', 'crate', 'box'], ['box', 'box'], ['barrel', 'barrel'], ['drum'], ['crate'], ['box', 'bag']];
const BASIN = [['crate', 'barrel'], ['barrel', 'barrel'], ['box', 'box'], ['crate'], ['drum']];

function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }

// each later night mixes in its own things to throw (Meshy props; they load only on that night)
const THEME = {
  2: [['ledgers', 'ledgers'], ['filecart'], ['ledgers', 'box'], ['filecart', 'ledgers']],
  3: [['churn', 'churn'], ['luggage'], ['churn', 'crate'], ['filecart']],
  4: [['barrier2'], ['barrier2', 'trash'], ['barrier2']],
  5: [['buoy'], ['lobsterpot', 'lobsterpot'], ['buoy', 'lobsterpot'], ['lobsterpot', 'crate']],
  6: [['gurney'], ['medcart'], ['gurney', 'medcart'], ['medcart', 'box']],
  8: [['serverrack'], ['filecart', 'box'], ['serverrack', 'serverrack'], ['filecart']],
  9: [['strongbox'], ['ticker'], ['strongbox', 'ledgers'], ['ticker', 'strongbox']],
};
export function scatterProps(W, CH) {
  if (W.empty) return;
  const gates = W.gates || [];
  W.zones.forEach((Z, zi) => {
    if (Z.kind === 'room' || Z.noScatter) return;
    const R = rng((W.seed || 1) * 131 + zi * 977 + 7);
    const zc = (CH.zones && CH.zones[zi]) || {};
    const keep = [];
    for (const k of Z.keepClear || []) keep.push([k[0], k[1], k[2] + 0.6]);
    if (Z.start) keep.push([Z.start[0], Z.start[1], 3]);
    for (const s of zc.spawns || []) keep.push([s[0], s[1], 1.8]);
    for (const f of zc.frags || []) keep.push([f[0], f[1], 1.4]);
    for (const p of zc.relayAt || []) keep.push([p[0], p[1], 3.2]);
    for (const p of zc.cageAt || []) keep.push([p[0], p[1], 3]);
    for (const S of zc.steps || []) {
      for (const sp of S.spots || []) keep.push([sp[0], sp[1], 2.6]);
      if (S.at) keep.push([S.at[0], S.at[1], (S.r || 4) + 1.5]);
      if (S.to) keep.push([S.to[0], S.to[1], 3]);
      if (S.from && S.path) { keep.push([S.from[0], S.from[1], 2]); for (const p of S.path) keep.push([p[0], p[1], 1.6]); }
      if (S.party) for (const p of S.party) keep.push([p[0], p[1], 1.4]);
      if (S.witnesses) for (const p of S.witnesses) keep.push([p[0], p[1], 1.6]);
    }
    const have = (Z.props || []).map(p => [p[1], p[2]]);
    const free = (x, z, r = 1.1) => {
      for (const [kx, kz, kr] of keep) if (Math.hypot(x - kx, z - kz) < kr) return false;
      for (const [hx, hz] of have) if (Math.hypot(x - hx, z - hz) < r) return false;
      for (const g of gates) {
        if (g.alongZ) { if (Math.abs(x - g.at) < 2.6 && z > g.x0 - 1.5 && z < g.x1 + 1.5) return false; }
        else if (Math.abs(z - g.at) < 2.6 && x > g.x0 - 1.5 && x < g.x1 + 1.5) return false;
      }
      // never inside another zone's rect (connectors abut)
      for (let k = 0; k < W.zones.length; k++) if (k !== zi) for (const q of W.zones[k].rects) if (x > q[0] - 0.8 && x < q[1] + 0.8 && z > q[2] - 0.8 && z < q[3] + 0.8) return false;
      return true;
    };
    const out = [];
    const put = (set, x, z) => {
      const a = R() * Math.PI * 2;
      set.forEach((t, k) => {
        const px = x + (k ? Math.cos(a + k * 2.1) * (0.6 + R() * 0.35) : 0), pz = z + (k ? Math.sin(a + k * 2.1) * (0.6 + R() * 0.35) : 0);
        if (!free(px, pz, k ? 0.5 : 1.1)) return;
        out.push([t, +px.toFixed(2), +pz.toFixed(2), +(R() * 6.28).toFixed(2)]); have.push([px, pz]);
      });
    };
    const main = Z.rects[Z.rects.length - 1];
    const [x0, x1, z0, z1] = main, area = (x1 - x0) * (z1 - z0);
    const target = Math.min(44, Math.round(area / 24)) - (Z.props || []).length;
    if (target <= 0) return;
    const kind = Z.kind, sets = kind === 'hall' ? HALL : kind === 'basin' ? BASIN : (kind === 'street' || kind === 'lane') ? KERB : YARD;
    const inset = kind === 'hall' ? 1.3 : kind === 'street' || kind === 'lane' ? 1.25 : 1.6;
    // walk the edges (skip open water edges for the kerb sets: bins don't stand on a quay lip)
    const opt = main[4] || {}, edges = [];
    const longZ = (z1 - z0) >= (x1 - x0);
    if (!opt.noW && !opt.openW) edges.push(['W', x0 + inset, z0 + 2, x0 + inset, z1 - 2]);
    if (!opt.noE && !opt.openE) edges.push(['E', x1 - inset, z0 + 2, x1 - inset, z1 - 2]);
    if (!(kind === 'street' && longZ) && !opt.noN && !opt.openN) edges.push(['N', x0 + 2, z0 + inset, x1 - 2, z0 + inset]);
    if (!(kind === 'street' && longZ) && !opt.noS && !opt.openS) edges.push(['S', x0 + 2, z1 - inset, x1 - 2, z1 - inset]);
    let placed = 0, guard = 0;
    while (placed < target && guard++ < 400) {
      const e = edges[Math.floor(R() * edges.length)]; if (!e) break;
      const t = R(), x = e[1] + (e[3] - e[1]) * t, z = e[2] + (e[4] - e[2]) * t;
      const before = out.length;
      const TH = THEME[CH && CH.num];
      put(TH && R() < 0.42 ? TH[Math.floor(R() * TH.length)] : sets[Math.floor(R() * sets.length)], x, z);
      placed += out.length - before;
      // open yards and plazas get a few loose things off the walls too
      if ((kind === 'plaza' || kind === 'yard' || kind === 'pier' || kind === 'island') && R() < 0.25) {
        const ix = x0 + 4 + R() * (x1 - x0 - 8), iz = z0 + 4 + R() * (z1 - z0 - 8), b2 = out.length;
        put(R() < 0.5 ? ['barrier'] : ['crate'], ix, iz); placed += out.length - b2;
      }
    }
    Z.props = [...(Z.props || []), ...out];
  });
}
