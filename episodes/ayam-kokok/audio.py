# Mitos Rumahan: ayam berkokok sebelum terang (jam di badan ayam, bukan matahari; yang paling berkuasa berkokok duluan), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung, angka dieja (7-12-2026, ~857 kredit).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json -> merge.json. Sinkron: tools/sync/tighten.py --keep .26 -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 12)]
END = WD[-1]['e'] + .6

# ---- suara
def crow(f0=520, g=1.0, long=.7):              # KU-KU-RU-YUUUK: 4 suku kata, nada naik lalu turun bergetar
    sy = [(.0, .11, 1.0), (.15, .11, 1.12), (.30, .12, 1.25), (.47, long, 1.3)]
    out = np.zeros(int((.5 + long + .1) * SR))
    for t0, d, k in sy:
        n = int(d * SR); t = T(n); last = d > .3
        f = f0 * k * (1 + (.12 * np.sin(np.pi * t / d) if not last else (.08 - .35 * (t / d) ** 2))) * (1 + .02 * np.sin(2 * np.pi * 28 * t))
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = sum(np.sin(ph * h) / h ** .9 for h in range(1, 7)) * .35 + bp(rng.standard_normal(n), 1200, 3500) * .15
        x = bp(x, 400, 4200) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / (.05 if last else .025))
        i = int(t0 * SR); out[i:i + n] += x[:len(out) - i]
    return out * g
def cluck(g=1.0):                               # "KOK!" pendek
    n = int(.12 * SR); t = T(n); f = 700 * (1 - .4 * t / .12); ph = 2 * np.pi * np.cumsum(f) / SR
    return bp(np.sign(np.sin(ph)) * .3 + np.sin(ph) * .4, 300, 3000) * np.exp(-t * 25) * g
def flap(dur=.4, g=1.0):                        # kepak sayap
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .06:
        n = int(.05 * SR); x = bp(rng.standard_normal(n), 300, 2000) * np.sin(np.pi * T(n) / .05) * .6; i = int(tt * SR); out[i:i + n] += x[:len(out) - i]; tt += .07
    return out * g
def cloth(dur=.5, g=1.0):                       # sarung dikibas / ditarik
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 400, 3000) * np.sin(np.pi * t / dur) ** 2 * .5 * g
def ticktock(t0, t1, g=1.0):
    tt = t0; k = 0
    while tt < t1: place(sfx, tick() * (1 if k % 2 else .7), tt, .3 * g); tt += .5; k += 1
def alarm(dur=.8, g=1.0):                       # KRIIING weker
    n = int(dur * SR); t = T(n); x = np.sign(np.sin(2 * np.pi * 2300 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * .25
    return hp(x, 1500) * np.minimum(1, (dur - t) / .05) * g
def growl(dur=.6, g=1.0):                       # KRUCUK perut
    n = int(dur * SR); t = T(n); f = 90 + 40 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    return lp(np.sin(ph) * (1 + .6 * np.sin(2 * np.pi * 13 * t)), 500) * np.sin(np.pi * t / dur) * .7 * g
def step(g=1.0):
    return thud(110, .1, .6)[:int(.1 * SR)].copy() * g
def steps(t0, t1, every=.3, g=1.0):
    tt = t0
    while tt < t1: place(sfx, step(), tt, .35 * g); tt += every
def crickets(t0, t1, g=1.0):                    # jangkrik malam (suasana)
    tt = t0
    while tt < t1:
        n = int(.06 * SR); t = T(n); x = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 60 * t) > 0) * np.sin(np.pi * t / .06) * .12
        place(sfx, x, tt, g); place(sfx, x, tt + .09, g * .8); tt += .55 + .3 * rng.random()

# ---- transisi
WHIP = [B[1], W(3, 'di'), W(3, 'tepat'), B[5], B[6], B[8], W(8, '2')]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[2], B[4], B[7], W(7, 'di'), B[9], B[10], B[11]]: place(sfx, whoosh(.6, up=False), tt - .3, .18)

# suasana malam
crickets(.1, B[2] - .2, .5); crickets(B[3], B[7] - .2, .45); crickets(B[11], END, .5)
# ===== 0 hook: sarung ditarik menutup kandang
place(sfx, cloth(.7), .0, .6); place(sfx, cloth(.5), W(0, 'sarung') - .1, .5)
place(sfx, pop(500), W(0, 'gelap'), .3)
place(sfx, pop(700), W(0, 'berkokok') - .05, .3); place(sfx, scribble(.25), W(0, 'nggak') + .25, .4)
# 1 Rani ngetawain
place(sfx, boing(330, .4), W(1, 'ngetawain'), .3)
place(sfx, pop(800), W(1, 'emang'), .3)
# 2 tiap pagi: si Jago berkokok duluan, ayam lain menoleh
place(sfx, crow(520, .55), W(2, 'mulai'), 1.0)
place(sfx, sparkle_sfx(), W(2, 'jago'), .35)
for k in range(3): place(sfx, pop(500 + k * 120), W(2, 'ayam') + .12 * (k + 1), .25)
# 3 jam 4: tik-tok, gelap, KUKURUYUK, Budi terbangun
ticktock(B[3] - .2, W(3, '4'), 1.0); place(sfx, chime(1760, .6) * .6, W(3, '4'), .4)
place(sfx, lp(rng.standard_normal(int(1.6 * SR)), 300) * .25, W(3, 'di'), .5)
place(sfx, crow(540, .75), W(3, 'kukuruyuk') - .05, 1.2); place(sfx, flap(.5), W(3, 'kukuruyuk') + .1, .5)
place(sfx, alarm(.9), W(3, 'tepat'), .35); place(sfx, boing(180, .5), W(3, 'tepat') + .05, .3); place(sfx, cloth(.6), W(3, 'tepat'), .4)
# 4 malam kedua: langkah Budi menggendong si Jago (protes kepak), masuk kandang belakang
steps(B[4] + .1, W(4, 'belakang') + .1, .3, 1.0)
place(sfx, flap(.4), W(4, 'jago'), .4); place(sfx, cluck(), W(4, 'jago') + .3, .4); place(sfx, cluck(), W(4, 'dipindah') + .2, .35)
place(sfx, thud(130, .2, .6), W(4, 'belakang') + .25, .35)
# 5 jam 4 lagi: weker, ayam nomor dua berkokok
place(sfx, alarm(.5), B[5], .25)
place(sfx, crow(600, .6), W(5, 'nomor') - .05, 1.15); place(sfx, flap(.4), W(5, 'nomor'), .4)
# 6 Budi lemas
place(sfx, boing(110, .8), W(6, 'lemas'), .35)
# 7 Nenek: memang (angguk), matahari dicoret, rontgen jam
place(sfx, pluck(660, .4), W(7, 'memang'), .3)
place(sfx, pop(400), W(7, 'matahari'), .3); place(sfx, scribble(.25), W(7, 'matahari') + .3, .45)
place(sfx, riser(1.0) * .5, W(7, 'di') - .1, .4)
ticktock(W(7, 'badannya'), B[8], 1.2); place(sfx, sparkle_sfx(), W(7, 'jam'), .4)
# 8 gelap atau terang: dua jam berbunyi bersamaan; garis waktu
place(sfx, alarm(1.0), W(8, 'bunyi'), .4); place(sfx, crow(560, .35, .45), W(8, 'bunyi') + .1, .6)
for k in range(5): place(sfx, pop(600 + k * 90), W(8, '2') + k * .08, .25)
place(sfx, chime(1320, .5) * .5, W(8, 'jam'), .35)
place(sfx, chime(1568, 1.0) * .6, W(8, 'pagi'), .4)
# 9 pangkat: Jago duluan (mahkota), yang lain menahan, lalu giliran
place(sfx, crow(520, .6), W(9, 'bunyi') - .05, 1.0)
place(sfx, sparkle_sfx(), W(9, 'berkuasa'), .45); place(sfx, chime(2093, .6) * .6, W(9, 'berkuasa'), .35)
place(sfx, lp(rng.standard_normal(int(.9 * SR)), 250) * .3, W(9, 'nahan'), .5)
for k in range(3): place(sfx, cluck() + 0, W(9, 'giliran') - .1 + k * .32, .5)
# 10 analogi: perut KRUCUK, weker berputar: jam 12
place(sfx, growl(.7), W(10, 'lapar') - .05, .7)
place(sfx, pop(300), W(10, 'belum'), .25)
place(sfx, whoosh(.3), W(10, 'jam', k=1) - .05, .3); place(sfx, alarm(.6), W(10, 'jam', k=1) + .3, .3)
# 11 loop: langkah Budi + sarung dilempar (bertemu bunyi sarung di awal video)
steps(B[11] + .05, END - .8, .3, .9)
place(sfx, cloth(.6), END - .65, .5)

# musik: misteri malam (sneak) saat sabotase, ringan saat penjelasan, ceria di akhir
sneak(.15, B[7] - .1, .5)
playful(B[7], B[10], DMAJ, .45)
playful(B[10], END, DMAJ, .55)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
