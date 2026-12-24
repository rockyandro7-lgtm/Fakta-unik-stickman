# Mitos Rumahan: AC netes air, freonnya habis? (tukang tadah), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt ("AC" ditulis Asé; paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(drip(), .18, .4, force=True); P(drip(1200), .96, .34); P(drip(1500), W(0, 'jidatnya'), .38, force=True)
P(pluck(520), W(1, 'habis'), .22); P(gesek(.4), W(1, 'keluar'), .24)
P(boing(260, .3), W(2, 'sayang'), .2); P(ting(), W(2, 'mangkok'), .22); P(gelembung_air(.5), W(2, 'penuh'), .24)
P(drip(1100), W(3, 'ember'), .32); P(tuang(.8), W(3, 'paginya'), .22); P(squish(.5), W(3, 'perahu'), .24)
P(langkah(3), W(4, 'panggil', -.3), .24); P(pop(480), W(4, 'freon'), .24); P(hum(.9), W(4, 'nyedot'), .2); P(seruput(.6), W(4, 'slurp'), .4, force=True)
P(squish(.6), W(5, 'lendir'), .34); P(boing(180, .4), W(5, 'belut'), .24); P(chime(900, .7), W(5, 'berhenti'), .26)
P(boing(210, .3), W(6, 'loh'), .2); P(chime(760, .4), W(6, 'penuh'), .2); P(pluck(440), W(6, 'mana'), .2)
P(hiss(.7), W(7, 'nyedot'), .16); P(chime(1500, .5), W(7, 'didinginin'), .2); P(gelembung_air(.6), W(7, 'nempel'), .2); P(drip(), W(7, 'air'), .34)
P(ting(), W(8, 'gelas'), .22); P(drip(1300), W(8, 'keringetan', .3), .28); P(drip(1100), W(8, 'semalaman'), .3)
P(tuang(.6), W(9, 'keluar'), .2); P(squish(.3), W(9, 'mampet'), .3); P(drip(), W(9, 'tumpahnya'), .34); P(drip(1500), W(9, 'kamar', .1), .32)
P(gesek(.3), W(10, 'kotor'), .24); P(crack(.3), W(10, 'beku'), .24); P(drip(), W(10, 'mencair'), .34)
P(tuang(.7), W(11, 'cuci'), .22); P(pop(560), W(11, 'cek'), .22); P(drip(1200), W(11, 'netes'), .32); P(knock(), W(11, 'tukang'), .26)
P(chime(880, .6), W(12, 'kering'), .24); P(ticks(.9, .15), W(12, 'lupa'), .2)
whooshes([B[2], B[4], B[7], B[8], B[9], B[11]])
selesai([(0, B[4], 'p'), (B[4], B[6], 's'), (B[6], B[8], 'p'), (B[8], B[11], 's'), (B[11], END, 'p')])
