# OUTLIERS: Overclock — the score. Original music, written as code and rendered offline:
# Faust synths (DawDreamer) for every melodic part, CC0 drum one-shots + synthesised 808/909 hats,
# effects from pedalboard, mixed in numpy. Kavinsky (night-drive arps, gated snares, octave bass)
# for the street; Gesaffelstein (distorted saw bass on a pedal, metal, four-on-the-floor) for fights.
# F minor, 120 BPM, progression Fm9 | Dbmaj7 | Bbm9 | C7sus4-C7 (two bars each).
# Stems share one grid so the game can layer them: bed (16 bars), drive / fight / boss (8 bars),
# theme (16 bars, win + the arm), plus two stingers.
# usage (from dev/): python3 -I music/compose.py /tmp/sfxdl/fs  -> music/out/*.wav
import os, sys, json, subprocess
import numpy as np
import dawdreamer as daw
from pedalboard import Pedalboard, Reverb, Distortion, Compressor, Limiter, HighpassFilter, LowpassFilter, Chorus, Gain, LowShelfFilter, HighShelfFilter, PeakFilter
from scipy.signal import butter, sosfilt

FS = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sfxdl/fs'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out' if int(os.environ.get('ACT', '1')) == 1 else 'out/a' + os.environ.get('ACT')); os.makedirs(OUT, exist_ok=True)
SR = 44100
ACT = int(os.environ.get('ACT', '1'))       # the score per act: 1 the city (F minor, 120), 2 her memory (D minor, 104, the dominant
                                            # turned minor so it never resolves), 3 the replay (G minor, 128, i-bVII-bVI-V)
TR = {1: 0, 2: -3, 3: 2}[ACT]
BPM = {1: 120.0, 2: 104.0, 3: 128.0}[ACT]
SPB = 60.0 / BPM            # seconds per beat (0.5)
BAR = 4 * SPB               # 2 s
rng = np.random.default_rng(7781)

def N(name):                # 'F2' -> 41, 'Db3' -> 49, 'Gb2' ...
    base = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}[name[0]]
    i = 1
    while i < len(name) and name[i] in 'b#':
        base += -1 if name[i] == 'b' else 1; i += 1
    return base + 12 * (int(name[i:]) + 1) + TR

# ---------------------------------------------------------------- synths (Faust)
HEAD = '''import("stdfaust.lib");
freq = hslider("freq",220,20,9000,0.001);
gain = hslider("gain",0.5,0,1,0.001);
gate = button("gate");
'''
CHORUS = '''effect = (_ <: (_, de.fdelay(2048, 160 + 90*os.osc(0.47))) :> *(0.72)), (_ <: (_, de.fdelay(2048, 190 - 90*os.osc(0.47))) :> *(0.72));'''
PATCH = {
  # warm Juno-ish pad: three detuned saws + sub square, slow filter swell, stereo chorus
  'pad': HEAD + '''
env = en.adsr(0.45, 1.2, 0.85, 1.6, gate);
fenv = en.adsr(1.1, 2.5, 0.55, 1.8, gate);
drift = os.osc(0.13)*0.0025;
osc = os.sawtooth(freq*(0.9935+drift)) + os.sawtooth(freq*(1.0+drift*0.5)) + os.sawtooth(freq*(1.0065-drift)) + 0.45*os.square(freq*0.5);
cut = 800 + 2700*fenv*(0.5+0.5*gain);
process = osc*0.22 : ve.moog_vcf_2bn(0.2, cut) : *(env*gain) <: _,_;
''' + CHORUS,
  # soft sub for the street: sine + a little triangle
  'sub': HEAD + '''
env = en.adsr(0.04, 0.6, 0.85, 0.5, gate);
process = (os.osc(freq) + 0.25*os.triangle(freq)) * env * gain * 0.9 <: _,_;
''',
  # Kavinsky pulse bass: saw + square + sub, snappy filter that brightens with velocity
  'pulse': HEAD + '''
env = en.adsr(0.002, 0.22, 0.45, 0.06, gate);
fenv = en.adsr(0.001, 0.15, 0.08, 0.05, gate);
osc = 0.55*os.sawtooth(freq) + 0.35*os.square(freq*1.002) + 0.6*os.osc(freq*0.5);
cut = 260 + (900 + 2700*gain)*fenv;
process = osc : ve.moog_vcf_2bn(0.32, cut) : *(env) : ef.cubicnl(0.35, 0) : *(gain*0.9) <: _,_;
''',
  # arp pluck
  'pluck': HEAD + '''
env = en.adsr(0.001, 0.26, 0.0, 0.18, gate);
fenv = en.adsr(0.001, 0.11, 0.0, 0.1, gate);
osc = os.sawtooth(freq) + 0.55*os.square(freq*1.0035);
cut = 380 + 5200*fenv*gain;
process = osc*0.33 : ve.moog_vcf_2bn(0.42, cut) : *(env*gain) <: _,_;
''',
  # Gesaffelstein: two detuned saws + square sub, resonant ladder snapping shut, hard saturation
  'grit': HEAD + '''
env = en.adsr(0.001, 0.09, 0.75, 0.04, gate);
fenv = en.adsr(0.001, 0.13, 0.12, 0.04, gate);
osc = os.sawtooth(freq*0.996) + os.sawtooth(freq*1.004) + 0.9*os.square(freq*0.5);
cut = 110 + (260 + 3300*gain*gain)*fenv;
process = osc*0.4 : ve.moog_vcf_2bn(0.62, cut) : *(env*5.0) : ma.tanh : ve.moog_vcf_2bn(0.0, 3600) : *(0.55) <: _,_;
''',
  # brassy stab
  'stab': HEAD + '''
env = en.adsr(0.004, 0.35, 0.0, 0.25, gate);
fenv = en.adsr(0.003, 0.22, 0.0, 0.2, gate);
osc = os.sawtooth(freq*0.992) + os.sawtooth(freq) + os.sawtooth(freq*1.008);
cut = 300 + 4200*fenv;
process = osc*0.3 : ve.moog_vcf_2bn(0.3, cut) : *(env*gain*1.8) : ma.tanh <: _,_;
''' + CHORUS,
  # lead: two saws, delayed vibrato, a square an octave down
  'lead': HEAD + '''
venv = en.adsr(0.45, 0.1, 1.0, 0.2, gate);
vib = 1 + os.osc(5.3)*0.0055*venv;
env = en.adsr(0.012, 0.35, 0.72, 0.32, gate);
fenv = en.adsr(0.006, 0.5, 0.45, 0.35, gate);
osc = os.sawtooth(freq*vib) + os.sawtooth(freq*1.0045*vib) + 0.45*os.square(freq*0.5*vib);
cut = 1900 + 5200*fenv;
process = osc*0.3 : ve.moog_vcf_2bn(0.14, cut) : *(env*gain) <: _,_;
''' + CHORUS,
  # FM electric piano / bell for the theme
  'bell': HEAD + '''
env = en.adsr(0.002, 2.2, 0.0, 1.2, gate);
menv = en.adsr(0.001, 0.55, 0.12, 0.5, gate);
mod = os.osc(freq*2.0) * freq * 1.25 * menv * (0.5+gain);
car = os.osc(freq + mod) + 0.35*os.osc(freq*2.0 + mod*0.5);
tine = os.osc(freq*6.97) * en.adsr(0.001, 0.07, 0.0, 0.05, gate) * 0.2;
process = (car*0.45 + tine) * env * gain <: _,_;
''' + CHORUS,
}

def synth(patch, notes, sec, voices=10):
    eng = daw.RenderEngine(SR, 256)
    p = eng.make_faust_processor('p'); p.num_voices = voices
    if not p.set_dsp_string(PATCH[patch]): raise SystemExit('faust failed: ' + patch)
    for m, v, st, du in notes:
        if st * SPB < sec: p.add_midi_note(int(m), int(max(1, min(127, v))), st * SPB, max(0.02, du * SPB))
    eng.load_graph([(p, [])]); eng.render(sec)
    a = eng.get_audio().astype(np.float32)
    n = int(round(sec * SR))
    return a[:, :n] if a.shape[1] >= n else np.pad(a, ((0, 0), (0, n - a.shape[1])))

# ---------------------------------------------------------------- samples and drums
def load(path, a=0, b=None):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, 2).T.copy()
    x = x[:, int(a * SR): int(b * SR) if b else None]
    pk = np.abs(x).max() + 1e-9
    s = int(np.argmax(np.abs(x).max(0) > pk * 0.02)); x = x[:, max(0, s - 20):]
    fo = min(x.shape[1] // 3, int(0.02 * SR)); x[:, -fo:] *= np.linspace(1, 0, fo)
    return x / pk
def fs(cat, sid, a=0, b=None): return load(f'{FS}/{cat}/{sid}.mp3', a, b)

def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x, axis=-1).astype(np.float32)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x, axis=-1).astype(np.float32)
def bp(x, f1, f2, o=2): return sosfilt(butter(o, [f1, f2], 'bandpass', fs=SR, output='sos'), x, axis=-1).astype(np.float32)

def hat(open_=False, tone=1.0):
    # 808-style metallic hat: six detuned squares, band-passed, exponential decay
    n = int((0.45 if open_ else 0.09) * SR); t = np.arange(n) / SR
    x = sum(np.sign(np.sin(2 * np.pi * f * tone * t + rng.random() * 6)) for f in (205.3, 304.4, 369.6, 522.7, 540.0, 800.0))
    x = x + 0.6 * rng.standard_normal(n)
    x = hp(bp(x, 6800, 13500), 7000)
    env = np.exp(-t / (0.11 if open_ else 0.018)) * np.minimum(1, t / 0.0008)
    y = x * env; y /= np.abs(y).max()
    return np.stack([y, y]).astype(np.float32)

def place(sec, hits, pan_w=0.0):
    """hits: list of (sample(2,n), beat, gain, pan)"""
    n = int(round(sec * SR)); out = np.zeros((2, n), np.float32)
    for s, beat, g, pan in hits:
        i = int(round(beat * SPB * SR))
        if i >= n: continue
        k = min(s.shape[1], n - i)
        l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
        out[0, i:i + k] += s[0, :k] * g * l; out[1, i:i + k] += s[1, :k] * g * r
    return out

def fx(x, *plugins):
    return Pedalboard(list(plugins))(x, SR).astype(np.float32)

def reverb(x, room=0.82, damp=0.5, width=1.0):
    return fx(x, Reverb(room_size=room, damping=damp, wet_level=1.0, dry_level=0.0, width=width))

def pingpong(x, beats=0.75, fb=0.42, n=6, tone=3500):
    d = int(round(beats * SPB * SR)); out = np.zeros_like(x); w = lp(x.mean(0), tone)
    for k in range(1, n + 1):
        ch = (k + 1) % 2; i = d * k
        if i >= x.shape[1]: break
        out[ch, i:] += w[:x.shape[1] - i] * fb ** k
    return out

def gate_env(sec, beats, hold=0.26, fall=0.03):
    n = int(round(sec * SR)); e = np.zeros(n, np.float32)
    for b in beats:
        i = int(round(b * SPB * SR)); h = int(hold * SR); f = int(fall * SR)
        e[i:i + h] = 1; e[i + h:i + h + f] = np.maximum(e[i + h:i + h + f], np.linspace(1, 0, len(e[i + h:i + h + f])))
    return e

def duck(sec, beats, depth=0.5, rel=0.32):
    n = int(round(sec * SR)); g = np.ones(n, np.float32)
    r = int(rel * SR); shape = 1 - depth * (1 - np.linspace(0, 1, r)) ** 2
    for b in beats:
        i = int(round(b * SPB * SR)); k = min(r, n - i)
        if k > 0: g[i:i + k] = np.minimum(g[i:i + k], shape[:k])
    return g

def rms(x): return float(np.sqrt((x ** 2).mean() + 1e-12))
def to_rms(x, db):
    a = np.abs(x).max(0); act = x[:, a > 1e-4] if (a > 1e-4).any() else x
    return x * (10 ** (db / 20) / rms(act))

# ---------------------------------------------------------------- harmony
PROG = [  # (bars, pad voicing, bass root, arp tones)
    (2, ['F3', 'Ab3', 'C4', 'Eb4', 'G4'], 'F', ['F3', 'Ab3', 'C4', 'Eb4', 'G4', 'C5']),
    (2, ['Db3', 'F3', 'Ab3', 'C4', 'F4'], 'Db', ['Db3', 'F3', 'Ab3', 'C4', 'F4', 'Ab4']),
    (2, ['F3', 'Bb3', 'Db4', 'F4', 'C5'], 'Bb', ['Bb2', 'F3', 'Bb3', 'Db4', 'F4', 'C5']),
    (1, ['G3', 'C4', 'F4', 'Bb4'], 'C', ['C3', 'G3', 'C4', 'F4', 'G4', 'Bb4']),
    (1, ['G3', 'C4', 'E4', 'Bb4'], 'C', ['C3', 'G3', 'C4', 'E4', 'G4', 'Bb4']),
]
def chords(bars):
    """yield (bar_start, length, voicing, root, arp) over `bars` bars, cycling the 8-bar progression"""
    out = []; b = 0
    while b < bars:
        for ln, v, r, ar in PROG:
            if b >= bars: break
            out.append((b, ln, v, r, ar)); b += ln
    return out
if ACT == 2:   # Fm9 | Dbmaj7 | Bbm9 | Cm7 (no leading tone: the memory never resolves)
    PROG = PROG[:3] + [(2, ['G3', 'C4', 'Eb4', 'Bb4'], 'C', ['C3', 'G3', 'C4', 'Eb4', 'G4', 'Bb4'])]
if ACT == 3:   # Fm | Eb | Db | C7: the long fall, then the turn
    PROG = [(2, ['F3', 'Ab3', 'C4', 'F4', 'Ab4'], 'F', ['F3', 'Ab3', 'C4', 'F4', 'Ab4', 'C5']),
            (2, ['Eb3', 'G3', 'Bb3', 'Eb4', 'G4'], 'Eb', ['Eb3', 'G3', 'Bb3', 'Eb4', 'G4', 'Bb4']),
            (2, ['Db3', 'F3', 'Ab3', 'C4', 'F4'], 'Db', ['Db3', 'F3', 'Ab3', 'C4', 'F4', 'Ab4']),
            (2, ['G3', 'C4', 'E4', 'Bb4'], 'C', ['C3', 'G3', 'C4', 'E4', 'G4', 'Bb4'])]
ROOT2 = {'F': 'F2', 'Db': 'Db2', 'Bb': 'Bb1', 'C': 'C2', 'Eb': 'Eb2'}

# ---------------------------------------------------------------- the stems
def stem(name, bars, build):
    """render 3 cycles so reverb/delay tails wrap, keep the middle one: a seamless loop"""
    cyc = bars * BAR; sec = 3 * cyc
    mix = tone(build(sec, bars))
    i0 = int(round(cyc * SR)); n = int(round(cyc * SR))
    out = mix[:, i0:i0 + n].copy()
    # the true continuation of the loop's last sample is cycle 3's first: fade from it into cycle 2's head
    X = int(0.06 * SR); w = np.linspace(0, 1, X)
    out[:, :X] = mix[:, i0 + n:i0 + n + X] * (1 - w) + out[:, :X] * w
    return out

def rep(fn, sec, bars):
    """call fn(cycle_offset_beats) for each of the 3 cycles and concatenate the note lists"""
    out = []
    for c in range(3): out += fn(c * bars * 4)
    return out

S = {}
def samples():
    S['kick'] = hp(fs('d_kick909', 871043), 34)
    S['kickInd'] = fs('d_kickind', 860911)
    S['snare'] = fs('d_snarelinn', 451654)
    S['snareBody'] = fs('d_snare80', 422679)
    S['clap'] = fs('d_clap', 165326)
    S['crash'] = fs('d_crash', 158676)
    S['crash9'] = fs('d_crash', 743638)
    S['toms'] = [fs('d_tom', 387344, a, b) for a, b in ((0, 0.61), (1.25, 1.94), (2.5, 3.11), (3.75, 4.34))]
    S['clank'] = fs('d_metal', 741357, 0.15, 0.7)
    S['anvil'] = fs('d_anvil', 270589, 0.25, 1.2)
    S['anvil2'] = fs('d_anvil', 270588, 0.4, 1.3)
    S['rim'] = fs('d_rim', 520172)
    S['hat'] = hat(False); S['hatB'] = hat(False, 1.07); S['ohat'] = hat(True)
    c = S['crash'][:, ::-1].copy(); S['rcym'] = c * np.linspace(0, 1, c.shape[1]) ** 1.5

def bed(sec, bars):
    pad = synth('pad', rep(lambda o: [(N(x), 62 + 8 * (b >= 8), o + b * 4, ln * 4 - 0.15) for b, ln, v, r, ar in chords(bars) for x in v + (['C5'] if b >= 8 and r == 'F' else [])], sec, bars), sec, 12)
    sub = synth('sub', rep(lambda o: [(N(ROOT2[r]), 78, o + (b + k) * 4, 3.9) for b, ln, v, r, ar in chords(bars) for k in range(ln)], sec, bars), sec, 4)
    def arp(o):
        notes = []
        for b, ln, v, r, ar in chords(bars):
            seq = ar + ar[-2:0:-1]
            if b < 8 or ACT == 2:   # first half: a sparse eighth-note figure; second half: the full sixteenth arp (Act 2 stays sparse)
                for s in range(ln * 8):
                    notes.append((N(seq[s % len(seq)]), 56 + 14 * (s % 2 == 0), o + b * 4 + s * 0.5, 0.35))
                continue
            for s in range(ln * 16):
                st = b * 4 + s * 0.25
                notes.append((N(seq[s % len(seq)]), 70 + 22 * (s % 4 == 0) - 10 * (s % 2), o + st, 0.2))
        return notes
    ap = synth('pluck', rep(arp, sec, bars), sec, 8)
    hats = []
    for c in range(3):
        o = c * bars * 4
        for b in range(4, bars):
            for e in range(8):
                if e % 2 == 1: hats.append((S['hat'] if e % 4 == 1 else S['hatB'], o + b * 4 + e * 0.5, 0.22, 0.35))
        hats.append((S['rcym'], o + 8 * 4 - S['rcym'].shape[1] / SR / SPB, 0.35, 0))
        hats.append((S['rcym'], o + bars * 4 - S['rcym'].shape[1] / SR / SPB, 0.4, 0))
        hats.append((S['rim'], o + 8 * 4, 0.25, -0.3))
    perc = place(sec, hats)
    pump = duck(sec, [c * bars * 4 + q for c in range(3) for q in range(bars * 4)], 0.18, 0.4)
    pad = to_rms(pad, -21) * pump; sub = to_rms(sub, -22); ap = to_rms(ap, -27) * pump
    wet = reverb(pad * 0.5 + ap * 0.7 + perc * 0.3, 0.9, 0.55)
    dly = pingpong(ap, 0.75, 0.45)
    return pad + sub + ap + dly * 0.55 + to_rms(perc, -31) + wet * 0.32

def drive(sec, bars):
    kick, sn, hits = [], [], []
    for c in range(3):
        o = c * bars * 4
        for b in range(bars):
            t = o + b * 4
            kick += [t, t + 2] + ([t + 2.5] if b % 2 == 1 else [])
            sn += [t + 1, t + 3]
            for s in range(16):
                acc = 0.5 if s % 4 == 2 else (0.32 if s % 2 == 0 else 0.18)
                if b == bars - 1 and s >= 12: continue
                hits.append((S['hat'] if s % 2 == 0 else S['hatB'], t + s * 0.25, acc, 0.25))
            if b % 2 == 1: hits.append((S['ohat'], t + 3.5, 0.35, 0.25))
        for k, s in enumerate(range(12, 16)):
            hits.append((S['toms'][k], o + (bars - 1) * 4 + s * 0.25, 0.8, 0.5 - 0.33 * k))
        hits.append((S['crash'], o, 0.55, -0.2))
    kicks = place(sec, [(S['kick'], b, 1.0, 0) for b in kick])
    snd = place(sec, [(S['snare'], b, 1.0, 0) for b in sn]) + place(sec, [(S['snareBody'], b, 0.55, 0) for b in sn])
    gated = reverb(snd, 0.95, 0.35) * gate_env(sec, sn, 0.27)
    perc = place(sec, hits)
    def bass(o):
        out = []
        for b, ln, v, r, ar in chords(bars):
            for s in range(ln * 8):
                up = s % 8 in (3, 6)
                out.append((N(ROOT2[r]) + 12 * up, 96 + 24 * (s % 2 == 0) - 10 * up, o + b * 4 + s * 0.5, 0.42))
        return out
    bs = hp(synth('pulse', rep(bass, sec, bars), sec, 4), 40)
    bs = to_rms(bs, -18) * duck(sec, kick, 0.55, 0.3)
    return to_rms(kicks, -15) + to_rms(snd, -20) + to_rms(gated, -24) + to_rms(perc, -27) + bs + reverb(perc * 0.4, 0.6) * 0.15

RIFF_A = [(0, 'F2', 127), (2, 'F2', 88), (3, 'F3', 112), (5, 'F2', 90), (7, 'F2', 104), (8, 'F2', 127), (10, 'F2', 88), (11, 'Gb2', 112), (13, 'F2', 92), (14, 'F3', 110), (15, 'F2', 90)]
RIFF_B = [(0, 'F2', 127), (2, 'F2', 88), (3, 'F3', 112), (5, 'F2', 90), (7, 'Ab2', 110), (8, 'F2', 127), (10, 'F2', 88), (11, 'F3', 106), (12, 'Gb2', 114), (14, 'F2', 100), (15, 'E2', 112)]
RIFF_END = [(0, 'F2', 127), (2, 'F2', 88), (3, 'F3', 112), (5, 'F2', 90), (7, 'Ab2', 110), (8, 'F2', 127), (10, 'Gb2', 100), (12, 'C3', 110), (13, 'Db3', 114), (14, 'D3', 118), (15, 'E3', 124)]
def fight(sec, bars):
    kick, cl, hits = [], [], []
    for c in range(3):
        o = c * bars * 4
        for b in range(bars):
            t = o + b * 4
            kick += [t, t + 1, t + 2, t + 3]
            cl += [t + 1, t + 3]
            for e in range(4): hits.append((S['ohat'], t + e + 0.5, 0.42, -0.15))
            hits.append((S['clank'], t + 2.75, 0.5, -0.6 + 1.2 * (b % 2)))
            if b % 2 == 1: hits.append((S['anvil'], t + 3.5, 0.42, 0.55))
            if b % 4 == 3: hits.append((S['anvil2'], t + 1.75, 0.35, -0.55))
        hits.append((S['crash9'], o, 0.6, 0.2))
    k1 = place(sec, [(S['kick'], b, 1.0, 0) for b in kick]); k2 = place(sec, [(S['kickInd'], b, 0.6, 0) for b in kick])
    kicks = fx(k1 + hp(k2, 120), Distortion(drive_db=9), LowpassFilter(9000))
    claps = place(sec, [(S['clap'], b, 1.0, 0) for b in cl])
    perc = place(sec, hits)
    def riff(o):
        out = []
        for b in range(bars):
            pat = RIFF_END if b == bars - 1 else (RIFF_B if b % 2 == 1 else RIFF_A)
            bright = 0.72 + 0.28 * (b / (bars - 1))
            for s, n, v in pat: out.append((N(n), v * bright, o + b * 4 + s * 0.25, 0.19))
        return out
    gb = synth('grit', rep(riff, sec, bars), sec, 3)
    gb = fx(gb, Distortion(drive_db=6), HighpassFilter(38))
    gb = to_rms(gb, -17) * duck(sec, kick, 0.45, 0.22)
    def stabs(o):
        return [(N(x), 110, o + b * 4 + 0.0, 0.5) for b in (0, 4) for x in ('F3', 'Ab3', 'C4', 'F4')] + \
               [(N(x), 96, o + b * 4 + 3.5, 0.25) for b in range(1, bars, 2) for x in ('F4', 'Gb4', 'C5')]
    st = synth('stab', rep(stabs, sec, bars), sec, 10)
    st = to_rms(st, -26)
    return to_rms(kicks, -14) + to_rms(claps, -21) + reverb(claps, 0.7) * 0.05 + to_rms(perc, -26) + reverb(perc, 0.55) * 0.08 + gb + st + reverb(st, 0.85) * 0.25

MELODY = [  # (bar, beat, note, beats)
    (0, 0, 'C5', 1.5), (0, 1.5, 'Ab4', 0.5), (0, 2, 'G4', 1), (0, 3, 'F4', 1), (1, 0, 'Eb4', 1.5), (1, 1.5, 'F4', 2.5),
    (2, 0, 'Ab4', 1.5), (2, 1.5, 'F4', 0.5), (2, 2, 'Eb4', 1), (2, 3, 'Db4', 1), (3, 0, 'C4', 1.5), (3, 1.5, 'Db4', 2.5),
    (4, 0, 'Db5', 1.5), (4, 1.5, 'C5', 0.5), (4, 2, 'Bb4', 1), (4, 3, 'Ab4', 1), (5, 0, 'F4', 1.5), (5, 1.5, 'Bb4', 2.5),
    (6, 0, 'C5', 1.5), (6, 1.5, 'Bb4', 0.5), (6, 2, 'Ab4', 1), (6, 3, 'G4', 1), (7, 0, 'E4', 3), (7, 3, 'G4', 1),
]
MELODY2 = [  # Act 2: a sigh, more space, it lands on the open fifth and doesn't come home
    (0, 0, 'Ab4', 2), (0, 2, 'G4', 1), (0, 3, 'F4', 1), (1, 0, 'C4', 4),
    (2, 0, 'F4', 1.5), (2, 1.5, 'Eb4', 0.5), (2, 2, 'Db4', 2), (3, 0, 'C4', 3), (3, 3, 'Db4', 1),
    (4, 0, 'F4', 2), (4, 2, 'Ab4', 1), (4, 3, 'Bb4', 1), (5, 0, 'C5', 3), (5, 3, 'Bb4', 1),
    (6, 0, 'G4', 1.5), (6, 1.5, 'F4', 0.5), (6, 2, 'Eb4', 1), (6, 3, 'D4', 1), (7, 0, 'C4', 4),
]
MELODY3 = [  # Act 3: urgent, arpeggiated, climbing to the top of the C7
    (0, 0, 'F4', 0.5), (0, 0.5, 'C5', 0.5), (0, 1, 'Ab4', 0.5), (0, 1.5, 'C5', 0.5), (0, 2, 'Eb5', 1), (0, 3, 'Db5', 1),
    (1, 0, 'C5', 1.5), (1, 1.5, 'Ab4', 0.5), (1, 2, 'G4', 2),
    (2, 0, 'G4', 0.5), (2, 0.5, 'Eb5', 0.5), (2, 1, 'Bb4', 0.5), (2, 1.5, 'Eb5', 0.5), (2, 2, 'G5', 1), (2, 3, 'F5', 1),
    (3, 0, 'Eb5', 1.5), (3, 1.5, 'D5', 0.5), (3, 2, 'Bb4', 2),
    (4, 0, 'Ab4', 0.5), (4, 0.5, 'F5', 0.5), (4, 1, 'Db5', 0.5), (4, 1.5, 'F5', 0.5), (4, 2, 'Ab5', 1), (4, 3, 'F5', 1),
    (5, 0, 'Eb5', 1.5), (5, 1.5, 'Db5', 0.5), (5, 2, 'C5', 2),
    (6, 0, 'C5', 1), (6, 1, 'E5', 1), (6, 2, 'G5', 1), (6, 3, 'Bb5', 1), (7, 0, 'C6', 2), (7, 2, 'G5', 1), (7, 3, 'E5', 1),
]
MEL = {1: MELODY, 2: MELODY2, 3: MELODY3}[ACT]
def boss(sec, bars):
    def mel(o): return [(N(n), 112, o + b * 4 + bt, ln - 0.08) for b, bt, n, ln in MEL] + [(N(n) - 12, 90, o + b * 4 + bt, ln - 0.08) for b, bt, n, ln in MEL]
    ld = fx(synth('lead', rep(mel, sec, bars), sec, 4), HighShelfFilter(cutoff_frequency_hz=2500, gain_db=6))
    ld = to_rms(ld, -20)
    return ld + pingpong(ld, 0.75, 0.38) * 0.5 + reverb(ld, 0.88, 0.5) * 0.3

THEME_MEL = [  # slower, sadder: one phrase per chord
    (0, 0, 'C5', 1.5), (0, 1.5, 'Ab4', 1), (0, 2.5, 'G4', 1.5), (1, 0, 'F4', 3),
    (2, 0, 'Ab4', 1.5), (2, 1.5, 'F4', 1), (2, 2.5, 'Eb4', 1.5), (3, 0, 'Db4', 2), (3, 2, 'C4', 2),
    (4, 0, 'Db5', 1.5), (4, 1.5, 'C5', 1), (4, 2.5, 'Bb4', 1.5), (5, 0, 'F4', 3),
    (6, 0, 'G4', 1), (6, 1, 'Ab4', 1), (6, 2, 'Bb4', 2), (7, 0, 'E4', 4),
]
def theme(sec, bars):
    pad = synth('pad', rep(lambda o: [(N(x), 58, o + b * 4, ln * 4 - 0.1) for b, ln, v, r, ar in chords(bars) for x in v], sec, bars), sec, 12)
    sub = synth('sub', rep(lambda o: [(N(ROOT2[r]), 74, o + (b + k) * 4, 3.9) for b, ln, v, r, ar in chords(bars) for k in range(ln)], sec, bars), sec, 4)
    def mel(o, oct_=0, vel=100):
        out = []
        for half in (0, 8):
            for b, bt, n, ln in THEME_MEL: out.append((N(n) + oct_, vel - 10 * (half == 0), o + (half + b) * 4 + bt, ln - 0.05))
        return out
    bl = synth('bell', rep(lambda o: mel(o, 12, 100), sec, bars), sec, 8)
    ld = fx(synth('lead', rep(lambda o: [x for x in mel(o, 0, 80) if x[2] - o >= 32], sec, bars), sec, 4), HighShelfFilter(cutoff_frequency_hz=2500, gain_db=6))
    hits = []; kick = []; sn = []
    for c in range(3):
        o = c * bars * 4
        for b in range(4, bars):
            t = o + b * 4; kick += [t, t + 2.5] if b % 2 else [t]; sn += [t + 2]
            for e in range(8): hits.append((S['hat'] if e % 2 else S['hatB'], t + e * 0.5, 0.16 + 0.1 * (e % 2), 0.3))
        hits.append((S['rcym'], o + 4 * 4 - S['rcym'].shape[1] / SR / SPB, 0.45, 0))
    kicks = place(sec, [(S['kick'], b, 1.0, 0) for b in kick])
    snd = place(sec, [(S['snare'], b, 1.0, 0) for b in sn])
    gated = reverb(snd, 0.97, 0.3) * gate_env(sec, sn, 0.42, 0.05)
    perc = place(sec, hits)
    pad = to_rms(pad, -20); sub = to_rms(sub, -22); bl = to_rms(bl, -23); ld = to_rms(ld, -26)
    wet = reverb(pad * 0.4 + bl * 0.8 + ld * 0.6, 0.93, 0.55)
    return pad + sub + bl + ld + pingpong(bl, 0.75, 0.4) * 0.35 + wet * 0.35 + to_rms(kicks, -18) + to_rms(snd, -24) + to_rms(gated, -24) + to_rms(perc, -30)

def sting_clear():
    sec = 6.0
    pad = synth('pad', [(N(x), 100, 0, 3.5) for x in ['F3', 'Ab3', 'C4', 'Eb4', 'G4', 'C5']], sec, 8)
    st = synth('stab', [(N(x), 120, 0, 0.5) for x in ['F3', 'C4', 'F4', 'Ab4']], sec, 6)
    bl = synth('bell', [(N(x), 110, 0, 3) for x in ['C5', 'G5', 'Ab5']], sec, 4)
    hits = place(sec, [(S['crash'], 0, 0.8, 0), (S['kick'], 0, 1.0, 0)])
    pre = S['rcym'][:, -int(1.0 * SR):]
    x = to_rms(pad, -18) + to_rms(st, -22) + to_rms(bl, -24) + hits * 0.6
    x = x + reverb(x, 0.95, 0.5) * 0.4
    return np.concatenate([pre * 0.4, x], axis=1)

def sting_counted():
    sec = 4.5
    g = synth('grit', [(N('F1'), 127, 0, 3.0), (N('Gb2'), 110, 0, 3.0)], sec, 2)
    pad = synth('pad', [(N(x), 90, 0, 3.0) for x in ['F3', 'Gb3', 'B3', 'C4']], sec, 6)
    x = to_rms(g, -18) + to_rms(pad, -20) + place(sec, [(S['anvil'], 0, 0.6, 0), (S['kick'], 0, 1, 0)]) * 0.5
    # tape stop: the whole thing slows to a halt over the last 2.5 s
    n = x.shape[1]; t = np.arange(n) / SR
    rate = np.where(t < 1.0, 1.0, np.maximum(0.0, 1 - (t - 1.0) / 2.6) ** 1.4)
    pos = np.cumsum(rate); pos = pos[pos < n - 1]
    y = np.stack([np.interp(pos, np.arange(n), x[c]) for c in range(2)])
    y = y * np.minimum(1, (len(pos) - np.arange(len(pos))) / (0.2 * SR))
    return (y + reverb(y, 0.9, 0.6) * 0.3).astype(np.float32)

def master_stems(stems, ceiling=-1.0):
    """one shared gain so the full layered mix (every loop stem at once) peaks at the ceiling"""
    n = max(s.shape[1] for k, s in stems.items() if k in ('bed', 'drive', 'fight', 'boss'))
    full = np.zeros((2, n), np.float32)
    for k in ('bed', 'drive', 'fight', 'boss'):
        s = stems[k]; reps = int(np.ceil(n / s.shape[1])); full += np.tile(s, reps)[:, :n]
    g = 10 ** (ceiling / 20) / np.abs(full).max()
    return g, full * g

# phones: thin the lows a touch, lift presence so the parts read on a small speaker
def tone(x): return fx(x, LowShelfFilter(cutoff_frequency_hz=90, gain_db=-2.5), PeakFilter(cutoff_frequency_hz=1600, gain_db=3.0, q=0.7), HighShelfFilter(cutoff_frequency_hz=8000, gain_db=2.0))
def save(name, x):
    path = os.path.join(OUT, name + '.wav')
    import wave
    y = np.clip(x, -1, 1); y = (y.T * 32767).astype('<i2')
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
    return path

if __name__ == '__main__':
    samples()
    stems = {'bed': stem('bed', 16, bed), 'drive': stem('drive', 8, drive), 'fight': stem('fight', 8, fight), 'boss': stem('boss', 8, boss)}
    g, full = master_stems(stems)
    report = {'gain_db': round(float(20 * np.log10(g)), 2)}
    for k, s in stems.items():
        s = s * g; save(k, s); report[k] = dict(sec=round(s.shape[1] / SR, 3), n=s.shape[1], peak=round(float(20 * np.log10(np.abs(s).max())), 1), rms=round(float(20 * np.log10(rms(s))), 1))
    save('full_mix_preview', full)
    if ACT != 1:
        json.dump(report, open(os.path.join(OUT, 'report.json'), 'w'), indent=1); print(json.dumps(report)); sys.exit(0)
    th = stem('theme', 16, theme); th *= 10 ** (-1 / 20) / np.abs(th).max(); save('theme', th)
    report['theme'] = dict(sec=round(th.shape[1] / SR, 3), n=th.shape[1], rms=round(float(20 * np.log10(rms(th))), 1))
    for k, f in (('clear', sting_clear), ('counted', sting_counted)):
        x = tone(f()); x *= 10 ** (-1.5 / 20) / np.abs(x).max(); save('sting_' + k, x)
    json.dump(report, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
    print(json.dumps(report))
