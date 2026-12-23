# Mitos Rumahan: ada petir, HP harus dimatiin? (petir nggak nyari HP; yang dilewatin itu kabel), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (142/142 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def guntur(dur=1.6, g=1.0):                       # JEDAR: retakan tajam lalu gemuruh menggulung
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 190) * 3.2 * np.exp(-t * 2.6) * (.7 + .3 * np.sin(2 * np.pi * 5 * t + 1))
    return fit(x, noise(.12, 900, 26) * .8, thud(62, .5, 1) * .9) * g
def putar(dur=1.1, g=1.0):                        # HP berputar di udara: wuk wuk wuk makin dekat
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 2400) * (.5 + .5 * np.sin(2 * np.pi * 6 * t)) ** 2 * (t / dur) * .5 * g
def air(dur=1.6, g=1.0):                          # air got menyembur
    n = int(dur * SR); t = T(n); return fit(bp(rng.standard_normal(n), 300, 2200) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** .5 * .4, gelembung_air(dur) * .6) * g

# 0 hook: HP dilempar, berputar, nempel di kamera, petir
P(fit(whoosh(.3), gesek(.2) * .5), 0, .5, force=True); P(putar(1.05), .12, .35, force=True); P(fit(knock(1, 420), klik(1.2)), 1.16, .6, force=True)
P(siul(700, 260, .4), 1.42, .2); P(guntur(1.3), W(0, 'petir', -.05), .5, force=True)
# 1 matiin HP-mu
P(boing(240, .35), W(1, 'matiin'), .3); P(pop(520), W(1, 'petirnya', -.08), .3); P(guntur(.9), W(1, 'nyamber'), .32)
# 2 Rani santai
P(chime(880, .6), W(2, 'santai'), .28); P(seri((pop(700), 0, .8), (pop(900), .14, .8), (pop(1100), .28, .8)), W(2, 'main'), .22)
P(gesek(.35), W(2, 'rebahan'), .22)
# 3 dimatiin, dibungkus, kaleng
P(siul(420, 900, .35), W(3, 'panik'), .22); P(klik(1.3), W(3, 'dimatiin', .16), .5); P(gesek(.5), W(3, 'dibungkus', .05), .4)
P(fit(thud(120, .2, 1), clang(420, .3) * .3), W(3, 'kaleng', .08), .4); P(fit(clang(620, .35) * .5, knock(1, 500)), W(3, 'biskuit', .06), .45)
# 4 setengah jam, kaleng dibuka lagi
P(ticks(.95, .12), W(4, 'setengah'), .3); P(ting(), W(4, 'disamber'), .28); P(pop(430), W(4, 'penasaran'), .28); P(fit(clang(560, .3) * .5, knock(1, 460)), W(4, 'dibuka', .05), .4)
# 5 dicas
P(boing(150, .3), W(5, 'mati', -.1), .28); P(fit(klik(1.2), knock(1, 700) * .5), W(5, 'dicas', .02), .45); P(ting(), W(5, 'dekat'), .25)
# 6 JEDAR
P(guntur(1.8), B[6] - .02, .75, force=True); P(langkah(4, .13, 1, 130), W(6, 'langsung', -.05), .32); P(boing(260, .35), W(6, 'jauhjauh', -.02), .32); P(langkah(3, .13, 1, 120), W(6, 'dari'), .28)
# 7 bingung
P(pop(420), W(7, 'bingung', -.05), .3); P(pop(520), W(7, 'mati'), .25); P(chime(988, .6), W(7, 'nyala', -.03), .3)
# 8 petir nggak nyari HP
P(chime(660, .6), W(8, 'begini'), .28); P(pop(500), W(8, 'hp', -.1), .28); P(ting(), W(8, 'nyala'), .25); P(pop(400), W(8, 'sama'), .28)
# 9 kabel
P(brrr(.45), W(9, 'kabel', -.05), .22); P(guntur(1.2), W(9, 'nyamber', .1), .5); P(brrr(1.1), W(9, 'listriknya', .1), .24); P(fit(crack(.2), klik(1)), W(9, 'colokan', .05), .4)
# 10 nyambung vs nggak nyambung
P(boing(150, .3), W(10, 'mati', -.12), .25); P(brrr(.6), W(10, 'nyambung'), .24); P(trombone(.6), W(10, 'colokan', .1), .2)
P(chime(988, .6), W(10, 'nyala', -.05), .28); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(10, 'manamana', -.12), .32)
# 11 banjir lewat got
P(air(1.9), W(11, 'banjir'), .3); P(pop(480), W(11, 'got'), .28); P(ting(), W(11, 'megang'), .25); P(boing(170, .3), W(11, 'gelas', -.08), .28)
# 12 besoknya, kilat, lempar lagi
P(pop(520), W(12, 'hpnya'), .22); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(12, 'dicas', .02), .26); P(guntur(1.0), W(12, 'kilatnya', .02), .42); P(gesek(.25), END - .5, .3)
whooshes([B[2], B[4], B[5], B[8], B[10], B[12]])
selesai([(0, B[3], 'p'), (B[3], B[6], 's'), (B[6], B[8], 's'), (B[8], B[11], 'p'), (B[11], END, 'p')])
