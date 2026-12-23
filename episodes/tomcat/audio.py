# Mitos Rumahan: tomcat ditepok, kok besoknya melepuh? (racunnya di dalam badan, ditepok = tumpah ke kulit; tiup, cuci sabun), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (140/140 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def plak(g=1.0):                                  # tepokan tangan ke kulit
    n = int(.16 * SR); t = T(n); return (bp(rng.standard_normal(n), 700, 5200) * np.exp(-t * 55) + np.sin(2 * np.pi * 150 * np.exp(-t * 9) * t) * np.exp(-t * 26) * .5) * g
def rayap(dur=.6, g=1.0):                         # kaki kecil merayap: tik tik tik cepat
    return seri(*[(tick() * .5, i * .055, .5 + .3 * (i % 2)) for i in range(int(dur / .055))]) * g
def fuuh(dur=.7, g=1.0):                          # tiupan pelan
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 2600) * np.sin(np.pi * np.minimum(1, t / dur)) ** .8 * .45 * g
def keran(dur=1.4, g=1.0):                        # air keran mengalir
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 6000) * .3 * np.minimum(1, t / .08) * np.minimum(1, (dur - t) / .2) * (1 + .2 * np.sin(31 * t)) * g

# 0 hook: PLAK di leher
P(fit(plak(1.2), squish(.2) * .5), W(0, 'nepok', .02), .62, force=True); P(squish(.2), W(0, 'tomcat', .1), .28); P(pop(420), W(0, 'besoknya', -.05), .25); P(boing(220, .3), W(0, 'melepuh', -.05), .36)
# 1 Rani: digigit
P(pop(560), W(1, 'digigit', -.05), .28); P(boing(170, .3), W(1, 'telat'), .28)
# 2 gepeng, kapan gigitnya
P(squish(.22), W(2, 'gepeng', -.03), .32); P(fit(siul(500, 760, .3), pop(400) * .3), W(2, 'kapan'), .25)
# 3 balas dendam, tiga tepokan
P(fit(knock(2, 240), thud(120, .15, 1) * .4), W(3, 'balas'), .32); P(ting(), W(3, '3'), .28); P(rayap(.6), W(3, 'tembok'), .3)
P(plak(), W(3, 'ditepok', .12), .52); P(plak(.95), W(3, 'semua', .02), .5); P(plak(1.05), W(3, 'tangan', .02), .54)
# 4 dilap, garuk pipi, ikut melepuh
P(gesek(.45), W(4, 'dilap', -.05), .32); P(gesek(.5), W(4, 'garuk', .02), .32); P(pop(420), W(4, 'besoknya', -.05), .25); P(boing(220, .35), W(4, 'pipinya', .1), .36); P(ting(), W(4, 'melepuh'), .2)
# 5 giliran Rani
P(pop(620), W(5, 'rani', -.05), .25); P(rayap(1.0), W(5, 'jalan', -.05), .32); P(langkah(3, .13, 1, 130), W(5, 'budi', -.05), .28); P(riser(.5), W(5, 'nepok', -.3), .25)
# 6 fuh, cuci sabun
P(fuuh(.7), W(6, 'fuh', -.02), .42); P(keran(1.5), W(6, 'lengannya', -.1), .28); P(gelembung_air(.5), W(6, 'sabun'), .28)
# 7 mulus
P(fit(chime(1047, .5), chime(1568, .6) * .7), W(7, 'mulusmulus', -.05), .32)
# 8 nggak gigit, nggak nyengat, racun di dalam
P(chime(660, .6), W(8, 'begini'), .28); P(pop(480), W(8, 'gigit', -.05), .28); P(pop(540), W(8, 'nyengat', -.05), .28); P(gelembung_air(.6), W(8, 'dalam', -.15), .34)
# 9 ditepok, tumpah, digosok
P(fit(plak(1.2), squish(.3) * .8), W(9, 'ditepok', .12), .56); P(squish(.45), W(9, 'tumpah', -.1), .36); P(gesek(.5), W(9, 'digosok', -.1), .32); P(seri(*[(pop(420 + 60 * i), i * .14, .7) for i in range(4)]), W(9, 'manamana', -.1), .28)
# 10 saus
P(pop(560), W(10, 'saus', -.1), .26); P(fit(plak(1.2), squish(.4)), W(10, 'sachet', .28), .56); P(seri((drip(700), 0, 1), (drip(620), .3, .8)), W(10, 'belepotan'), .28); P(trombone(), W(10, 'kamu'), .22)
# 11 tiup atau kertas
P(rayap(.5), W(11, 'hinggap', -.05), .28); P(fuuh(.6), W(11, 'tiup', .02), .38); P(gesek(.25), W(11, 'naikin'), .26); P(ting(), W(11, 'kertas'), .26)
# 12 siap kertas, jalan di leher, refleks
P(fit(gesek(.2), ting() * .4), W(12, 'siap'), .28); P(rayap(1.0), W(12, 'jalan', -.1), .34); P(whoosh(.2), END - .32, .28)
whooshes([B[2], B[3], B[5], B[8], B[9], B[11], B[12]])
selesai([(0, B[3], 'p'), (B[3], B[5], 'p'), (B[5], B[8], 'p'), (B[8], B[10], 's'), (B[10], B[12], 'p'), (B[12], END, 'p')])
