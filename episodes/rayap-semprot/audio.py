# Mitos Rumahan: rayap udah disemprot, kok balik lagi? (yang kena semprot cuma pekerja; umpan beracun pelan dibawa pulang ke ratu), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (131/131 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def geremet(d=.6, g=1.0):                         # kaki rayap banyak
    r = np.random.default_rng(5); return seri(*[(tick() * .5, float(at), .3 + .5 * r.random()) for at in np.sort(r.uniform(0, d, int(d * 26)))]) * g
def ambruk(g=1.0): return seri((crack(), 0, .9), (thud(90, .3, 1), .1, .8), (knock(.7, 300), .22, .5), (knock(.6, 240), .34, .35)) * g

# 0 hook: colek, bolong
P(klik(1.0), W(0, 'pintu', -.02), .4, force=True); P(seri((crack(), 0, 1), (knock(.7, 300), .08, .5)), W(0, 'bolong', -.05), .5, force=True)
# 1 mulus, kosong, nyam nyam
P(ting(), W(1, 'mulus'), .22); P(knock(.7, 260), W(1, 'dalamnya', -.05), .3); P(geremet(.7), W(1, 'kosong'), .4); P(crunch(), W(1, 'dimakan'), .3); P(crunch(), W(1, 'rayap', .05), .28)
# 2 semprot, tumbang
P(klik(1.2), W(2, 'semprotan', -.05), .34); P(hiss(.7), W(2, 'cesss', -.05), .34); P(seri((pop(300), 0, .7), (pop(260), .16, .6), (pop(220), .32, .6)), W(2, 'tumbang'), .3)
# 3 piring, kaki meja patah
P(ticks(.6, .12), W(3, 'seminggu', .1), .24); P(knock(.6, 520), W(3, 'piring', .05), .3); P(crack(), W(3, 'kaki'), .26); P(ambruk(), W(3, 'patah', -.04), .5, force=True)
# 4 semprot lagi, kursi ambruk
P(hiss(.6), W(4, 'disemprot'), .28); P(knock(.5, 360), W(4, 'duduk', .05), .28); P(crack(), W(4, 'kursinya', .05), .24); P(ambruk(), W(4, 'ambruk', -.04), .5, force=True)
# 5 ngos-ngosan
P(boing(140, .3), W(5, 'perasaan'), .24); P(pop(300), W(5, 'semua'), .24)
# 6 kotak umpan
P(knock(.6, 420), W(6, 'tembok', -.1), .32); P(klik(1.2), W(6, 'isinya', .05), .34); P(geremet(.5), W(6, 'makanan', .1), .32)
# 7 melongo
P(boing(200, .3), W(7, 'lah'), .3); P(pop(420), W(7, 'makan'), .24)
# 8 tukang belanja, bawah tanah
P(hiss(.5), W(8, 'kena', .1), .24); P(seri((pop(300), 0, .7), (pop(250), .14, .6)), W(8, 'tukang', -.05), .28); P(whoosh(.45), W(8, 'rumahnya', -.05), .26); P(geremet(1.0), W(8, 'ratusan', -.05), .4)
# 9 ratu, telur
P(chime(880, .5), W(9, 'ratunya'), .24); P(seri(*[(pop(520 - 30 * i), i * .16, .6) for i in range(4)]), W(9, 'bertelur'), .26)
# 10 racun pelan, dibawa pulang, disuapin
P(pop(200), W(10, 'racunnya'), .28); P(ticks(.7, .16), W(10, 'pelan', -.1), .22); P(geremet(.6), W(10, 'dibawa'), .3); P(crunch(), W(10, 'disuapin'), .24); P(crunch(), W(10, 'ratunya'), .26)
# 11 pesan antar
P(seri((ting(), 0, .8), (ting(), .16, .6)), W(11, 'pesan'), .24); P(geremet(.7), W(11, 'kurirnya'), .28); P(boing(120, .4), W(11, 'ratu'), .3)
# 12 sepi, pintu kamar mandi
P(ticks(.6, .14), W(12, 'bulan', -.1), .24); P(langkah(4, .28), W(12, 'pintu'), .26)
whooshes([B[3], B[4] + 1.2, B[5], B[8] - .02, B[10], B[12]])
selesai([(0, B[3], 'p'), (B[3], B[6], 'p'), (B[6], B[8], 'p'), (B[8], B[11], 's'), (B[11], B[12], 'p'), (B[12], END, 'p')])
