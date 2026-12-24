# Mitos Rumahan: HP kembung, masih bisa dipakai? (ditekan balik), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(crack(.3), W(0, 'keangkat'), .3, force=True); P(pluck(300), W(0, 'langsung', .35), .24); P(pluck(420), W(0, 'karetin', .1), .26)
P(ting(), W(1, 'rapi'), .2); P(gesek(.4), W(1, 'karetnya'), .2); P(pluck(700), W(1, 'putus'), .34)
P(thud(90, .3, 1), W(2, 'kamus', .05), .34); P(crack(.4), W(2, 'kamusnya'), .22); P(boing(260, .35), W(2, 'miring'), .24)
P(pluck(560), W(3, 'nyala'), .18); P(pop(480), W(3, 'pakai'), .2)
P(klik(), W(4, 'ngecas'), .3); P(boing(180, .5), W(4, 'gendut'), .24); P(ting(), W(4, 'oven'), .26)
P(langkah(2), W(5, 'rani'), .2); P(pop(300), W(5, 'nyabut'), .32); P(thud(130, .2, 1), W(5, 'rusak'), .2); P(boing(150, .5), W(5, 'kembung'), .28)
P(trombone(.5), W(6, 'tua'), .16); P(hiss(.4), W(6, 'kepanasan'), .16); P(crack(.3), W(6, 'rusak'), .22); P(gelembung_air(.6), W(6, 'keluar'), .26)
P(thud(180, .15, 1), W(7, 'rapat'), .24); P(knock(), W(7, 'gasnya', .1), .24); P(boing(200, .5), W(7, 'menggembung'), .22); P(crack(.35), W(7, 'kedorong'), .22)
P(pop(500), W(8, 'bungkus'), .2); P(boing(240, .4), W(8, 'kembung'), .22); P(gesek(.3), W(8, 'ditekan'), .22); P(bang(), W(8, 'jebol'), .28)
P(thud(100, .3, 1), W(9, 'baterai'), .2); P(hiss(.7), W(9, 'kebakar'), .24)
P(thud(200, .15, 1), W(10, 'ditekan'), .24); P(thud(180, .15, 1), W(10, 'ditusuk'), .24); P(thud(160, .15, 1), W(10, 'dicas'), .24); P(siul(700, 380, .4), W(10, 'matiin'), .16); P(langkah(3), W(10, 'jauhin'), .2); P(ting(), W(10, 'servis'), .22)
P(klik(), W(11, 'diganti'), .26); P(chime(980, .5), W(11, 'langsing'), .22); P(thud(120, .2, 1), W(11, 'sana'), .22); P(trombone(.5), W(11, 'sampah'), .18)
P(klik(), W(12, 'dicas'), .24); P(hum(.7), W(12, 'bantal'), .16); P(ticks(.6, .08), W(12, 'setahun'), .2)
whooshes([B[3], B[5], B[6], B[8], B[10], B[12]])
selesai([(0, B[4], 'p'), (B[4], B[6], 's'), (B[6], B[8], 'p'), (B[8], B[10], 's'), (B[10], B[12], 'p'), (B[12], END, 's')])
