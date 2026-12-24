# Mitos Rumahan: Wajan kebakar, siram air? (mau nolong malah bahaya), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(hiss(.8), .1, .22, force=True); P(langkah(4), W(0, 'lari'), .24); P(gelembung_air(.5), W(0, 'air'), .3)
P(whoosh(.35), W(1, 'langsung'), .22); P(thud(140, .2, 1), W(1, 'tangannya'), .26); P(boing(300, .3), W(1, 'disiram'), .2)
P(hiss(.6), W(2, 'ditiup'), .24); P(whoosh(.5), W(2, 'gede'), .28); P(gesek(.6), W(2, 'dikipasin'), .22); P(bang(), W(2, 'lagi'), .18)
P(klik(), W(3, 'kompornya'), .4); P(pluck(500), W(3, 'tutup'), .22); P(gesek(.5), W(3, 'sret'), .34); P(thud(110, .3, 1), W(3, 'mati'), .28)
P(pop(460), W(4, 'doang'), .22); P(siul(420, 700, .4), W(4, 'kenapa'), .16)
P(bang(), W(5, 'wus'), .3); P(hiss(.8), W(5, 'nyambar'), .2); P(pluck(620), W(5, 'segayung'), .24)
P(ting(), W(6, 'berat'), .24); P(drip(520), W(6, 'nyelam'), .42)
P(desis(.8), W(7, 'panas'), .16); P(bang(), W(7, 'meledak'), .3); P(ting(), W(7, 'segelas'), .22); P(thud(100, .3, 1), W(7, 'drum'), .3)
P(whoosh(.35), W(8, 'ngelempar'), .24); P(hiss(.6), W(8, 'nyala'), .2); P(desis(.6), W(8, 'petasan'), .18); P(bang(), W(8, 'cat'), .34)
P(thud(130, .2, 1), W(9, 'dilawan'), .24); P(boing(240, .3), W(9, 'panasnya'), .2); P(chime(940, .5), W(9, 'udaranya'), .2); P(thud(100, .3, 1), W(9, 'rapat'), .3); P(trombone(.5), W(9, 'napas'), .16)
P(klik(), W(10, 'dibuka'), .28); P(ticks(.8, .16), W(10, 'tunggu', .1), .22); P(hiss(.4), W(10, 'nyala'), .22)
P(hiss(.6), W(11, 'gede'), .2); P(boing(260, .3), W(11, 'jagoan'), .22); P(langkah(3), W(11, 'keluar'), .24); P(alarm_bunyi(.8), W(11, 'damkar'), .16)
P(chime(880, .5), W(12, 'lega'), .22); P(klik(), W(12, 'dipanasin'), .32); P(ticks(.5, .1), W(12, 'main'), .18)
whooshes([B[3], B[5], B[6], B[8], B[9], B[11], B[12]])
selesai([(0, B[4], 'p'), (B[4], B[6], 's'), (B[6], B[9], 'p'), (B[9], B[12], 's'), (B[12], END, 'p')])
