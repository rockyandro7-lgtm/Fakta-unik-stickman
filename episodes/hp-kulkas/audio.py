# Mitos Rumahan: HP panas dimasukin kulkas biar adem? (embun di dalam HP; matiin dan taruh di tempat teduh), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (141/141 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def twing(g=1.0): return seri((boing(260, .22), 0, .8), (siul(500, 1100, .22), .05, .35)) * g
# 0 hook: HP masuk kulkas
P(fit(pop(320), brrr() * .4), .05, .4, force=True); P(knock(.7, 520), W(0, 'hp', .1), .34); P(pop(620), W(0, 'telur'), .28)
# 1 main 2 jam, panas, adem
P(seri((klik(.6), 0, .8), (klik(.6), .16, .8), (klik(.6), .3, .8), (klik(.6), .5, .8)), W(1, 'main', -.2), .3); P(desis(.7), W(1, 'panas'), .3); P(ticks(.8, .12), W(1, 'menit', -.1), .28); P(chime(1047, .6), W(1, 'adem'), .28)
# 2 pinter: panas, kulkasin
P(ting(), W(2, 'pinter'), .24); P(desis(.3), W(2, 'panas'), .22); P(thud(120, .16, .8), W(2, 'kulkasin', .1), .32); P(thud(120, .16, .8), W(2, 'kulkasin', .1, 1), .32)
# 3 telur dadar, HP
P(desis(.6), W(3, 'telur'), .26); P(boing(150, .4), W(3, 'hp'), .34, force=True)
# 4 freezer
P(siul(320, 760, .35), W(4, 'naik'), .22); P(brrr(), W(4, 'freezer'), .36)
# 5 buram, dilap
P(thud(110, .16, 1), W(5, 'buram'), .32); P(gesek(.5), W(5, 'dilap'), .32); P(gesek(.5), W(5, 'kali'), .28); P(trombone(), W(5, 'hilang'), .2)
# 6 embun di dalam
P(knock(.6, 700), W(6, 'luar'), .3); P(whoosh(.2), W(6, 'itu', -.15), .22); P(seri((drip(900), 0, .8), (drip(1080), .2, .7), (drip(840), .42, .8)), W(6, 'embun'), .38)
# 7 HP Rani
P(desis(.3), W(7, 'panas'), .22); P(klik(1.2), W(7, 'dimatiin', .15), .4); P(knock(.6, 420), W(7, 'meja'), .3); P(ting(), W(7, 'adem'), .22)
# 8 penjelasan
P(brrr() * .7, W(8, 'dingin'), .28); P(desis(.4), W(8, 'hangat'), .2); P(seri(*[(pop(420 + 50 * i), i * .08, .6) for i in range(4)]), W(8, 'uap'), .28); P(seri(*[(drip(860 + 90 * i), i * .11, .8) for i in range(4)]), W(8, 'nempel'), .36)
# 9 es teh
P(seri((ting(), 0, .8), (ting(), .14, .6)), W(9, 'gelas'), .26); P(drip(900), W(9, 'keringetan'), .34); P(drip(780), W(9, 'mesinnya'), .36)
# 10 konslet
P(fit(crack(), hiss(.4) * .8), W(10, 'listrik', .05), .4); P(thud(100, .2, 1), W(10, 'konslet'), .34)
# 11 matiin, teduh
P(klik(1.2), W(11, 'matiin', .1), .38); P(ting(), W(11, 'teduh'), .22)
# 12 selamat, main lagi
P(chime(880, .5), W(12, 'selamat'), .24); P(seri((klik(.6), 0, .8), (klik(.6), .16, .8), (klik(.6), .3, .8)), W(12, 'main', -.1), .3); P(whoosh(.2), END - .3, .26)
whooshes([B[1], B[3], B[4], B[6], B[8], B[10], B[11]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[11], 's'), (B[11], END, 'p')])
