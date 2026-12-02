// Every night in the game. Night 0 is Moth's parlor (the hub), 1-9 the chapters, 10 the present.
// The night to build is picked before anything else is built: ?night=N in the URL (tests), else what the last
// screen asked for (localStorage 'outliers.night'), else Chapter 1. Later nights swap their own zones, gates and
// props into the shared tables that every system already reads.
import { CHAPTER as CH1 } from '../chapter1.js';
import { ZONES, GATES } from '../level.js';
import { ZONE_PROPS } from '../props.js';
import { scatterProps } from './scatter.js';
import { CH2 } from './ch2.js';
import { CH3 } from './ch3.js';
import { CH4 } from './ch4.js';
import { CH5 } from './ch5.js';
import { CH6 } from './ch6.js';
import { CH7 } from './ch7.js';
import { CH8 } from './ch8.js';
import { CH9 } from './ch9.js';
import { PRESENT, ENDINGS } from './present.js';
export { ENDINGS };
import { PARLOR } from './parlor.js';

export const NIGHTS = { 0: PARLOR, 1: CH1, 2: CH2, 3: CH3, 4: CH4, 5: CH5, 6: CH6, 7: CH7, 8: CH8, 9: CH9, 10: PRESENT };
export const NIGHT_LIST = [
  { n: 1, act: 1, title: 'HARROW ST & PIER 9', at: [0.44, 0.6], artAt: [0.37, 0.585], line: 'The count sweep. The door you fixed. The way to Moth\'s.' },
  { n: 2, act: 1, title: 'THE DEPOSITORY', at: [0.2, 0.47], line: 'The city\'s last paper, the night they pulped it.' },
  { n: 3, act: 1, title: 'THE TALLYFIELD', at: [0.7, 0.42], artAt: [0.15, 0.115], line: 'The Morning Count, and the printer nobody updated.' },
  { n: 4, act: 2, title: 'THE DIAGONAL', at: [0.52, 0.27], artAt: [0.52, 0.315], line: 'Weil on every wall. A van with your file in it.' },
  { n: 5, act: 2, title: 'THE TIDELINES', at: [0.24, 0.74], line: 'Under the agreed sea. Tables still set.' },
  { n: 6, act: 2, title: 'HALDEN INSTITUTE', at: [0.83, 0.86], line: 'The island. The chair. The tape.' },
  { n: 7, act: 3, title: 'THE RECOUNT', at: [0.5, 0.5], line: 'Final Count at dawn on the fourth day.' },
  { n: 8, act: 3, title: 'THE COLD ROOM', at: [0.36, 0.2], line: 'Where records go when nothing holds them.' },
  { n: 9, act: 3, title: 'THE ABACUS', at: [0.62, 0.13], line: 'The Harbour Exchange. Every record in reach at once.' },
];
function wanted() {
  try { const q = new URLSearchParams(location.search).get('night'); if (q != null && q !== '') return +q; } catch (e) { /* no URL */ }
  try { const v = localStorage.getItem('outliers.night'); if (v != null) return +v; } catch (e) { /* no storage */ }
  return 1;
}
let n = wanted(); if (!NIGHTS[n]) n = 1;
export const NIGHT = n;
export const CHAPTER = NIGHTS[n];
if (CHAPTER.num !== 1) {
  const W = CHAPTER.world;
  ZONES.length = 0; ZONES.push(...W.zones);
  GATES.length = 0; GATES.push(...(W.gates || []));
  scatterProps(W, CHAPTER);
  ZONE_PROPS.length = 0; ZONE_PROPS.push(...W.zones.map(Z => () => Z.props || []));
}
// which nights are open: each one opens the next; the Abacus waits for all of Act 3 before it
export function nightOpen(k, nights) {
  const done = (i) => !!(nights && nights[i] && nights[i].done);
  if (k === 1) return true;
  if (k === 9) return done(7) && done(8);
  if (k === 10) return done(9);
  return done(k - 1);
}
// go to another night: the scene is rebuilt from scratch on reload (the packs come from the cache)
export function goNight(k) { try { localStorage.setItem('outliers.night', String(k)); sessionStorage.setItem('outliers.go', '1'); } catch (e) { /* ignore */ } location.reload(); }

// every memory fragment in the replays (for LET REM: does REM end the game holding more of her than she does?)
export function fragTotalAll() { let n = 0; for (let k = 1; k <= 9; k++) if (NIGHTS[k]) n += NIGHTS[k].zones.reduce((a, Z) => a + (Z.frags ? Z.frags.length : 0), 0); return n; }
export function fragCount(n) { const C = NIGHTS[n]; return C ? C.zones.reduce((a, Z) => a + (Z.frags ? Z.frags.length : 0), 0) : 0; }
