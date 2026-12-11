# Mitos Rumahan: kecoak terbang ngincer orang yang takut? (kaget karena angin di bulu ekor, meluncur lurus kayak pesawat kertas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (11-12-2026, 72,6 dtk mentah, 551 kredit). Timing kata dari Scribe (creative_transcribe_audio, 154/154 kata) -> scribe_raw.json.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 65.8 (atempo 1,052) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 14)]
END = WD[-1]['e'] + .6

def fit(*xs):
    n = max(len(x) for x in xs); out = np.zeros(n)
    for x in xs: out[:len(x)] += x
    return out
noise = lambda dur, f=900, dec=22: hp(rng.standard_normal(int(dur * SR)), f) * np.exp(-T(int(dur * SR)) * dec)
def tak(g=1.0):                                  # sapu / benda kena tembok
    return fit(thud(160, .12, .6), noise(.06, 1800, 60) * .6) * g
def buzz(dur=1.0, g=1.0):                        # sayap kecoak: brrrt
    n = int(dur * SR); t = T(n); f = 85 + 10 * np.sin(2 * np.pi * 3 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (.5 + .5 * np.sin(2 * np.pi * 31 * t))
    return bp(x, 150, 2500) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .15) * .3 * g
def slide(f0, f1, dur=.6, g=1.0):                # siulan naik/turun (panik)
    n = int(dur * SR); t = T(n); f = f0 + (f1 - f0) * t / dur
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) ** .5 * .25 * g
def laugh(dur=1.0, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .17)):
        n = int(.12 * SR); t = T(n); f = 340 - 10 * k
        place(out, (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * env(n, .01, .08, 3) * .4, k * .17)
    return out * g
def plak(g=1.0):                                 # koran memukul angin/tembok
    return fit(noise(.12, 1200, 35) * .9, thud(220, .08, .4)) * g
def klek(g=1.0):                                 # helm dikancing
    return fit(tick() * .8, noise(.04, 3000, 100) * .5, np.zeros(int(.08 * SR))) * g
def steps(dur, step=.32, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / step)): place(out, thud(110, .08, .4) * (1 - .3 * (k % 2)), k * step)
    return out * g
def ping(f=1320, g=1.0):                         # radar
    n = int(.35 * SR); t = T(n)
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 9) * .3 * g
def wrong(g=1.0):                                # tanda silang
    n = int(.35 * SR); t = T(n)
    return lp(np.sign(np.sin(2 * np.pi * 110 * t)), 1200) * env(n, .01, .3, 2) * .25 * g
def wind(dur, g=1.0, lo=300, hi=1500):           # angin pelan / badai
    n = int(dur * SR); t = T(n)
    return bp(rng.standard_normal(n), lo, hi) * (.6 + .4 * np.sin(2 * np.pi * .9 * t)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .5 * g
def paper(dur=.8, g=1.0):                        # pesawat kertas meluncur
    n = int(dur * SR); t = T(n)
    return bp(rng.standard_normal(n), 2000, 7000) * np.sin(np.pi * t / dur) * .2 * g
def trombone():
    out = []
    for f, d in ((233, .22), (220, .22), (207, .22), (196, .55)):
        n = int(d * SR); t = T(n); vib = 1 + .02 * np.sin(2 * np.pi * 6 * t) * (t > .2)
        out.append(sum(np.sin(2 * np.pi * f * h * vib * t) / h for h in (1, 2, 3)) * env(n, .02, d * 3, 2) * .25)
    return np.concatenate(out)

for tt in B[1:] + [W(10, 'di'), W(10, 'bulu'), W(11, 'dia', 0, 1), W(12, 'kayak'), W(12, 'yang'), W(13, 'budi')]:
    place(sfx, whoosh(.36), tt - .22, .3)
# 0 hook: kecoak meluncur ke muka Budi (bagian waktu negatif diulang di akhir)
HL = -.95
place(sfx, buzz(W(0, 'muka') - 0 + .1), 0, .55); place(sfx, slide(500, 1300, .5), W(0, 'muka', -.05), .5); place(sfx, thud(140, .1, .4), W(0, 'muka'), .45)
# 1 Rani ngakak, radar takut
place(sfx, laugh(1.3), W(1, 'ngakak', -.1), .55); place(sfx, buzz(.8, .6), B[1], .3)
for k in range(3): place(sfx, ping(1320 + 200 * (k == 2)), W(1, 'kecoak') + k * .55, .45)
place(sfx, boing(260, .4), W(1, 'diincer'), .35)
# 2 kacamata hitam, dada dibusungin, sapu diayun
place(sfx, pop(800), W(2, 'purapura'), .3); place(sfx, chime(1760, .5), W(2, 'hitam'), .35); place(sfx, sparkle_sfx(), W(2, 'hitam', .1), .3)
place(sfx, slide(200, 420, .6), W(2, 'dada'), .4); place(sfx, whoosh(.4), W(2, 'diayun'), .5); place(sfx, tak(), W(2, 'tembok'), .7)
# 3 loncat, terbang lagi, ke muka Budi
place(sfx, tick(), W(3, 'loncat'), .5); place(sfx, buzz(W(3, 'muka') - W(3, 'terbang') + .1), W(3, 'terbang'), .55)
place(sfx, slide(500, 1400, .5), W(3, 'muka', -.05), .5); place(sfx, thud(140, .1, .4), W(3, 'muka'), .45); place(sfx, clang(900, .3) * .3, W(3, 'budi', .1), .25)
# 4 helm, ngibas handuk
place(sfx, klek(), W(4, 'helm'), .6)
for k in range(4): place(sfx, whoosh(.25), W(4, 'ngibas') + k * .24, .35)
# 5 terbang lagi, nempel di kaca helm
place(sfx, buzz(W(5, 'nempel') - B[5] + .1), B[5], .55); place(sfx, tak(), W(5, 'nempel'), .65); place(sfx, chime(1046, .4), W(5, 'kaca'), .2)
place(sfx, trombone(), W(5, 'helm', .2), .22)
# 6 Rani ngibas pakai koran
place(sfx, pop(500), W(6, 'sabar'), .3); place(sfx, scribble(.18), W(6, 'dia'), .3)
for k in range(3): place(sfx, plak(), W(6, 'ngibas') + k * .26, .5)
# 7 slow motion, ke muka Rani
place(sfx, whoosh(.9, up=False) * .7, W(7, 'terbang'), .4); place(sfx, buzz(W(7, 'muka') - B[7] + .1, .7), B[7], .45)
place(sfx, slide(700, 1700, .6), W(7, 'muka', -.05), .55); place(sfx, thud(140, .1, .4), W(7, 'muka'), .45)
# 8 Ibu masuk, minggir, kecoak lewat, mendarat, ember
place(sfx, steps(W(8, 'nggak') - B[8]), B[8], .5); place(sfx, steps(.7, .35), W(8, 'minggir'), .5)
place(sfx, buzz(W(8, 'mendarat') - W(8, 'kecoaknya') + .5), W(8, 'kecoaknya', -.4), .5); place(sfx, tick(), W(8, 'mendarat', .1), .5)
place(sfx, whoosh(.35, up=False), W(8, 'ditutup'), .35); place(sfx, clang(330, .8) * .6, W(8, 'ember'), .6); place(sfx, thud(90, .3, .8), W(8, 'ember'), .45)
# 9 Ibu: dia kaget
place(sfx, chime(1318, .5), W(9, 'kaget'), .3)
for k in range(2): place(sfx, tick(), W(9, 'kaget', .3) + k * .2, .35)
# 10 radar silang, ekor, bulu halus, angin pelan
place(sfx, ping(1320), B[10] + .1, .4); place(sfx, ping(1320), B[10] + .7, .35); place(sfx, wrong(), W(10, 'nggak'), .5)
place(sfx, riser(1.0) * .6, W(10, 'di', -.2), .3); place(sfx, sparkle_sfx(), W(10, 'ujung'), .3)
for k in range(5): place(sfx, pluck(midi(79 + k * 2), .3), W(10, 'bulu') + k * .1, .25)
place(sfx, wind(1.4, .6, 400, 1200), W(10, 'sepelan', -.1), .45); place(sfx, chime(2093, .5), W(10, 'pun'), .25)
# 11 badai: sapu, koran; kaget, loncat, melayang
place(sfx, whoosh(.6), W(11, 'sapu'), .6); place(sfx, whoosh(.6), W(11, 'koran'), .6)
place(sfx, wind(W(11, 'dia', 0, 1) - B[11] + .2, 1.2, 200, 2500), B[11], .6); place(sfx, thud(70, .5, 1), W(11, 'badai'), .5)
place(sfx, slide(800, 1600, .3), W(11, 'kaget'), .45); place(sfx, tick(), W(11, 'loncat'), .5); place(sfx, buzz(1.2, .8), W(11, 'melayang', -.2), .5)
# 12 meluncur lurus, pesawat kertas, ketabrak
place(sfx, buzz(1.6, .7), B[12], .45); place(sfx, trombone(), W(12, 'payah'), .22)
place(sfx, paper(1.1), W(12, 'kayak'), .6); place(sfx, chime(1568, .4), W(12, 'kertas'), .25)
for k in range(3): place(sfx, whoosh(.25), W(12, 'ngibas', -.4) + k * .24, .3)
place(sfx, paper(.8), W(12, 'dekat'), .5); place(sfx, tak(), W(12, 'ketabrak'), .65); place(sfx, boing(150, .5), W(12, 'ketabrak', .15), .3)
# 13 besok malam, ambil sapu, loop ke hook (ayun, TAK, kecoak lepas)
place(sfx, chime(1046, .6), B[13] + .05, .2); place(sfx, buzz(.4, .5), W(13, 'tembok'), .3)
place(sfx, pop(420), W(13, 'ngambil'), .35)
place(sfx, whoosh(.4), END + HL - .35, .5); place(sfx, tak(), END + HL - .08, .7); place(sfx, buzz(-HL + .05), END + HL, .55)
music = np.zeros(N)
import audio_lib as AL
AL.music = music
playful(0, B[10], DM, .8)
sneak(B[10], B[12], .8)
playful(B[12], END, DM, .8)
music = lp(music, 6000)
finish(music, sfx, music_gain=.2, sfx_gain=.75)
