# Mitos Rumahan: ikan amis dicuci berkali-kali tetap amis (asam jeruk nipis mengikat zat amis), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   4-12-2026: satu take, 62,4 dtk mentah, ~950 kredit. Timing: alignment kata dari hasil generate (bukan Scribe) -> scribe_raw.json; 134/134 kata cocok, merge.json kosong.
# Sinkron: tools/sync/tighten.py --keep 0.26 (tanpa atempo, 57,73 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 13)]
END = WD[-1]['e'] + .6
DIP = .82   # siklus celup ikan di shots.js (dipY)

def splash(g=1.0):
    n = int(.6 * SR); t = T(n); x = lp(rng.standard_normal(n), 2200) * np.exp(-t * 10) * .7
    for k in range(6): i = int((.05 + .07 * k) * SR); m = int(.06 * SR); x[i:i + m] += pop(500 + 300 * rng.random())[:m] * .3
    return x * .7 * g
def meow(f0=620):
    n = int(.6 * SR); t = T(n); f = f0 + 180 * np.sin(np.pi * t / .6) - 200 * t
    x = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in (1, 2, 3, 4)); return bp(x, 400, 4000) * env(n, .05, .5, 2) * .35
def spray(dur=.8):
    n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 3500) * np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .1) * .35
def sniff_sfx():
    n = int(.45 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 3500) * np.sin(np.pi * t / .45) ** 2 * .45
def cough():
    out = np.zeros(int(.8 * SR))
    for k in range(2): n = int(.22 * SR); t = T(n); place(out, (bp(rng.standard_normal(n), 300, 2500) * np.exp(-t * 14) + np.sin(2 * np.pi * 160 * t) * np.exp(-t * 20) * .5) * .6, k * .3)
    return out
def plung():
    n = int(.4 * SR); t = T(n); f = 900 * np.exp(-t * 6) + 200
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * .4 + lp(rng.standard_normal(n), 1500) * np.exp(-t * 20) * .2
def squeeze():
    n = int(.5 * SR); t = T(n); x = bp(rng.standard_normal(n), 1500, 6000) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 8 * t))) * np.exp(-t * 3) * .4
    return x
def flutter(dur):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 400, 2000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * t))) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .2) * .15
def squeak():
    n = int(.3 * SR); t = T(n); f = 1200 + 600 * np.sin(2 * np.pi * 6 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .01, .25, 2) * .25

# transisi whip
for tt in [B[1], B[3], B[4], B[5], B[6], B[7], B[8], B[9], B[10], B[11], W(12, 'jadi')]:
    place(sfx, whoosh(.36), tt - .22, .25)

# ===== 0-2 Budi mencuci: cipratan tiap celup (sama dengan dipY di shots.js)
k = 0
while True:
    tt = (k + .42) * DIP
    if tt > B[3]: break
    place(sfx, splash(.8), tt, .55); k += 1
place(sfx, sparkle_sfx(), W(0, 'lima'), .3); place(sfx, sniff_sfx(), W(0, 'masih') - .1, .7); place(sfx, boing(180, .45), W(0, 'masih') + .2, .35)
place(sfx, whoosh(.6), W(0, 'teras'), .35)
# 1 Rani
place(sfx, pop(700), W(1, 'tutup'), .4); place(sfx, chime(1318, .3), W(1, 'kurang'), .25)
# 2 kucing bermunculan
for i, key in enumerate(['sejak', 'rumah', 'jendela']):
    place(sfx, meow(560 + 80 * i), W(2, key) + .1, .5); place(sfx, pop(900), W(2, key), .35)
place(sfx, chime(1568, .4), W(2, 'kucing'), .3)
# 3 air es sejam, tetap amis, kucing keempat
for i in range(3): place(sfx, plung(), W(3, 'es') + i * .15, .6)
for i in range(6): place(sfx, tick(), W(3, 'sejam') - .1 + i * .12, .5)
place(sfx, sniff_sfx(), W(3, 'tetap'), .7); place(sfx, boing(160, .5), W(3, 'amis'), .4)
place(sfx, meow(700), W(3, 'empat'), .55); place(sfx, pop(900), W(3, 'empat') - .05, .4)
# 4 pengharum, batuk, kucing kelima
place(sfx, spray(W(4, 'jadi') - W(4, 'disemprot') + .1), W(4, 'disemprot'), .7); place(sfx, sparkle_sfx(), W(4, 'melati'), .35)
place(sfx, cough(), W(4, 'melati') + .05, .7)
place(sfx, meow(760), W(4, 'lima') + .1, .55); place(sfx, thud(140, .25, .6), W(4, 'lima') - .02, .5)
# 5 Ibu pulang, peras, tunggu, bilas
for i in range(4): place(sfx, thud(110, .15, .4), W(5, 'ibu') - .2 + i * .22, .35)
place(sfx, squeeze(), W(5, 'peras'), .7); place(sfx, chime(1760, .4), W(5, 'jeruk'), .3)
for i in range(5): place(sfx, tick(), W(5, 'tunggu') + i * .22, .45)
place(sfx, splash(1.0), W(5, 'dibilas') + .3, .7)
# 6 nyaris hilang, kucing bubar
place(sfx, sniff_sfx(), B[6], .6); place(sfx, chime(2093, .6), W(6, 'hilang'), .45); place(sfx, sparkle_sfx(), W(6, 'hilang'), .35)
for i in range(3): place(sfx, meow(820 + 60 * i), W(6, 'kucingkucingnya') + .15 + i * .12, .5)
place(sfx, whoosh(.5), W(6, 'bubar') - .1, .45)
# 7 Rani curiga, gelembung pikiran
place(sfx, sniff_sfx(), W(7, 'nggak'), .5); place(sfx, pop(900), W(7, 'itu'), .4); place(sfx, sparkle_sfx(), W(7, 'wangi'), .3)
# 8 Ibu: bukan; dunia mikro: zat terbang ke hidung
place(sfx, thud(90, .3, .8), W(8, 'bukan'), .6); place(sfx, scribble(.2), W(8, 'bukan') + .05, .5)
place(sfx, whoosh(.6), W(8, 'amis') - .3, .45)
for i in range(5): place(sfx, pop(700 + 80 * i), W(8, 'zat') + i * .08, .35)
place(sfx, chime(1318, .4), W(8, 'basa'), .35)
place(sfx, flutter(W(8, 'hidung') - W(8, 'gampang') + .4), W(8, 'gampang'), .7); place(sfx, sniff_sfx(), W(8, 'hidung') - .1, .8)
# 9 air membilas, zat terus keluar
place(sfx, waves(1.6) * .6, W(9, 'air') - .1, .6)
for i in range(6): place(sfx, pop(500 + 60 * i), W(9, 'terus') + i * .12, .35)
place(sfx, flutter(B[10] - W(9, 'dagingnya')), W(9, 'dagingnya'), .5)
# 10 asam mengikat
for i in range(4): place(sfx, pluck(880 + 110 * i, .3), W(10, 'asam') + i * .1, .35)
for i in range(4): place(sfx, tick(), W(10, 'ngiket') + i * .08, .7)
place(sfx, chime(1568, .4), W(10, 'ngiket'), .3)
for i in range(4): place(sfx, thud(150, .2, .5), W(10, 'terbang') + i * .06, .4)
# 11 balon + pemberat
place(sfx, squeak(), W(11, 'balon'), .5); place(sfx, thud(70, .4, 1.0), W(11, 'pemberat'), .8)
place(sfx, sparkle_sfx(), W(11, 'masih'), .3); place(sfx, boing(240, .4), W(11, 'naik'), .35)
# 12 minggu depan: jeruk habis
place(sfx, chime(1046, .5), B[12], .3); place(sfx, boing(150, .5), W(12, 'habis'), .4)
# loop: cipratan hook (waktu negatif)
for p in [-1.0 * DIP + .42 * DIP, .42 * DIP - 2 * DIP]:
    if END + p > W(12, 'jadi'): place(sfx, splash(.8), END + p, .5)

# musik: lucu-tegang saat trik gagal, ringan saat Ibu dan penjelasan
playful(.15, B[5] - .1, DM, .7)
playful(B[5], B[8], DMAJ, .65)
place(music, strings((50, 57, 62, 66), B[11] - B[8], .2), B[8])
playful(B[11], END, DM, .7)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
