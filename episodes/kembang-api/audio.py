# Mitos Rumahan: kembang api nggak jadi nyala, aman didekati? (apinya mati di luar, baranya jalan di dalam sumbu), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def ledak(g=1.0): return seri((thud(48, .8, 1), 0, 1), (noise(.9, 900, 5), 0, .7), (noise(.5, 2600, 14), .05, .25)) * g
def krek(g=1.0): return seri(*[(tick(), i * .07 + (.02 if i % 2 else 0), .8 - .08 * i) for i in range(7)]) * g        # letupan kecil di langit
def jangkrik(g=1.0): return seri(*[(np.sin(2 * np.pi * 4300 * np.arange(int(.045 * SR)) / SR) * np.hanning(int(.045 * SR)) * .3, .06 * i + (.35 if i > 3 else 0), 1) for i in range(8)]) * g
def desisSumbu(d=.8, g=1.0): return hiss(d) * .5 * g

# 0 hook: pssst mati, nengok
P(desisSumbu(.5), W(0, 'kembang', .05), .34, force=True); P(boing(120, .4), W(0, 'mati'), .28); P(whoosh(.3), W(0, 'terus', -.05), .26, force=True); P(pluck(200), W(0, 'lubangnya', .05), .3)
# 1 loncat, tarik
P(boing(260, .3), W(1, 'loncat', -.1), .32); P(thud(90, .25, 1), W(1, 'teras', .35), .32); P(gesek(.5), W(1, 'narik'), .36)
# 2 kan udah mati
P(pluck(420), W(2, 'mati'), .22); P(ting(), W(2, 'habis'), .22)
# 3 tik tik tik, jangkrik
P(knock(.6, 900), W(3, 'satu'), .34, force=True); P(knock(.6, 900), W(3, 'dua'), .34, force=True); P(knock(.6, 900), W(3, 'tiga'), .34, force=True); P(jangkrik(), W(3, 'sunyi'), .34)
# 4 nyengir, maju
P(langkah(5, .17), W(4, 'maju'), .3); P(klik(.8), W(4, 'korek'), .28)
# 5 DUAR
P(ledak(), W(5, 'duar'), .8, force=True); P(boing(90, .4), W(5, 'belum', .1), .22); P(ledak(.6), W(5, 'kembang', .15), .34, force=True); P(krek(), W(5, 'meledak', .1), .26)
# 6 topi terbang
P(squish(), W(6, 'untung', .1), .22); P(siul(500, 1500, .7), W(6, 'terbang', -.15), .22)
# 7 pucat, siapa
P(brrr(.6), W(7, 'pucat'), .2); P(pluck(180), W(7, 'siapa'), .28)
# 8 di luar mati, di dalam bara
P(ting(), W(8, 'mati'), .22); P(whoosh(.35), W(8, 'di', 0, 1), .26, force=True); P(desisSumbu(1.0), W(8, 'sumbunya', .2), .26); P(ticks(.9, .15), W(8, 'jalan'), .24); P(heartbeat() if 'heartbeat' in globals() else thud(70, .2, 1), W(8, 'pelanpelan'), .26)
# 9 obat nyamuk
P(desisSumbu(.5), W(9, 'obat'), .18); P(pop(340), W(9, 'apinya'), .22); P(gesek(.5), W(9, 'habis', -.2), .24)
# 10 telat
P(ticks(1.2, .13), W(10, 'meledaknya', .1), .24); P(ting(), W(10, 'semenit'), .22); P(boing(150, .3), W(10, 'lebih'), .22); P(pluck(300), W(10, 'kelihatan'), .22)
# 11 jangan, jangan, mundur, rendam
P(pop(260), W(11, 'ditengok'), .3); P(pop(240), W(11, 'disulut'), .3); P(langkah(5, .15), W(11, 'mundur'), .3); P(ticks(.8, .12), W(11, 'tunggu', .1), .22); P(seri((thud(80, .2, 1), 0, .7), (tuang(.4), .02, 1), (gelembung_air(.6), .2, .8)), W(11, 'direndam', .4), .42, force=True)
# 12 alarm, jagung
P(ticks(.4, .09), W(12, 'masang'), .24); P(klik(.8), W(12, 'alarm'), .28); P(crunch(), W(12, 'makan'), .3); P(crunch(), W(12, 'jagung', .1), .28)
# 13 jam 12, hitung mundur
P(chime(520, 1.0), W(13, '12'), .32); P(desisSumbu(.7), W(13, 'disulut', -.05), .3); P(krek(), W(13, 'semua', .2), .18); P(knock(.6, 700), W(13, 'tiga'), .34, force=True); P(knock(.6, 780), W(13, 'dua'), .34, force=True); P(knock(.6, 880), W(13, 'satu'), .36, force=True); P(siul(700, 260, .3), W(13, 'eh', -.02), .24)
whooshes([B[1], B[4], B[8], B[10], B[12]])
selesai([(0, B[3], 'p'), (W(5, 'duar'), B[8], 'p'), (B[8], B[11], 's'), (B[11], END, 'p')])
