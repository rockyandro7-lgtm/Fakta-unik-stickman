"""Amplop suara untuk gerak mulut tokoh (lip sync), dipakai talkAt() di tokoh3d.js.

Pakai dari folder episode:  python <repo>/fakta-unik/tools/sync/mulut.py [audio/vo.wav] [web/vo_env.js]
build.ps1 menjalankannya otomatis bila web/index.html memuat vo_env.js.

audio/vo.wav punya timeline yang sama dengan video (audio_lib menaruhnya di detik 0).
Per frame (30 fps) dihitung keras-pelan suara di pita bicara 250-3500 Hz, lalu dinormalisasi 0..100
(0 = mulut tertutup, 100 = terbuka penuh). Mulut membuka cepat, menutup sedikit lebih pelan,
dan mendahului suara satu frame (seperti animasi bibir pada umumnya).
"""
import sys
import numpy as np
import soundfile as sf
from scipy import signal

FPS = 30
src = sys.argv[1] if len(sys.argv) > 1 else 'audio/vo.wav'
out = sys.argv[2] if len(sys.argv) > 2 else 'web/vo_env.js'

x, sr = sf.read(src)
if x.ndim > 1:
    x = x.mean(1)
b, a = signal.butter(4, [250 / (sr / 2), 3500 / (sr / 2)], 'band')
y = signal.filtfilt(b, a, x)

n = int(np.ceil(len(y) / sr * FPS)) + 2
half = int(.0225 * sr)
db = np.full(n, -120.0)
for i in range(n):
    c = int(i / FPS * sr)
    seg = y[max(0, c - half):c + half]
    if len(seg):
        db[i] = 10 * np.log10(np.mean(seg ** 2) + 1e-12)

voiced = db[db > db.max() - 40]
ref = np.percentile(voiced, 95)
v = np.clip((db - (ref - 28)) / 28, 0, 1) ** 1.4   # 100 hanya di suku kata terkeras; jeda antarsuku kata jelas menutup

o = np.zeros(n)
for i in range(n):
    o[i] = max(v[i], o[i - 1] * .55 if i else 0)
o = np.concatenate([o[1:], [0]])          # mendahului suara satu frame

vals = ','.join(str(int(round(q * 100))) for q in o)
with open(out, 'w', encoding='utf-8') as f:
    f.write('// dibuat fakta-unik/tools/sync/mulut.py dari %s: bukaan mulut 0..100 per frame\n' % src)
    f.write('const VO_ENV = { fps: %d, v: [%s] };\n' % (FPS, vals))
print('mulut: %d frame, %.1f dtk -> %s' % (n, n / FPS, out))
