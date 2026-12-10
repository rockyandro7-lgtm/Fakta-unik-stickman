# Mitos Rumahan: motor dipanasin 15 menit tiap pagi (motor injeksi cukup semenit; mesin lebih cepat anget dibawa jalan pelan; idle lama cuma buang bensin), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung, angka "15" (10-12-2026).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json. Sinkron: tools/sync/tighten.py --keep .22 (tanpa atempo, 61,6 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 13)]
END = WD[-1]['e'] + .6

# ---- suara
def idle(dur, g=1.0, f=38, rough=0.0):           # mesin motor langsam (brum-brum)
    n = int(dur * SR); t = T(n); ph = 2 * np.pi * f * t + rough * 2 * np.sin(2 * np.pi * 3 * t)
    x = np.sign(np.sin(ph)) * .3 + np.sin(2 * ph) * .3 + bp(rng.standard_normal(n), 80, 600) * .25
    x = lp(x, 900) * (1 + .3 * np.sin(2 * np.pi * 7 * t)); return x * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .45 * g
def rev(dur=.8, g=1.0):                          # brrm (gas ditarik)
    n = int(dur * SR); t = T(n); f = 40 + 70 * np.sin(np.pi * t / dur); ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sign(np.sin(ph)) * .4 + bp(rng.standard_normal(n), 100, 900) * .3, 1200) * np.sin(np.pi * t / dur) * .7 * g
def ride(dur, g=1.0):                            # motor melaju
    n = int(dur * SR); t = T(n); ph = 2 * np.pi * 62 * t
    return lp(np.sign(np.sin(ph)) * .25 + bp(rng.standard_normal(n), 200, 1500) * .3, 1500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .4 * g
def sputter(dur=1.2, g=1.0):                     # tek.. tek.. mesin batuk lalu mati
    out = np.zeros(int(dur * SR))
    for k, tt in enumerate([0, .22, .5, .85]):
        n = int(.12 * SR); t = T(n); x = lp(np.sign(np.sin(2 * np.pi * 45 * t)) * .5 + rng.standard_normal(n) * .3, 800) * np.exp(-t * 25)
        place(out, x, tt, .8 - .15 * k)
    return out * g
def pourl(dur=1.4, g=1.0):                       # bensin dituang (gluk-gluk)
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .1:
        n = int(.08 * SR); t = T(n); f = 300 + 200 * rng.random(); place(out, np.sin(2 * np.pi * f * (1 + 2 * t) * t) * np.exp(-t * 30) * .5, tt, 1); tt += .09 + .05 * rng.random()
    return lp(out + bp(rng.standard_normal(len(out)), 800, 3000) * .05, 3000) * g
def click(g=1.0):
    n = int(.05 * SR); t = T(n); return (hp(rng.standard_normal(n), 2000) * np.exp(-t * 300) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 200) * .5) * g
def huff(g=1.0):
    n = int(.35 * SR); t = T(n); return bp(rng.standard_normal(n), 400, 1800) * np.sin(np.pi * t / .35) * .5 * g
def clocktick(dur=2.0, rate=8, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * rate)): place(out, tick(), k / rate, .5)
    return out * g
def steps(dur, rate=3.0, g=1.0):                 # langkah kaki (jogging / dorong motor)
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * rate)): place(out, thud(110, .08, .5), k / rate, .5)
    return out * g
def hum(dur=1.0, g=1.0):                         # pancaran injektor (desis halus)
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 3000, 8000) * .15 * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .2) * g

# ---- transisi
WHIP = [B[1], B[2], B[3], B[4], B[5], B[6], B[7], B[8], B[9], B[10], W(10, 'sisanya'), B[12]]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [W(12, 'tapi'), W(12, 'besok')]: place(sfx, whoosh(.6, up=False), tt - .3, .18)
for tt in [W(9, 'ada'), B[11]]: place(sfx, riser(.7) * .6, tt - .5, .3); place(sfx, sparkle_sfx(), tt, .2)

# ===== 0 hook: motor Budi brum-brum di garasi, Rani melaju pergi
place(sfx, idle(4.4, 1.0), 0, .5); place(sfx, ride(1.6), 0, .45); place(sfx, whoosh(.6), .1, .2)
place(sfx, pop(500), W(0, 'udah'), .2); place(sfx, boing(260, .4), W(0, 'masih'), .3)
# 1 "kayak orang, harus pemanasan"
place(sfx, idle(4.8, .7), B[1], .4); place(sfx, pluck(660, .4), W(1, 'kayak'), .25); place(sfx, boing(400, .4), W(1, 'orang'), .25)
place(sfx, pop(700), W(1, 'pemanasan'), .25); place(sfx, chime(1046, .5) * .6, W(1, '15'), .35); place(sfx, clocktick(.8, 8), W(1, '15'), .3)
# 2 Rani: semenit, langsung jalan pelan
place(sfx, click(), W(2, 'nyalain'), .6); place(sfx, rev(.7), W(2, 'nyalain') + .05, .5); place(sfx, idle(1.4, .5, 44), W(2, 'nyalain') + .3, .3)
place(sfx, clocktick(1.0, 10), W(2, 'nyalain'), .3); place(sfx, chime(1568, .4) * .5, W(2, 'semenit'), .3)
place(sfx, ride(1.8, .8), W(2, 'langsung'), .45)
# 3 Budi yakin: pasti rewel
place(sfx, idle(3.8, .6), B[3], .35); place(sfx, pop(600), W(3, 'mesinmu'), .25)
place(sfx, sputter(.9, .6), W(3, 'pasti'), .4); place(sfx, boing(180, .5), W(3, 'rewel'), .3)
# 4 Senin: bensin sebotol sama persis
place(sfx, chime(1320, .5) * .5, B[4], .3); place(sfx, pourl(1.6), W(4, 'diisi'), .55)
place(sfx, pop(500), W(4, 'sebotol'), .25); place(sfx, sparkle_sfx(), W(4, 'sama'), .3)
# 5 brum-brum di tempat, sarapan; bensin turun
place(sfx, idle(4.8, 1.0, 36), B[5], .5)
for k in range(3): place(sfx, rev(.5, .7), W(5, 'brumbrum') + k * .35, .35)
place(sfx, chime(1046, .3) * .4, B[5] + 1.6, .25); place(sfx, chime(1046, .3) * .4, B[5] + 3.2, .25)
place(sfx, pop(400), W(5, 'sarapan'), .25)
# 6 Kamis: mogok, bensin habis
place(sfx, ride(1.6), B[6], .45); place(sfx, sputter(1.3), W(6, 'mogok') - .3, .7); place(sfx, thud(70, .4, .7), W(6, 'mogok') + .5, .45)
place(sfx, boing(150, .7), W(6, 'habis'), .35); place(sfx, tick(), W(6, 'habis'), .4); place(sfx, tick(), W(6, 'habis') + .2, .4)
# 7 motor Rani lewat, halus
place(sfx, ride(2.4, 1.0), B[7] - .3, .45); place(sfx, sparkle_sfx(), W(7, 'halus'), .3)
# 8 nempelin kuping: sunyi halus
place(sfx, idle(4.0, .35, 46), B[8], .3); place(sfx, pop(300), W(8, 'kuping'), .25); place(sfx, chime(880, .8) * .4, W(8, 'nggak'), .3)
# 9 injeksi: sensor, ngatur bensin
place(sfx, pluck(660, .4), B[9], .25); place(sfx, chime(1568, .5) * .5, W(9, 'injeksi'), .3)
place(sfx, pop(800), W(9, 'sensor'), .3); place(sfx, boing(240, .4), W(9, 'dingin'), .25)
place(sfx, hum(2.0), W(9, 'ngatur'), .35); place(sfx, sparkle_sfx(), W(9, 'sendiri'), .3)
# 10 semenit cukup; jalan pelan vs didiemin
place(sfx, clocktick(.8, 10), B[10], .3); place(sfx, chime(1760, .5) * .6, W(10, 'cukup'), .35)
place(sfx, ride(4.6, .7), W(10, 'sisanya'), .3); place(sfx, idle(4.6, .5), W(10, 'sisanya'), .25)
place(sfx, riser(1.2) * .5, W(10, 'cepat') - .4, .3); place(sfx, pop(700), W(10, 'pelan'), .25); place(sfx, boing(170, .6), W(10, 'didiemin'), .3)
# 11 gerak pelan, bukan duduk diam
place(sfx, steps(2.6, 3.2), B[11], .45); place(sfx, chime(1320, .4) * .5, W(11, 'gerak'), .3)
place(sfx, thud(100, .25, .5), W(11, 'bukan'), .4); place(sfx, scribble(.25), W(11, 'diam'), .35); place(sfx, clocktick(.6, 8), W(11, '15'), .3)
# 12 dorong motor, kebiasaan
place(sfx, steps(2.6, 2.2), B[12], .4); place(sfx, huff(), W(12, 'dorong'), .5); place(sfx, huff(), W(12, 'warung'), .5)
place(sfx, pop(500), W(12, 'kebiasaan'), .25); place(sfx, clocktick(1.0, 8), W(12, 'susah'), .3)
# loop: motor Budi sudah brum-brum lagi (bertemu awal video)
place(sfx, idle(END - W(12, 'besok') + .1, .8), W(12, 'besok'), .45)

# musik: playful minor saat kebiasaan Budi, sneak saat mogok + uji, mayor saat penjelasan
playful(.15, B[6] - .1, DM, .55)
sneak(B[6], B[9], .55)
playful(B[9], END, DMAJ, .5)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
