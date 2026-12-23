# Mitos Rumahan: kuping dikorek tiap hari, kok makin budek? (yang nempel di kapas cuma sedikit, sisanya kedorong; kuping bersih sendiri), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (134/134 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def korek(dur=.5, g=1.0, f=17):                   # kapas menggosok kuping: srek srek srek (mengikuti gerak tangan)
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 3800) * np.abs(np.sin(f * t)) ** 1.5 * .5 * np.minimum(1, (dur - t) / .06) * g
def petok(g=1.0):                                 # ayam: pe-tok!
    def su(f0, f1, d): n = int(d * SR); t = T(n); f = f0 + (f1 - f0) * t / d; ph = 2 * np.pi * np.cumsum(f) / SR; return bp(sum(np.sin(k * ph) / k for k in range(1, 9)), 500, 3200) * np.sin(np.pi * t / d) ** .6
    return seri((su(420, 520, .09), 0, .5), (su(560, 900, .2), .13, .8)) * g
def muzik(dur=1.2, g=1.0):                        # musik TV kebanyakan volume
    x = np.zeros(int(dur * SR))
    for i, m in enumerate([72, 76, 79, 76, 74, 77, 81, 77]):
        if i * .16 < dur - .16: put(x, pluck(440 * 2 ** ((m - 69) / 12), .22, .8), i * .16, .7)
    return x * g

# 0 hook: ngorek 5 kali, Ibu teriak, hah?
P(korek(.75), 0, .5, force=True); P(korek(.6), .92, .45, force=True); P(ting(), W(0, '5'), .3); P(langkah(4, .13, 1, 130), 1.95, .25)
P(seri((boing(300, .3), 0, .8), (noise(.25, 700, 8) * .3, 0, 1)), W(0, 'malah', .3), .35); P(pop(420), W(0, 'budek', .06), .35)
# 1 kapasnya kotor, berhasil?
P(korek(.5), W(1, 'tiap', -.3), .35); P(pop(560), W(1, 'kapasnya', -.05), .3); P(squish(.25), W(1, 'kotoran'), .3); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(1, 'berhasil'), .35)
# 2 kurang dalem, lebih dalem
P(boing(170, .3), W(2, 'dalem'), .28); P(korek(.7), W(2, 'dikorek', -.1), .42); P(fit(squish(.3), siul(500, 900, .3) * .3), W(2, 'dalem', 0, 1), .4)
# 3 TV mentok
P(muzik(1.25), W(3, 'suara', .05), .3); P(seri((klik(1), 0, 1), (klik(1), .14, 1), (klik(1), .28, 1)), W(3, 'mentok', -.1), .3); P(muzik(.9), W(3, 'masih', -.1), .22); P(boing(160, .3), W(3, 'keras'), .28)
# 4 garam jadi ayam
P(pop(520), W(4, 'beli', -.08), .3); P(langkah(4, .14, 1, 130), W(4, 'pulangnya', -.1), .28); P(petok(), W(4, 'ayam', .08), .5)
# 5 Rani nggak pernah, dibisikin, nengok
P(boing(200, .25), W(5, 'nggak'), .28); P(chime(880, .6), W(5, 'sama', .1), .25); P(noise(.45, 2600, 5) * .5, W(5, 'dibisikin', .1), .22); P(fit(whoosh(.18), pop(760) * .8), W(5, 'nengok', -.06), .4)
# 6 disenter, numpuk, sumbat
P(klik(1.3), W(6, 'nyenterin', -.05), .45); P(seri(*[(squish(.16), i * .12, .8) for i in range(4)]), W(6, 'udah', -.1), .32); P(fit(thud(120, .2, 1), squish(.25) * .6), W(6, 'sumbat', -.02), .4)
# 7 penampang
P(chime(660, .6), W(7, 'begini'), .28); P(korek(.4), W(7, 'nempel', .1), .28); P(pop(620), W(7, 'cuma'), .28); P(fit(squish(.5), boing(130, .4) * .4), W(7, 'kedorong'), .4); P(ting(), W(7, 'dalam', .1), .22)
# 8 tiap hari, ketutup, suara mental
for i, d in enumerate([.6, 1.15, 1.7, 2.2]): P(squish(.18), B[8] + d, .28 + .03 * i)
P(fit(thud(110, .25, 1), knock(1, 260) * .4), W(8, 'ketutup', -.02), .42); P(seri((pluck(660, .25), 0, .8), (boing(240, .25), .3, .7), (pluck(784, .25), .62, .7)), W(8, 'suaranya', .35), .3)
# 9 bersih sendiri
P(sparkle_sfx(), W(9, 'bersih'), .28); P(seri(*[(pop(460 + 50 * i), i * .3, .8) for i in range(4)]), W(9, 'jalan', -.1), .25); P(drip(1100), W(9, 'luar'), .3)
# 10 eskalator
P(hum(1.4, 1, 70), W(10, 'eskalator'), .2); P(ting(), W(10, 'naik'), .25); P(fit(gesek(.5), boing(130, .4) * .5), W(10, 'ngedorong', -.02), .4); P(seri((thud(130, .15, 1), 0, .8), (thud(120, .15, 1), .16, .7), (thud(110, .15, 1), .32, .7)), W(10, 'balik'), .35)
# 11 dilap luarnya, ke dokter
P(gesek(.45), W(11, 'dilap'), .32); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(11, 'luarnya'), .3); P(boing(160, .3), W(11, 'mampet'), .26); P(pop(500), W(11, 'dokter'), .26); P(fit(pop(300), knock(1, 300) * .7, squish(.12) * .5), W(11, 'ambil', .1), .5)
# 12 normal lagi, gatal
P(sparkle_sfx(), W(12, 'normal'), .28); P(korek(.4, 1, 26), W(12, 'gatal', .02), .3); P(gesek(.2), END - .55, .28)
whooshes([B[3], B[4], B[6] + .02, B[7], B[10], B[12]])
selesai([(0, B[4], 'p'), (B[4], B[6], 'p'), (B[6], B[9], 's'), (B[9], B[11], 'p'), (B[11], END, 'p')])
