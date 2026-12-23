# Mitos Rumahan: udah difogging, kok nyamuknya masih banyak? (asap cuma kena yang terbang, jentik di air aman), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def ngiung(d=.7, f=560, g=1.0):               # dengung nyamuk naik turun
    t = np.arange(int(d * SR)) / SR; f_ = f + 40 * np.sin(2 * np.pi * 5 * t); ph = 2 * np.pi * np.cumsum(f_) / SR
    return (np.sin(ph) * .5 + np.sin(2 * ph) * .22) * np.sin(np.linspace(0, np.pi, len(t))) ** .6 * .5 * g
def tetesan(n=4, step=.09, g=1.0): return seri(*[(knock(.4, 700 + 90 * (i % 3)), i * step, 1 - .1 * i) for i in range(n)]) * g
def sapuan(g=1.0): return seri((gesek(.28), 0, 1), (gesek(.28), .36, .8)) * g

# 0 hook: nyamuk jatuh, tak tak di payung
P(tetesan(5, .1), W(0, 'nyamuk', .05), .34, force=True); P(tetesan(4, .12), W(0, 'jatuh', .3), .4, force=True); P(boing(170, .3), W(0, 'habis'), .24); P(hiss(.4), W(0, 'fogging'), .2)
# 1 nyapu, joget, merdeka
P(sapuan(), W(1, 'nyapu', -.1), .4); P(sapuan(), W(1, 'sambil'), .3); P(seri((pluck(520), 0, 1), (pluck(660), .12, 1), (pluck(780), .24, 1)), W(1, 'merdeka', -.05), .3)
# 2 tidur
P(hum(.8), W(2, 'malamnya', .1), .16); P(pop(320), W(2, 'lotion', .1), .26); P(pop(300), W(2, 'selimut', .1), .26)
# 3 ngiung
P(ticks(.6, .1), W(3, 'seminggu', .1), .22); P(ngiung(.6), W(3, 'ngiung', .05), .34); P(ngiung(.35, 600), W(3, 'satu', .05), .22); P(ngiung(.35, 520), W(3, 'dua', .05), .22); P(ngiung(1.0, 470), W(3, 'terus', .1), .32)
# 4 bentol
P(tetesan(5, .08), W(4, 'budi', .1), .24); P(boing(130, .35), W(4, '12'), .28); P(thud(110, .2, 1), W(4, 'fogging', -.05), .3)
# 5 asap lagi, rombongan baru
P(hiss(.7), W(5, 'asap'), .26); P(tetesan(3, .1), W(5, 'sepi'), .22); P(ticks(.6, .1), W(5, 'seminggu', .1), .22); P(ngiung(1.1, 480), W(5, 'rombongan'), .34)
# 6 curiga
P(pluck(240), W(6, 'curiga'), .28); P(scribble(.3), W(6, 'kok', .15), .26)
# 7 senter, air gerak
P(klik(.9), W(7, 'nyenter', -.05), .32); P(drip(), W(7, 'airnya'), .26); P(gelembung_air(.6), W(7, 'gerakgerak'), .3)
# 8 jentik joget
P(sparkle_sfx() if 'sparkle_sfx' in globals() else ting(), W(8, 'ratusan'), .2); P(seri((pluck(440), 0, 1), (pluck(560), .14, 1), (pluck(660), .28, 1), (pluck(560), .42, 1)), W(8, 'lagi'), .28)
# 9 asap kena yang terbang, jentik aman
P(hiss(.6), W(9, 'asapnya', .1), .24); P(tetesan(4, .16), W(9, 'nyamuk', .1), .28); P(gelembung_air(.5), W(9, 'dalam'), .26); P(ting(), W(9, 'aman'), .26)
# 10 seminggu tumbuh sayap
P(ticks(.8, .11), W(10, 'seminggu', .1), .22); P(pop(420), W(10, 'jentik', .1), .3); P(pop(560), W(10, 'sayap', -.1), .32); P(ngiung(.9, 520), W(10, 'terbang', -.05), .32); P(ngiung(.5, 620), W(10, 'kamu', -.1), .28)
# 11 keran bocor
P(sapuan(), W(11, 'ngepel', -.05), .26); P(tuang(.8), W(11, 'kerannya', -.1), .32)
# 12 kuras, sikat, tutup
P(tuang(.5), W(12, 'dikuras', .1), .3); P(seri((gesek(.16), 0, 1), (gesek(.16), .2, 1), (gesek(.16), .4, 1)), W(12, 'disikat', -.05), .34); P(thud(80, .3, 1), W(12, 'ditutup', .32), .42, force=True); P(ticks(.5, .1), W(12, 'seminggu', .1), .2); P(chime(780, .5), W(12, 'sepi'), .24); P(chime(980, .5), W(12, 'tetap', .1), .26)
# 13 ember kelupaan
P(tweet(), W(13, 'belakang'), .2); P(drip(), W(13, 'ember'), .3); P(ngiung(.6, 560), W(13, 'kelupaan', .05), .3)
whooshes([B[2], B[4], B[5], B[7], B[11], B[13]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[12], 's'), (B[12], END, 'p')])
