# Mitos Rumahan: goreng ikan meletup (yang meletup itu air, bukan minyak), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   30-11-2026: satu take, 58,6 dtk mentah, ~869 kredit. Timing: Scribe eleven_scribe_v1 -> scribe_raw.json (~358 kredit; 119/119 kata cocok, merge.json kosong).
# Sinkron: tools/sync/tighten.py --keep 0.26 (tanpa atempo, 54,68 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 12)]
END = WD[-1]['e'] + .6
T11E = W(11, 'jagajaga') + .5

# ---- rng yang sama dengan lib.js (xorshift) supaya letupan berkala di shots.js dan di suara jatuh di waktu yang sama
def jrng(seed):
    s = [(seed & 0xffffffff) or 1]
    def r():
        x = s[0]; x ^= (x << 13) & 0xffffffff; x ^= x >> 17; x ^= (x << 5) & 0xffffffff; s[0] = x
        return (x % 100000) / 100000
    return r
def pops_range(a, b, step, seed):
    R = jrng(seed); out = []; x = a
    while x < b:
        out.append(x); R(); R(); R(); x += step * (.75 + R() * .5)
    return out

# ---- suara
def crack(g=1.0):       # letupan minyak: retak tajam + desis singkat
    n = int(.35 * SR); t = T(n)
    x = hp(rng.standard_normal(n), 2200) * np.exp(-t * 38) * 1.2 + bp(rng.standard_normal(n), 3000, 9000) * np.exp(-t * 9) * .35
    x[:300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 40) * 1.6
    return x * .45 * g
def bigpop():           # letupan besar (DOR!)
    n = int(.6 * SR); t = T(n)
    return (hp(rng.standard_normal(n), 1500) * np.exp(-t * 22) * .9 + lp(rng.standard_normal(n), 300) * np.exp(-t * 18) * 1.2 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 20) * .6) * .6
def sizzle(dur, g=1.0, dens=60):   # gorengan: desis + kretek acak
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 2500, 9000) * .08 * (1 + .3 * np.sin(2 * np.pi * 1.3 * t))
    for k in range(int(dur * dens)):
        i = int(rng.random() * (n - 200)); x[i:i + 120] += rng.standard_normal(120) * np.exp(-np.arange(120) / 18) * (.15 + .25 * rng.random())
    return x * np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .25) * g
def teng():             # minyak kena kaca helm
    x = clang(1250, .7) * .45; p_ = pop(1800) * .3; x[:len(p_)] += p_; return x
def beep():
    n = int(.12 * SR); t = T(n); return np.sin(2 * np.pi * 1320 * t) * np.minimum(1, t / .005) * np.exp(-t * 18) * .35
def glug(dur=.9):        # minyak dituang
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * 9)): place(out, pop(180 + 60 * rng.random()) * .5, k / 9 + rng.random() * .03)
    return lp(out, 1500)
def splash():
    n = int(.6 * SR); t = T(n); x = lp(rng.standard_normal(n), 2200) * np.exp(-t * 10) * .7
    for k in range(6): i = int((.05 + .07 * k) * SR); m = int(.06 * SR); x[i:i + m] += pop(500 + 300 * rng.random())[:m] * .3
    return x * .7
def meow():
    n = int(.6 * SR); t = T(n); f = 620 + 180 * np.sin(np.pi * t / .6) - 200 * t
    x = sum(np.sin(2 * np.pi * np.cumsum(f * h) / SR) / h for h in (1, 2, 3, 4)); return bp(x, 400, 4000) * env(n, .05, .5, 2) * .35
def cecak():             # cicak: "cek cek cek"
    out = np.zeros(int(.7 * SR))
    for k in range(4): n = int(.05 * SR); t = T(n); place(out, np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 70) * .5 + hp(rng.standard_normal(n), 3000) * np.exp(-t * 90) * .3, k * .13)
    return out
def buzz(dur):           # nyamuk
    n = int(dur * SR); t = T(n); f = 560 + 40 * np.sin(2 * np.pi * 7 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5; return bp(x, 500, 3000) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * .08
def poof():
    n = int(.8 * SR); t = T(n); return (lp(rng.standard_normal(n), 1200) * np.exp(-t * 6) * .9 + whoosh(.8) * .5) * np.minimum(1, t / .01)
def boom(dur=1.6, g=1.0):
    n = int(dur * SR); t = T(n)
    rumble = lp(rng.standard_normal(n), 220) * np.exp(-t * 2.5); hit = lp(rng.standard_normal(n), 1200) * np.exp(-t * 12)
    sub = np.sin(2 * np.pi * (60 * np.exp(-t * .8) + 30) * t) * np.exp(-t * 3)
    return (rumble * 2.0 + hit * 1.0 + sub * .8) * np.minimum(1, t / .01) * .5 * g
def plok():
    a = thud(120, .3, .8) * .7; n = len(a); return a + lp(rng.standard_normal(n), 900) * np.exp(-T(n) * 14) * .5
def wipe(dur=.3):
    return lp(scribble(dur), 3500) * 1.2

# transisi whip
for tt in [B[1], B[2], W(2, 'api'), B[4], B[5], B[6], B[8], B[9], B[10], W(10, 'dan'), T11E]:
    place(sfx, whoosh(.36), tt - .22, .25)

# ===== 0 hook + 1-2 (Budi menggoreng): desis terus + letupan
place(sfx, sizzle(B[3] + .3, 1.0), 0, .9)
POP0 = [.5, 1.15, 1.8, 2.5, 3.05]
for p in POP0: place(sfx, crack(), p, .7)
place(sfx, bigpop(), W(0, 'meletup') - .04, 1.0)
for p in [W(0, 'kayak'), W(0, 'petasan'), W(0, 'petasan') + .22, W(0, 'petasan') + .44, W(0, 'petasan') + .66]: place(sfx, crack(1.3), p, .85)
for p in [W(0, 'petasan'), W(0, 'petasan') + .44]: place(sfx, bigpop(), p, .7)
place(sfx, sparkle_sfx(), W(0, 'helm'), .3)
# 1 Rani merekam
for p in pops_range(B[1] - .4, B[2] + .3, .55, 61):
    if p > 0: place(sfx, crack(.8), p, .5)
place(sfx, beep(), W(1, 'malah'), .6); place(sfx, beep(), W(1, 'ngerekam'), .6); place(sfx, chime(1568, .5), W(1, 'status'), .4)
# 2a minyak baru dituang, tetap meletup, TENG
place(sfx, sparkle_sfx(), W(2, 'baru'), .3); place(sfx, glug(.7), W(2, 'baru') + .05, .7)
place(sfx, bigpop(), W(2, 'tetap') - .02, 1.0); place(sfx, teng(), W(2, 'tetap') + .14, .8)
# 2b api dikecilin, KLIK, tetap meletup, TENG
place(sfx, tick(), W(2, 'dikecilin'), .9); place(sfx, tick(), W(2, 'dikecilin') + .15, .6)
place(sfx, bigpop(), W(2, 'tetap', k=1) - .02, 1.0); place(sfx, teng(), W(2, 'tetap', k=1) + .14, .8)
# 3 Ibu: desis tenang
place(sfx, sizzle(B[5] - B[3], .5, 12), B[3], .6)
place(sfx, pop(700), W(3, 'anehnya'), .35); place(sfx, sparkle_sfx(), W(3, 'wajan'), .25); place(sfx, chime(1318, .6), W(3, 'anteng'), .35)
# 4 curiga + gelembung pikiran
place(sfx, boing(260, .45), W(4, 'curiga'), .35); place(sfx, pop(900), W(4, 'ibu'), .4); place(sfx, sparkle_sfx(), W(4, 'minyak'), .4)
# 5 mengintip: kucing, cicak, nyamuk, Budi
place(sfx, meow(), W(5, 'kucing') + .1, .5); place(sfx, buzz(B[6] - W(5, 'cicak') + .3), W(5, 'cicak') - .3, .9)
place(sfx, cecak(), W(5, 'cicak') + .2, .6); place(sfx, pop(500), W(5, 'budi'), .4); place(sfx, sparkle_sfx(), W(5, 'helm'), .35)
# 6 dilap tisu
for k in range(5): place(sfx, wipe(.28), W(6, 'ngelap') + k * .34, .6)
place(sfx, sparkle_sfx(), W(6, 'tisu'), .25); place(sfx, chime(1760, .6), W(6, 'kering'), .45)
# 7 dicuci 3x
dunks = [W(7, 'barusan') + .05, W(7, 'dicuci') + .2, W(7, 'kali')]
for d in dunks: place(sfx, splash(), d + .12, .7)
place(sfx, sparkle_sfx(), W(7, 'paling'), .4)
# 8 Ibu: bukan minyak, tapi air
place(sfx, pop(800), W(8, 'yang'), .4); place(sfx, chime(1318, .4), W(8, 'bukan') + .05, .35)
place(sfx, boing(200, .5), W(8, 'airnya'), .4); place(sfx, thud(90, .3, .8), W(8, 'airnya') + .2, .5)
place(sfx, whoosh(.5), B[9] - .35, .4)
# 9 dunia mikro: minyak panas, tetes tenggelam, jadi uap
place(sfx, sizzle(B[10] - B[9], .5, 25), B[9], .6)
place(sfx, riser(W(9, 'uap') - W(9, 'jadi')) * .8, W(9, 'jadi'), .5)
place(sfx, poof(), W(9, 'uap') - .05, 1.0); place(sfx, boom(1.2, .6), W(9, 'uap') - .05, .6)
# 10a sendok -> galon
place(sfx, chime(2093, .4), W(10, 'sendok'), .3); place(sfx, poof() * .6, W(10, 'uap') - .05, .7)
place(sfx, pop(600), W(10, 'galon') - .05, .5); place(sfx, chime(1568, .6), W(10, 'galon'), .35)
# 10b uap melempar minyak, PLOK
place(sfx, riser(W(10, 'melempar') - W(10, 'dan')) * .6, W(10, 'dan'), .4)
place(sfx, boom(1.8, 1.1), W(10, 'melempar') - .05, .9)
for k in range(6): place(sfx, crack(1.1), W(10, 'melempar') + .05 + k * .14, .55)
place(sfx, plok(), W(10, 'manamana') + .25, .9)
# 11 besoknya: lap kering, ambil helm, KLAK
place(sfx, sizzle(END - B[11], .5, 20), B[11], .5)
for k in range(3): place(sfx, wipe(.25), B[11] + .2 + k * .35, .5)
place(sfx, chime(1760, .5), W(11, 'kering'), .4)
place(sfx, whoosh(.5), W(11, 'buat'), .5); place(sfx, clang(700, .5) * .5, W(11, 'jagajaga') + .2, .6); place(sfx, tick(), W(11, 'jagajaga') + .3, .8)
# 12 loop: letupan pra-gulir hook (waktu negatif) di akhir video
for p in [-1.25, -.65, -.16]:
    if END + p > T11E: place(sfx, crack(), END + p, .7)

# musik: lucu-tegang di dapur, sneak saat curiga/mengintip, ringan saat penjelasan
playful(.15, B[3] - .1, DM, .7)
playful(B[3], B[4], DMAJ, .55, stabs=False)
sneak(B[4], B[6] - .05, .75)
playful(B[6], B[8], DMAJ, .65)
place(music, strings((50, 57, 62, 66), B[10] - B[8], .2), B[8])
playful(B[10], END, DM, .7)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
