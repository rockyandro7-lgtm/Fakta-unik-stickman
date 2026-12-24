# Mitos Rumahan: Tembok jamuran, dicat lagi beres? (cat berlapis), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(gesek(.5), .1, .24, force=True); P(gesek(.45), W(0, 'dicat'), .24); P(boing(260, .35), W(0, 'tembus'), .24)
P(pop(480), W(1, 'tebal'), .2); P(boing(320, .3), W(1, 'dobel'), .24)
P(gesek(.5), W(2, 'dicat'), .24); P(chime(960, .5), W(2, 'cakep'), .22); P(ticks(.8, .09), W(2, 'minggu'), .2); P(pop(380), W(2, 'nongol'), .28); P(siul(420, 760, .4), W(2, 'peta'), .16)
P(gesek(.4), W(3, 'ketiga'), .22); P(trombone(.6), W(3, 'nyerah'), .18); P(crack(.5), W(3, 'ngelupas'), .24); P(thud(110, .3, 1), W(3, 'sendiri', .2), .26)
P(knock(), W(4, 'lukisan'), .26); P(ticks(.8, .08), W(4, 'sebulan'), .2); P(pop(360), W(4, 'jamuran'), .28)
P(pluck(520), W(5, 'cat'), .2); P(thud(150, .2, 1), W(5, 'tangan', .15), .24); P(drip(700), W(5, 'basah'), .4)
P(desis(1.0), W(6, 'ngintip'), .12); P(drip(620), W(6, 'bocor'), .4); P(desis(1.2), W(6, 'hujan'), .13); P(gelembung_air(.6), W(6, 'merembes'), .24)
P(pop(430), W(7, 'jamur'), .22); P(seruput(.6), W(7, 'lembap'), .28); P(whoosh(.35), W(7, 'diselimutin'), .22); P(seruput(.7), W(7, 'jalan'), .3)
P(drip(560), W(8, 'basah'), .32); P(hiss(.6), W(8, 'disemprot'), .22); P(chime(1040, .5), W(8, 'wangi'), .2); P(trombone(.5), W(8, 'tetap'), .18)
P(klik(), W(9, 'dibalik'), .3); P(knock(), W(9, 'bocornya'), .28); P(gesek(.6), W(9, 'sikat', .1), .24); P(brrr(.5), W(9, 'keringin'), .16); P(gesek(.35), W(9, 'baru'), .2)
P(pop(560), W(10, 'masker'), .22); P(gesek(.3), W(10, 'dibuka'), .22)
P(ting(), W(11, 'bersih'), .26); P(ticks(.9, .08), W(11, 'sebulan'), .2); P(pluck(620), W(11, 'bangga'), .2)
P(desis(1.2), W(12, 'hujan'), .15); P(bang(), W(12, 'copot'), .26); P(boing(210, .3), W(12, 'naik'), .2); P(gesek(.35), W(12, 'kuas'), .22)
whooshes([B[3], B[5], B[6], B[8], B[9], B[11], B[12]])
selesai([(0, B[5], 'p'), (B[5], B[7], 's'), (B[7], B[9], 'p'), (B[9], B[12], 's'), (B[12], END, 'p')])
