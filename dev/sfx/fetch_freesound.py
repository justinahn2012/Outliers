import re, sys, os, subprocess, json, urllib.parse, html
# usage: fs.py <category> "<query>" [n]   -> downloads top-n CC0 hq previews (by downloads) into /tmp/sfxdl/fs/<category>/
cat, q = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 6
d = f'/tmp/sfxdl/fs/{cat}'; os.makedirs(d, exist_ok=True)
url = 'https://freesound.org/search/?q=' + urllib.parse.quote_plus(q) + '&f=license%3A%22Creative+Commons+0%22&s=Downloads+desc'
h = subprocess.run(['curl', '-s', '-m', '25', url], capture_output=True, text=True).stdout
items = re.findall(r'href="/people/([^"/]+)/sounds/(\d+)/" title="([^"]*)"', h)
prev = re.findall(r'cdn\.freesound\.org/previews/(\d+)/(\d+)_(\d+)-lq\.mp3', h)
pm = {sid: f'https://cdn.freesound.org/previews/{a}/{sid}_{u}-hq.mp3' for a, sid, u in prev}
seen = set(); meta = []
for user, sid, title in items:
    if sid in seen or sid not in pm: continue
    seen.add(sid)
    fn = f'{d}/{sid}.mp3'
    r=subprocess.run(['curl', '-s', '-m', '40', '--max-filesize', os.environ.get('MAXF','900000'), '-o', fn, pm[sid]]).returncode
    if r != 0 or not os.path.exists(fn) or os.path.getsize(fn) < 2000:
        if os.path.exists(fn): os.remove(fn)
        continue
    meta.append(dict(id=sid, user=user, title=html.unescape(title), file=fn))
    if len(meta) >= n: break
json.dump(meta, open(f'{d}/meta.json', 'w'), indent=1)
print(cat, len(meta), ' | '.join(m['title'][:40] for m in meta))
