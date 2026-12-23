# Mitos Rumahan: baterai remote dijemur, keisi lagi? (matahari tidak mengisi, cuma melancarkan sisa tenaga; kepanasan bisa bocor), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (136/136 kata).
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
def tut(g=1.0): return klik(1.0) * g             # pencet remote

# 0 hook: baterai ditaruh satu-satu di tampah
for i, q in enumerate([.34, 1.02, 1.66, 2.26]): P(knock(.7, 620 + 40 * i), q, .38, force=True)
P(ting(), W(0, 'keisi'), .22)
# 1 bukan kerupuk
P(boing(210, .3), W(1, 'baterai'), .26); P(crunch(), W(1, 'kerupuk', -.02), .34)
# 2 dua jam, dipasang, TV nyala, Rani diam
P(ticks(.9, .12), W(2, 'jam', -.1), .32); P(tut(), W(2, 'dipasang', .2), .4); P(chime(660, .7), W(2, 'nyala', -.04), .32); P(boing(150, .35), W(2, 'diam'), .26)
# 3 gratis, jam & senter ikut
P(ting(), W(3, 'gratis'), .26); P(knock(.7, 620), W(3, 'jam'), .34); P(knock(.7, 700), W(3, 'senter'), .34); P(pop(480), W(3, 'semua'), .24)
# 4 kuat sampai malam
P(ticks(1.0, .12), W(4, 'sampai', -.1), .3)
# 5 10 menit, mati
P(siul(700, 260, .35), W(5, 'menit', .02), .3); P(tut(), W(5, 'pencet', -.03), .42); P(fit(pop(260), thud(110, .16, 1) * .5), W(5, 'mati', -.02), .38, force=True)
# 6 pagi sampai sore, cairan
P(gesek(.4), W(6, 'lama'), .28); P(ticks(.8, .12), W(6, 'pagi', -.05), .28); P(squish(.35), W(6, 'cairan', -.15), .42, force=True)
# 7 nggak ngisi, sisa terakhir
P(boing(160, .3), W(7, 'ngisi', -.05), .3); P(pop(520), W(7, 'sisa'), .26)
# 8 susah keluar, hangat, lancar, habis
P(boing(120, .3), W(8, 'susah'), .28); P(siul(320, 620, .4), W(8, 'hangat', -.05), .22); P(seri((pop(620), 0, .8), (pop(700), .2, .8), (pop(780), .4, .8)), W(8, 'lancar', -.05), .32); P(siul(620, 260, .35), W(8, 'sebentar', .1), .22)
# 9 odol
P(gesek(.5), W(9, 'digulung'), .3); P(squish(.3), W(9, 'dipencet', .1), .36); P(boing(170, .3), W(9, 'baru'), .24)
# 10 bocor, rusak
P(hiss(.7), W(10, 'kepanasan'), .2); P(squish(.25), W(10, 'bocor'), .34); P(knock(1, 240), W(10, 'rusak'), .32)
# 11 baterai baru, sayang dibuang
P(chime(880, .6), W(11, 'baru'), .28); P(pop(420), W(11, 'sayang'), .24); P(whoosh(.2), END - .3, .26)
whooshes([B[2], B[3], B[4], B[6] - .02, B[7], B[9], B[11]])
selesai([(0, B[2], 'p'), (B[2], B[5], 'p'), (B[5], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[11], 's'), (B[11], END, 'p')])
