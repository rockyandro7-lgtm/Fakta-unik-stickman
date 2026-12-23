# Mitos Rumahan: sepatu basah ditaruh di belakang kulkas? (airnya ngumpet di busa, anginnya nggak jalan; koran + kipas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def crot(g=1.0): return fit(squish(.35) * .8 * g, tuang(.4) * .5 * g)
def kresek(dur=.5, g=1.0): return hp(gesek(dur), 1500) * 1.2 * g

# 0 hook: muncrat di frame 0, lalu diinjak lagi
P(crot(), .02, .5, force=True); P(knock(.6, 300), W(0, 'kulkas'), .22); P(squish(.25), W(0, 'diinjak'), .3); P(crot(1.1), W(0, 'nyemprot', .04), .5, force=True)
# 1 luarnya kering
P(gesek(.3), W(1, 'luarnya'), .24); P(ting(), W(1, 'kering'), .24); P(chime(660, .5), W(1, 'hangat'), .2)
# 2 diselipin, mepet, sepatu Rani
P(gesek(.35), W(2, 'diselipin'), .3); P(gesek(.5), W(2, 'lebih'), .24); P(thud(90, .25, 1), W(2, 'mepet'), .34); P(knock(.6, 380), W(2, 'rani'), .26)
# 3 luar kering, dalam becek, bau
P(ting(), W(3, 'kering'), .24); P(tuang(.7), W(3, 'becek', -.15), .4, force=True); P(trombone(.7), W(3, 'baunya'), .22); P(langkah(4, .16), W(3, 'mundur'), .28); P(thud(110, .22, 1), W(3, 'pintu'), .3)
# 4 kulkas ngambek
P(boing(140, .35), W(4, 'ngambek'), .28); P(hum(1.3), W(4, 'mesinnya', .3), .26); P(drip(.9), W(4, 'lembek', -.1), .3)
# 5 koran
P(kresek(.8), W(5, 'diremas'), .34); P(pop(480), W(5, 'diganti'), .26); P(pop(560), W(5, '3'), .26); P(pop(640), W(5, 'kali'), .26)
# 6 kipas, kaus kaki kering
P(klik(), W(6, 'kipas', -.12), .26); P(chime(820, .5), W(6, 'kaus'), .22); P(chime(1050, .6), W(6, 'kering'), .26)
# 7 penampang
P(ting(), W(7, 'luarnya'), .22); P(gelembung_air(.7, 1, 4), W(7, 'ngumpet'), .3); P(pop(420), W(7, 'busa'), .28)
# 8 celah
P(hiss(.4), W(8, 'hangat'), .18); P(thud(100, .25, 1), W(8, 'sempit'), .32); P(boing(220, .3), W(8, 'nggak'), .24); P(gelembung_air(.8, 1, 5), W(8, 'muter'), .28)
# 9 lemari
P(knock(.6, 260), W(9, 'handuk', -.1), .26); P(trombone(.6), W(9, 'apek'), .24)
# 10 koran nyedot, kipas, napas
P(seruput(.6), W(10, 'nyedot'), .28); P(hiss(.7), W(10, 'ngusir'), .24); P(chime(760, .6), W(10, 'napas'), .24)
# 11 kering terus, koran habis
P(boing(320, .3), W(11, 'kering'), .24); P(kresek(.4), W(11, 'habis', -.2), .3); P(kresek(.4), W(11, 'bungkus'), .28)
whooshes([B[2], W(2, 'malamnya', -.06), W(3, 'baunya', -.12), B[5], W(6, 'paginya', -.06), B[9], B[10]])
selesai([(0, B[4], 'p'), (B[4], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[11], 'p'), (B[11], END, 'p')])
