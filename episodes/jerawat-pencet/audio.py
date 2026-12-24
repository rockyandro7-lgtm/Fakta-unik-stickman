# Mitos Rumahan: Jerawat dipencet biar cepat kempes? (beranak + uji banding Rani), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(squish(.3), W(0, 'dipencet'), .3, force=True); P(pop(420), W(0, 'muncul'), .26); P(pop(560), W(0, 'tiga', .05), .24)
P(pluck(480), W(1, 'berarti'), .2); P(crack(.3), W(1, 'kencang'), .22)
P(squish(.4), W(2, 'cekit'), .36); P(boing(230, .4), W(2, 'merahnya'), .24); P(ting(), W(2, 'bakso'), .24)
P(thud(150, .2, 1), W(3, 'plester'), .24); P(gesek(.3), W(3, 'poni'), .2); P(pluck(420), W(3, 'masker'), .22); P(boing(320, .35), W(3, 'nongol'), .26)
P(pop(500), W(4, 'jerawatan'), .22); P(siul(700, 560, .5), W(4, 'dicuekin'), .16)
P(ticks(.8, .09), W(5, 'seminggu'), .2); P(chime(980, .5), W(5, 'kempes'), .24); P(trombone(.6), W(5, 'bekas'), .2)
P(boing(260, .3), W(6, 'kalah'), .22)
P(pop(440), W(7, 'jerawat'), .2); P(drip(600), W(7, 'minyak'), .3); P(gesek(.25), W(7, 'kulit'), .2); P(pop(320), W(7, 'kuman'), .24)
P(squish(.4), W(8, 'dipencet'), .28); P(pop(620), W(8, 'keluar'), .24); P(gelembung_air(.5), W(8, 'kedorong'), .24); P(bang(), W(8, 'jebol'), .26)
P(squish(.3), W(9, 'saus'), .22); P(ting(), W(9, 'kecil'), .2); P(drip(480), W(9, 'dikit'), .3); P(squish(.6), W(9, 'jebolnya', .1), .38)
P(thud(110, .25, 1), W(10, 'kuman'), .24); P(pop(400), W(10, 'tetangganya', .1), .24); P(pop(520), W(10, 'ikut'), .22)
P(thud(160, .15, 1), W(11, 'dijauhin'), .26); P(gelembung_air(.6), W(11, 'cuci'), .26); P(pluck(600), W(11, 'obat'), .2); P(ticks(.7, .09), W(11, 'sabar'), .18); P(chime(860, .5), W(11, 'dokter'), .2)
P(ting(), W(12, 'janji'), .22); P(ticks(.5, .1), W(12, 'tahan'), .2); P(langkah(3), W(12, 'terus'), .2); P(pluck(740), W(12, 'kaca'), .22)
whooshes([B[3], B[4], B[5], B[7], B[9], B[11], B[12]])
selesai([(0, B[4], 'p'), (B[4], B[7], 's'), (B[7], B[9], 'p'), (B[9], B[12], 's'), (B[12], END, 'p')])
