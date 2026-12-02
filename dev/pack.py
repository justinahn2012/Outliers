# Packs every binary asset in dev/assets_src into base64 script files ../pack1.js..pack3.js
# (lets the game run on hosts that won't serve .glb/.hdr, e.g. claude.ai artifacts).
import os, base64, json
SRC = 'assets_src'; OUT = '..'
# the Meshy models ship in packs per act (pack8 Act 1, pack9 Act 2, pack10 Act 3) and pack11 (Moth's people), loaded only when needed
ACT_PACKS = {8: ['tug', 'informant', 'archivist', 'vat', 'rook', 'printer', 'p_ledgers', 'p_filecart', 'p_churn', 'p_luggage', 's_boxcar', 's_cabinet', 's_desk', 'auditor_m', 'art_n1.webp', 'art_n2.webp', 'art_n3.webp'],
             9: ['diver', 'orderly', 'lighthouse', 'corrector', 'p_barrier2', 'p_buoy', 'p_lobsterpot', 'p_gurney', 'p_medcart', 's_gaslamp', 's_cabinet', 's_desk', 'art_n4.webp', 'art_n5.webp', 'art_n6.webp'],
             10: ['deputy', 'weil', 'abacus', 'rook', 'camera', 'p_serverrack', 'p_filecart', 'p_strongbox', 'p_ticker', 'p_ledgers', 's_cabinet', 's_desk', 'art_n7.webp', 'art_n8.webp', 'art_n9.webp'],
             11: ['moth', 'unc_m1', 'unc_m2', 'unc_f1', 'unc_f2', 'kid', 'dash', 'informant', 's_tattoochair', 's_bench', 's_gaslamp', 'art_n0.webp', 'art_n10.webp', 'art_chart.webp']}
fn = lambda m: m if '.' in m else m + '.glb'   # models by key, other files (the title paintings) by name
MESHY = {fn(m) for v in ACT_PACKS.values() for m in v}
for n, ms in ACT_PACKS.items():
    with open(f'{OUT}/pack{n}.js', 'w') as o:
        o.write('window.__AP=window.__AP||{};\n')
        for m in ms: o.write(f'__AP[{json.dumps(fn(m))}]="{base64.b64encode(open(f"{SRC}/{fn(m)}","rb").read()).decode()}";\n')
    print(f'pack{n}.js', round(os.path.getsize(f"{OUT}/pack{n}.js")/1e6, 2), 'MB')
files = sorted(f for f in os.listdir(SRC) if f not in MESHY)
packs = [[], [], []]; sizes = [0, 0, 0]
for f in sorted(files, key=lambda f: -os.path.getsize(f'{SRC}/{f}')):
    i = sizes.index(min(sizes)); packs[i].append(f); sizes[i] += os.path.getsize(f'{SRC}/{f}')
for i, group in enumerate(packs):
    with open(f'{OUT}/pack{i+1}.js', 'w') as o:
        o.write('window.__AP=window.__AP||{};\n')
        for f in group:
            o.write(f'__AP[{json.dumps(f)}]="{base64.b64encode(open(f"{SRC}/{f}","rb").read()).decode()}";\n')
    print(f'pack{i+1}.js', round(os.path.getsize(f"{OUT}/pack{i+1}.js")/1e6, 2), 'MB')
