# Mitos Rumahan: telur ada darahnya, calon anak ayam? (telurnya kosong; darah = pembuluh kecil pecah waktu telur dibentuk), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (135/135 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def su(f0, f1, d):                                # satu suku kata ayam
    n = int(d * SR); t = T(n); f = f0 + (f1 - f0) * t / d; ph = 2 * np.pi * np.cumsum(f) / SR; return bp(sum(np.sin(k * ph) / k for k in range(1, 9)), 500, 3200) * np.sin(np.pi * t / d) ** .6
def petok(g=1.0): return seri((su(420, 520, .09), 0, .5), (su(560, 900, .2), .13, .8)) * g
def kukuruyuk(g=1.0): return seri((su(520, 640, .12), 0, .6), (su(600, 720, .12), .15, .6), (su(700, 980, .22), .3, .9), (su(900, 620, .34), .54, .7)) * g
def ciap(g=1.0): return seri((siul(2500, 3300, .08), 0, .8), (siul(2600, 3400, .08), .15, .7)) * g
def tok(g=1.0): return fit(knock(1, 520), crack() * .35) * g
me = W(0, 'mecahin')

# 0 hook: tok, tok, belah, jatuh, ada darah
P(tok(), .12, .55, force=True); P(tok(1.1), .5, .6, force=True); P(fit(crack(), squish(.25) * .6), me + .42, .42, force=True); P(squish(.3), me + .78, .34); P(boing(170, .35), W(0, 'darah', -.05), .34)
# 1 calon anak ayam, tega
P(ciap(), W(1, 'calon'), .32); P(boing(210, .3), W(1, 'tega'), .3)
# 2 bersalah, batal, diselimutin
P(boing(150, .35), W(2, 'bersalah'), .26); P(pop(520), W(2, 'batal'), .26); P(gesek(.5), W(2, 'diselimutin'), .32)
# 3 lampu, nama
P(klik(1.3), W(3, 'lampu', -.02), .42); P(chime(660, .6), W(3, 'hangat'), .24); P(seri(*[(pop(460 + 70 * i), i * .3, .8) for i in range(4)]), W(3, 'nama'), .3)
# 4 Ibu mau dadar, dilarang, Joko
P(ting(), W(4, 'dadar'), .26); P(fit(pop(300), boing(240, .25) * .7), W(4, 'jangan', -.02), .36); P(ciap(.8), W(4, 'joko', .05), .3)
# 5 tiga minggu, nol
for k in ['seminggu', 'dua', 'tiga']: P(ticks(3, .12), W(5, k, -.05), .34)
P(trombone(), W(5, 'nol'), .28)
# 6 Ibu ketawa, ayam negeri, nggak ketemu jago
P(tawa(), W(6, 'ketawa'), .24); P(petok(), W(6, 'induknya', .1), .32); P(kukuruyuk(), W(6, 'jago', -.1), .3)
# 7 tetap bertelur, kosong
P(fit(pop(380), squish(.12) * .4), W(7, 'bertelur'), .42); P(pop(420), W(7, 'bertelur', .75), .36); P(pop(460), W(7, 'jagonya', .15), .36)
P(knock(1, 260), W(7, 'kosong', -.02), .32); P(fit(boing(160, .3), ciap() * .3), W(7, 'anak'), .28)
# 8 dari mana, pembuluh pecah
P(pop(520), W(8, 'mana', -.05), .26); P(heartbeat(), W(8, 'badan'), .3); P(fit(drip(900), pop(700) * .6), W(8, 'pecah'), .5)
# 9 nempel, kebungkus
P(squish(.22), W(9, 'nempel'), .32); P(gesek(.5), W(9, 'kebungkus', -.05), .28); P(ting(), W(9, 'cangkang', .15), .26)
# 10 baju baru, benang
P(chime(880, .6), W(10, 'baju'), .26); P(siul(420, 760, .35), W(10, 'benangnya'), .26); P(pop(560), W(10, 'bukan'), .26); P(ting(), W(10, 'pabrik'), .22)
# 11 disingkirin, dimasak
P(ting(), W(11, 'disingkirin', -.05), .28); P(desis(1.5), W(11, 'dimasak', -.05), .28); P(fit(chime(1047, .5), chime(1568, .6) * .7), W(11, 'matang'), .3)
# 12 Rani minta telur
P(pop(600), W(12, 'rani', -.05), .26); P(ting(), W(12, 'telur'), .22); P(whoosh(.2), END - .3, .26)
whooshes([B[2], B[4], B[6] - .02, B[7], B[8], B[10], B[12]])
selesai([(0, B[2], 'p'), (B[2], B[5], 'p'), (B[5], B[7], 'p'), (B[7], B[10], 's'), (B[10], B[12], 'p'), (B[12], END, 'p')])
