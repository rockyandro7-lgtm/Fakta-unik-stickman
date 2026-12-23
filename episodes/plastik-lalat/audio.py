# Mitos Rumahan: plastik isi air digantung, lalatnya kabur? (lalat datang karena bau), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def dengung(dur=.8, g=1.0, f0=190, seed=1):       # lalat: dengung rendah naik-turun (bukan ngiung nyamuk)
    n = int(dur * SR); t = T(n); f = f0 + 22 * np.sin(2 * np.pi * 2.3 * t + seed) + 9 * np.sin(2 * np.pi * 7.1 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) + .6 * np.sin(2 * ph) + .35 * np.sin(3 * ph)
    return lp(x, 1500) * (.7 + .3 * np.sin(2 * np.pi * 3 * t)) * np.sin(np.pi * t / dur) ** .7 * .3 * g
def plok(g=1.0): return fit(squish(.22) * .6, drip(1100) * .5) * g

# 0 hook: gantung, lalat ngumpul
P(plok(), .3, .4, force=True); P(ting(), W(0, 'air'), .24); P(dengung(.95), W(0, 'malah', -.1), .4, force=True)
# 1 katanya
P(knock(.6, 620), W(1, 'katanya'), .24); P(boing(260, .3), W(1, 'takut'), .28); P(chime(1100, .5), W(1, 'kilaunya'), .22)
# 2 satu jadi lima
P(pop(400), W(2, 'satu', -.1), .28); P(pop(450), W(2, 'ditambah'), .26); P(pop(560), W(2, 'lima', .02), .3); P(dengung(1.0, 1, 200, 3), W(2, 'lalatnya', .1), .34)
# 3 kinclong, koin, ngaca
P(gesek(.45), W(3, 'kurang'), .26); P(fit(ting() * .8, drip() * .6), W(3, 'koin', .05), .4, force=True); P(siul(900, 1500, .5), W(3, 'ngaca'), .16)
# 4 toko ikan hias, dikerubutin
P(gelembung_air(.7), W(4, 'ikan'), .26); P(dengung(1.0, 1, 180, 5), W(4, 'dikerubutin', -.05), .36)
# 5 geleng
P(gesek(.3), W(5, 'gelenggeleng'), .18); P(pop(420), W(5, 'dia'), .22)
# 6 tudung, kantong
P(thud(130, .22, 1), W(6, 'tudung', .02), .42, force=True); P(gesek(.5), W(6, 'ngiket'), .28); P(klik(.8), W(6, 'sampah'), .26)
# 7 jam, bubar
P(ticks(1.0, .14), W(7, 'menit'), .24); P(dengung(.8, 1, 210, 7), W(7, 'lalatnya', .1), .24); P(trombone(.7), W(7, 'satusatu'), .22)
# 8 nyium bau
P(pluck(520), W(8, 'nyium'), .24); P(chime(760, .5), W(8, 'bau'), .22); P(klik(.8), W(8, 'lihatlihat', .25), .3); P(knock(.6, 420), W(8, 'bukan'), .22)
# 9 digantungin apa pun
P(desis(.5), W(9, 'baunya'), .18); P(pop(380), W(9, 'digantungin', -.1), .26); P(clang(520, .5), W(9, 'apa'), .2); P(dengung(1.0, 1, 185, 9), W(9, 'tetap', -.05), .34)
# 10 warung
P(chime(900, .6), W(10, 'lampu'), .28); P(brrr(.6), W(10, 'lapar'), .28); P(seruput(.5), W(10, 'betah'), .3)
# 11 bau, bukan lalat
P(pop(520), W(11, 'baunya'), .22); P(knock(.6, 420), W(11, 'bukan'), .22); P(thud(130, .2, 1), W(11, 'ditutup'), .36); P(thud(90, .25, 1), W(11, 'dibuang', .16), .34)
# 12 sepi, goreng lagi
P(tweet(), W(12, 'sepi'), .22); P(desis(.7), W(12, 'goreng'), .28); P(boing(170, .35), W(12, 'entah'), .26)
whooshes([B[2], B[4], B[8], B[9], B[10]])
selesai([(0, B[5], 'p'), (B[5], B[8], 'p'), (B[8], B[10], 's'), (B[10], B[12], 'p'), (B[12], END, 'p')])
