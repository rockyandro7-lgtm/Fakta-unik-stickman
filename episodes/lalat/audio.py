# Mitos Rumahan: lalat cuma hinggap sebentar, terus gosok-gosok tangan (kaki lalat = lidah + bawa kotoran, gosok = bersihin kaki), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (11-12-2026, 68,9 dtk mentah, 527 kredit). Timing: Scribe eleven_scribe_v1 -> scribe_raw.json (154/154 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 (tanpa atempo, 63,9 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 13)]
END = WD[-1]['e'] + .6

noise = lambda dur, f=900, dec=22: hp(rng.standard_normal(int(dur * SR)), f) * np.exp(-T(int(dur * SR)) * dec)
def buzz(dur=1.0, g=1.0, f=190):               # dengung sayap lalat
    n = int(dur * SR); t = T(n); fm = f * (1 + .06 * np.sin(2 * np.pi * 7 * t) + .03 * np.sin(2 * np.pi * 23 * t))
    ph = np.cumsum(fm) / SR; x = 2 * (ph % 1) - 1
    x = bp(x, 150, 3000) * (1 + .3 * np.sin(2 * np.pi * 31 * t))
    return x * np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .15) * .3 * g
def rub(dur=1.0, g=1.0):                        # gosok kaki: srek srek
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .11)): place(out, bp(rng.standard_normal(int(.07 * SR)), 2500, 8000) * env(int(.07 * SR), .01, .06, 2) * .5, k * .11)
    return out * g
def laugh(dur=1.0, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .16)):
        n = int(.12 * SR); t = T(n); f = 280 - 10 * k; x = bp(np.sign(np.sin(2 * np.pi * f * t)) * .4 + rng.standard_normal(n) * .2, 300, 2500) * np.sin(np.pi * t / .12)
        place(out, x, k * .16, .6)
    return out * g
def slurp(g=1.0):
    n = int(.5 * SR); t = T(n); f = 1400 - 1000 * t / .5
    return bp(rng.standard_normal(n), 600, 3500) * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(f) / SR / 40)) * np.sin(np.pi * t / .5) * .5 * g
def drip(g=1.0):
    n = int(.25 * SR); t = T(n); f = 900 + 1300 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * .5 * g
def scratch(g=1.0):                             # rekaman berhenti
    n = int(.5 * SR); t = T(n); f = 1200 * np.exp(-t * 6) + 80
    return bp(rng.standard_normal(n), 300, 4000) * np.abs(np.sin(2 * np.pi * np.cumsum(f) / SR / 30)) * np.exp(-t * 4) * .7 * g
def gurgle(dur=.8, g=1.0):                      # krucuk perut
    n = int(dur * SR); t = T(n); f = 90 + 40 * np.sin(2 * np.pi * 5 * t)
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .6 * np.sin(2 * np.pi * 11 * t)) + rng.standard_normal(n) * .2, 600) * np.sin(np.pi * t / dur) * .45 * g
def trombone():
    out = []
    for f, d in ((233, .22), (220, .22), (207, .22), (196, .55)):
        n = int(d * SR); t = T(n); vib = 1 + .02 * np.sin(2 * np.pi * 6 * t) * (t > .2)
        out.append(sum(np.sin(2 * np.pi * f * h * vib * t) / h for h in (1, 2, 3)) * env(n, .02, d * 3, 2) * .25)
    return np.concatenate(out)

# transisi
for tt in B[1:] + [W(12, 'soalnya')]:
    place(sfx, whoosh(.36), tt - .22, .3)
# 0 hook: lalat datang (diulang di loop), hinggap, gosok
place(sfx, buzz(.5), 0, .5); place(sfx, pop(1400), .02, .25)
place(sfx, rub(1.4), W(0, 'gosokgosok'), .5); place(sfx, chime(1568, .3), W(0, 'sedetik'), .2)
# 1 Rani ngakak
place(sfx, laugh(1.3), W(1, 'ngakak'), .55); place(sfx, rub(.9, .6), W(1, 'cuci'), .4)
# 2 ngibas, terbang pergi, makan
place(sfx, whoosh(.3), W(2, 'ngibas'), .6); place(sfx, buzz(1.1), W(2, 'ngibas', .12), .6)
place(sfx, pop(700), W(2, 'santai', .45), .4); place(sfx, pop(520), W(2, 'santai', .75), .3)
# 3 balik lagi
place(sfx, buzz(1.4), W(3, 'tapi', .05), .6); place(sfx, boing(300, .3), W(3, 'titik'), .25)
place(sfx, rub(1.0), W(3, 'gosok'), .5); place(sfx, thud(140, .25, .6), W(3, 'lagi'), .4)
# 4 tetes teh
place(sfx, scribble(.18), W(4, 'penasaran'), .3); place(sfx, drip(), W(4, 'ujung', .05), .7)
# 5 jalan, nginjek, belalai keluar
for k in range(10): place(sfx, tick() * .5, W(5, 'jalan') + k * .22, .25)
place(sfx, sparkle_sfx(), W(5, 'nginjek'), .4); place(sfx, slurp(), W(5, 'keluar'), .8); place(sfx, boing(500, .3), W(5, 'mulutnya'), .3)
# 6 dunia mikro kaki
place(sfx, riser(1.0) * .6, B[6] - .1, .3); place(sfx, sparkle_sfx(), W(6, 'nyicip'), .4)
place(sfx, thud(90, .3, .7), W(6, 'injak'), .5); place(sfx, chime(1318, .4), W(6, 'makanan'), .4); place(sfx, boing(160, .4), W(6, 'bukan'), .35)
# 7 Ibu nunjuk tong sampah, jejak terbang
for k in range(4): place(sfx, thud(180, .1, .4), W(7, 'terus') + k * .2, .3)
place(sfx, clang(300, .5) * .4, W(7, 'tong'), .3); place(sfx, buzz(1.6, .7, 170), W(7, 'lalat'), .5); place(sfx, chime(880, .5), W(7, 'situ'), .25)
# 8 berhenti ngunyah
place(sfx, scratch(), W(8, 'berhenti'), .8); place(sfx, thud(70, .4, .8), W(8, 'ngunyah'), .4)
# 9 bulu + kuman
place(sfx, riser(.8) * .5, B[9], .25); place(sfx, sparkle_sfx(), W(9, 'nyicip'), .35)
for k in range(8): place(sfx, pop(500 + k * 60), W(9, 'bawa') + k * .14, .3)
# 10 gosok = bersihin, rontok ke nasi
place(sfx, rub(2.0), W(10, 'gosok'), .55)
for k in range(10): place(sfx, tick(), W(10, 'bersihin') + k * .16, .35)
place(sfx, thud(110, .3, .8), W(10, 'nasi'), .45)
# 11 analogi sambal
place(sfx, pop(380), W(11, 'sambal'), .45); place(sfx, pop(900), W(11, 'jari', .2), .3); place(sfx, clang(260, .4) * .4, W(11, 'tong'), .3)
place(sfx, rub(.9, .8), W(11, 'dilap'), .5); place(sfx, boing(420, .4), W(11, 'piringmu'), .35)
# 12 tudung, telat, loop
place(sfx, thud(150, .3, .7), W(12, 'saji', -.1), .5); place(sfx, trombone(), W(12, 'telat'), .35); place(sfx, gurgle(.9), W(12, 'udah'), .6)
place(sfx, buzz(1.6), END - 1.6, .55)
# musik
music = np.zeros(N)
import audio_lib as AL
AL.music = music
playful(0, B[6], DM, .8)
sneak(B[6], B[9], .8)
playful(B[9], B[12], DM, .75, stabs=False)
playful(B[12], END, DM, .8)
music = lp(music, 6000)
finish(music, sfx, music_gain=.2, sfx_gain=.75)
