# Mitos Rumahan: keramas rontok segenggam, bakal botak? (mogok keramas), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(squish(.4), .08, .26, force=True); P(boing(260, .35), W(0, 'segenggam'), .26); P(pop(500), W(0, 'keramas'), .22)
P(trombone(.6), W(1, 'botak'), .24)
P(brrr(.5), W(2, 'panik'), .16); P(knock(), W(2, 'mogok'), .28); P(ting(), W(2, 'awet'), .26)
P(pluck(620), W(3, 'sedikit'), .2); P(gesek(.6), W(3, 'gatal'), .24); P(hiss(.7), W(3, 'baunya'), .14); P(chime(820, .5), W(3, 'senang'), .2)
P(squish(.4), W(4, 'keramas'), .26); P(boing(170, .4), W(4, 'gede'), .28); P(cit(), W(4, 'kucing', .1), .24)
P(ticks(.8, .12), W(5, 'ngitung'), .2); P(ting(), W(5, '80', .15), .26); P(chime(960, .5), W(5, 'tebal'), .2)
P(pluck(520), W(6, 'rambut'), .2); P(chime(760, .5), W(6, 'pensiunnya'), .22); P(pop(560), W(6, '50'), .22); P(pop(680), W(6, '100'), .22); P(pop(380), W(6, 'copot'), .32)
P(pluck(420), W(7, 'numpang'), .18); P(gelembung_air(.8), W(7, 'nganterin', -.3), .24); P(siul(700, 1100, .5), W(7, 'pulang'), .18)
P(gesek(.5), W(8, 'digoyang'), .24); P(thud(150, .2, 1), W(8, 'jatuh', .2), .22); P(chime(900, .5), W(8, 'botak'), .2)
P(ticks(.7, .1), W(9, 'seminggu'), .18); P(thud(80, .35, 1), W(9, 'barengan', .15), .34); P(pop(520), W(9, 'segenggam'), .22)
P(knock(), W(10, 'dokter'), .24); P(pluck(360), W(10, 'pitak'), .24); P(gesek(.4), W(10, 'lebar'), .2)
P(chime(860, .6), W(11, 'lega'), .22); P(siul(800, 1200, .6), W(11, 'nyanyi'), .2); P(squish(.3), W(11, 'merem', -.1), .2)
P(pop(620), W(12, 'buka'), .22); P(boing(240, .3), W(12, 'tangannya'), .24); P(pluck(300), W(12, 'lupa'), .22)
whooshes([B[2], B[4], B[5], B[8], B[10], B[11]])
selesai([(0, B[4], 'p'), (B[4], B[6], 's'), (B[6], B[8], 'p'), (B[8], B[11], 's'), (B[11], END, 'p')])
