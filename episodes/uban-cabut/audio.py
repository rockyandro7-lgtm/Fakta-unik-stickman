# Mitos Rumahan: uban dicabut satu, tumbuh dua? (satu akar satu rambut; tetangganya memang nunggu giliran), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (131/131 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def twing(g=1.0): return seri((boing(260, .22), 0, .8), (siul(500, 1100, .22), .05, .35)) * g
def ctak(): return seri((gesek(.12), 0, .4), (pop(760), .1, .9))
# 0 hook: cabut uban, koin
P(gesek(.3), .05, .36, force=True); P(ctak(), W(0, 'uban', -.08), .4); P(ting(), W(0, '100'), .26); P(ctak(), W(0, 'perak', .02), .36)
# 1 jangan
P(langkah(3, .16), .0 + W(1, 'rani', -.05), .26); P(boing(240, .3), W(1, 'jangan'), .28); P(seri((pop(520), 0, .8), (pop(660), .14, .8)), W(1, 'dua', -.1), .32)
# 2 duit dobel
P(chime(880, .5), W(2, 'senang'), .24); P(seri(*[(ting(), i * .1, .8) for i in range(4)]), W(2, 'dobel'), .3)
# 3 20, 40, 80, kaya
P(ticks(.8, .1), W(3, 'dapat', -.2), .26); P(klik(1.1), W(3, '40'), .34); P(klik(1.1), W(3, '80'), .34); P(seri(*[(ting(), i * .09, .8) for i in range(6)]), W(3, 'kaya'), .32, force=True)
# 4 3 bulan
P(siul(420, 640, .35), W(4, 'dicek'), .18); P(seri(*[(pop(440 + 60 * i), i * .1, .7) for i in range(4)]), W(4, 'tumbuh'), .3); P(ting(), W(4, 'satu'), .22)
# 5 total 26
P(ticks(.7, .1), W(5, 'ditotal'), .26); P(thud(110, .18, 1), W(5, '26'), .36); P(boing(180, .35), W(5, 'kan'), .26)
# 6 tetangga
P(siul(520, 760, .3), W(6, 'dekat'), .18); P(pop(560), W(6, 'sebelahnya'), .3); P(whoosh(.2), W(6, 'kemarin', -.05), .2)
# 7 satu akar
P(pop(420), W(7, 'satu'), .28); P(pop(600), W(7, 'rambut', -.1), .28); P(ctak(), W(7, 'dicabut'), .4); P(siul(300, 620, .5), W(7, 'tumbuhnya'), .2)
# 8 pabrik warna berhenti, giliran
P(seri((drip(760), 0, .8), (drip(700), .3, .8)), W(8, 'pabrik'), .34); P(hiss(.4), W(8, 'berhenti'), .22); P(heartbeat(), W(8, 'nunggu'), .34)
# 9 daun
P(knock(.5, 420), W(9, 'daun'), .24); P(ctak(), W(9, 'dipetik'), .36); P(siul(620, 380, .4), W(9, 'nyusul', -.1), .2)
# 10 rusak, botak
P(ctak(), W(10, 'keseringan'), .34); P(ctak(), W(10, 'dicabut', .1), .3); P(crack(), W(10, 'rusak'), .34); P(fit(trombone(), ting() * .5), W(10, 'botak'), .24)
# 11 semir, nganggur, luntur
P(gesek(.5), W(11, 'disemir', -.2), .3); P(trombone(), W(11, 'nganggur'), .18); P(ticks(.7, .12), W(11, 'sebulan'), .24); P(siul(700, 360, .4), W(11, 'luntur'), .2); P(whoosh(.2), END - .3, .26)
whooshes([B[1], B[3], B[4], B[7], B[9], B[10], B[11]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[9], 's'), (B[9], B[11], 's'), (B[11], END, 'p')])
