# Mitos Rumahan: teflon baret, masakannya jadi racun? (serpihan numpang lewat, wajan kosong kepanasan yang bahaya), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def teguk(g=1.0):                                 # GLEK
    n = int(.22 * SR); t = T(n); f = 150 + 260 * np.exp(-((t - .1) / .05) ** 2)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .22) * .5 * g
def krucuk(dur=.8, g=1.0): return lp(gelembung_air(dur, 1, 9), 900) * 1.1 * g

# 0 hook: kaget lihat serpihan, telanjur ketelan
P(ting(), .1, .26, force=True); P(pluck(440), W(0, 'serpihan'), .28); P(teguk(), W(0, 'ketelan', -.02), .46, force=True)
# 1 baret, panik
P(gesek(.4), W(1, 'baret', -.1), .32); P(boing(230, .35), W(1, 'keracunan', -.05), .32)
# 2 susu tiga gelas, rebahan
P(teguk(), W(2, 'minum'), .32); P(teguk(), W(2, 'susu', .05), .32); P(teguk(), W(2, '3'), .32); P(thud(90, .25, 1), W(2, 'rebahan', -.1), .32); P(trombone(.8), W(2, 'pamitan', -.1), .24)
# 3 jam, sehat, mules
P(ticks(.8, .14), W(3, 'sejam'), .24); P(ticks(.8, .14), W(3, 'dua'), .22); P(chime(880, .5), W(3, 'sehat'), .26); P(krucuk(), W(3, 'mules'), .42, force=True)
# 4 teflon baru
P(ting(), W(4, 'baru'), .24); P(chime(1200, .7), W(4, 'kinclong'), .26); P(knock(.6, 420), W(4, 'sendok'), .26)
# 5 dipanasin kosong
P(klik(), W(5, 'dipanasin'), .3); P(desis(.8), W(5, 'besar', -.1), .28); P(siul(800, 1300, .6), W(5, 'jemuran', -.1), .16)
# 6 Rani lari
P(langkah(4, .13), W(6, 'rani'), .3); P(klik(1.1), W(6, 'matiin', .2), .4, force=True); P(boing(150, .35), W(6, 'bahaya', -.05), .28)
# 7 numpang lewat
P(pop(520), W(7, 'serpihan'), .26); P(siul(1300, 700, .8), W(7, 'numpang'), .18); P(squish(.4), W(7, 'nggak'), .26); P(chime(820, .5), W(7, 'keluar'), .26)
# 8 kepanasan, gas
P(desis(.8), W(8, 'kepanasan', -.1), .26); P(crack(), W(8, 'rusak', -.04), .34); P(hiss(.7), W(8, 'gas'), .26); P(gesek(.35), W(8, 'kehirup'), .22); P(brrr(.7), W(8, 'meriang'), .26)
# 9 setrika
P(gesek(.45), W(9, 'setrika'), .24); P(pop(560), W(9, 'nggak'), .22); P(desis(.8), W(9, 'nyala'), .3)
# 10 ganti
P(klik(), W(10, 'kosong'), .3); P(gesek(.3), W(10, 'ngelupas'), .24); P(clang(300, .5), W(10, 'ganti', .34), .32, force=True)
# 11 masak lagi, sendok besi
P(desis(.7), W(11, 'masak'), .24); P(gesek(.5), W(11, 'sendok'), .36)
whooshes([B[2], W(2, 'terus', -.06), B[4], W(5, 'ditinggal', -.06), B[6], B[8], B[9]])
selesai([(0, B[4], 'p'), (B[4], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[11], 'p'), (B[11], END, 'p')])
