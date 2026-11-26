# Builds the game's sound bank from the picks: cut, trim, clean, loudness-match, encode mp3,
# write src/sfx_manifest.js, ../pack4.js (base64, like the asset packs) and docs/audio/CREDITS.md.
# usage: python3 -I sfx/build_sfx.py /tmp/sfxdl      (run from dev/)
import os, sys, json, base64, subprocess, importlib.util
import numpy as np
from scipy.signal import butter, sosfilt

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sfxdl'
HERE = os.path.dirname(os.path.abspath(__file__))
DEV = os.path.dirname(HERE)
OUT = os.path.join(DEV, 'assets_sfx')
SR = 44100
spec = importlib.util.spec_from_file_location('picks', os.path.join(HERE, 'picks.py'))
P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
os.makedirs(OUT, exist_ok=True)

def load(path, ch=1, mx=60):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-t', str(mx), '-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    return x.reshape(-1, ch) if ch > 1 else x

def env(x, w=441):
    n = len(x) // w
    return np.sqrt((x[:n * w].reshape(n, w) ** 2).mean(1) + 1e-12)

def events(x, rel=-42, gap=0.15, minlen=0.05):
    e = env(x); pk = e.max(); db = 20 * np.log10(e / pk + 1e-9); on = db > rel
    ev = []; i = 0; n = len(on); g = int(gap * 100)
    while i < n:
        if on[i]:
            j = i; last = i
            while j < n and (on[j] or j - last < g):
                if on[j]: last = j
                j += 1
            if (last - i + 1) / 100 >= minlen: ev.append((i / 100, (last + 1) / 100))
            i = j
        else: i += 1
    return ev

def hp(x, f, order=2):
    return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x, axis=0).astype(np.float32)
def lp(x, f, order=2):
    return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x, axis=0).astype(np.float32)

def clip(c):
    o = {}
    if isinstance(c, str): path, a, b = c, 0, None
    else:
        c = list(c)
        if isinstance(c[-1], dict): o = c.pop()
        path = c[0]
        if len(c) == 1: a, b = 0, None
        elif c[1] == 'ev':
            full = load(os.path.join(SRC, path))
            evs = events(full)
            if c[2] >= len(evs): raise SystemExit(f'{path}: no event {c[2]} (has {len(evs)})')
            a, b = evs[c[2]]; a = max(0, a - 0.01); b = b + 0.05
        else: a, b = c[1], c[2]
    full = os.path.join(SRC, path)
    if not os.path.exists(full): raise SystemExit('missing ' + full)
    x = load(full)
    forced = b is not None and b < len(x) / SR - 0.02
    x = x[int(a * SR): int(b * SR) if b else None]
    if o.get('rev'): x = x[::-1].copy()
    if o.get('semi'):
        r = 2 ** (o['semi'] / 12); idx = np.arange(0, len(x) - 1, r); x = np.interp(idx, np.arange(len(x)), x).astype(np.float32)
    x = hp(x - x.mean(), o.get('hp', 35))
    if o.get('lp'): x = lp(x, o['lp'])
    # trim: start where it gets within 40 dB of the peak, end where the tail falls 54 dB under the loudest 10 ms
    pk = np.abs(x).max() + 1e-9
    s = int(np.argmax(np.abs(x) > pk * 0.01)); s = max(0, s - int(0.002 * SR))
    e10 = env(x, 441); thr = e10.max() * 10 ** (-54 / 20); above = np.where(e10 > thr)[0]
    end = min(len(x), (above[-1] + 2) * 441) if len(above) else len(x)
    x = x[s:end]
    if o.get('max'): x = x[:int(o['max'] * SR)]; forced = True
    # fades: tiny in, and a real fade-out where we cut through sound
    fi = min(len(x), int(0.0015 * SR)); x[:fi] *= np.linspace(0, 1, fi)
    fo = int((o.get('fade', 0.08 if forced else 0.012)) * SR); fo = min(fo, len(x) // 2)
    x[len(x) - fo:] *= np.linspace(1, 0, fo) ** 1.5
    # loudness: loudest 50 ms window to -15 dBFS RMS, then keep peaks under -1 dB
    w = int(0.05 * SR); e = env(x, w) if len(x) > w else np.array([np.sqrt((x ** 2).mean())])
    x *= (10 ** (-15 / 20)) / (e.max() + 1e-9) * (10 ** (o.get('gain', 0) / 20))
    pk = np.abs(x).max()
    if pk > 0.89: x *= 0.89 / pk
    return x.astype(np.float32), dict(path=path, a=round(a, 3), b=round(b, 3) if b else None)

def encode(x, name, ch=1, kbps=64):
    fn = os.path.join(OUT, name + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-',
                    '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', '-write_xing', '1', '-ar', str(SR), fn], input=x.astype(np.float32).tobytes(), check=True)
    return fn

def loop(path, a, sec, xf):
    x = load(os.path.join(SRC, path), ch=2, mx=a + sec + xf + 1)
    x = hp(x, 30)
    seg = x[int(a * SR): int((a + sec + xf) * SR)]
    n, X = int(sec * SR), int(xf * SR)
    if len(seg) < n + X: raise SystemExit(f'{path}: too short for a {sec}s loop')
    t = np.linspace(0, np.pi / 2, X)[:, None]
    out = seg[:n].copy()
    out[:X] = seg[:X] * np.sin(t) + seg[n:n + X] * np.cos(t)      # the tail fades into the head: seamless at n
    rms = np.sqrt((out ** 2).mean())
    out *= (10 ** (-20 / 20)) / (rms + 1e-9)
    pk = np.abs(out).max()
    if pk > 0.89: out *= 0.89 / pk
    return out.astype(np.float32), n

files, slots, credits, loops = {}, {}, {}, {}
for slot, sets in P.SLOTS.items():
    slots[slot] = {}
    for k, lst in sets.items():
        names = []
        for i, c in enumerate(lst):
            x, info = clip(c)
            name = f'{slot}_{k}{i}'
            encode(x, name)
            files[name] = {'p': P.PRIORITY.get(slot, 1) + (1 if k == 'A' else 0), 'd': round(len(x) / SR, 2)}
            credits[name] = info
            names.append(name)
        slots[slot][k] = names
for name, (path, a, sec, xf) in P.LOOPS.items():
    if name == 'hum':
        x, n = loop(path, a, sec, xf); x = x.mean(1)[:, None]; ch = 1
    else:
        x, n = loop(path, a, sec, xf); ch = 2
    encode(x.reshape(-1), name, ch=ch, kbps=80 if ch == 2 else 56)
    files[name] = {'p': P.PRIORITY.get(name, 1) + 1, 'd': sec}
    loops[name] = {'n': n}
    credits[name] = dict(path=path, a=a, b=a + sec + xf)

with open(os.path.join(DEV, 'src', 'sfx_manifest.js'), 'w') as f:
    f.write('// generated by sfx/build_sfx.py: sound files, the candidate sets per slot, loop lengths (samples at 44.1 kHz)\n')
    f.write('export const SFX = ' + json.dumps({'files': files, 'slots': slots, 'loops': loops}, separators=(',', ':')) + ';\n')

# pack4.js: every sound as base64, same scheme as the asset packs
total = 0
with open(os.path.join(DEV, '..', 'pack4.js'), 'w') as o:
    o.write('window.__AP=window.__AP||{};\n')
    for name in files:
        b = open(os.path.join(OUT, name + '.mp3'), 'rb').read(); total += len(b)
        o.write(f'__AP["sfx/{name}.mp3"]="{base64.b64encode(b).decode()}";\n')
print(f'{len(files)} files, {total / 1e6:.2f} MB mp3, pack4.js {os.path.getsize(os.path.join(DEV, "..", "pack4.js")) / 1e6:.2f} MB')

# credits
meta = {}
for root, _, fs in os.walk(os.path.join(SRC, 'fs')):
    if 'meta.json' in fs:
        for m in json.load(open(os.path.join(root, 'meta.json'))): meta[m['id']] = m
used = {}
for name, info in credits.items():
    p = info['path']
    if p.startswith('fs/'):
        sid = os.path.basename(p).split('.')[0]; m = meta.get(sid, {})
        key = f"Freesound #{sid}: \"{m.get('title', '?')}\" by {m.get('user', '?')} — https://freesound.org/s/{sid}/"
    else:
        slug = p.split('/')[0]
        key = f"OpenGameArt: {P.OGA.get(slug, slug)} — https://opengameart.org/content/{slug}"
    used.setdefault(key, []).append(name)
os.makedirs(os.path.join(DEV, '..', 'docs', 'audio'), exist_ok=True)
with open(os.path.join(DEV, '..', 'docs', 'audio', 'CREDITS.md'), 'w') as f:
    f.write('# Sound credits\n\nEvery recording in `pack4.js` is CC0 (public domain dedication): no attribution is required, it is given anyway.\n')
    f.write('Music credits: see MUSIC.md.\n\n')
    f.write('Clips were cut, trimmed, cleaned (high-pass), loudness-matched and re-encoded by `dev/sfx/build_sfx.py`; slot -> clip choices live in `dev/sfx/picks.py`.\n\n')
    for key in sorted(used):
        f.write(f'- {key}  \n  used in: {", ".join(sorted(used[key]))}\n')
