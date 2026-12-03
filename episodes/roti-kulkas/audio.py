# Mitos Rumahan: roti tawar di kulkas malah cepat keras (retrogradasi pati: air kekunci, bukan kering), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung (3-12-2026, ~993 kredit).
# Timing: Scribe -> scribe_raw.json (~413 kredit) -> merge.json. Sinkron: tools/sync/tighten.py -> mapwords.py -> snaponset.py -> align_scribe.py.
# Waktu SFX mengikuti konstanta shots.js (HIT0, puls semprot, FLIP8, knocks K) supaya bunyi jatuh di frame yang sama dengan gambarnya.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
def WE(line, key, k=0):
    return [w['e'] for w in WD if w['line'] == line and n_(w['w']) == key][k]
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 14)]
END = WD[-1]['e'] + .6

# ---- suara
def knock(g=1.0):                             # roti keras diketok ke meja: TOK!
    x = thud(380, .14, .9)[:int(.14 * SR)].copy(); tk = tick(); x[:len(tk)] += tk * .7; return x * g
def psst(dur=.32, g=1.0):                     # semprotan air
    n = int(dur * SR); t = T(n); return hp(bp(rng.standard_normal(n), 2500, 9000), 1800) * np.minimum(1, t / .01) * np.exp(-t * 6) * .6 * g
def squish(dur=.35, g=1.0):                   # lembek / lepek: NYEK
    n = int(dur * SR); t = T(n); f = 260 * np.exp(-t * 3); ph = 2 * np.pi * np.cumsum(f) / SR
    return (lp(rng.standard_normal(n), 700) * .5 + np.sin(ph) * .4) * np.minimum(1, t / .01) * np.exp(-t * 7) * g
def slap(g=1.0):                              # lap basah ditepuk
    n = int(.12 * SR); t = T(n); return lp(rng.standard_normal(n), 1600) * np.exp(-t * 45) * .9 * g
def step(g=1.0):
    x = thud(110, .1, .6)[:int(.1 * SR)].copy(); return x * g
def steps(t0, t1, every=.28, g=1.0):
    tt = t0
    while tt < t1: place(sfx, step(), tt, .35 * g); tt += every
def sizzle(dur, g=1.0):                       # teflon panas kering: desis halus + letik kecil
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 3500) * .12 * (.7 + .3 * np.sin(2 * np.pi * 3 * t))
    for _ in range(int(dur * 10)):
        i = int(rng.random() * (n - 400)); x[i:i + 400] += hp(rng.standard_normal(400), 2500) * np.exp(-np.arange(400) / 60) * .5
    return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * g
def scrape(g=1.0):                            # sutil menggeser roti: SRET
    n = int(.26 * SR); t = T(n); return bp(rng.standard_normal(n), 1200, 5000) * np.sin(np.pi * t / .26) * .5 * g
def crack(g=1.0):                             # KRAK di awan pikiran
    out = np.zeros(int(.3 * SR))
    for k in range(4): place_raw(out, tick() * (1 - k * .2), k * .045)
    place_raw(out, thud(160, .2, .5), 0, .3)
    return out * g
def place_raw(buf, x, at, g=1.0):             # tanpa warp (untuk menyusun bunyi pendek)
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
def klik(g=1.0):                              # gembok terkunci / terbuka
    y = np.zeros(int(.08 * SR)); place_raw(y, tick() * 1.2, 0); place_raw(y, tick() * .8, .035); return y * g
def ping(g=1.0):                              # notifikasi grup chat
    return (chime(1568, .35) + np.pad(chime(2093, .35), (int(.08 * SR), 0))[:len(chime(1568, .35))]) * .6 * g
def munch(dur, g=1.0):                        # nyam nyam
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .2: place_raw(out, squish(.12, .6), tt); place_raw(out, tick() * .25, tt + .03); tt += .14 + .06 * rng.random()
    return out * g
def coldshimmer(dur, g=1.0):                  # dingin: kilau tinggi bergetar
    n = int(dur * SR); t = T(n); x = sum(np.sin(2 * np.pi * f * t + k) for k, f in enumerate((2637, 3136, 3951))) / 3
    return x * (.5 + .5 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .12 * g
def fridgehum(dur, g=1.0):
    n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 100 * t) * .2 + lp(rng.standard_normal(n), 300) * .3) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * g
def door(g=1.0):                              # pintu kulkas ditutup (karet menempel)
    x = thud(90, .25, .9).copy(); return lp(x, 900) * g

# ---- transisi (whip = whoosh sebelum batas shot)
WHIP = [B[1], B[2], B[3], W(3, 'rotinya'), B[4], W(4, 'luarnya'), B[5], W(5, 'malah'), B[6], W(6, 'terus'), B[7], B[8], W(8, 'rotinya'), B[9], B[10],
        W(11, 'paling'), B[12], W(12, 'kayak'), B[13], W(13, 'sisanya')]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
place(sfx, riser(.9) * .7, B[10] - .5, .3); place(sfx, whoosh(.7, up=False), W(10, 'bukan') - .3, .3)   # portal ke dunia mikro
place(sfx, whoosh(.6, up=False), B[11] - .3, .15); place(sfx, whoosh(.6, up=False), W(13, 'soalnya') - .3, .2)

# ===== 0 hook: TOK! x4, dengung kulkas, glint saat "kulkas"
HIT0 = [.08, W(0, 'keras') + .05, W(0, 'kayak') + .05, W(0, 'papan') + .08]
for i, h in enumerate(HIT0): place(sfx, knock(1.0 if i == 0 else .9), h, .85)
place(sfx, fridgehum(B[1] + .2), 0, .25)
place(sfx, sparkle_sfx(), W(0, 'kulkas') - .1, .3)
# 1 Rani ngakak, awan pikiran: kulkas nyedot
place(sfx, boing(330, .4), W(1, 'ngakak'), .3)
place(sfx, pop(700), W(1, 'kulkas') - .15, .4)
place(sfx, whoosh(.5), W(1, 'nyedot'), .3)
place(sfx, crack(.8), W(1, 'kering'), .5)
# 2 grup chat: notifikasi beruntun, jam berdetak
place(sfx, ping(), B[2] + .05, .5)
for k, key in enumerate(['lima', 'datang', 'roti']): place(sfx, pop(900 + 100 * k), W(2, key), .35)
tt = B[2] + .4
while tt < B[3] - .2: place(sfx, tick() * .8, tt, .35); tt += .5
# 3a lari ke warung, papan TUTUP jatuh; 3b tinggal sebungkus
steps(B[3] - .05, W(3, 'belum'), .18, 1.0)
place(sfx, clang(300, .6), W(3, 'belum') + .12, .3); place(sfx, thud(90, .3, .8), W(3, 'belum') + .12, .4)
place(sfx, boing(200, .5), W(3, 'buka'), .3)
place(sfx, scribble(.25), W(3, 'tinggal'), .4)
place(sfx, pop(400), W(3, 'sebungkus'), .35)
# 4a semprot x3, 4b NYEK lalu TOK TOK
for key in ['semprot', 'pakai', 'air']: place(sfx, psst(), W(4, key), .55)
place(sfx, squish(.4), W(4, 'lembek'), .6)
for h in [W(4, 'tetap') + .02, W(4, 'keras') + .05]: place(sfx, knock(), h, .8)
# 5a lap basah dililit, ditepuk; 5b lepek terkulai, TOK
place(sfx, whoosh(.4), B[5], .25)
tt = W(5, 'basah')
while tt < W(5, 'malah') - .1: place(sfx, slap(), tt, .4); tt += .35
place(sfx, squish(.5), W(5, 'lepek'), .6); place(sfx, boing(150, .5), W(5, 'lepek') + .15, .2)
for h in [W(5, 'tetap') + .02, W(5, 'keras') + .05]: place(sfx, knock(), h, .8)
# 6a Ibu lewat, ambil selembar dari bungkus; 6b TAP di teflon, desis
steps(B[6] - .3, W(6, 'ngambil') - .1, .3, .9)
place(sfx, scribble(.2), W(6, 'ngambil'), .35)
place(sfx, pluck(988, .3), W(6, 'selembar'), .3)
place(sfx, tick(), W(6, 'panas') - .2, .5)                                    # kenop kompor
TF = W(6, 'teflon') + .05
place(sfx, thud(240, .15, .6), TF, .5); place(sfx, tick(), TF, .5)
place(sfx, sizzle(W(8, 'rotinya') - TF + .3), TF, .45)
# 7 Budi panik: KRAK di awan pikiran
place(sfx, boing(400, .3), W(7, 'panik'), .3)
place(sfx, pop(600), W(7, 'bu') - .1, .35)
place(sfx, crack(), W(7, 'kering'), .6)
# 8a dibalik dua kali; 8b ditekan, mantul: BOING
FL0 = B[8] + .05; FLIP8 = [FL0, min(FL0 + .57, W(8, 'rotinya') - .5)]
for f in FLIP8: place(sfx, scrape(), f + .05, .5); place(sfx, thud(260, .12, .4), f + .3, .3)
place(sfx, squish(.25, .5), W(8, 'empuk'), .4); place(sfx, boing(240, .6), W(8, 'empuk') + .3, .5)
place(sfx, sparkle_sfx(), W(8, 'kayak'), .45)
# 9 Rani melongo, tetes air dicoret
place(sfx, boing(110, .6), W(9, 'melongo'), .3)
place(sfx, pop(1200), W(9, 'air') - .05, .4); place(sfx, scribble(.18), W(9, 'setetes'), .4)
# 10 roti keras = air kekunci: KLIK
place(sfx, pop(500), W(10, 'bukan'), .3)
place(sfx, chime(1320, .5), W(10, 'airnya'), .25)
place(sfx, klik(), W(10, 'kekunci') + .1, .7)
# 11a dingin: rantai merapat, KLIK; 11b papan suhu
place(sfx, coldshimmer(W(11, 'paling') - W(11, 'dingin')), W(11, 'dingin'), .5)
place(sfx, whoosh(.5, up=False), W(11, 'merapat') - .1, .3)
place(sfx, klik(), W(11, 'mengunci') + .1, .7)
place(sfx, pop(800), W(11, 'paling') + .05, .35)
place(sfx, chime(1760, .6), W(11, 'kulkas'), .35)
# 12a dipanasin: kunci lepas KLIK KLIK; 12b nasi dingin TOK, dikukus, pulen
place(sfx, riser(.8) * .6, W(12, 'dipanasin') - .2, .3)
place(sfx, klik(), W(12, 'lepas'), .7); place(sfx, klik(), W(12, 'lepas') + .25, .6)
place(sfx, sparkle_sfx(), W(12, 'lepas') + .3, .3)
place(sfx, knock(), W(12, 'keras') + .05, .8)
DK = W(12, 'dikukus')
place(sfx, clang(700, .5), DK + .2, .25)
place(sfx, hp(rng.standard_normal(int(1.2 * SR)), 2000) * np.minimum(1, T(int(1.2 * SR)) / .3) * np.exp(-T(int(1.2 * SR)) * 1.5) * .15, DK + .25, .5)
place(sfx, sparkle_sfx(), W(12, 'pulen'), .45)
# 13a lima teman makan: nyam nyam, ludes; 13b freezer
place(sfx, munch(W(13, 'ludes') - W(13, 'isinya') + .1), W(13, 'isinya') - .1, .45)
for k in range(5): place(sfx, pop(500 + 80 * k), W(13, 'ludes') - .15 + k * .06, .3)
place(sfx, fridgehum(W(13, 'soalnya') - W(13, 'sisanya')), W(13, 'sisanya'), .3)
place(sfx, scribble(.3), W(13, 'masuk'), .35)
place(sfx, coldshimmer(W(13, 'soalnya') - W(13, 'biar')), W(13, 'biar'), .5)
place(sfx, door(), W(13, 'soalnya') - .15, .5)
# 13c loop: Budi melangkah ke meja, pintu kulkas ditutup, ayunan pertama (TOK frame 0 ada di awal video)
place(sfx, fridgehum(END - W(13, 'soalnya')), W(13, 'soalnya'), .25)
steps(END - 1.55, END - .95, .3, .9)
place(sfx, door(.8), END - .9, .45)
place(sfx, whoosh(.3), END - .3, .3)

# musik: lucu-santai saat keadaan darurat, menegang saat Ibu & teflon, ringan saat penjelasan, ceria saat ludes
playful(.15, B[6] - .1, DMAJ, .6)
sneak(B[6], B[8], .6)
playful(B[8], B[10], DMAJ, .55)
place(music, strings((50, 57, 62, 66), B[13] - B[10], .2), B[10])
playful(B[13], END, DMAJ, .6)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
