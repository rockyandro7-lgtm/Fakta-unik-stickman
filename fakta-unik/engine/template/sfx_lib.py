"""Efek bunyi bersama (12-12-2026), dikumpulkan dari episode Kulkas/Kecoak/Garam. Pakai: from sfx_lib import *  (sesudah audio_lib)."""
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0): return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
NL = WD[-1]['line'] + 1
B = [0] + [LS(i) for i in range(1, NL)]
END = WD[-1]['e'] + .6
# Kepadatan SFX (pemilik 21-12-2026: "terkadang suaranya terlalu sering"). Satu bunyi tiap SFX_GAP detik paling rapat;
# bunyi yang jatuh lebih dekat ke bunyi yang sudah dipasang dilewati (yang dipasang duluan di audio.py menang,
# jadi tulis bunyi penting dulu, whooshes() paling akhir). Lapisan satu bunyi gabungkan dengan fit(), bukan P() bertumpuk.
# Ritme rapat (jam berdetak, langkah) buat jadi SATU bunyi: ticks(), langkah(), bukan for-loop P().
# force=True hanya untuk bunyi yang memang harus ada (punchline). Target: <= SFX_PER10 bunyi per 10 detik.
SFX_GAP = .45
SFX_PER10 = 10
EVENTS, SKIPPED = [], []
def P(x, at, g=1.0, force=False):
    if g <= 0: return
    t = toNew(at)
    if not force and any(abs(t - e) < SFX_GAP for e in EVENTS): SKIPPED.append(at); return
    EVENTS.append(t); place(sfx, x, at, g)
def fit(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs: out[:len(x)] += x
    return out
noise = lambda dur, f=900, dec=22: hp(rng.standard_normal(int(dur * SR)), f) * np.exp(-T(int(dur * SR)) * dec)
def klik(g=1.0): return fit(tick() * .7, noise(.05, 2500, 80) * .4) * g
def brrr(dur=1.0, g=1.0):
    n = int(dur * SR); t = T(n); f = 140 + 8 * np.sin(2 * np.pi * 22 * t)
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 22 * t))), 1500) * np.sin(np.pi * t / dur) * .35 * g
def knock(g=1.0, f=880):
    n = int(.09 * SR); t = T(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 60) * .5 + noise(.09, 1500, 70) * .4) * g
def crack(dur=.25, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(5): place(out, noise(.03, 2000, 120), k * dur / 6 + rng.uniform(0, .01), .7 - k * .1)
    return out * g
def drip(f=1400, g=1.0):
    n = int(.12 * SR); t = T(n); ff = f + 900 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t * 35) * .35 * g
def squish(dur=.4, g=1.0):
    n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 700) * (.5 + .5 * np.sin(2 * np.pi * 14 * t)) * np.sin(np.pi * t / dur) * .6 * g
def hiss(dur=.9, g=1.0):                         # CESSS / PSSHH
    n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 2500) * np.minimum(1, t / .01) * np.exp(-t * 3) * .55 * g
def hum(dur=2.5, g=1.0, f0=55):
    n = int(dur * SR); t = T(n); f = f0 + 3 * np.sin(2 * np.pi * .7 * t)
    x = sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 2, 3, 4)) * (.8 + .2 * np.sin(2 * np.pi * 9 * t))
    return lp(x, 900) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .35 * g
def ticks(dur, step=.07, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / step)): place(out, tick() * (1 - .4 * (k % 2)), k * step, .5)
    return out * g
def crunch(g=1.0):
    out = np.zeros(int(.22 * SR))
    for k in range(7): place(out, noise(.04, 3000, 90), k * .025, .8 - k * .08)
    return out * g
def bang(g=1.0): return fit(thud(90, .35, 1) * .8, noise(.25, 600, 18) * .6) * g
def pecah(g=1.0):                                # gelas pecah
    out = np.zeros(int(.7 * SR)); place(out, noise(.12, 2500, 30), 0, .9)
    for k in range(7): place(out, chime(2200 + 420 * rng.uniform(0, 5), .25), .02 + k * .05 + rng.uniform(0, .02), .35)
    return out * g
def gesek(dur=.4, g=1.0):                        # laci / gosok / gerakan kain
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 1500) * np.sin(np.pi * t / dur) * .4 * g
def trombone(g=1.0):
    out = []
    for f, d in ((233, .22), (220, .22), (207, .22), (196, .55)):
        n = int(d * SR); t = T(n); vib = 1 + .02 * np.sin(2 * np.pi * 6 * t) * (t > .2)
        out.append(sum(np.sin(2 * np.pi * f * h * vib * t) / h for h in (1, 2, 3)) * env(n, .02, d * 3, 2) * .25)
    return np.concatenate(out) * g
def tawa(dur=1.0, g=1.0, f0=340):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .17)):
        n = int(.12 * SR); t = T(n); f = f0 - 10 * k
        place(out, (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * env(n, .01, .08, 3) * .4, k * .17)
    return out * g
def siul(f0, f1, dur=.6, g=1.0):                 # siulan naik/turun (panik, jatuh)
    n = int(dur * SR); t = T(n); f = f0 + (f1 - f0) * t / dur
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) ** .5 * .25 * g
def gelembung_air(dur=1.5, g=1.0, rate=12):      # blub blub mendidih
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * rate)): place(out, drip(260 + 320 * rng.uniform()), k / rate + rng.uniform(0, .04), rng.uniform(.5, 1))
    return lp(out, 1400) * 1.6 * g
def desis(dur=1.2, g=1.0):                       # minyak panas / menggoreng
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 3500) * .22
    for k in range(int(dur * 26)): i = rng.integers(0, max(1, n - 400)); x[i:i + 400] += noise(.02, 2500, 160)[:400] * rng.uniform(.2, .9) if n > 900 else 0
    return x * np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .2) * g
def tuang(dur=1.2, g=1.0):                       # air dituang (nada naik)
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 500, 2600) * .5
    f = 380 + 420 * t / dur; return (x + np.sin(2 * np.pi * np.cumsum(f + 60 * np.sin(2 * np.pi * 17 * t)) / SR) * .12) * np.minimum(1, t / .06) * np.minimum(1, (dur - t) / .12) * g
def ting(g=1.0): return chime(2637, .6) * g
def seruput(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900 , 3800) * (.6 + .4 * np.sin(2 * np.pi * 38 * t)) * np.sin(np.pi * t / dur) * .5 * g
def langkah(n=3, step=.16, g=1.0, f=120):
    out = np.zeros(int((n * step + .2) * SR))
    for k in range(n): place(out, thud(f, .1, .5), k * step)
    return out * g
def cit(g=1.0):                                  # cicit tikus
    out = np.zeros(int(.3 * SR))
    for k in range(2): n = int(.09 * SR); t = T(n); place(out, np.sin(2 * np.pi * np.cumsum(3400 + 900 * np.sin(np.pi * t / .09)) / SR) * np.sin(np.pi * t / .09) * .3, k * .13)
    return out * g
def alarm_bunyi(dur=1.0, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .12)): n = int(.08 * SR); t = T(n); place(out, np.sign(np.sin(2 * np.pi * (1760 if k % 4 < 2 else 1480) * t)) * env(n, .003, .2, 3) * .16, k * .12)
    return lp(out, 5000) * g
def whooshes(times, g=.18):                      # hanya di pergantian adegan besar, bukan tiap kalimat
    for tt in times: P(whoosh(.36), tt - .22, g)
def selesai(segs, mg=.2, sg=.75):                # segs: [(t0, t1, 'p'|'s')]
    import audio_lib as AL
    m = np.zeros(N); AL.music = m
    for a, b, k in segs: (playful(a, b, DM, .8) if k == 'p' else sneak(a, b, .8))
    dur = N / SR; ev = sorted(EVENTS)
    puncak = max((sum(1 for e in ev if a <= e < a + 10) for a in np.arange(0, max(dur - 10, .1), .5)), default=0)
    print(f'SFX: {len(ev)} bunyi ({len(ev) / dur * 10:.1f} per 10 dtk, puncak {puncak}), {len(SKIPPED)} dilewati karena terlalu rapat')
    if len(ev) / dur * 10 > SFX_PER10: print(f'PERINGATAN: lebih dari {SFX_PER10} bunyi per 10 dtk; kurangi di audio.py')
    finish(lp(m, 6000), sfx, music_gain=mg, sfx_gain=sg)
