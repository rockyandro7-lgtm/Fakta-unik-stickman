# Mitos Rumahan: habis gorengan minum es, lemaknya beku? (di gelas es iya, di perut 37 derajat nggak), tanpa CTA.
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
def celup(g=1.0): return seri((drip(), 0, 1), (gelembung_air(.4), .06, .6)) * g
def esBatu(g=1.0): return seri((ting(), 0, .7), (ting(), .09, .5)) * g

# 0 hook: celup, beku
P(celup(), W(0, 'nyelupin', .25), .42, force=True); P(esBatu(), W(0, 'es'), .3); P(crack(), W(0, 'beku', -.05), .36, force=True)
# 1 tok tok, lihat perut
P(knock(.6, 620), W(1, 'keras'), .36); P(knock(.6, 660), W(1, 'keras', .28), .3, force=True); P(boing(130, .35), W(1, 'perutnya'), .28)
# 2 makan 5 gorengan, es teh
P(crunch(), W(2, 'tadi', .1), .3); P(crunch(), W(2, 'makan', .1), .28); P(crunch(), W(2, 'gorengan', .1), .3); P(seruput(.5), W(2, 'es'), .32)
# 3 lilin
P(pop(420), W(3, 'perutmu'), .28); P(hiss(.4), W(3, 'lilin'), .26)
# 4 panik, botol panas
P(boing(220, .3), W(4, 'panik', -.05), .32); P(thud(110, .2, 1), W(4, 'ditempelin', .08), .34); P(desis(.5), W(4, 'panas'), .26)
# 5 loncat, dijemur
P(boing(180, .3), W(5, 'loncatloncat', -.2), .32); P(thud(90, .2, 1), W(5, 'loncatloncat', .5), .3); P(tweet(), W(5, 'halaman'), .24); P(trombone(.7), W(5, 'asin'), .3)
# 6 Ibu: gelas baru, celup
P(knock(.6, 700), W(6, 'baru'), .3); P(tuang(.5), W(6, 'hangat'), .26); P(celup(), W(6, 'dicelup', .15), .38)
# 7 cair
P(chime(780, .5), W(7, 'cair'), .28); P(ting(), W(7, 'beku', .2), .24)
# 8 gelas vs perut
P(esBatu(), W(8, 'gelas'), .28); P(pop(380), W(8, 'perut'), .28); P(boing(160, .3), W(8, 'nggak'), .24)
# 9 37 derajat, es teh masuk, ikut hangat
P(pluck(520), W(9, '37'), .26); P(tuang(.8), W(9, 'es'), .3); P(ticks(.8, .14), W(9, 'setengah'), .24); P(chime(700, .5), W(9, 'hangat'), .26)
# 10 mentega di wajan
P(thud(140, .16, 1), W(10, 'wajan', -.06), .3); P(desis(.7), W(10, 'panas'), .3); P(klik(.7), W(10, 'sedingin', -.2), .26); P(desis(.8), W(10, 'tetap'), .3)
# 11 direm
P(gesek(.4), W(11, 'direm'), .3); P(ting(), W(11, 'esnya'), .26)
# 12 lega, gorengan keenam
P(siul(900, 1500, .4), W(12, 'lega'), .16); P(crunch(), W(12, 'keenam'), .3); P(boing(150, .3), W(12, 'tapi'), .22)
whooshes([B[2], W(5, 'jemuran', -.12), B[6], B[8], B[10], B[11]])
selesai([(0, B[4], 'p'), (B[4], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[11], 's'), (B[11], END, 'p')])
