"""Ukur seberapa keras dan seberapa sering efek bunyi (SFX) dibanding suara narator.
Jalankan dari folder episode:  python ../../fakta-unik/tools/sync/cek_sfx.py
Tidak menulis audio/mix.wav (finish() diganti pengukur).

Keluaran:
  events        = jumlah bunyi (onset yang berjarak > 60 ms digabung jadi satu)
  per10s        = rata-rata bunyi per 10 detik, dan puncak terpadat di jendela 10 detik
  gap<0.35      = berapa kali dua bunyi berjarak kurang dari 0,35 dtk
  sfx-vo dB     = kekerasan SFX saat narator bicara dibanding kekerasan bicara biasa (median dan 95%; 0 dB = sama keras)
  tutup%        = persen waktu bicara di mana SFX hanya < 6 dB di bawah narator (narator mulai tertutup)
"""
import sys, os, runpy, numpy as np
sys.path.insert(0, os.getcwd())
import audio_lib as AL

EV = []
_place = AL.place
def place(buf, x, at, g=1.0):
    if buf is getattr(AL, "sfx", None):
        if g > 0 and np.max(np.abs(x)) * g > 1e-3: EV.append(AL.toNew(at))
    return _place(buf, x, at, g)
AL.place = place

def measure(music, sfx, music_gain=.22, sfx_gain=.7):
    import soundfile as sf
    from scipy import signal
    SR = AL.SR; N = len(sfx)
    vo, vsr = sf.read('audio/vo.wav')
    if vo.ndim > 1: vo = vo.mean(1)
    vo = signal.resample_poly(vo, SR, vsr); vo = AL.hp(vo, 90)
    envv = np.abs(signal.hilbert(vo)); envv = AL.lp(envv, 20)
    gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
    vo = vo / np.max(np.abs(vo)) * .9
    VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
    venv = AL.lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
    S = AL.sfx_bus(sfx * sfx_gain, VO, vtrack) if hasattr(AL, 'sfx_bus') else sfx * sfx_gain   # mesin lama: tanpa pembatas
    w = int(.05 * SR); k = N // w
    rms = lambda a: np.sqrt(np.mean(a[:k * w].reshape(k, w) ** 2, 1) + 1e-12)
    rv, rs = rms(VO), rms(S)
    vt = AL.lp(np.abs(VO), 6)[:k * w:w] > .05 * .5       # narator sedang bicara (jeda antarkata ikut dihitung)
    ref = np.median(rv[vt])                                 # kekerasan bicara biasa
    d = 20 * np.log10(rs[vt] / ref)
    ev = sorted(EV); on = []
    for t in ev:
        if not on or t - on[-1] > .06: on.append(t)
    on = np.array(on); dur = N / SR
    dens = max(np.sum((on >= a) & (on < a + 10)) for a in np.arange(0, max(dur - 10, .1), .5))
    gaps = np.diff(on)
    print(f"{os.path.basename(os.getcwd()):18s} events {len(on):4d}  per10s {len(on) / dur * 10:5.1f} (puncak {dens:3d})  gap<0.35 {np.sum(gaps < .35):4d}  "
          f"sfx-vo dB median {np.median(d):6.1f}  p95 {np.percentile(d, 95):6.1f}  tutup% {100 * np.mean(d > -6):5.1f}")
AL.finish = measure

class _Stop(Exception): pass
script = sys.argv[1] if len(sys.argv) > 1 else 'audio.py'
src = open(script, encoding='utf-8').read()
# sfx_lib.selesai memanggil finish lewat namespace-nya sendiri; muat ulang supaya memakai pengukur
import importlib
if os.path.exists('sfx_lib.py'):
    import sfx_lib; importlib.reload(sfx_lib); sfx_lib.finish = measure; sfx_lib.place = place
runpy.run_path(script, init_globals={}, run_name='__main__')
