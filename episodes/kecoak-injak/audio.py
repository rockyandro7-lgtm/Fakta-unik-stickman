# Mitos Rumahan: kecoak diinjak, telurnya nyebar? (telur bom), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 25-12-2026).
# Sinkron: tighten.py --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
P(whoosh(.3), .1, .26, force=True); P(boing(300, .3), W(0, 'teriak'), .24); P(pop(520), W(0, 'jangan'), .28); P(squish(.4), W(0, 'nyebar'), .28)
P(squish(.25), W(1, 'nempel'), .26); P(ticks(1.0, .09), W(1, 'netas'), .2)
P(gesek(.3), W(2, 'ngerem'), .28); P(ticks(.8, .2), W(2, '5'), .2); P(brrr(.7), W(2, 'kesemutan'), .18)
P(siul(700, 1000, .7), W(3, 'santai'), .18)
P(gesek(.35), W(4, 'pakai'), .24); P(knock(), W(4, 'balik'), .28); P(ticks(.6, .1), W(4, 'teman', -.1), .2)
P(langkah(3), W(5, 'rani'), .24); P(bang(), W(5, 'plak', .04), .42, force=True); P(pluck(420), W(5, 'tahan'), .2)
P(pop(500), W(6, 'sehari'), .22); P(pop(560), W(6, 'seminggu'), .22); P(pop(620), W(6, 'sebulan'), .22); P(trombone(.6), W(6, 'nggak'), .18)
P(pop(520), W(7, 'berceceran'), .22); P(knock(), W(7, 'keras', -.1), .32); P(klik(), W(7, 'dompet'), .34)
P(gesek(.3), W(8, 'ditinggal'), .2); P(pluck(500), W(8, 'dibawa'), .2); P(bang(), W(8, 'gepeng'), .36, force=True)
P(crunch(), W(9, 'kotak', .1), .34); P(cit(), W(9, 'anak'), .22); P(desis(.6), W(9, 'telur', -.1, 1), .16)
P(gelembung_air(.8), W(10, 'nyebar'), .24); P(gesek(.25), W(10, 'tisu'), .24); P(squish(.6), W(10, 'dilap'), .24)
P(pluck(600), W(11, 'cari'), .2); P(gesek(.25), W(11, 'lemari'), .22); P(thud(110, .25, 1), W(11, 'buang', .15), .3)
P(chime(900, .6), W(12, 'berani'), .24); P(brrr(.6), W(12, 'belum'), .16)
whooshes([B[1], B[4], B[5], B[7], B[9], B[10], B[12]])
selesai([(0, B[5], 'p'), (B[5], B[7], 's'), (B[7], B[9], 'p'), (B[9], B[12], 's'), (B[12], END, 'p')])
