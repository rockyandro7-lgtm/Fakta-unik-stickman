# Mitos Rumahan: madu disemutin, berarti palsu? (semut cuma nyari manis, bukan penguji madu; cek label + izin edar, piring isi air), tanpa CTA.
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
def geremet(d=.6, g=1.0):                         # kaki semut banyak
    r = np.random.default_rng(5); return seri(*[(tick() * .5, float(at), .3 + .5 * r.random()) for at in np.sort(r.uniform(0, d, int(d * 26)))]) * g
def bzz(d=.6, f=210, g=1.0):
    n = int(d * SR); t = T(n); x = sum(np.sin(2 * np.pi * f * k * t + np.sin(2 * np.pi * 7 * t)) / k for k in range(1, 7)); return bp(x, 150, 2600) * np.sin(np.pi * t / d) ** .5 * .5 * g

# 0 hook: kaget, semut, dibuang
P(fit(pop(320), geremet(.4) * .7), .06, .42, force=True); P(geremet(.8), W(0, 'dikerubungin'), .4); P(gesek(.4), W(0, 'dibuang', -.1), .34)
# 1 palsu, 0 semut
P(thud(110, .18, 1), W(1, 'palsu', -.02), .36); P(ting(), W(1, 'asli'), .22)
# 2 beli lagi, disemutin
P(knock(.8, 420), W(2, 'mahal', -.02), .34); P(geremet(.6), W(2, 'disemutin', -.1), .4); P(boing(180, .3), W(2, 'disemutin', .45), .24)
# 3 paling mahal, makin banyak
P(chime(1047, .6), W(3, 'paling'), .28); P(knock(.8, 420), W(3, 'mahal', -.02), .32); P(geremet(1.0), W(3, 'makin', -.05), .46, force=True)
# 4 ngomel
P(boing(140, .35), W(4, 'ngomel'), .28); P(pop(300), W(4, 'palsu'), .26)
# 5 kotak lebah, diperas
P(langkah(4, .2), W(5, 'ngajak', -.05), .28); P(bzz(.8), W(5, 'kotak'), .26); P(squish(.5), W(5, 'diperas'), .36)
# 6 tetes, tunggu, datang
P(drip(900), W(6, 'ditetesin', .3), .4); P(ticks(1.0, .12), W(6, 'ditungguin', .1), .28); P(geremet(.7), W(6, 'datang', -.15), .42)
# 7 nyari manis, gula
P(pop(520), W(7, 'semut', -.05), .26); P(ting(), W(7, 'manis'), .24); P(seri(*[(pop(500 + 50 * i), i * .09, .6) for i in range(4)]), W(7, 'gula'), .28); P(geremet(.4), W(7, 'didatengin'), .34)
# 8 lebah, pabrik
P(bzz(.5), W(8, 'lebah'), .26); P(hiss(.4), W(8, 'pabrik'), .2)
# 9 kelaparan, enak
P(crunch(), W(9, 'kelaparan'), .28); P(seri((ting(), 0, .8), (chime(880, .5), .12, .7)), W(9, 'enak'), .28)
# 10 jangan tanya, cek
P(boing(160, .3), W(10, 'semut'), .28); P(klik(1.2), W(10, 'label', .05), .38); P(klik(1.2), W(10, 'izin', .1), .38)
# 11 piring air
P(tuang(.8), W(11, 'piring', -.05), .3); P(boing(210, .3), W(11, 'nyeberang'), .26)
# 12 kering, tuh kan
P(ticks(.8, .12), W(12, 'seminggu', -.05), .28); P(hiss(.4), W(12, 'kering', -.05), .2); P(thud(110, .16, 1), W(12, 'palsu'), .32); P(whoosh(.2), END - .3, .26)
whooshes([B[2], B[3], B[5] - .02, B[7], B[9], B[10], B[12]])
selesai([(0, B[2], 'p'), (B[2], B[5], 'p'), (B[5], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[12], 'p'), (B[12], END, 'p')])
