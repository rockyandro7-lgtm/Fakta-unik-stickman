# Mitos Rumahan: garam biar air cepat mendidih (garam malah menaikkan titik didih sedikit; gelembung cuma dipancing butiran kasar; panci bertutup yang menang), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung, angka dieja (7-12-2026, ~738 kredit).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json -> merge.json. Sinkron: tools/sync/tighten.py --keep .26 -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 11)]
END = WD[-1]['e'] + .6

# ---- suara
def sprinkle(dur=.9, g=1.0):                    # garam ditabur: butiran kecil berdesis
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .02:
        n = int(.008 * SR); x = hp(rng.standard_normal(n), 4000) * np.exp(-T(n) * 600) * (.3 + .7 * rng.random()); i = int(tt * SR); out[i:i + n] += x[:len(out) - i]; tt += .004 + .01 * rng.random()
    return out * np.minimum(1, (dur - T(len(out))) / .2) * g
def burble(dur=1.5, g=1.0, dens=1.0):           # gelembung air bergolak
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .05:
        n = int(.04 * SR); t = T(n); f = 300 + 700 * rng.random(); x = np.sin(2 * np.pi * f * (1 + 2.5 * t) * t) * np.exp(-t * 70) * .5
        i = int(tt * SR); out[i:i + n] += x[:len(out) - i]; tt += (.02 + .05 * rng.random()) / dens
    return lp(out, 2500) * g
def simmer(dur=1.0, g=1.0):                     # desis air panas pelan
    n = int(dur * SR); return bp(rng.standard_normal(n), 1500, 5000) * .12 * np.minimum(1, T(n) / .2) * np.minimum(1, (dur - T(n)) / .2) * g
def rattle(dur=1.2, g=1.0):                     # tutup panci bergetar
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .05:
        n = int(.03 * SR); t = T(n); x = (np.sin(2 * np.pi * 1900 * t) + .6 * np.sin(2 * np.pi * 3100 * t)) * np.exp(-t * 120) * .35 + hp(rng.standard_normal(n), 2500) * np.exp(-t * 200) * .3
        i = int(tt * SR); out[i:i + n] += x[:len(out) - i]; tt += .045 + .02 * rng.random()
    return out * g
def growl(dur=.6, g=1.0):                       # KRUCUK perut
    n = int(dur * SR); t = T(n); f = 90 + 40 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sin(ph) * (1 + .6 * np.sin(2 * np.pi * 13 * t)), 500) * np.sin(np.pi * t / dur) * .7 * g
def crowd(dur=2.0, g=1.0):                      # gemuruh penonton dari TV
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 1800) * (.6 + .4 * np.sin(2 * np.pi * .7 * t)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .25 * g
def slurp(dur=.4, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 4000) * np.sin(np.pi * t / dur) * (.4 + .6 * t / dur) * .5 * g

# ---- transisi
WHIP = [B[1], B[3], B[4], B[6], B[7], W(7, 'garam'), B[9]]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[2], B[5], W(10, 'soalnya')]: place(sfx, whoosh(.6, up=False), tt - .3, .18)

# desis kompor/air panas sepanjang adegan dapur
for a, b in [(0, B[7] - .1), (W(8, 'airnya'), B[10] + .5)]:
    tt = a
    while tt < b: place(sfx, simmer(1.2), tt, .5); tt += 1.0
# ===== 0 hook: garam ditabur ke panci
place(sfx, sprinkle(1.1), .0, .6); place(sfx, burble(.6, .4, .6), .5, .4)
place(sfx, pop(700), W(0, 'segenggam'), .25)
place(sfx, sparkle_sfx(), W(0, 'cepat'), .3)
# 1 bergolak, "Tuh kan!"
place(sfx, burble(2.6, 1.0, 2.2), W(1, 'airnya') - .1, .7); place(sfx, riser(.6) * .5, W(1, 'airnya') - .2, .35)
place(sfx, boing(440, .4), W(1, 'tuh'), .3)
# 2 tiga detik, diam lagi
for k in range(3): place(sfx, tick(), W(2, '3') + k * .45, .5)
place(sfx, burble(1.0, .5, 1.0), W(2, '3'), .35)
place(sfx, boing(160, .6), W(2, 'diam'), .3); place(sfx, pop(300), W(2, 'nggak'), .25)
# 3 TV bola, perut lapar
place(sfx, crowd(2.4), W(3, 'bola') - .2, .7); place(sfx, chime(1320, .4) * .5, W(3, '5'), .3)
place(sfx, growl(.7), W(3, 'belum') - .05, .8)
# 4 garam lagi: tabur, bergolak, diam
place(sfx, sprinkle(1.0), W(4, 'garam') - .1, .6)
place(sfx, burble(1.6, 1.0, 2.2), W(4, 'bergolak') - .2, .7)
place(sfx, boing(150, .6), W(4, 'diam'), .3)
# 5 panci Rani mendidih duluan, tutup bergetar
place(sfx, burble(2.0, .7, 1.6), W(5, 'malah') - .2, .5)
place(sfx, rattle(1.4), W(5, 'mendidih') - .1, .55); place(sfx, thud(120, .2, .5), W(5, 'mendidih'), .3)
# 6 Budi bengong
place(sfx, pluck(330, .5), W(6, 'bengong'), .25); place(sfx, pop(500), W(6, 'kurang'), .3)
# 7 termometer naik, garis didih bergeser sedikit
place(sfx, pluck(660, .4), W(7, 'kata'), .25)
place(sfx, riser(2.8) * .6, W(7, 'garam'), .35)
place(sfx, chime(1568, .6) * .6, W(7, 'sedikit'), .35); place(sfx, burble(.8, .5, 1.5), W(7, 'mendidih'), .35)
# 8 dunia mikro: gelembung lepas dari butir kasar
place(sfx, riser(.8) * .5, B[8] - .3, .3)
for k in range(8): place(sfx, pop(700 + 90 * k), W(8, 'kepancing') + k * .12, .25)
place(sfx, sparkle_sfx(), W(8, 'kasar'), .35)
place(sfx, boing(180, .5), W(8, 'belum'), .25)
# 9 tutup menahan panas
place(sfx, rattle(1.0, .7), W(9, 'rani'), .4); place(sfx, clang(700, .5) * .5, W(9, 'ditutup'), .3)
place(sfx, whoosh(.8, up=True), W(9, 'kabur') - .1, .3)
# 10 makan mi: ASIN
place(sfx, slurp(.4), B[10] + .1, .5); place(sfx, slurp(.35), B[10] + .6, .45)
place(sfx, boing(260, .6), W(10, 'keasinan'), .35); place(sfx, scribble(.2), W(10, 'keasinan') + .1, .35)
# loop: raup garam dari toples (bertemu taburan di awal video)
place(sfx, sprinkle(.4, .6), END - 1.1, .4)

# musik: ceria-tegang (playful minor) saat usaha Budi, sneak saat Rani menang, mayor saat penjelasan
playful(.15, B[5] - .1, DM, .55)
sneak(B[5], B[7], .55)
playful(B[7], END, DMAJ, .5)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
