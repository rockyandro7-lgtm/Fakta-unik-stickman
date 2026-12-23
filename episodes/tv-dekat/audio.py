# Mitos Rumahan: nonton TV kedeketan bikin mata rusak? (kebalik: matanya udah minus duluan, makanya maju terus), tanpa CTA.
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
def sorak(d=.9, g=1.0):                       # penonton bola pelan dari TV
    n = int(d * SR); x = lp(rng.standard_normal(n), 1400); return x * np.sin(np.linspace(0, np.pi, n)) * .6 * g if len(x) == n else x
def seret(g=1.0): return seri((gesek(.35), 0, 1), (gesek(.3), .22, .7)) * g

# 0 hook: nempel di TV, diseret
P(sorak(1.0), W(0, 'hidung', .1), .3, force=True); P(pop(300), W(0, 'nempel'), .3); P(langkah(3, .16), W(0, 'ibu', -.1), .28); P(seret(), W(0, 'nyeret'), .44, force=True)
# 1 jangan dekat-dekat
P(boing(150, .3), W(1, 'dekatdekat'), .26); P(seri((pluck(300), 0, 1), (pluck(220), .14, .8)), W(1, 'rusak'), .28)
# 2 maju, diseret, maju
P(ticks(.6, .12), W(2, 'baru', .1), .24); P(langkah(4, .16), W(2, 'udah'), .28); P(seret(), W(2, 'diseret'), .4); P(pop(300), W(2, 'maju', .1, 1), .28)
# 3 lakban
P(gesek(.8), W(3, 'lantainya'), .36); P(squish(), W(3, 'lakban', .1), .2); P(thud(120, .16, 1), W(3, 'budi', -.05), .3)
# 4 nurut, nyipit
P(pluck(420), W(4, 'nurut'), .22); P(boing(110, .4), W(4, 'disipitin'), .28)
# 5 skornya berapa
P(langkah(3, .18), W(5, 'iseng', -.1), .24); P(pop(460), W(5, 'skornya', -.05), .24); P(boing(200, .3), W(5, 'emang'), .28)
# 6 melongo, segede kepala
P(pluck(240), W(6, 'melongo'), .28); P(sorak(.9), W(6, 'angkanya'), .26); P(thud(80, .3, 1), W(6, 'kepala', -.05), .34)
# 7 tes jari
P(pop(480), W(7, 'jari'), .24); P(ting(), W(7, 'betul'), .28); P(langkah(4, .16), W(7, 'mundur', .1), .28); P(pluck(180), W(7, 'ngawur'), .24); P(trombone(.6), W(7, 'semua'), .28)
# 8 kebalik
P(knock(.5, 420), W(8, 'tv'), .26); P(pluck(200), W(8, 'rusak'), .24); P(whoosh(.4), W(8, 'justru', .1), .26, force=True); P(ting(), W(8, 'kebalik', .1), .26)
# 9 minus, burem, maju
P(boing(120, .4), W(9, 'minus'), .28); P(hum(.7), W(9, 'jauh'), .2); P(langkah(4, .2), W(9, 'maju', -.3), .26); P(chime(820, .5), W(9, 'terus', .1), .26)
# 10 payung
P(drip(), W(10, 'hujan', -.2), .3); P(whoosh(.25), W(10, 'buka'), .34, force=True); P(pluck(220), W(10, 'payungnya'), .24)
# 11 capek, diomelin, periksa
P(trombone(.5), W(11, 'capek'), .24); P(boing(170, .3), W(11, 'diomelin'), .24); P(klik(.9), W(11, 'periksain'), .28); P(ting(), W(11, 'matanya'), .24)
# 12 kacamata, sofa, krak
P(ting(), W(12, 'kacamata'), .22); P(sorak(.8), W(12, 'jelas'), .26); P(boing(140, .3), W(12, 'sampai', .2), .22); P(seri((crack(), 0, 1), (thud(90, .25, 1), .02, .7)), W(12, 'kedudukan', .2), .5, force=True)
whooshes([B[3], B[5], B[8], B[10], W(11, 'periksain', -.1), B[12]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[8], 'p'), (B[8], B[11], 's'), (B[11], END, 'p')])
