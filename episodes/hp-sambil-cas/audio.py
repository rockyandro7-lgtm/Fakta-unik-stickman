# Mitos Rumahan: main HP sambil dicas, bisa meledak? (HP bisa jaga diri; yang bahaya casan abal-abal, kabel ngelupas, baterai kembung), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def setrum(g=1.0):                                # tiga letikan listrik pendek
    x = brrr(.35); return x * g
def ledak(g=1.0): return fit(bang() * .8, hiss(.5) * .25) * g
def nada(f, g=1.0): return pluck(f) * g

# 0 hook: main HP, casan, helm, takut meledak
P(nada(660), .12, .26, force=True); P(brrr(.4), W(0, 'dicas', -.05), .2); P(knock(1.0, 520), W(0, 'helm', -.02), .4, force=True); P(ledak(), W(0, 'meledak', .02), .3)
# 1 kata Ibu
P(boing(220, .35), W(1, 'jangan', -.05), .3); P(bang(), W(1, 'meledak', .02), .3)
# 2 10 menit, sejam
P(ticks(.7, .14), W(2, '10'), .22); P(chime(880, .5), W(2, 'aman'), .24); P(ticks(.9, .1), W(2, 'sejam'), .22); P(desis(.7), W(2, 'panas', -.05), .26); P(pop(520), W(2, 'meledak'), .24)
# 3 pede, helm dilepas
P(nada(520), W(3, 'pede'), .24); P(whoosh(.3), W(3, 'dilepas'), .2)
# 4 casan hilang, 10 ribuan
P(boing(180, .35), W(4, 'hilang', -.05), .3); P(pop(600), W(4, 'beli'), .26); P(ting(), W(4, '10'), .26, force=True)
# 5 malam, dicas, nonton
P(klik(), W(5, 'dicas'), .34, force=True); P(crunch(), W(5, 'nonton'), .24)
# 6 gosong, meleleh
P(hiss(.6), W(6, 'gosong', -.1), .24); P(brrr(.7), W(6, 'meleleh', -.05), .34, force=True)
# 7 Ibu bingung
P(trombone(.7), W(7, 'bingung', -.1), .22); P(pop(560), W(7, 'nggak'), .24)
# 8 HP jaga diri, dipelanin
P(chime(1040, .5), W(8, 'jaga'), .28); P(desis(.7), W(8, 'kepanasan', -.05), .24); P(gesek(.4), W(8, 'dipelanin', -.1), .32, force=True)
# 9 tersangka
P(hiss(.6), W(9, 'kebakaran'), .24); P(boing(150, .3), W(9, 'abalabal'), .26); P(brrr(.45), W(9, 'ngelupas'), .28); P(squish(.45), W(9, 'kembung', -.05), .34, force=True)
# 10 kompor gas
P(gelembung_air(.9), W(10, 'gas'), .24); P(chime(820, .5), W(10, 'masaknya'), .24); P(hiss(.8), W(10, 'bocor', -.05), .34, force=True)
# 11 baterai soak, istirahatin
P(pop(440), W(11, 'baterai'), .24); P(desis(.7), W(11, 'panas'), .22); P(siul(900, 380, .6), W(11, 'soak', -.1), .22); P(squish(.3), W(11, 'istirahatin', .1), .26)
# 12 casan bagus, helm balik
P(ting(), W(12, 'bagus'), .24); P(knock(1.0, 520), W(12, 'percaya', .1), .38, force=True)
whooshes([B[1], W(4, 'budi', -.07), B[7], B[9], B[10], B[11]])
selesai([(0, B[4], 'p'), (B[4], B[8], 's'), (B[8], B[10], 'p'), (B[10], END, 'p')])
