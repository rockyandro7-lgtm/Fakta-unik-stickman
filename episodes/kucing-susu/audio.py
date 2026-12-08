# Mitos Rumahan: kucing dikasih susu malah mencret (kucing dewasa kurang zat pencerna gula susu; gula yang tak tercerna menarik air ke usus), tanpa CTA. Cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung ("dua" ditulis huruf di prompt; caption "2" lewat merge.json).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json. Sinkron: tools/sync/tighten.py --keep .26 -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 11)]
END = WD[-1]['e'] + .6

def pour(dur=1.0, g=1.0):                        # susu dituang: gemericik
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 600, 3500) * (.6 + .4 * np.sin(2 * np.pi * 13 * t) ** 2)
    return x * np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .15) * .35 * g
def lap(n_lap=6, g=1.0):                         # kucing menjilat: klik basah berulang
    out = np.zeros(int((n_lap * .16 + .1) * SR))
    for k in range(n_lap):
        m = int(.05 * SR); t = T(m); x = (bp(rng.standard_normal(m), 1500, 5000) * np.exp(-t * 90) + np.sin(2 * np.pi * (700 + 80 * k % 3) * t) * np.exp(-t * 70) * .3)
        i = int(k * .16 * SR); out[i:i + m] += x
    return out * .7 * g
def buzz(dur=1.2, g=1.0):                        # lalat berdengung
    n = int(dur * SR); t = T(n); f = 220 + 25 * np.sin(2 * np.pi * 3 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * .2
    return lp(x, 1800) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .25 * g
def creak(dur=.6, g=1.0):                        # pintu dibuka
    n = int(dur * SR); t = T(n); f = 180 + 90 * t / dur
    return bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) + rng.standard_normal(n) * .3, 300, 2500) * np.sin(np.pi * t / dur) * .25 * g
def squelch(g=1.0):                              # bunyi becek
    n = int(.35 * SR); t = T(n); f = 260 - 180 * t / .35
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * .6 + bp(rng.standard_normal(n), 400, 2000) * np.exp(-t * 14) * .4) * g
def gurgle(dur=1.0, g=1.0):                      # perut/usus bergolak
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .1:
        m = int(.09 * SR); t = T(m); f = 120 + 160 * rng.random(); x = np.sin(2 * np.pi * f * t * (1 + t * 4)) * np.exp(-t * 30)
        i = int(tt * SR); out[i:i + m] += x[:len(out) - i]; tt += .05 + .08 * rng.random()
    return lp(out, 1200) * .5 * g
def drip(g=1.0):
    n = int(.12 * SR); t = T(n); return np.sin(2 * np.pi * (900 + 1200 * t / .12) * t) * np.exp(-t * 40) * .4 * g
def meow(g=1.0):                                 # meong pendek (sintetis)
    n = int(.45 * SR); t = T(n); f = 520 + 260 * np.sin(np.pi * t / .45)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return bp(x, 400, 3000) * np.sin(np.pi * t / .45) ** .7 * .35 * g

WHIP = [B[1], B[3], B[4], B[6], B[7], B[9]]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[2], B[5], B[10]]: place(sfx, whoosh(.6, up=False), tt - .3, .15)
for tt in [W(7, 'banyak'), W(8, 'ususnya')]: place(sfx, riser(.6) * .5, tt - .4, .3)
# 0 hook: susu dituang, kucing menjilat
place(sfx, pour(2.6), .0, .5); place(sfx, lap(10), .3, .4)
place(sfx, sparkle_sfx(), W(0, 'gemuk'), .3)
# 1 doyan, habis semenit
place(sfx, lap(8, 1.2), B[1] + .05, .5); place(sfx, meow(), W(1, 'habis') - .1, .5)
for k in range(5): place(sfx, tick(), W(1, 'semenit') + k * .12, .3)
place(sfx, chime(1568, .5) * .5, W(1, 'semenit') + .6, .3)
# 2 pagi, pintu dibuka, keset kena
place(sfx, tweet(), B[2] + .1, .2); place(sfx, creak(.6), W(2, 'keset') - .3, .5)
place(sfx, buzz(1.6), W(2, 'kena'), .5); place(sfx, squelch(), W(2, 'mencret'), .5); place(sfx, boing(150, .5), W(2, 'mencret') + .1, .3)
# 3 peringatan Ibu
place(sfx, thud(90, .3), W(3, 'peringatan'), .4); place(sfx, pluck(196, .5), W(3, 'sekali'), .3)
place(sfx, meow(.7), W(3, 'mampir'), .4)
# 4 curiga basi -> susu baru 2 mangkok
place(sfx, pluck(330, .4), W(4, 'curiga'), .25); place(sfx, boing(260, .4), W(4, 'basi'), .3)
place(sfx, sparkle_sfx(), W(4, 'baru'), .35); place(sfx, pour(1.4), W(4, 'sekalian') - .1, .5); place(sfx, pour(1.2), W(4, '2'), .5)
place(sfx, pop(700), W(4, 'mangkok'), .3)
# 5 mencret lagi, lebih parah
place(sfx, buzz(2.4, 1.3), B[5], .5); place(sfx, squelch(1.2), W(5, 'mencret'), .5)
place(sfx, thud(70, .4), W(5, 'lebih'), .5); place(sfx, squelch(1.4), W(5, 'parah'), .5)
# 6 bingung, suka banget
place(sfx, boing(220, .6), W(6, 'bingung'), .3); place(sfx, meow(), W(6, 'suka'), .4)
# 7 doyan belum tentu cocok; dunia susu
place(sfx, pluck(262, .5), W(7, 'doyan'), .3); place(sfx, chime(1046, .5) * .5, W(7, 'cocok'), .3)
place(sfx, gurgle(.8), W(7, 'nggak'), .4); place(sfx, pop(500), W(7, 'gula'), .3)
# 8 bayi menyusu; enzim mengunyah lalu makin sedikit
place(sfx, sparkle_sfx(), W(8, 'bayi'), .3); place(sfx, lap(6, .8), B[8] + .2, .35)
for k in range(6): place(sfx, pop(900 + 120 * (k % 3)), W(8, 'zat') + k * .22, .2)
place(sfx, thud(110, .4), W(8, 'disapih'), .35); place(sfx, pluck(147, .7), W(8, 'sedikit'), .3)
# 9 narik air -> mencret
for k in range(8): place(sfx, drip(), W(9, 'narik') + k * .14, .35)
place(sfx, gurgle(1.2, 1.3), W(9, 'usus') - .2, .5)
place(sfx, whoosh(.8), W(9, 'mencret') - .3, .6); place(sfx, squelch(1.2), W(9, 'mencret'), .4)
# 10 air putih, tetap mampir; loop: tuang susu lagi
place(sfx, drip(1.2), W(10, 'air'), .4); place(sfx, lap(6), W(10, 'air') + .3, .4)
place(sfx, meow(), W(10, 'mampir'), .45); place(sfx, chime(1568, .4) * .5, W(10, 'mampir') + .2, .25)
place(sfx, pour(.5), END - .33, .45)

playful(.15, B[2] - .1, DMAJ, .55)
sneak(B[2], B[7], .55)
playful(B[7], END, DM, .5)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
