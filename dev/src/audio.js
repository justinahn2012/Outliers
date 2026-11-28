// Sample-based audio. Real recordings (all CC0, see docs/audio/CREDITS.md) ship base64 in pack4.js,
// are decoded once, then played with random variants and pitch, placed around Null (distance + pan),
// through a street reverb, under two ambience beds (rain, city) that Root Access slows and muffles.
// Each slot can hold up to three candidate sets (A/B/C); the pause menu's SOUND TEST lets the player
// audition and pick them (saved to localStorage 'outliers.sfx').
import { SFX } from './sfx_manifest.js';
import { MUSIC } from './music_manifest.js';

let ctx = null, master = null, sfxBus = null, powBus = null, uiBus = null, ambBus = null;
let ambLP = null, sfxLP = null, rvIn = null, rvOut = null;
let loadState = 0;               // 0 idle, 1 loading, 2 ready, -1 failed
const BUF = new Map();           // file name -> { b: AudioBuffer, off: seconds of encoder delay to skip }
const PICK = (() => { try { return JSON.parse(localStorage.getItem('outliers.sfx') || '{}'); } catch (e) { return {}; } })();
const L = { x: 0, z: 0 };        // listener (Null)
const lastT = {}, lastI = {}, voices = {};
let allVoices = [];
let freezeK = 0, muted = false, duckUntil = 0;
const MASTER = 0.9;

// per-slot mix: g gain, pj pitch jitter, max voices, gap min seconds between starts, rv reverb send,
// bus ('sfx' world, 'pow' her powers, 'ui' interface), d distance scale (bigger = carries further)
const MIX = {
  hit:      { g: 0.75, pj: 0.08, max: 4, gap: 0.035, rv: 0.10 },
  hitMetal: { g: 0.62, pj: 0.07, max: 4, gap: 0.035, rv: 0.14 },
  thud:     { g: 0.70, pj: 0.06, max: 2, gap: 0.08, rv: 0.10 },
  tap:      { g: 0.35, pj: 0.12, max: 3, gap: 0.05, rv: 0.06 },
  boom:     { g: 1.00, pj: 0.06, max: 3, gap: 0.06, rv: 0.30, d: 2.2 },
  debris:   { g: 0.45, pj: 0.08, max: 2, gap: 0.1, rv: 0.12 },
  glass:    { g: 0.55, pj: 0.07, max: 4, gap: 0.03, rv: 0.16 },
  glassBig: { g: 0.70, pj: 0.06, max: 3, gap: 0.05, rv: 0.18 },
  crack:    { g: 0.35, pj: 0.10, max: 3, gap: 0.04, rv: 0.08 },
  splash:   { g: 0.70, pj: 0.08, max: 3, gap: 0.06, rv: 0.10 },
  slam:     { g: 0.95, pj: 0.05, max: 2, gap: 0.1, rv: 0.22, d: 1.6 },
  bodyfall: { g: 0.55, pj: 0.08, max: 3, gap: 0.06, rv: 0.08 },
  countout: { g: 0.32, pj: 0.06, max: 3, gap: 0.08, rv: 0.12 },
  hurt:     { g: 0.80, pj: 0.08, max: 2, gap: 0.08, rv: 0.04, bus: 'pow' },
  block:    { g: 0.55, pj: 0.08, max: 3, gap: 0.05, rv: 0.12 },
  windup:   { g: 0.42, pj: 0.06, max: 3, gap: 0.12, rv: 0.06 },
  shot:     { g: 0.42, pj: 0.10, max: 4, gap: 0.05, rv: 0.16, d: 1.5 },
  shotHero: { g: 0.55, pj: 0.06, max: 3, gap: 0.05, rv: 0.14, bus: 'pow' },
  spawn:    { g: 0.50, pj: 0.06, max: 3, gap: 0.12, rv: 0.20, d: 1.4 },
  stamp:    { g: 0.55, pj: 0.07, max: 2, gap: 0.08, rv: 0.10 },
  beep:     { g: 0.28, pj: 0.0, max: 2, gap: 0.05, rv: 0.06 },
  radio:    { g: 0.40, pj: 0.04, max: 1, gap: 0.25, rv: 0.0, bus: 'ui' },
  catch:    { g: 0.50, pj: 0.06, max: 3, gap: 0.06, rv: 0.10, bus: 'pow' },
  write:    { g: 0.55, pj: 0.05, max: 2, gap: 0.1, rv: 0.12, bus: 'pow' },
  tear:     { g: 0.85, pj: 0.05, max: 2, gap: 0.1, rv: 0.20, bus: 'pow' },
  lift:     { g: 0.45, pj: 0.05, max: 3, gap: 0.06, rv: 0.08, bus: 'pow' },
  throw:    { g: 0.55, pj: 0.07, max: 3, gap: 0.05, rv: 0.06, bus: 'pow' },
  charge:   { g: 0.55, pj: 0.03, max: 1, gap: 0.1, rv: 0.10, bus: 'pow' },
  surge:    { g: 1.00, pj: 0.04, max: 2, gap: 0.1, rv: 0.28, bus: 'pow' },
  glitch:   { g: 0.40, pj: 0.08, max: 2, gap: 0.08, rv: 0.06, bus: 'pow' },
  freeze:   { g: 0.80, pj: 0.0, max: 1, gap: 0.3, rv: 0.25, bus: 'pow' },
  tag:      { g: 0.32, pj: 0.0, max: 4, gap: 0.03, rv: 0.10, bus: 'pow' },
  hang:     { g: 0.55, pj: 0.0, max: 1, gap: 0.3, rv: 0.20, bus: 'pow' },
  release:  { g: 1.00, pj: 0.03, max: 1, gap: 0.3, rv: 0.35, bus: 'pow' },
  gate:     { g: 0.60, pj: 0.04, max: 2, gap: 0.2, rv: 0.20 },
  rem:      { g: 0.30, pj: 0.02, max: 1, gap: 0.15, rv: 0.08, bus: 'ui' },
  levelup:  { g: 0.45, pj: 0.0, max: 1, gap: 0.3, rv: 0.20, bus: 'ui' },
  win:      { g: 0.55, pj: 0.0, max: 1, gap: 0.5, rv: 0.25, bus: 'ui' },
  ink:      { g: 0.40, pj: 0.04, max: 1, gap: 0.2, rv: 0.04, bus: 'ui' },
  ui:       { g: 0.35, pj: 0.03, max: 2, gap: 0.04, rv: 0.0, bus: 'ui' },
  evict:    { g: 0.60, pj: 0.0, max: 1, gap: 0.5, rv: 0.20, bus: 'pow' },
};
// what each slot is, for the sound test board
export const SFX_INFO = {
  hit: 'prop / body hits (wood, concrete)', hitMetal: 'metal prop hits', thud: 'heavy-hit low end', tap: 'light knocks, tossed bits',
  boom: 'explosions', debris: 'explosion debris tail', glass: 'window pane breaks', glassBig: 'big pane breaks', crack: 'glass cracks (bolts)',
  splash: 'prop into the water', slam: 'Warden shield slam / charge stun', bodyfall: 'officer goes down', countout: '"counted out" dissolve',
  hurt: 'Null takes a hit', block: 'shield blocks a bolt', windup: 'enemy attack tell', shot: 'Census bolt fired', shotHero: 'Null sends a bolt back',
  spawn: 'officer provisioned (light column)', stamp: 'Clerk stamps a prop / seal', beep: 'lobber charge fuse', radio: 'dispatch / SIGHTED',
  catch: 'Null catches a bolt', write: 'Rewrite on a cordon gate', tear: 'Rewrite tears a wall / raises cover', lift: 'grab (scan up)', throw: 'throw / flick',
  charge: 'Surge charge', surge: 'Surge burst', glitch: 'glitch layer', freeze: 'Root Access: time stops', tag: 'Root Access: tag tick',
  hang: 'Root Access: everything hangs', release: 'Root Access: flung at once', gate: 'gate opens', rem: 'REM line blip', levelup: 'level up / fragment',
  win: 'chapter cleared', ink: 'tattoo ink (the arm)', ui: 'buttons', evict: 'memory evicted (overheat)',
};

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); unlock(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { try { ctx = new AC(); } catch (e2) { ctx = null; return; } }
  master = ctx.createGain(); master.gain.value = muted ? 0 : MASTER;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -10; comp.knee.value = 8; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.25;
  master.connect(comp); comp.connect(ctx.destination);
  // world sounds pass a lowpass that closes while time is frozen; her powers and the UI do not
  sfxLP = ctx.createBiquadFilter(); sfxLP.type = 'lowpass'; sfxLP.frequency.value = 20000; sfxLP.Q.value = 0.5;
  sfxBus = ctx.createGain(); sfxBus.connect(sfxLP); sfxLP.connect(master);
  powBus = ctx.createGain(); powBus.connect(master);
  uiBus = ctx.createGain(); uiBus.connect(master);
  ambLP = ctx.createBiquadFilter(); ambLP.type = 'lowpass'; ambLP.frequency.value = 18000; ambLP.Q.value = 0.4;
  ambBus = ctx.createGain(); ambBus.gain.value = 1; ambBus.connect(ambLP); ambLP.connect(master);
  musLP = ctx.createBiquadFilter(); musLP.type = 'lowpass'; musLP.frequency.value = 20000; musLP.Q.value = 0.6;
  musBus = ctx.createGain(); musBus.gain.value = musOn ? MUS_GAIN : 0; musBus.connect(musLP); musLP.connect(master);
  // a wet street: short dark stereo reverb on a send
  try {
    const cv = ctx.createConvolver(); cv.buffer = makeIR(1.7, 2.6); rvIn = ctx.createGain(); rvOut = ctx.createGain(); rvOut.gain.value = 0.55;
    rvIn.connect(cv); cv.connect(rvOut); rvOut.connect(master);
  } catch (e) { rvIn = null; }
  unlock();
  loadSfx();
}
// iOS: start one silent buffer inside the gesture so the context really runs
function unlock() {
  if (!ctx) return;
  try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch (e) { /* fine */ }
}
function makeIR(sec, decay) {
  const sr = ctx.sampleRate, n = Math.floor(sr * sec), b = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c); let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n, k = 0.55 - 0.45 * t;               // darker as it decays
      lp += k * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * Math.pow(1 - t, decay) * (i < sr * 0.012 ? i / (sr * 0.012) : 1);
    }
  }
  return b;
}

function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function b64ToBuf(b64) { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
function decode(ab) { return new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(rej); }); }
// mp3 decoders may leave the encoder's priming silence in front: find where the sound starts
function startOffset(b) {
  const d = b.getChannelData(0), lim = Math.min(d.length, Math.floor(b.sampleRate * 0.08));
  for (let i = 0; i < lim; i++) if (Math.abs(d[i]) > 0.004) return Math.max(0, i - Math.floor(b.sampleRate * 0.0015)) / b.sampleRate;
  return 0;
}
async function loadSfx() {
  if (loadState) return; loadState = 1;
  try { if (!window.__AP || !Object.keys(window.__AP).some(k => k.startsWith('sfx/'))) await loadScript('pack4.js'); } catch (e) { /* loose files */ }
  const AP = window.__AP || {};
  const names = Object.keys(SFX.files);
  // ambience and the slots heard first decode first
  names.sort((a, b) => (SFX.files[b].p || 0) - (SFX.files[a].p || 0));
  let ok = 0, next = 0;
  const one = async (n) => {
    try {
      const key = 'sfx/' + n + '.mp3';
      let ab;
      if (AP[key]) { ab = b64ToBuf(AP[key]); AP[key] = null; } else { const r = await fetch(key); if (!r.ok) throw 0; ab = await r.arrayBuffer(); }
      const b = await decode(ab);
      BUF.set(n, { b, off: startOffset(b) }); ok++;
      if (SFX.loops[n] !== undefined) startLoop(n);
    } catch (e) { /* skip this one */ }
  };
  // a few decodes in flight at once (decoding runs off the main thread)
  const worker = async () => { while (next < names.length) await one(names[next++]); };
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  loadState = ok ? 2 : -1;
  loadMusic();
}

// ---------- ambience beds (native loops over the exact encoded length, pre-crossfaded at build)
const LOOPS = {};
const AMB = { rain: 0.30, city: 0.16, water: 0.0, hum: 0 };
function startLoop(n) {
  const e = BUF.get(n), info = SFX.loops[n]; if (!e || LOOPS[n]) return;
  const s = ctx.createBufferSource(); s.buffer = e.b; s.loop = true;
  s.loopStart = e.off; s.loopEnd = Math.min(e.b.duration, e.off + info.n / 44100);
  const g = ctx.createGain(); g.gain.value = 0;
  s.connect(g);
  if (n === 'hum') g.connect(powBus); else g.connect(ambBus);
  s.start(ctx.currentTime + 0.05, e.off + Math.random() * (info.n / 44100) * 0.8);
  LOOPS[n] = { s, g };
  if (n !== 'hum') g.gain.setTargetAtTime(AMB[n] || 0, ctx.currentTime, 1.2);
}
// zone ambience: indoors (Cold Storage) muffles the rain, docks and ferry add harbour water
export function setAmbience(zone, indoor, o = {}) {
  if (!ctx) return;
  const t = ctx.currentTime;
  AMB.rain = o.dry ? 0 : indoor ? 0.12 : 0.30; AMB.city = o.dry ? 0.015 : indoor ? 0.05 : 0.16;
  AMB.water = o.water ?? (zone >= 8 ? 0.22 : zone === 7 || zone === 3 ? 0.08 : 0);
  for (const n of ['rain', 'city', 'water']) if (LOOPS[n]) LOOPS[n].g.gain.setTargetAtTime(AMB[n], t, 1.5);
  ambLP.frequency.setTargetAtTime(indoor ? 900 : 18000, t, 0.6);
}

// ---------- the player
function chosen(slot) {
  const sets = SFX.slots[slot]; if (!sets) return null;
  const k = PICK[slot] && sets[PICK[slot]] ? PICK[slot] : 'A';
  return sets[k] || sets.A;
}
function busFor(m) { return m.bus === 'pow' ? powBus : m.bus === 'ui' ? uiBus : sfxBus; }
function play(slot, o = {}) {
  if (!ctx || ctx.state === 'closed') return null;
  const m = MIX[slot] || {};
  const files = (o.set ? (SFX.slots[slot] || {})[o.set] : chosen(slot)) || [];
  if (!files.length) return null;
  const now = ctx.currentTime, t = now + (o.delay || 0);
  if (!o.delay && !o.force && m.gap && now - (lastT[slot] ?? -9) < m.gap) return null;
  lastT[slot] = now;
  let i = (Math.random() * files.length) | 0;
  if (files.length > 1 && i === lastI[slot]) i = (i + 1 + ((Math.random() * (files.length - 1)) | 0)) % files.length;
  if (o.idx !== undefined) i = o.idx % files.length;
  lastI[slot] = i;
  const e = BUF.get(files[i]); if (!e) return null;
  let gain = (m.g ?? 0.6) * (o.gain ?? 1), pan = 0, far = 0;
  if (o.at && o.at.x !== undefined) {
    const dx = o.at.x - L.x, dz = o.at.z - L.z, d = Math.hypot(dx, dz) / (m.d || 1);
    gain *= 1 / (1 + Math.max(0, d - 5) * 0.085);
    pan = clamp(dx / 16, -0.7, 0.7); far = clamp((d - 12) / 34, 0, 1);
  }
  if (gain < 0.008) return null;
  const s = ctx.createBufferSource(); s.buffer = e.b;
  const pj = o.pj ?? m.pj ?? 0.05;
  s.playbackRate.value = (o.rate || 1) * (1 + (Math.random() * 2 - 1) * pj);
  const g = ctx.createGain(); g.gain.value = gain;
  let node = s;
  const lp = o.lp || (far > 0.04 ? 18000 * Math.pow(0.1, far) : 0);
  if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.5; node.connect(f); node = f; }
  node.connect(g); node = g;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
  node.connect(o.bus === 'ui' ? uiBus : busFor(m));
  const rv = (o.rv ?? m.rv ?? 0) * (1 + far * 1.5);
  if (rv > 0 && rvIn) { const sg = ctx.createGain(); sg.gain.value = rv; node.connect(sg); sg.connect(rvIn); }
  const dur = o.dur || 0;
  if (dur) s.start(t, e.off + (o.from || 0), dur + 0.4); else s.start(t, e.off + (o.from || 0));
  if (dur) { g.gain.setValueAtTime(gain, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.35); }
  const v = { s, g, t };
  const vs = (voices[slot] = voices[slot] || []);
  vs.push(v); allVoices.push(v);
  s.onended = () => { const a = voices[slot]; const k = a.indexOf(v); if (k >= 0) a.splice(k, 1); const j = allVoices.indexOf(v); if (j >= 0) allVoices.splice(j, 1); };
  if (vs.length > (m.max || 4)) stopVoice(vs[0]);
  if (allVoices.length > 30) stopVoice(allVoices[0]);
  return v;
}
function stopVoice(v) {
  try { const t = ctx.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.linearRampToValueAtTime(0.0001, t + 0.04); v.s.stop(t + 0.05); } catch (e) { /* done */ }
}
// big moments push the beds down for a beat
function duck(amount, sec) {
  if (!ctx) return; const t = ctx.currentTime;
  ambBus.gain.cancelScheduledValues(t); ambBus.gain.setValueAtTime(ambBus.gain.value, t);
  ambBus.gain.linearRampToValueAtTime(1 - amount, t + 0.03); ambBus.gain.setTargetAtTime(1, t + sec, 0.5);
  duckUntil = t + sec;
}

export function setListener(x, z) { L.x = x; L.z = z; }
export function setMasterMuted(m) { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : MASTER, ctx.currentTime, 0.02); }
// Root Access: time stops -> the world goes dull and slow, the beds sag, her sounds stay crisp
export function setFreeze(k) {
  if (!ctx || Math.abs(k - freezeK) < 0.01) return; freezeK = k;
  const t = ctx.currentTime;
  sfxLP.frequency.setTargetAtTime(20000 * Math.pow(0.03, k), t, 0.05);
  ambLP.frequency.setTargetAtTime(18000 * Math.pow(0.025, k), t, 0.05);
  for (const n of ['rain', 'city', 'water']) if (LOOPS[n]) LOOPS[n].s.playbackRate.setTargetAtTime(1 - 0.55 * k, t, 0.08);
  // the score hangs too: tape-slow and dull, all stems at the same rate so they stay on the grid
  musLP.frequency.setTargetAtTime(actLP * Math.pow(0.04, k), t, 0.06);
  for (const n of LAYER) if (MS[n]) MS[n].s.playbackRate.setTargetAtTime(actRate * (1 - 0.3 * k), t, 0.12);
}
let humLevel = 0;
export function setHum(level, heavy) {
  if (!ctx) return;
  const h = LOOPS.hum; if (!h) return;
  const t = ctx.currentTime, target = level > 0 ? Math.min(0.32, 0.18 + level * 0.07) : 0;
  if (Math.abs(target - humLevel) > 0.005) { h.g.gain.setTargetAtTime(target, t, target > humLevel ? 0.06 : 0.12); humLevel = target; }
  h.s.playbackRate.setTargetAtTime(1 - heavy * 0.22, t, 0.2);
}
export function audioReady() { return loadState === 2; }

// ---------- the sound test board: list slots, play a set, choose it
export function sfxSlots() { return Object.keys(SFX.slots).map(k => ({ k, info: SFX_INFO[k] || '', sets: Object.keys(SFX.slots[k]), pick: PICK[k] && SFX.slots[k][PICK[k]] ? PICK[k] : 'A' })); }
// play the next variant of a set (each tap steps through them) and make it the slot's pick
export function auditionSlot(k, set) {
  initAudio();
  const sets = SFX.slots[k]; if (!sets) return;
  set = set && sets[set] ? set : (PICK[k] && sets[PICK[k]] ? PICK[k] : 'A');
  PICK[k] = set; try { localStorage.setItem('outliers.sfx', JSON.stringify(PICK)); } catch (e) { /* private mode */ }
  const n = sets[set].length, key = k + set;
  AUD[key] = ((AUD[key] ?? -1) + 1) % n;
  play(k, { set, force: true, bus: 'ui', idx: AUD[key] });
  return { i: AUD[key] + 1, n };
}
const AUD = {};
export function sfxPickCode() { return Object.keys(PICK).filter(k => PICK[k] !== 'A').map(k => k + ':' + PICK[k]).join(' ') || 'all A'; }

export const sfx = {
  lift(mass, p) { const heavy = Math.min(1, mass / 300); play('lift', { at: p, gain: 0.75 + heavy * 0.3, rate: 1.05 - heavy * 0.25 }); },
  throw(power, p) { play('throw', { at: p, gain: 0.55 + power * 0.45, rate: 0.92 + power * 0.18 }); },
  impact(intensity, metal, p) {
    const k = Math.min(1, intensity);
    if (k < 0.14) { play('tap', { at: p, gain: 0.5 + k * 3 }); return; }
    const v = play(metal ? 'hitMetal' : 'hit', { at: p, gain: 0.35 + k * 0.65, rate: 1.12 - k * 0.24 });
    if (v && k > 0.55) play('thud', { at: p, gain: (k - 0.45) * 1.6, rate: 1.05 - k * 0.15 });
  },
  explosion(p) { play('boom', { at: p }); play('debris', { at: p, delay: 0.09 }); duck(0.55, 0.8); },
  bolt(p) { play('shot', { at: p }); },
  boltHero(p) { play('shotHero', { at: p }); },
  block(p) { play('block', { at: p }); },
  hurt() { play('hurt'); play('glitch', { gain: 0.45, rate: 1.1 }); },
  crunch(p) { play('hit', { at: p, gain: 0.5 }); },
  shatter(p) { play('glass', { at: p, gain: 0.6 }); },
  glass(big = 1, p) { if (big >= 1) play('glassBig', { at: p }); else play('glass', { at: p }); },
  crack(p) { play('crack', { at: p }); },
  surgeCharge() { play('charge'); },
  surge() { play('surge'); play('glitch', { delay: 0.05, gain: 0.7 }); play('boom', { gain: 0.45, rate: 0.8, rv: 0.1 }); duck(0.6, 0.9); },
  inhale() { play('freeze'); duck(0.4, 1.2); },
  tag(n) { play('tag', { rate: Math.pow(2, ((n * 2) % 12) / 12), force: true }); },
  vortex() { play('hang'); },
  release() { play('release'); play('boom', { gain: 0.8, rate: 0.85, delay: 0.02 }); play('glitch', { gain: 0.6, delay: 0.04 }); duck(0.7, 1.4); },
  gate(p) { play('gate', { at: p }); },
  radio() { play('radio'); },
  rem() { play('rem'); },
  levelUp() { play('levelup'); },
  stamp(p) { play('stamp', { at: p }); },
  ink() { play('ink'); },
  beep(hi, p) { play('beep', { at: p, rate: hi ? 1.26 : 1, force: true }); },
  toss(p) { play('tap', { at: p }); },
  spawn(p) { play('spawn', { at: p }); },
  down(p) { play('bodyfall', { at: p }); },
  countOut(p) { play('countout', { at: p }); play('stamp', { at: p, gain: 0.35, delay: 0.05 }); },
  slam(p) { play('slam', { at: p }); duck(0.3, 0.5); },
  windup(p) { play('windup', { at: p }); },
  splash(p) { play('splash', { at: p }); },
  ui() { play('ui'); },
  win() { play('win'); },
  catch(p) { play('catch', { at: p }); },
  write(p) { play('write', { at: p }); play('glitch', { at: p, gain: 0.4, delay: 0.03 }); },
  tear(p) { play('tear', { at: p }); duck(0.3, 0.5); },
  evict() { play('evict'); play('glitch', { gain: 0.8 }); duck(0.6, 1.5); },
  // set pieces of the later nights, built from the same takes (pitched and layered)
  seaWrite(p) { play('hang', { at: p, rate: 0.62, gain: 0.7 }); play('splash', { at: p, rate: 0.55, gain: 0.6, delay: 0.12 }); },
  floodStart() { play('release', { rate: 0.45, gain: 0.9 }); play('boom', { rate: 0.4, gain: 0.7, delay: 0.05 }); duck(0.5, 1.2); },
  flood(p) { play('splash', { at: p, rate: 0.45 + Math.random() * 0.2, gain: 0.95, force: true }); },
  pull(p) { play('charge', { at: p, rate: 0.55, gain: 0.45 }); },
  restrain(p) { play('slam', { at: p, rate: 1.35, gain: 0.5 }); play('glitch', { gain: 0.3 }); },
  lunge(p) { play('throw', { at: p, rate: 0.7 }); play('splash', { at: p, gain: 0.6, delay: 0.05 }); },
  rise(p) { play('splash', { at: p, rate: 0.75, gain: 0.8 }); },
  sighted() { play('radio'); play('beep', { rate: 1.5, force: true, delay: 0.08 }); play('beep', { rate: 1.5, force: true, delay: 0.22 }); },
  camBreak(p) { play('glassBig', { at: p }); play('glitch', { at: p, gain: 0.5 }); },
  flame(p) { play('surge', { at: p, rate: 0.5, gain: 0.5 }); },
  wipeTick() { play('tag', { rate: 0.5 + Math.random(), force: true, gain: 0.55 }); },
  wipeEnd() { play('release', { rate: 0.7 }); play('boom', { rate: 0.35, gain: 0.8 }); duck(0.9, 3); },
  writeBack(p) { play('write', { at: p, rate: 0.85 }); play('levelup', { delay: 0.25, gain: 0.7 }); },
};
export function audioStats() { return { state: ctx ? ctx.state : 'none', load: loadState, bufs: BUF.size, of: Object.keys(SFX.files).length, loops: Object.keys(LOOPS), voices: allVoices.length, freeze: freezeK }; }

// ---------- music: original score (dev/music/compose.py). Four loop stems on one grid (bed 16 bars,
// drive / fight / boss 8 bars) start together and are layered by gain, so they never drift apart.
// A theme for the quiet screens (win, the arm) and two stingers (area cleared, COUNTED).
let musBus = null, musLP = null, mState = 0, mLevel = -1, themeOn = false, preview = null;
let musOn = (() => { try { return localStorage.getItem('outliers.music') !== 'off'; } catch (e) { return true; } })();
const MUS_GAIN = 0.72;
const MBUF = {}, MS = {}, MT = {};
const LAYER = ['bed', 'drive', 'fight', 'boss'];
// stem gains per level: 0 street (calm), 1 alert, 2 fight, 3 boss
const LEVELS = [
  { bed: 1.7, drive: 0, fight: 0, boss: 0 },
  { bed: 1.35, drive: 1.0, fight: 0, boss: 0 },
  { bed: 1.0, drive: 1.0, fight: 1.0, boss: 0 },
  { bed: 0.9, drive: 1.0, fight: 1.0, boss: 1.15 },
];
function findStart(b) {
  // each file opens with a sync click; the music starts MUSIC.lead seconds after it
  const d = b.getChannelData(0), lim = Math.min(d.length, Math.floor(b.sampleRate * 0.07));
  let i0 = -1;
  for (let i = 0; i < lim; i++) if (Math.abs(d[i]) > 0.2) { i0 = i; break; }
  if (i0 < 0) return MUSIC.lead + 1000 / 44100;
  let best = i0;
  for (let i = i0; i < i0 + 48 && i < d.length; i++) if (Math.abs(d[i]) > Math.abs(d[best])) best = i;
  return best / b.sampleRate + MUSIC.lead;
}
// Acts 2 and 3 have their own stems (pack6 / pack7); the theme and the stings always come from pack5
let musicAct = 1;
export function setMusicActScore(a) { musicAct = a; }
async function loadMusic() {
  if (mState || !ctx) return; mState = 1;
  const own = musicAct >= 2 && musicAct <= 3 && MUSIC.acts && MUSIC.acts[musicAct];
  if (own) { try { if (!window.__AP || !window.__AP[`music/a${musicAct}_bed.mp3`]) await loadScript(`pack${musicAct + 4}.js`); } catch (e) { /* loose files */ } }
  try { if (!window.__AP || !Object.keys(window.__AP).some(k => /^music\/(theme|sting)/.test(k))) await loadScript('pack5.js'); } catch (e) { /* loose files */ }
  const AP = window.__AP || {};
  for (const n of ['bed', 'drive', 'fight', 'boss', 'theme', 'sting_clear', 'sting_counted']) {
    try {
      const layer = LAYER.includes(n), key = 'music/' + (own && layer ? `a${musicAct}_` : '') + n + '.mp3'; let ab;
      if (AP[key]) { ab = b64ToBuf(AP[key]); AP[key] = null; } else { const r = await fetch(key); if (!r.ok) throw 0; ab = await r.arrayBuffer(); }
      const b = await decode(ab);
      MBUF[n] = { b, st: findStart(b), len: (own && LAYER.includes(n) ? MUSIC.acts[musicAct][n].n : MUSIC.files[n].n) };
    } catch (e) { /* skip */ }
    if (n === 'boss') startLayers();
    if (n === 'theme' && themeOn) startTheme();
  }
  mState = 2;
}
// per act the same score is heard differently: Act 2 (her memory) a semitone down, dull and wowing like old tape;
// Act 3 (the replay) a semitone up and harder. All stems share one rate so they stay on the grid.
let actRate = 1, actLP = 20000, actWow = 0, wowOsc = null, wowGain = null;
const ACTS = { 1: [1, 20000, 0], 2: [0.9439, 7000, 0.006], 3: [1.0595, 20000, 0], 4: [1, 20000, 0] };
export function setMusicAct(a) {
  const own = MUSIC.acts && MUSIC.acts[a];
  const [r, lp, w] = own ? [1, a === 2 ? 9000 : 20000, a === 2 ? 0.004 : 0] : (ACTS[a] || ACTS[1]); actRate = r; actLP = lp; actWow = w;
  if (!ctx) return;
  const t = ctx.currentTime;
  if (!wowOsc) { wowOsc = ctx.createOscillator(); wowOsc.frequency.value = 0.55; wowGain = ctx.createGain(); wowGain.gain.value = 0; wowOsc.connect(wowGain); wowOsc.start(); }
  wowGain.gain.setTargetAtTime(actWow * actRate, t, 0.3);
  musLP.frequency.setTargetAtTime(actLP * Math.pow(0.04, freezeK), t, 0.3);
  for (const n of LAYER) if (MS[n]) MS[n].s.playbackRate.setTargetAtTime(actRate * (1 - 0.3 * freezeK), t, 0.3);
}
function startLayers() {
  if (MS.bed || !LAYER.every(n => MBUF[n])) return;
  if (!wowOsc) { wowOsc = ctx.createOscillator(); wowOsc.frequency.value = 0.55; wowGain = ctx.createGain(); wowGain.gain.value = actWow * actRate; wowOsc.connect(wowGain); wowOsc.start(); }
  const t = ctx.currentTime + 0.15;
  for (const n of LAYER) {
    const m = MBUF[n], s = ctx.createBufferSource();
    s.buffer = m.b; s.loop = true; s.loopStart = m.st; s.loopEnd = Math.min(m.b.duration, m.st + m.len / 44100);
    const g = ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(musBus);
    s.playbackRate.value = actRate; if (wowGain) wowGain.connect(s.playbackRate);
    s.start(t, m.st); MS[n] = { s, g }; MT[n] = 0;
  }
  musLP.frequency.value = actLP;
  applyLevel();
}
function applyLevel() {
  if (!MS.bed) return;
  const now = ctx.currentTime, lv = LEVELS[preview != null ? preview : Math.max(0, mLevel)];
  for (const n of LAYER) {
    const target = (themeOn && preview == null) || (silent && preview == null) ? 0 : lv[n];
    if (Math.abs(target - MT[n]) < 0.01) continue;
    // layers come in fast and leave slowly, so a fight doesn't drop out the instant the last officer goes
    MS[n].g.gain.cancelScheduledValues(now); MS[n].g.gain.setValueAtTime(MS[n].g.gain.value, now);
    MS[n].g.gain.setTargetAtTime(target, now, target > MT[n] ? 0.35 : 2.4);
    MT[n] = target;
  }
}
// level: 0 calm street, 1 alert, 2 fight, 3 boss (main.js decides, four times a second)
export function setMusic(level) { if (level === mLevel) return; mLevel = level; if (ctx) applyLevel(); }
let silent = false;
// the present has no score: every stem goes to zero and stays there
export function setSilence(on) { silent = on; if (ctx) applyLevel(); }
export function musicReset() { mLevel = -1; if (themeOn) setTheme(false); }
function startTheme() {
  const m = MBUF.theme; if (!m || MS.theme) return;
  const s = ctx.createBufferSource(); s.buffer = m.b; s.loop = true; s.loopStart = m.st; s.loopEnd = Math.min(m.b.duration, m.st + MUSIC.files.theme.n / 44100);
  const g = ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(musBus);
  s.start(ctx.currentTime + 0.05, m.st); g.gain.setTargetAtTime(0.62, ctx.currentTime + 0.05, 0.6);
  MS.theme = { s, g };
}
// the theme plays over the win screen and the arm; the run's stems wait underneath at zero
export function setTheme(on) {
  if (!ctx || on === themeOn) return; themeOn = on;
  if (on) startTheme();
  else if (MS.theme) { const th = MS.theme; delete MS.theme; th.g.gain.setTargetAtTime(0, ctx.currentTime, 0.5); try { th.s.stop(ctx.currentTime + 3); } catch (e) { /* done */ } }
  applyLevel();
}
export function musicSting(kind) {
  const m = MBUF['sting_' + kind]; if (!ctx || !m) return;
  const s = ctx.createBufferSource(); s.buffer = m.b;
  const g = ctx.createGain(); g.gain.value = kind === 'counted' ? 0.8 : 0.6; s.connect(g); g.connect(musBus);
  s.start(ctx.currentTime + 0.02, m.st);
  const now = ctx.currentTime;
  if (kind === 'counted') { for (const n of LAYER) if (MS[n]) { MS[n].g.gain.cancelScheduledValues(now); MS[n].g.gain.setTargetAtTime(0, now, 0.15); MT[n] = 0; } mLevel = -1; }
  else for (const n of LAYER) if (MS[n] && MT[n] > 0) { const g2 = MS[n].g.gain; g2.cancelScheduledValues(now); g2.setValueAtTime(g2.value, now); g2.linearRampToValueAtTime(MT[n] * 0.35, now + 0.08); g2.setTargetAtTime(MT[n], now + 2.6, 0.8); }
}
export function setMusicOn(on) {
  musOn = on; try { localStorage.setItem('outliers.music', on ? 'on' : 'off'); } catch (e) { /* private */ }
  if (musBus) musBus.gain.setTargetAtTime(on ? MUS_GAIN : 0, ctx.currentTime, 0.2);
}
export function musicOn() { return musOn; }
// SOUND TEST: hear a level (0-3) or the theme (4) for 14 s
let previewT = 0;
export function musicPreview(k) {
  initAudio(); clearTimeout(previewT);
  if (k === 4) { setTheme(true); previewT = setTimeout(() => setTheme(false), 14000); return; }
  if (themeOn) setTheme(false);
  preview = k; applyLevel();
  previewT = setTimeout(() => { preview = null; applyLevel(); }, 14000);
}
export function musicStats() { return { state: mState, files: Object.keys(MBUF), playing: Object.keys(MS), level: mLevel, theme: themeOn, gains: Object.fromEntries(Object.keys(MS).map(n => [n, +MS[n].g.gain.value.toFixed(3)])), st: Object.fromEntries(Object.keys(MBUF).map(n => [n, +MBUF[n].st.toFixed(4)])) }; }
