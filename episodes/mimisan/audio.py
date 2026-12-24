# Mitos Rumahan: mimisan, kepalanya harus ndongak? (sekelas jadi dokter), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(drip(), .12, .34, force=True); P(boing(240, .3), W(0, 'kelas'), .24); P(pop(520), W(0, 'sekelas', -.05), .28); P(whoosh(.3), W(0, 'ndongak', -.1), .3, force=True)
P(pluck(560), W(1, 'atas'), .24); P(siul(420, 900, .5), W(1, 'darahnya'), .2)
P(chime(880, .6), W(2, 'berhenti'), .3); P(pluck(700), W(2, 'setetes'), .22)
P(ticks(.8, .2), W(3, '5'), .2); P(squish(.25), W(3, 'nelen'), .34); P(squish(.25), W(3, 'nelen', .55), .3); P(chime(1500, .4), W(3, 'sendok'), .26)
P(boing(150, .4), W(4, 'ijo', -.05), .28); P(gelembung_air(.9), W(4, 'mual', -.1), .3); P(langkah(6), W(4, 'lari'), .3)
P(drip(), W(5, 'netes'), .36, force=True); P(drip(1200), W(5, 'netes', .5), .3); P(boing(200, .3), W(5, 'loh'), .22)
P(gelembung_air(.8), W(6, 'pindah'), .2); P(gelembung_air(.9), W(6, 'masuk'), .26); P(thud(100, .2, 1), W(6, 'perut'), .26)
P(drip(), W(7, 'keran'), .32); P(thud(120, .2, 1), W(7, 'belakang'), .28); P(chime(760, .4), W(7, 'kering'), .2); P(squish(.5), W(7, 'banjir'), .3)
P(pop(560), W(8, 'kebalik'), .26); P(thud(130, .2, 1), W(8, 'duduk', .1), .3); P(gesek(.3), W(8, 'nunduk'), .2)
P(squish(.2), W(9, 'pencet'), .3); P(pop(480), W(9, 'empuk'), .22); P(ticks(.9, .18), W(9, '10'), .22)
P(pluck(640), W(10, 'ngintip'), .24); P(drip(), W(10, 'netes'), .36); P(trombone(.6), W(10, 'nol', -.2), .2)
P(ticks(1.2, .14), W(11, 'tahan'), .22); P(chime(940, .7), W(11, 'berhenti'), .3)
P(pop(520), W(12, 'hafal'), .22); P(boing(180, .35), W(12, 'belum'), .24)
whooshes([B[1], B[3], B[5], B[7], B[9], B[11]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[12], 's'), (B[12], END, 'p')])
