# Mitos Rumahan: WiFi lemot, dicolong tetangga? (jaga tetangga), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt ("WiFi" ditulis Waifai; paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(ticks(.6, .12), .1, .2, force=True); P(ticks(.6, .1), W(0, 'muter', .1), .22); P(boing(240, .3), W(0, 'curiga'), .22); P(pluck(420), W(0, 'tetangga'), .22)
P(seruput(.6), W(1, 'dicolong'), .3); P(tawa(), W(1, 'senyumsenyum'), .18)
P(ticks(.9, .08), W(2, 'diganti'), .22); P(ting(), W(2, 'huruf'), .22); P(trombone(.6), W(2, 'lupa'), .2)
P(ticks(.5, .1), W(3, 'muter'), .2); P(klik(), W(3, 'senter'), .34); P(langkah(3), W(3, 'jaga', -.2), .2)
P(alarm_bunyi(.5), W(4, 'jam'), .14); P(klik(), W(4, 'mati'), .36); P(ticks(.6, .1), W(4, 'muter'), .22)
P(pop(520), W(5, 'nanya'), .2); P(pluck(560), W(5, 'mana'), .22)
P(gesek(.35), W(6, 'dalam'), .24); P(crunch(), W(6, 'panci'), .2); P(chime(980, .5), W(6, 'rapi'), .2)
P(ting(), W(7, 'atas'), .24); P(whoosh(.5), W(7, 'wus'), .32); P(chime(860, .6), W(7, 'kencang'), .24)
P(siul(500, 900, .5), W(8, 'nyebar'), .16); P(klik(), W(8, 'cahaya'), .28); P(thud(110, .3, 1), W(8, 'lemari', .3), .28)
P(knock(), W(9, 'kayu'), .26); P(gesek(.5), W(9, 'tembok'), .22); P(hiss(.5), W(9, 'ngosngosan'), .16); P(ting(), W(9, 'panci', .35), .4, force=True); P(boing(330, .4), W(9, 'mantul'), .22)
P(ting(), W(10, 'tengah'), .24); P(gesek(.35), W(10, 'ditutupin'), .22); P(gelembung_air(.5), W(10, 'akuarium'), .24); P(thud(120, .2, 1), W(10, 'kulkas'), .24)
P(ticks(.5, .12), W(11, 'lemot'), .2); P(pop(420), W(11, 'curiga'), .24); P(boing(210, .3), W(11, 'numpang'), .22)
P(chime(900, .6), W(12, 'lancar'), .24); P(gesek(.5), W(12, 'beresberes'), .22); P(thud(100, .3, 1), W(12, 'lemari', .32), .32)
whooshes([B[2], B[5], B[6], B[8], B[9], B[10], B[12]])
selesai([(0, B[5], 'p'), (B[5], B[8], 's'), (B[8], B[10], 'p'), (B[10], B[12], 's'), (B[12], END, 'p')])
