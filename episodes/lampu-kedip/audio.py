# Mitos Rumahan: lampu udah dimatiin, kok masih kedip? (hantu saklar), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(klik(), .34, .5, force=True); P(ting(), W(0, 'kedipkedip'), .18); P(boing(260, .3), W(0, 'sendiri', .28), .24)
P(siul(500, 900, .5), W(1, 'kenalan', -.1), .2)
P(klik(), W(2, 'dipencet', -.1), .42); P(klik(), W(2, 'dipencet', .3), .42, force=True); P(klik(), W(2, '3', .06), .42, force=True); P(ting(), W(2, 'kedip'), .18)
P(chime(1200, .5), W(3, 'baru'), .22); P(pop(560), W(3, 'mahal'), .26); P(chime(1700, .6), W(3, 'terang'), .3)
P(knock(), W(4, 'panci'), .3); P(gesek(.3), W(4, 'meluk'), .22); P(brrr(.7), W(4, 'sapu', .1), .16)
P(gesek(.35), W(5, 'masang'), .2); P(klik(), W(5, 'klik', .05), .5, force=True); P(thud(80, .4, 1), W(5, 'gelap'), .26)
P(boing(210, .35), W(6, 'loh'), .22); P(siul(1100, 400, .6), W(6, 'takut'), .22)
P(klik(), W(7, 'mati'), .34); P(pluck(660), W(7, 'listrik'), .22); P(gesek(.3), W(7, 'nyelip'), .26); P(ting(), W(7, 'kabel', .25), .18)
P(gesek(.3), W(8, 'keran'), .2); P(drip(), W(8, 'netes'), .36); P(drip(1200), W(8, 'ngumpul'), .32); P(gelembung_air(.5), W(8, 'penuh', -.05), .22); P(squish(.5), W(8, 'tumpah'), .32); P(ting(), W(8, 'kedip'), .24)
P(ticks(.5, .08), W(9, 'banyak', -.3), .18); P(drip(1500), W(9, 'setetes', .28), .3); P(trombone(.5), W(9, 'cuek'), .16); P(drip(1500), W(9, 'setetes', .22, 1), .3); P(boing(300, .35), W(9, 'bangun'), .28)
P(pop(520), W(10, 'kecilnya'), .24); P(whoosh(.25), W(10, 'kebalik', -.1), .24)
P(crack(.3), W(11, 'nyetrum'), .3); P(klik(), W(11, 'dimatiin'), .34); P(knock(), W(11, 'panggil'), .28); P(pop(420), W(11, 'dibongkar'), .24)
P(chime(900, .6), W(12, 'beres'), .26); P(knock(), W(12, 'panci'), .3)
whooshes([B[3], B[5], B[7], B[8], B[10], B[12]])
selesai([(0, B[4], 'p'), (B[4], B[5], 's'), (B[5], B[7], 'p'), (B[7], B[10], 's'), (B[10], B[12], 's'), (B[12], END, 'p')])
