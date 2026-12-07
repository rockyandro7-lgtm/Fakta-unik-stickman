# Mitos Rumahan: tutup toples macet (yang menahan tutup = dorongan udara luar karena vakum, bukan tenaga), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung (7-12-2026, ~1036 kredit).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json -> merge.json. Sinkron: tools/sync/tighten.py -> mapwords.py -> snaponset.py -> align_scribe.py.
# Waktu SFX mengikuti konstanta shots.js (NG grunt hook, siklus putar .6 dtk, PSST, TING) supaya bunyi jatuh di frame yang sama dengan gambarnya.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
def WE(line, key, k=0):
    return [w['e'] for w in WD if w['line'] == line and n_(w['w']) == key][k]
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 13)]
END = WD[-1]['e'] + .6

# ---- suara
def place_raw(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
def squeak(dur=.18, f0=900, g=1.0):          # tangan meleset di tutup kaleng: KRIET
    n = int(dur * SR); t = T(n); f = f0 * (1 + .25 * np.sin(2 * np.pi * 7 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * .35 + bp(rng.standard_normal(n), 1500, 5000) * .4) * np.sin(np.pi * t / dur) * g
def psst(dur=.5, g=1.0):                     # udara masuk lewat celah
    n = int(dur * SR); t = T(n); return hp(bp(rng.standard_normal(n), 2500, 9000), 1800) * np.minimum(1, t / .01) * np.exp(-t * 4) * .7 * g
def rub(dur=.3, g=1.0):                      # lap digosok ke tutup
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 600, 2500) * np.sin(np.pi * t / dur) * .5 * g
def step(g=1.0):
    return thud(110, .1, .6)[:int(.1 * SR)].copy() * g
def steps(t0, t1, every=.3, g=1.0):
    tt = t0
    while tt < t1: place(sfx, step(), tt, .35 * g); tt += every
def strain(dur, g=1.0):                      # tarik-menarik: dengung tegang bergetar
    n = int(dur * SR); t = T(n); x = np.sin(2 * np.pi * 70 * t + 3 * np.sin(2 * np.pi * 6 * t)) * .5 + lp(rng.standard_normal(n), 400) * .3
    return x * np.minimum(1, t / .15) * np.minimum(1, (dur - t) / .15) * g
def ting(g=1.0):
    a = chime(2093, .6); b = chime(3136, .5); a[:len(b)] += b * .5; return a * g
def bubbles(dur, g=1.0):                     # udara (bola) bergerak: plop halus
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .1: place_raw(out, pop(700 + 500 * rng.random()) * .35, tt); tt += .12 + .1 * rng.random()
    return out * g
def press(g=1.0):                            # dorongan udara menekan tutup: buk berat
    return lp(thud(55, .4, 1.0), 400) * g

# ---- transisi (whip = whoosh sebelum batas shot; dissolve = whoosh lembut)
WHIP = [B[1], B[2], W(2, 'nenek', k=1), B[3], B[4], B[5], W(5, 'nyelipin'), B[7], B[8]]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[9], W(9, 'pas'), B[11], B[12], W(12, 'dan') - .08]: place(sfx, whoosh(.6, up=False), tt - .3, .18)

# ===== 0 hook: putaran meleset (tiap .6 dtk), grunt NGGH, muka merah
tt = .0
while tt < B[1] + 0.0:
    place(sfx, squeak(.16, 820 + 160 * rng.random()), tt + .25, .3); tt += .6
place(sfx, boing(160, .4), W(0, 'merah'), .25)
place(sfx, clang(240, .4), W(0, 'nggak'), .15)
# 1 Rani ketawa
place(sfx, boing(330, .4), W(1, 'ketawa'), .3)
place(sfx, pop(700), W(1, 'gitu'), .35)
tt = B[1]
while tt < B[2]: place(sfx, squeak(.14, 760), tt + .25, .18); tt += .6
# 2 selai nanas bikinan Nenek: kilau; roti dingin
place(sfx, sparkle_sfx(), W(2, 'selai') - .05, .4); place(sfx, sparkle_sfx(), W(2, 'bikinan'), .3)
place(sfx, pluck(660, .4), W(2, 'nungguin'), .3)
place(sfx, boing(120, .6), W(2, 'dingin'), .25)
# 3 lap: digosok, putar cepat (.42 dtk), X
place(sfx, rub(.35), W(3, 'lap'), .45)
tt = W(3, 'lap') + .3
while tt < W(3, 'tetap'): place(sfx, squeak(.12, 1000), tt, .25); tt += .42
place(sfx, thud(140, .3, .8), W(3, 'tetap'), .5); place(sfx, pop(300), W(3, 'tetap') + .05, .4)
# 4 Rani datang, tarik-menarik, hampir jatuh
steps(B[4] + .2, W(4, 'budi') - .05, .28, 1.0)
place(sfx, strain(W(4, 'duaduanya') - W(4, 'tarik') + .3), W(4, 'tarik'), .5)
place(sfx, whoosh(.5, up=False), W(4, 'hampir') - .1, .45)
for k in range(3): place(sfx, step(1.2), W(4, 'jatuh') - .1 + k * .12, .5)
place(sfx, boing(200, .5), W(4, 'jatuh') + .4, .3)
# 5a Nenek berdiri, ambil sendok (dentingan sendok di gelas)
place(sfx, thud(90, .2, .5), W(5, 'berdiri'), .3)
place(sfx, clang(1400, .35), W(5, 'sendok') - .05, .3)
place(sfx, sparkle_sfx(), W(5, 'sendok') + .25, .3)
# 5b sendok diselip, dicungkil: PSST
place(sfx, squeak(.3, 1300), W(5, 'nyelipin'), .25)
place(sfx, tick(), W(5, 'tutup'), .4)
place(sfx, psst(.7), W(5, 'dicungkil') + .05, .75)
# 6 dua jari: putaran lancar, TING
place(sfx, squeak(.5, 600, .6), W(6, 'dibuka'), .25)
place(sfx, ting(), W(6, 'jari'), .5); place(sfx, pop(900), W(6, 'jari') + .02, .4)
# 7 Budi bengong
place(sfx, boing(110, .7), W(7, 'bengong'), .35)
# 8 bukan tenaga (X), tapi udara (bola udara muncul)
place(sfx, pop(500), W(8, 'bukan'), .4); place(sfx, scribble(.25), W(8, 'tenaga'), .45)
place(sfx, sparkle_sfx(), W(8, 'udara') - .05, .45); place(sfx, bubbles(.8), W(8, 'udara'), .4)
# 9a kilas balik: kompor + uap, tutup diputar
place(sfx, hp(rng.standard_normal(int(2.6 * SR)), 2500) * .08, B[9], .5)
place(sfx, squeak(.4, 700, .5), W(9, 'tutup') - .1, .25)
# 9b penampang: dingin (kilau dingin), menyusut, udara luar, mendorong (buk berulang)
place(sfx, chime(2637, .8) * .5, W(9, 'dingin'), .35)
place(sfx, boing(140, .6), W(9, 'menyusut'), .3)
place(sfx, bubbles(1.0), W(9, 'udara'), .35)
for key in ['mendorong', 'kuat', 'atas']: place(sfx, press(), W(9, key), .7)
# 10 sendok bikin celah, udara masuk (WUSS), dorongan hilang
place(sfx, squeak(.25, 1300), B[10] + .1, .2)
place(sfx, psst(.9), W(10, 'udara') - .05, .6); place(sfx, whoosh(.8), W(10, 'masuk') - .2, .35)
place(sfx, sparkle_sfx(), W(10, 'hilang'), .4)
# 11 gantungan tempel: tarik (dengung karet), cungkil (PSST), copot (jatuh)
place(sfx, strain(W(11, 'lepas') - W(11, 'ditarik') + .4, .7), W(11, 'ditarik'), .4)
place(sfx, pop(260), W(11, 'lepas'), .4)
place(sfx, psst(.5), W(11, 'pinggirnya'), .6)
place(sfx, pop(1100), W(11, 'copot'), .45); place(sfx, thud(120, .3, .8), W(11, 'copot') + .5, .45)
# 12a Nenek pulang: langkah; 12b loop: Budi meraih toples baru, putaran pertama di awal video
steps(W(12, 'nenek'), W(12, 'kampung') + .6, .32, .9)
place(sfx, pluck(880, .5), W(12, 'nenek'), .25)
place(sfx, thud(150, .15, .5), END - .55, .35)

# musik: lucu-tegang saat usaha membuka, ringan saat Nenek, hangat saat penjelasan, ceria di akhir
playful(.15, B[5] - .1, DM, .55)
sneak(B[5], B[7], .55)
playful(B[7], B[9], DMAJ, .5)
place(music, strings((50, 57, 62, 65), W(9, 'pas') - B[9], .2), B[9])
playful(W(9, 'pas'), B[12], DMAJ, .45)
playful(B[12], END, DMAJ, .55)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
