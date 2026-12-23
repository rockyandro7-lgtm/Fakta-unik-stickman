# Mitos Rumahan: tidur pakai kipas angin bikin paru-paru basah? (biasanya karena kuman; yang disembur kipas kotor itu debu), tanpa CTA.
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
def batuk(g=1.0): return seri((noise(.13, 900, 26), 0, .8), (thud(170, .12, 1), 0, .5), (noise(.16, 750, 22), .3, .7), (thud(150, .12, 1), .3, .45)) * g
def cabut(g=1.0): return seri((pop(520), 0, .8), (klik(.9), .02, .7), (thud(130, .12, 1), .01, .35)) * g          # steker lepas
def colok(g=1.0): return seri((klik(1.0), 0, .8), (thud(100, .14, 1), .01, .45)) * g                                # steker masuk
def angin(d=.8, g=1.0): return noise(d, 520, 1.6) * np.hanning(int(d * SR))[:len(noise(d, 520, 1.6))] * .5 * g

# 0 hook: steker dicabut, kipas mati, paru-paru
P(cabut(), .06, .5, force=True); P(siul(700, 220, .6), W(0, 'kipas', .15), .2); P(pop(330), W(0, 'katanya'), .24); P(gelembung_air(.7), W(0, 'paruparunya', .1), .34); P(drip(), W(0, 'basah', .05), .3)
# 1 gerah, colok
P(colok(), W(1, 'dicolok', .1), .46, force=True)
# 2 cabut colok cabut colok, tarik-tarikan
P(cabut(), W(2, 'dicabut'), .44, force=True); P(colok(), W(2, 'dicolok'), .44, force=True); P(cabut(), W(2, 'dicabut', 0, 1), .44, force=True); P(colok(), W(2, 'dicolok', 0, 1), .44, force=True); P(ticks(.9, .13), W(2, 'jam', -.1), .24)
# 3 batuk, tuh kan
P(batuk(), W(3, 'batuk'), .5, force=True); P(pop(360), W(3, 'tuh'), .26); P(boing(170, .3), W(3, 'basah'), .28)
# 4 disita, dipindah
P(langkah(4, .17), W(4, 'kipasnya', .1), .28); P(whoosh(.3), W(4, 'dipindah', -.05), .24, force=True); P(thud(80, .22, 1), W(4, 'rani', -.08), .34)
# 5 semalaman, segar
P(angin(1.0), W(5, 'nyala', -.1), .3); P(angin(.9), W(5, 'ngadep', .1), .3); P(tweet(), W(5, 'paginya', .1), .2); P(sparkle_sfx(), W(5, 'segar'), .3)
# 6 bingung, sama, sama
P(boing(130, .35), W(6, 'bingung'), .24); P(ting(), W(6, 'sama'), .24); P(ting(), W(6, 'sama', 0, 1), .24)
# 7 debu, dilap, selimut
P(pluck(240), W(7, 'bedanya', .1), .26); P(squish(), W(7, 'dipakai'), .2); P(gesek(.7), W(7, 'dilap', -.15), .36); P(thud(70, .3, 1), W(7, 'debunya', .05), .34); P(boing(110, .35), W(7, 'selimut'), .22)
# 8 paru-paru, kuman, bukan angin
P(heartbeat(), W(8, 'paruparu'), .28); P(seri((squish(), 0, .8), (squish(), .16, .7), (squish(), .32, .6)), W(8, 'kuman', -.2), .32); P(angin(.7), W(8, 'kemasukan', -.1), .28); P(knock(.6, 260), W(8, 'angin'), .26)
# 9 bukan dari luar, cairan sendiri, sakit
P(drip(), W(9, 'dari'), .26); P(gelembung_air(.8), W(9, 'cairan', .05), .34); P(siul(520, 260, .5), W(9, 'sakit', -.05), .2)
# 10 disembur debu, batuk
P(angin(.9), W(10, 'disembur'), .32); P(whoosh(.35), W(10, 'muka', -.2), .24, force=True); P(boing(100, .35), W(10, 'debu'), .28); P(batuk(), W(10, 'batuk'), .48, force=True)
# 11 karpet
P(seri((thud(110, .16, 1), 0, .8), (thud(105, .16, 1), .24, .8), (thud(110, .16, 1), .48, .7)), W(11, 'ngibasin'), .44, force=True); P(squish(), W(11, 'tidur'), .2)
# 12 dilap, bukan dicabut
P(gesek(.6), W(12, 'dilap'), .34); P(sparkle_sfx(), W(12, 'kipasnya', .1), .26); P(knock(.6, 260), W(12, 'colokannya', -.1), .3)
# 13 kinclong, nyenyak, jam 1, kepikiran
P(sparkle_sfx(), W(13, 'kinclong'), .28); P(angin(.9), W(13, 'tidur', -.1), .26); P(ticks(.8, .13), W(13, 'jam', -.1), .24); P(pop(300), W(13, 'kepikiran'), .26); P(gelembung_air(.4), W(13, 'lagi'), .22)
whooshes([B[3], B[8], B[11]])
selesai([(0, B[8], 'p'), (B[8], B[10], 's'), (B[10], END, 'p')])
