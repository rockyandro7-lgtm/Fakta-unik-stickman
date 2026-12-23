# Mitos Rumahan: jambu mulus kok isinya ulat? (anak lalat buah, telurnya ditusukkan ke dalam waktu masih di pohon), tanpa CTA.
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
def twing(g=1.0): return seri((boing(260, .22), 0, .8), (siul(500, 1100, .22), .05, .35)) * g
def bzz(d=.6, f=190, g=1.0):                      # dengung lalat
    n = int(d * SR); t = T(n); x = sum(np.sin(2 * np.pi * f * k * t + np.sin(2 * np.pi * 7 * t)) / k for k in range(1, 7)); return bp(x, 150, 2600) * np.sin(np.pi * t / d) ** .5 * .5 * g
gg = W(0, 'ngegigit', .12)

# 0 hook: KRES, ulat muncul
P(crunch(), gg, .5, force=True); P(ting(), W(0, 'mulus'), .2); P(fit(pop(420), squish(.2) * .6), W(0, 'ulat', -.15), .42, force=True)
# 1 kurang teliti, lubang
P(boing(210, .3), W(1, 'kurang'), .26); P(pop(520), W(1, 'lubangnya'), .24)
# 2 dicuci, disenter, dicek muter, mulus
P(tuang(.7), W(2, 'dicuci', -.05), .28); P(klik(1.3), W(2, 'disenter', -.02), .4); P(gesek(.5), W(2, 'dicek'), .26); P(ting(), W(2, 'mulus'), .26)
# 3 dibelah, lima ulat
P(fit(knock(1, 420), squish(.18) * .5), W(3, 'dibelah', .2), .46); P(seri(*[(pop(420 + 60 * i), i * .17, .8) for i in range(5)]), W(3, 'ulatnya'), .36)
# 4 loncat
P(twing(), W(4, 'loncat'), .38, force=True); P(boing(150, .35), W(4, 'loncat', -.04, 1), .32); P(thud(90, .2, 1), W(4, 'loncat', .42, 1), .34)
# 5 Rani ketawa, kena
P(tawa(), W(5, 'ketawa', -.05), .24); P(twing(), W(5, 'loncat'), .36, force=True); P(squish(.22), W(5, 'loncat', .44), .4, force=True)
# 6 Ibu metik, dibelah, bersih
P(fit(pop(300), crack(.12) * .4), W(6, 'metik', .2), .32); P(knock(1, 420), W(6, 'dibelah', .16), .4); P(chime(880, .6), W(6, 'bersih'), .3)
# 7 dibungkus plastik
P(gesek(.5), W(7, 'dibungkus', -.05), .32)
# 8 bukan dari luar, lalat buah
P(boing(160, .3), W(8, 'luar', -.02), .28); P(bzz(.7), W(8, 'anak', -.1), .3)
# 9 nusuk, naruh telur, setitik
P(bzz(.6), W(9, 'pohon', -.1), .26); P(fit(knock(.6, 900), squish(.14) * .6), W(9, 'nusuk', .15), .4); P(seri(*[(pop(620 + 50 * i), i * .15, .7) for i in range(5)]), W(9, 'naruh', .1), .32); P(pop(700), W(9, 'setitik'), .24)
# 10 gede, tanah, ditekuk, loncat
P(siul(300, 520, .35), W(10, 'gede', -.05), .22); P(knock(.8, 200), W(10, 'tanah'), .28); P(boing(320, .3), W(10, 'ditekuk'), .26); P(twing(), W(10, 'loncat'), .38, force=True)
# 11 truk, sampai, loncat turun
P(hum(1.6, 1, 62), W(11, 'truk', -.15), .3); P(brrr(.4), W(11, 'sampai'), .22); P(twing(), W(11, 'loncat'), .32); P(thud(100, .18, 1), W(11, 'loncat', .5), .3)
# 12 dibungkusin semua, satu kelewat
P(gesek(.4), W(12, 'dibungkusin'), .28); P(ting(), W(12, 'satu'), .26); P(boing(180, .3), W(12, 'kelewat'), .24); P(whoosh(.2), END - .3, .26)
whooshes([B[2], B[4], B[6] - .02, B[7], B[8], B[10], B[12]])
selesai([(0, B[2], 'p'), (B[2], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[11], 's'), (B[11], B[12], 'p'), (B[12], END, 'p')])
