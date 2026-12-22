# Mitos Rumahan: cegukan harus dikagetin biar hilang? (otot di bawah paru-paru kejang; biasanya berhenti sendiri; cara terakhir yang dapat nama), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (v2 22-12-2026, paket Starter berlisensi komersial, 73,6 dtk mentah, 502 kredit; v1 paket gratis ada di riwayat git). Timing kata dari alignment hasil generate (148/148 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *

def put(out, x, at, g=1.0):                       # tempel di buffer lokal (tanpa warp)
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):                                    # beberapa bunyi berurutan = SATU momen: (bunyi, waktu relatif, gain)
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def hik(f=300, g=1.0):                            # "hik!": suara naik cepat lalu berhenti mendadak (pintu tenggorokan nutup)
    n = int(.13 * SR); t = T(n); f0 = f * (1 + .75 * np.clip(t / .09, 0, 1) ** 1.4); ph = 2 * np.pi * np.cumsum(f0) / SR
    x = sum(np.sin(k * ph) / k ** .8 for k in range(1, 12)); x = bp(x, 260, 900) * .9 + bp(x, 1900, 3200) * .8
    e = np.clip(t / .012, 0, 1) * np.clip((.13 - t) / .008, 0, 1)
    return fit(x * e * .55, noise(.03, 1500, 60) * .25, np.concatenate([np.zeros(int(.125 * SR)), tick() * .45])) * g
def panci(g=1.0, f=640):                          # sendok sayur mukul panci: DUANG
    n = int(.7 * SR); t = T(n); x = np.zeros(n)
    for r, a, d in [(1, 1, 7), (1.52, .7, 9), (2.31, .55, 12), (3.17, .35, 16), (4.4, .2, 24)]: x += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d)
    return fit(x * .3, noise(.05, 1800, 70) * .5, thud(150, .12, 1) * .4) * g
def tin(dur=.16, g=1.0):                          # klakson motor
    n = int(dur * SR); t = T(n); x = np.sign(np.sin(2 * np.pi * 430 * t)) * .5 + np.sign(np.sin(2 * np.pi * 512 * t)) * .4
    return lp(x, 2600) * np.minimum(1, t / .008) * np.minimum(1, (dur - t) / .015) * .5 * g
def huu(dur=1.1, g=1.0):                          # hantu sprei: huuu
    n = int(dur * SR); t = T(n); f = 330 + 90 * np.sin(np.pi * t / dur) + 9 * np.sin(2 * np.pi * 5.5 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) + .25 * np.sin(2 * ph)) * np.sin(np.pi * t / dur) ** .7 * .5 * g
def deret(a, n, step): return [a + i * step for i in range(n)]
R = 420                                           # nada cegukan Rani (lebih tinggi dari Budi)

# 0 hook: frame 0 panci sudah dipukul; HIK; dipukul lagi + HIK; dipukul lagi; HIK
P(panci(), 0, .6, force=True); P(hik(), .58, .6, force=True)
P(seri((panci(), 0, 1), (hik(), .44, 1)), W(0, 'dikagetin', .02), .6, force=True); P(panci(1, 600), W(0, '3', .02), .6, force=True); P(hik(), W(0, 'tetap', -.29), .6, force=True)
# 1 Rani: kurang kaget, harus sampai loncat
P(pop(520), W(1, 'kurang'), .3); P(hik(), W(1, 'itu'), .55); P(boing(260, .5), W(1, 'loncat'), .4)
# 2 minum air sambil nungging, masuk hidung
P(hik(), W(2, "budi", .55), .45)
P(fit(squish(.3) * .8, lp(noise(.5, 500, 5), 3500) * .6), W(2, 'masuk'), .55); P(hik(), W(2, 'hidung', .5), .5)
# 3 lampu dimatiin, hantu sprei
P(hik(), W(3, 'rani', .5), .45); P(klik(1.3), W(3, 'dimatiin', .1), .55); P(hik(), W(3, 'terus', -.1), .5); P(huu(1.3), W(3, 'muncul', .05), .35)
# 4 loncat ke atas kulkas, tetap cegukan
P(siul(420, 1050, .55), W(4, 'loncat'), .3); P(fit(thud(120, .25, 1), knock(1, 300) * .5), W(4, 'atas', .05), .5)
P(hik(), W(4, 'tetap', .32), .55); P(hik(), W(4, 'cegukan', .28), .5)
# 5 yang kelima cuma "dor" pelan, cegukannya hilang
P(hik(), W(5, 'yang', .5), .5); P(hik(), W(5, 'bilang', -.1), .5); P(pop(420), W(5, 'dor', -.02), .2); P(chime(880, .7), W(5, 'hilang'), .35)
# 6 manjur
P(sparkle_sfx(), W(6, 'tuh'), .25); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(6, 'manjur'), .35)
# 7 gantian Rani, bakso buru-buru
P(seruput(.45), W(7, 'terus', .1), .35); P(hik(R), W(7, 'cegukan', -.02), .6); P(seruput(.5), W(7, 'makan'), .35); P(hik(R), W(7, 'buruburu', .28), .55)
# 8 dibalas 5 kali: satu deret pukulan
s8 = (W(8, 'kali') + .08 - W(8, 'ngagetin')) / 4
P(seri(*[(panci(1, 640 - 15 * (i % 2)), i * s8, .9) for i in range(5)]), W(8, 'ngagetin'), .5, force=True)
P(hik(R), W(8, 'nggak', .08), .55); P(hik(R), W(8, 'mempan', .3), .5)
# 9 Ibu: tungguin aja; HIK makin kecil, hilang sendiri
P(hik(R), W(9, 'ibu', .35), .5); P(pop(480), W(9, 'tungguin', -.08), .25); P(hik(R), W(9, 'diapaapain', .2), .4); P(hik(R), W(9, 'diapaapain', .95), .28)
P(chime(880, .7), W(9, 'hilang'), .35)
# 10 otot di bawah paru-paru kejang
P(chime(660, .6), W(10, 'begini'), .3); P(boing(200, .35), W(10, 'otot'), .3); P(boing(150, .4), W(10, 'tibatiba'), .35); P(fit(squish(.25), thud(110, .15, 1) * .6), W(10, 'kejang'), .4)
# 11 napas ketarik, pintu nutup, hik
P(whoosh(.5, True), W(11, 'ketarik', -.05), .4); P(ting(), W(11, 'pintu'), .25); P(seri((knock(1, 420), 0, .9), (hik(), .03, .8)), W(11, 'nutup', -.02), .5); P(hik(), W(11, 'hiknya', -.11), .55)
# 12 berhenti sendiri, dikagetin atau nggak
P(seri(*[(panci(1, 640), i * .52, .8) for i in range(4)]), B[12] + .1, .25); P(ticks(1.3, .12), W(12, 'dalam'), .25); P(ting(), W(12, 'mau'), .3)
# 13 cara terakhir dapat medali
P(seri(*[(pop(480 + 60 * i), i * .3, .9) for i in range(5)]), W(13, 'jadi', .15), .3); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(13, 'manjur', -.05), .35)
# 14 klakson di lampu merah
P(seri((tin(), 0, 1), (tin(.12), .44, .8)), W(14, 'klakson', .02), .4); P(tin(), W(14, 'lampu', .36), .35); P(tin(.3), W(14, 'pas', -.05), .35); P(ting(), W(14, 'hijau', -.04), .35)
P(sparkle_sfx(), W(14, 'klaksonnya'), .2)
# 15 loop: Rani mengendap bawa panci, Budi masih cegukan
P(hik(), END - 2.75, .5); P(langkah(4, .24, 1, 140), END - 2.05, .3); P(hik(), END - 1.25, .5); P(gesek(.2), END - .35, .3)
whooshes([B[4], B[7], B[10], B[12], B[14], B[15]])
selesai([(0, B[3], 'p'), (B[3], B[5], 's'), (B[5], B[9], 'p'), (B[9], B[13], 's'), (B[13], END, 'p')])
