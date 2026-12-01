# Mitos Rumahan: noda kunyit dikucek sabun malah jadi merah (kurkumin = indikator basa; hilang oleh sinar matahari), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   1-12-2026: satu take, 57,8 dtk mentah, ~869 kredit. Timing: Scribe eleven_scribe_v1 -> scribe_raw.json (~353 kredit; 120/120 kata cocok;
#   merge.json: lima/sepuluh/tiga -> 5/10/3, enggak -> nggak).
# Sinkron: tools/sync/tighten.py --keep 0.26 (tanpa atempo, 53,74 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 11)]
END = WD[-1]['e'] + .6
T10E = W(10, 'pagi')

# ---- suara
def rub(dur, f=15 / (2 * np.pi), g=1.0):   # kucek kain bersabun: gesekan basah mengikuti ayunan tangan
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 600, 5000)
    stroke = np.abs(np.sin(2 * np.pi * f * t)) ** 1.5
    squish = bp(rng.standard_normal(n), 200, 900) * (np.abs(np.sin(2 * np.pi * f * t + .8)) ** 6) * 1.4
    return (x * stroke * .35 + squish * .5) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .08) * g
def brush(dur, f=24 / (2 * np.pi), g=1.0):   # sikat kasar: srek srek
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 2500)
    return x * (np.abs(np.sin(2 * np.pi * f * t)) ** 2) * .5 * np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .05) * g
def fizz(dur, g=1.0):                       # busa sabun: letupan gelembung kecil
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * 22)): place(out, pop(1800 + 1600 * rng.random())[:int(.03 * SR)] * (.15 + .2 * rng.random()), rng.random() * (dur - .05))
    return out * g
def pour(dur, g=1.0):                       # air dituang dari gayung
    n = int(dur * SR); t = T(n); x = lp(bp(rng.standard_normal(n), 300, 4000), 3500) * (1 + .3 * np.sin(2 * np.pi * 7 * t))
    for k in range(int(dur * 12)): i = int(rng.random() * (n - 2000)); x[i:i + 1500] += pop(400 + 500 * rng.random())[:1500] * .4
    return x * .45 * np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .2) * g
def sting():                                # "dun!" saat noda jadi merah
    n = int(1.1 * SR); t = T(n)
    x = sum(np.sin(2 * np.pi * f * t) for f in (73.4, 110, 146.8)) * np.exp(-t * 3.5) * .5 + thud(60, 1.1, 1.0)[:n] * .8
    return x * np.minimum(1, t / .005) * .7
def ticktock(dur, g=1.0):
    out = np.zeros(int(dur * SR)); k = 0; tt = 0.0
    while tt < dur - .1: place(out, tick() * (1 if k % 2 == 0 else .6), tt); tt += .5; k += 1
    return out * g
def hum(dur, g=1.0):                        # dengung cahaya / glow
    n = int(dur * SR); t = T(n); x = sum(np.sin(2 * np.pi * f * t) for f in (220, 330, 440)) / 3
    return x * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .25 * g
def crackle(n_=6, g=1.0):                   # kurkumin pecah: krak kaca kecil
    out = np.zeros(int(1.0 * SR))
    for k in range(n_): place(out, hp(rng.standard_normal(int(.06 * SR)), 3000) * np.exp(-T(int(.06 * SR)) * 60) * .8 + chime(3000 + 800 * rng.random(), .15)[:int(.06 * SR)] * .3, k * .07 + .02 * rng.random())
    return out * g
def door():
    return thud(110, .4, .8) + lp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 14) * .4
def steps(t0, n_, dt=.42, g=.5):
    for k in range(n_): place(sfx, thud(140, .18, .5), t0 + k * dt, g)

# transisi whip
for tt in [B[1], W(1, 'dan'), B[2], B[3], B[5], B[6], B[7], W(7, 'kena'), B[8], B[10], W(10, 'dan'), T10E]:
    place(sfx, whoosh(.36), tt - .22, .25)
place(sfx, whoosh(.6, up=False), B[4] - .3, .2)                     # dissolve ke jam 10
place(sfx, whoosh(.5), W(8, 'cahayanya') - .3, .35)                 # match masuk ke serat kain
place(sfx, whoosh(.6, up=False), B[9] - .3, .2)                     # dissolve ke jam 3

# ===== 0 hook: kucek bersabun, berhenti, noda jadi merah
place(sfx, rub(W(0, 'dan') + .3, g=1.0), 0, .8)
place(sfx, fizz(W(0, 'malah'), .8), 0, .5)
place(sfx, sting(), W(0, 'merah') - .02, .9); place(sfx, sparkle_sfx(), W(0, 'merah'), .3)
# 1a punya Rani; 1b gelembung pikiran + jam 5
place(sfx, sparkle_sfx(), W(1, 'rani'), .35); place(sfx, pop(700), W(1, 'rani') + .05, .35)
place(sfx, boing(240, .4), W(1, 'tanpa'), .3)
place(sfx, pop(900), W(1, 'dan') + .05, .45); place(sfx, pop(600), W(1, 'rani', k=1) - .05, .4)
place(sfx, ticktock(B[2] - W(1, 'jam') + .1, .8), W(1, 'jam'), .7); place(sfx, chime(988, .9), W(1, 'sore'), .3)
# 2 sabun ditambah, merah menyala
place(sfx, pop(500), W(2, 'ditambah') + .15, .5)
place(sfx, rub(W(2, 'merahnya') - B[2], f=19 / (2 * np.pi), g=1.1), B[2], .85); place(sfx, fizz(B[3] - B[2], 1.0), B[2], .55)
place(sfx, riser(.9) * .7, W(2, 'nyala') - .7, .4); place(sfx, hum(B[3] - W(2, 'nyala') + .1), W(2, 'nyala'), .8)
place(sfx, sting() * .6, W(2, 'nyala'), .6)
# 3 disikat, melebar
place(sfx, brush(W(3, 'nodanya') - B[3] + .1), B[3], .9)
place(sfx, boing(180, .6), W(3, 'melebar'), .45); place(sfx, thud(80, .4, .8), W(3, 'melebar'), .5)
# 4 jam 10, latihan minta maaf
place(sfx, ticktock(W(4, 'budi') - B[4], .9), B[4], .7)
place(sfx, pop(800), W(4, 'minta') - .05, .4)
# 5 Ibu lewat: langkah, lirik, "bilas, jemur"
steps(B[5] - .2, 3)
place(sfx, boing(300, .35), W(5, 'cuma'), .25)
place(sfx, pop(700), W(5, 'bilas'), .35); place(sfx, chime(1318, .6), W(5, 'jemur'), .35)
# 6 dibilas: air dari gayung, merah surut jadi kuning
place(sfx, pour(W(6, 'kuning') - W(6, 'bilas') + .4), W(6, 'bilas'), .8)
place(sfx, sparkle_sfx(), W(6, 'kuning'), .45); place(sfx, chime(1760, .7), W(6, 'kuning') + .05, .35)
# 7a kunyit kayak bunglon; 7b gelembung sabun pecah -> merah, air -> kuning
place(sfx, pop(1000), W(7, 'bunglon'), .45); place(sfx, sparkle_sfx(), W(7, 'bunglon') + .05, .3)
place(sfx, pop(1400), W(7, 'sabun') + .3, .6); place(sfx, fizz(.8, .9), W(7, 'sabun') + .35, .5)
place(sfx, boing(200, .5), W(7, 'merah'), .4)
place(sfx, pour(1.2, .9), W(7, 'sabunnya') - .1, .6)
place(sfx, chime(1568, .7), W(7, 'kuning'), .4)
# 8a sinar matahari; 8b kurkumin pecah jadi bening
place(sfx, riser(1.2) * .6, W(8, 'sinar') - .8, .35); place(sfx, sparkle_sfx(), W(8, 'matahari'), .45); place(sfx, hum(1.0, .8), W(8, 'matahari'), .6)
place(sfx, crackle(7, 1.0), W(8, 'mecah'), .7)
place(sfx, sparkle_sfx(), W(8, 'bening'), .45)
# 9 timelapse jam 3, noda hilang
place(sfx, ticktock(W(9, 'nodanya') - B[9], 1.0) * 1.0, B[9], .6)
place(sfx, chime(2093, .8), W(9, 'kelihatan'), .4); place(sfx, sparkle_sfx(), W(9, 'kelihatan') + .05, .35)
# 10a Rani pulang: pintu, langkah, puff ganti baju
place(sfx, door(), B[10] - .35, .6); steps(B[10] - .15, 3, .4, .45)
place(sfx, whoosh(.4), W(10, 'pakai') - .1, .35); place(sfx, pop(500), W(10, 'pakai') + .05, .5); place(sfx, sparkle_sfx(), W(10, 'pakai') + .1, .35)
# 10b Budi melirik kamera
place(sfx, boing(260, .35), W(10, 'tahu'), .25)
# 11 loop: kucek pra-gulir (waktu negatif) di akhir video, menyambung ke detik 0
place(sfx, rub(END - T10E + .05), T10E, .7); place(sfx, fizz(END - T10E, .8), T10E, .45)

# musik: lucu-tegang saat panik, sneak saat latihan minta maaf, ringan saat jawaban
playful(.15, B[4] - .1, DM, .7)
sneak(B[4], B[5] - .05, .7)
playful(B[5], B[7], DMAJ, .6)
place(music, strings((50, 57, 62, 66), B[9] - B[7], .2), B[7])
playful(B[9], END, DMAJ, .65)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
