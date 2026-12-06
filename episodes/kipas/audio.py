# Mitos Rumahan: kipas angin di kamar kosong (kipas mendinginkan orang, bukan ruangan), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung ("31" ditulis "tiga puluh satu").
#   6-12-2026: satu take, 63,5 dtk mentah, ~1006 kredit. Timing: alignment kata dari hasil generate (bukan Scribe) -> scribe_raw.json; merge.json menggabungkan "tiga puluh satu" -> "31"; 140/140 kata cocok.
# Sinkron: tools/sync/tighten.py --keep 0.26 (tanpa atempo, 59,88 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 13)]
END = WD[-1]['e'] + .6

def click(g=1.0):
    n = int(.08 * SR); t = T(n); return (hp(rng.standard_normal(n), 2500) * np.exp(-t * 120) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) * .6) * .7 * g
def hum(dur, g=1.0, f=96):
    n = int(dur * SR); t = T(n); x = (np.sin(2 * np.pi * f * t) * .4 + np.sin(2 * np.pi * 2 * f * t) * .15 + lp(rng.standard_normal(n), 900) * .9 + bp(rng.standard_normal(n), 300, 1400) * .35 * (1 + .2 * np.sin(2 * np.pi * 14 * t)))
    return x * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .3) * .22 * g
def spinup(dur=.8):
    n = int(dur * SR); t = T(n); f = 60 + 900 * (t / dur) ** .6
    return bp(rng.standard_normal(n), 200, 2500) * np.minimum(1, t / dur) * np.minimum(1, (dur - t) / .1) * .3 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .05
def flap():
    n = int(.16 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2200) * np.sin(np.pi * t / .16) ** 2 * .5
def step(g=1.0):
    n = int(.12 * SR); t = T(n); return (lp(rng.standard_normal(n), 600) * np.exp(-t * 40) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 35) * .5) * .5 * g
def sizzle(dur):
    n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 4000) * (.5 + .5 * rng.random(n) ** 8) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * .3
def coin():
    return chime(2637, .4) * .7 + chime(3136, .4) * .4
def tickfast(t0, t1, g=.5):
    tt = t0
    while tt < t1: place(sfx, tick(), tt, g); tt += .09

# transisi whip
for tt in [B[1], B[2], W(5, 'termometernya'), B[6], B[7], B[8], W(8, 'angin'), W(10, 'kipasnya'), B[11]]:
    place(sfx, whoosh(.36), tt - .22, .25)

# dengung kipas (saat kipas menyala dan terlihat/terdengar)
for a, b, g in [(.05, B[2], 1.0), (B[2], W(2, 'yang'), .5), (B[3], B[4], .8), (B[4], W(4, 'lagi'), .8), (W(4, 'lagi'), B[8], 1.2), (B[8], W(8, 'dia'), 1.2), (B[10], B[11], 1.3)]:
    place(sfx, hum(b - a, g), a, .5)

# ===== 0 hook: klik, kipas berputar
place(sfx, click(), .02, .8); place(sfx, spinup(.8), .06, .6)
place(sfx, pop(700), W(0, 'kosong'), .35)
for i in range(3): place(sfx, tick(), W(0, 'jam') + i * .14, .6)
place(sfx, chime(1318, .5), W(0, 'tiga'), .3)
place(sfx, sparkle_sfx(), W(0, 'adem'), .35)
# 1 Rani: celengan dingin
place(sfx, pop(900), W(1, 'emang') - .05, .4); place(sfx, coin(), W(1, 'dingin') + .2, .5); place(sfx, coin(), W(1, 'bisa') + .1, .4)
place(sfx, boing(260, .45), W(1, 'ditabung') + .2, .35)
# 2a papan KAMAR NENEK
place(sfx, thud(140, .2, .6), W(2, 'nenek'), .45); place(sfx, sparkle_sfx(), W(2, 'nenek') + .05, .3)
# 2b Nenek berjalan di kampung, gerah
tt = W(2, 'yang') - .1
while tt < W(2, 'gerah') - .1: place(sfx, step(.8), tt, .4); tt += .34
place(sfx, boing(150, .5), W(2, 'gerah'), .35)
for i in range(3): place(sfx, pop(500 + 70 * i), W(2, 'gerah') + .3 + i * .35, .25)
# 3 jam lima, jendela ditutup
tickfast(B[3], W(3, 'lima') + .3)
place(sfx, chime(1046, .4), W(3, 'lima') + .3, .25)
place(sfx, thud(90, .3, .9), W(3, 'jendela'), .7); place(sfx, clang(700, .5) * .4, W(3, 'jendela'), .3)
for i in range(3): place(sfx, tick(), W(3, 'kabur') + i * .13, .55)
# 4 jam tujuh, kipas kedua
tickfast(B[4], W(4, 'tujuh') + .3)
tt = W(4, 'jam') - .1
while tt < W(4, 'satu') - .1: place(sfx, step(), tt, .4); tt += .3
place(sfx, thud(120, .25, .7), W(4, 'satu'), .55)
place(sfx, click(), W(4, 'kipas') + .1, .7); place(sfx, spinup(.8), W(4, 'lagi'), .6)
# 5 jam sembilan, Nenek masuk, gerah, termometer tetap 31
tickfast(B[5], W(5, 'sembilan') + .4)
tt = W(5, 'nenek') - .1
while tt < W(5, 'kamar') + .3: place(sfx, step(.8), tt, .4); tt += .34
place(sfx, boing(140, .6), W(5, 'gerah'), .45)
place(sfx, tick(), W(5, 'tetap'), .5); place(sfx, chime(1568, .4), W(5, '31'), .3); place(sfx, boing(180, .45), W(5, 'derajat'), .3)
# 6 kipas bambu, adem
place(sfx, pop(800), W(6, 'ngeluarin') + .1, .4); place(sfx, sparkle_sfx(), W(6, 'bambu'), .35)
tt = W(6, 'ngipasin') - .1
while tt < B[7] - .1: place(sfx, flap(), tt, .45); tt += .21
place(sfx, chime(2093, .7), W(6, 'adem'), .4); place(sfx, sparkle_sfx(), W(6, 'adem'), .3)
# 7 Budi protes
place(sfx, boing(300, .35), W(7, 'protes'), .35); place(sfx, pop(1000), W(7, 'dua'), .4); place(sfx, pop(1200), W(7, 'tangan'), .4)
place(sfx, boing(120, .5), W(7, 'kalah'), .35)
for i in range(4): place(sfx, flap(), B[7] + .1 + i * .25, .2)
# 8 angin kipas nggak dingin (termometer terbawa angin)
place(sfx, waves(1.2) * .6, W(8, 'angin'), .4)
place(sfx, thud(90, .3, .8), W(8, 'nggak'), .55); place(sfx, scribble(.2), W(8, 'nggak') + .05, .5)
# 8-9 dunia mikro: keringat muncul, angin, menguap, panas dibawa pergi
place(sfx, whoosh(.6), W(8, 'dia') - .3, .4)
for i in range(5): place(sfx, pop(600 + 90 * i), W(8, 'keringat') - .1 + i * .08, .35)
place(sfx, waves(2.2) * .7, W(8, 'cepat') - .2, .45)
for i in range(5): place(sfx, sparkle_sfx(), W(8, 'nguap') + i * .15, .18)
for i in range(4): place(sfx, pluck(880 + 110 * i, .3), W(9, 'bawa') + i * .1, .3)
place(sfx, whoosh(.7, True), W(9, 'pergi'), .45)
place(sfx, chime(1760, .6), W(9, 'badan'), .4)
# 10 kamar kosong, mesin panas
place(sfx, thud(90, .3, .8), W(10, 'keringat'), .5); place(sfx, scribble(.2), W(10, 'keringat') + .05, .45)
place(sfx, sizzle(B[11] - W(10, 'mesinnya')), W(10, 'mesinnya'), .45); place(sfx, boing(160, .5), W(10, 'panas'), .35)
# 11 kipas tangan ke kursi kosong
tt = W(11, 'ngipasin') - .15
while tt < W(11, 'pakai'): place(sfx, flap(), tt, .4); tt += .21
place(sfx, thud(90, .3, .8), W(11, 'kosong'), .55); place(sfx, boing(240, .4), W(11, 'kosong') + .15, .3)
place(sfx, sparkle_sfx(), W(11, 'tangan'), .3)
# 12 loop: besoknya, Budi masuk lagi (langkah) menuju frame 0
place(sfx, chime(1046, .5), B[12], .3)
tt = END - 2.45
while tt < END - .55: place(sfx, step(), tt, .4); tt += .3

# musik: lucu-tegang selama "menabung dingin", ringan saat Nenek, lembut saat penjelasan
playful(.15, B[6] - .1, DM, .7)
playful(B[6], B[8], DMAJ, .65)
place(music, strings((50, 57, 62, 66), B[11] - B[8], .2), B[8])
playful(B[11], END, DM, .7)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
