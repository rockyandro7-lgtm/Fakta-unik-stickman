# Mitos Rumahan: kaleng soda diketuk biar nggak muncrat? (guncangan bikin gelembung kecil nyebar; ketukan terlalu lemah; didiamkan, gelembung naik sendiri), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (v2 22-12-2026, paket Starter berlisensi komersial, 73,4 dtk mentah, 509 kredit; v1 paket gratis ada di riwayat git). Timing kata dari alignment hasil generate (146/146 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *

def put(out, x, at, g=1.0):                       # tempel di buffer lokal (tanpa warp)
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def tokKaleng(f=1500, g=1.0):                     # telunjuk ngetuk tutup kaleng aluminium
    n = int(.07 * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 90) * .4 + np.sin(2 * np.pi * f * 2.7 * t) * np.exp(-t * 140) * .2 + noise(.07, 2500, 110) * .3) * g
def ketuk(times, f=1500, g=1.0):                  # deret ketukan = SATU bunyi (waktu relatif ke ketukan pertama)
    out = np.zeros(int((times[-1] - times[0] + .2) * SR))
    for k, tt in enumerate(times): put(out, tokKaleng(f * (1 + .03 * ((k * 7) % 3 - 1))), tt - times[0], .8 + .2 * (k % 2))
    return out * g
def deret(a, n, step): return [a + i * step for i in range(n)]
def fizz(dur=1.0, g=1.0, rate=60):               # desis soda: gelembung pecah kecil-kecil
    out = np.zeros(int(dur * SR)); r = np.random.default_rng(11)
    for tt in r.uniform(0, dur - .03, int(dur * rate)): put(out, drip(r.uniform(2500, 4500), 1) * .25, tt, r.uniform(.3, 1))
    return fit(out, hp(noise(dur, 3000, 1.2), 4000) * .3) * np.minimum(1, (dur - T(len(out))) / .2) * g
def buka(g=1.0, nyembur=True):                    # KLEK + PSSHH (+ semburan + muka basah)
    out = np.zeros(int(1.8 * SR))
    put(out, fit(tick() * 1.2, noise(.05, 1800, 70) * .8), 0, 1)
    put(out, hiss(.6 if not nyembur else .4), .04, .7 if nyembur else .45)
    if nyembur:
        put(out, fit(lp(noise(1.2, 300, 1.6), 3500) * .8, fizz(1.2, .7)), .2, .9)
        put(out, squish(.3) * .7, .75, 1)
    return out * g
def kresek(dur=.6, g=1.0): return hp(lp(fit(gesek(dur), noise(dur, 2500, 6) * .5), 6000), 900) * g
def klontang(dur=3.0, g=1.0):                     # lari bawa kresek isi kaleng
    out = np.zeros(int(dur * SR)); r = np.random.default_rng(5)
    put(out, langkah(int(dur / .24), .24, 1, 140), 0, .8)
    for tt in np.arange(.05, dur - .2, .24): put(out, fit(knock(1, r.uniform(700, 1100)) * .5, noise(.06, 3000, 60) * .3), tt + r.uniform(0, .05), .7)
    return out * g
def gelasTok(times, g=1.0): return ketuk(times, 2600, g)

TAP0 = [.16, .52, .88]
# 0 hook: frame 0 ketukan pertama, dibuka, nyembur ke muka
P(ketuk(TAP0), TAP0[0], .6, force=True); P(buka(), W(0, 'dibuka'), .75, force=True)
# 1 saran Rani: kurang banyak, harus 10 kali
P(pop(560), W(1, 'kurang'), .35); P(ting(), W(1, '10'), .35); P(siul(900, 420, .6), W(1, 'turun'), .25)
# 2 kaleng Ibu dari kresek yang sama, nggak diketuk, dibuka anteng
P(kresek(.5), W(2, 'kantong'), .4); P(pop(620), W(2, 'nggak'), .35); P(buka(nyembur=False), W(2, 'dibuka', .05), .55); P(seruput(.5), W(2, 'anteng', .1), .45)
# 3 naik level: 10 ketukan, nyembur
P(fit(chime(880, .3), chime(1320, .4) * .7), W(3, 'level'), .35)
P(ketuk(deret(W(3, 'diketuk') - .1, 10, .13)), W(3, 'diketuk') - .1, .55); P(buka(), W(3, 'nyembur') - .42, .75)
# 4 kaleng ketiga: 20 ketukan, dibalik, 10 di bawahnya, tetap nyembur
P(ketuk(deret(W(4, 'diketuk') - .2, 20, .088)), W(4, 'diketuk') - .2, .55)
P(fit(gesek(.25) * .6, np.concatenate([np.zeros(int(.25 * SR)), ketuk(deret(0, 10, .06), 1300)])), W(4, 'sampai') - .02, .55)
P(buka(1.1), W(4, 'tetap') - .2, .8)
# 5 tinggal 2 kaleng, Budi curiga
P(ting(), W(5, '2'), .35); P(fit(pluck(220), np.concatenate([np.zeros(int(.18 * SR)), pluck(165) * .8])), W(5, 'curiga'), .35)
# 6 ternyata sama; kilas balik: ditaruh dulu, ngobrol, baru dibuka
P(ting(), W(6, 'sama'), .35); P(fit(knock(1, 520) * .8, thud(160, .1, 1) * .4), W(6, 'naruh', .3), .5)
P(ticks(1.1, .1), W(6, 'ngobrol'), .3); P(buka(nyembur=False), W(6, 'dibuka', .15), .55)
# 7 jadi begini: kantong keayun-ayun, gas jadi gelembung kecil nyebar
P(chime(660, .6), W(7, 'begini'), .3); P(fit(kresek(.4), np.concatenate([np.zeros(int(.38 * SR)), kresek(.4)])), W(7, 'keayunayun', -.1), .4)
P(fizz(1.2, 1, 40), W(7, 'gelembung', -.05), .4)
# 8 dibuka: gelembung ngembang, ndorong soda keluar
P(fit(tick() * 1.2, hiss(.35) * .6), W(8, 'dibuka'), .5); P(boing(300, .5), W(8, 'ngembang'), .3); P(fit(lp(noise(1.3, 300, 1.4), 3500) * .8, fizz(1.3, .6)), W(8, 'ndorong', -.25), .5)
# 9 ketukan terlalu lemah; didiamkan, gelembung naik sendiri
P(ketuk(deret(0, 4, .14), 1500), W(9, 'ketukan'), .45); P(pluck(196), W(9, 'lemah'), .35)
P(ticks(1.6, .12), W(9, 'didiamkan'), .3); P(fizz(1.2, .8, 30), W(9, 'naik', -.1), .4); P(ting(), W(9, 'atas'), .3)
# 10 kaleng Ibu dibuka: cuma gas, soda tetap di kaleng
P(buka(nyembur=False), W(10, 'dibuka'), .55); P(pop(600), W(10, 'cuma'), .35); P(seruput(.5), W(10, 'tetap', -.1), .45)
# 11 kopi tubruk: ditunggu turun, diketuk tetap keruh
P(pop(500), W(11, 'kopi'), .35); P(ticks(1.0, .12), W(11, 'ampasnya'), .3); P(ting(), W(11, 'ditunggu', .15), .3)
P(gelasTok(deret(0, 5, .14)), W(11, 'gelasnya'), .4); P(pluck(196), W(11, 'diketuk', .35), .35)
# 12 besoknya beli lagi, pulang lari-lari: loop ke hook (kresek ditaruh, ambil kaleng, frame 0 ketukan pertama)
P(klontang(3.3), END - 5.6, .45); P(fit(kresek(.4), thud(150, .12, 1) * .5), END - 2.25, .45); P(gesek(.3), END - 1.35, .35)
whooshes([B[7], W(6, 'bedanya'), B[10], B[11], B[12]])
selesai([(0, B[7], 'p'), (B[7], B[12], 's'), (B[12], END, 'p')])
