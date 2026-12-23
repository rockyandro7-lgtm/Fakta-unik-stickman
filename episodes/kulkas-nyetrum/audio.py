# Mitos Rumahan: kulkas nyetrum dikit, wajar? (sandal jepit gantian, listrik bocor nyari jalan ke tanah), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def setrum(dur=.5, g=1.0):                         # BZZT: dengung 100 Hz terputus-putus
    n = int(dur * SR); t = T(n); x = np.sign(np.sin(2 * np.pi * 100 * t)) * .3 + np.sin(2 * np.pi * 200 * t) * .3 + hp(rng.standard_normal(n), 3000) * .25
    return lp(x, 4200) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 27 * t))) * np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .06) * .42 * g

# 0 hook: BZZT, rambut berdiri
P(setrum(.55), .38, .42, force=True); P(boing(240, .35), W(0, 'berdiri', -.05), .34)
# 1 Ibu
P(setrum(.6), W(1, 'dulu'), .2)
# 2 sandal
P(chime(800, .4), W(2, 'gampang'), .24); P(thud(120, .2, 1), W(2, 'sandal', -.1), .36)
# 3 gantian, berhasil
P(pop(420), W(3, 'pasang'), .26); P(pop(480), W(3, 'gantian'), .26); P(pop(540), W(3, 'serumah'), .26); P(chime(880, .6), W(3, 'berhasil'), .28); P(tick(), W(3, 'seminggu'), .2)
# 4 pel, basah
P(gesek(.5), W(4, 'ngepel', -.1), .28); P(squish(.35), W(4, 'basah'), .26); P(drip(), W(4, 'basah', 0, 1), .32)
# 5 es krim, JEDER, plok
P(pluck(520), W(5, 'krim'), .22); P(fit(setrum(.7), bang() * .5), W(5, 'jeder', -.04), .55, force=True); P(whoosh(.35), W(5, 'es', 0, 1), .26); P(squish(.3), W(5, 'nyangkut', -.06), .46, force=True); P(drip(), W(5, 'plafon', .1), .24)
# 6 pucat
P(boing(130, .35), W(6, 'pucat', -.05), .26)
# 7 listrik bocor
P(crack(), W(7, 'bocor', -.05), .3); P(setrum(.4), W(7, 'bocor', .45), .18); P(pluck(480), W(7, 'nyari'), .22); P(thud(100, .2, 1), W(7, 'tanah'), .28)
# 8 lewat kamu, makin lancar
P(setrum(.6), W(8, 'dipegang', .12), .26); P(squish(.3), W(8, 'basah'), .24); P(setrum(.7), W(8, 'makin'), .26)
# 9 ember, atap
P(drip(), W(9, 'ember'), .34); P(drip(1200), W(9, 'bocor'), .28); P(drip(1500), W(9, 'atapnya'), .26); P(boing(140, .3), W(9, 'bolong'), .24)
# 10 bahaya, cabut, tukang
P(setrum(.4), W(10, 'nyetrum'), .18); P(knock(.6, 500), W(10, 'bukan'), .26); P(trombone(.6), W(10, 'bahaya', -.3), .2); P(klik(), W(10, 'cabut', .15), .44, force=True); P(chime(760, .5), W(10, 'tukang'), .24)
# 11 kabel
P(klik(), W(11, 'kabel', -.1), .3); P(thud(110, .2, 1), W(11, 'tanah'), .3); P(ticks(.8, .13), W(11, 'listriknya', .2), .2); P(chime(900, .5), W(11, 'kamu', -.05), .24)
# 12 aman, sapu, copot
P(pop(520), W(12, 'aman'), .24); P(gesek(.4), W(12, 'kesenggol'), .28); P(klik(1.2), W(12, 'copot', -.06), .46, force=True)
whooshes([B[2], B[4], B[8], B[9], B[11]])
selesai([(0, B[4], 'p'), (B[4], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[12], 's'), (B[12], END, 'p')])
