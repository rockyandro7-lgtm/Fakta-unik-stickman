# Cek semua wt(baris, 'kata', d, n) di web/shots.js dan W(baris, 'kata', d, n) di audio.py terhadap audio/words_new.json.
# Pakai: python fakta-unik/engine/tools/win/cek_kata.py <nama-episode> [--daftar]
import json, re, sys, os
ep = os.path.join('episodes', sys.argv[1]); n_ = lambda x: ''.join(c for c in x.lower() if c.isalnum())
WD = json.load(open(os.path.join(ep, 'audio/words_new.json'), encoding='utf-8')); L = {}
for w in WD: L.setdefault(w['line'], []).append((n_(w['w']), w['s']))
if '--daftar' in sys.argv:
    for i in sorted(L): print(i, ' '.join(f"{a}@{s:.2f}" for a, s in L[i]))
bad = 0
for f, fn in (('web/shots.js', 'wt'), ('audio.py', 'W')):
    p = os.path.join(ep, f)
    if not os.path.exists(p): continue
    for m in re.finditer(r"(?<![\w.])" + fn + r"\((\d+), '([^']+)'(?:, ([-\d.]+))?(?:, (\d+))?\)", open(p, encoding='utf-8').read()):
        i, k, n = int(m[1]), n_(m[2]), int(m[4] or 0)
        if sum(a == k for a, _ in L.get(i, [])) <= n: bad += 1; print(f"{f}: {m[0]} tidak ada")
print('kata cocok semua' if not bad else f'{bad} kata salah')
