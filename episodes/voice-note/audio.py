# Mitos Rumahan: suara sendiri aneh di voice note? (kita dengar suara sendiri lewat udara + getaran tulang kepala; rekaman cuma udara), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (v2 22-12-2026, paket Starter berlisensi komersial, 68,9 dtk mentah, 487 kredit; v1 paket gratis ada di riwayat git). Timing kata dari alignment hasil generate (146/146 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *

def put(out, x, at, g=1.0):                       # tempel di buffer lokal (tanpa warp)
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def celoteh(dur=1.2, f0=330, g=1.0, cempreng=True, seed=1):
    """suara ngomong tanpa kata. cempreng: rekaman HP (pita sempit, tipis); False: suara di kepala (berat, tebal)."""
    n = int(dur * SR); t = T(n); r = np.random.default_rng(seed); syl = 6.5
    k = np.floor(t * syl).astype(int); off = r.uniform(-.12, .2, k.max() + 2); amp = r.uniform(.55, 1, k.max() + 2)
    f = f0 * (1 + off[k] + .03 * np.sin(2 * np.pi * 5 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(h * ph) / h ** (.8 if cempreng else 1.6) for h in range(1, 12))
    x = x * np.abs(np.sin(np.pi * (t * syl % 1))) ** .6 * amp[k] * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .05)
    x = hp(lp(x, 3400), 750) if cempreng else lp(x, 850)
    return x * .14 * g
def gema(dur=1.5, g=1.0):                          # HALOOO berat + bergema (kuping ditutup)
    x = celoteh(dur * .55, 115, 1, False, 4); out = np.zeros(int(dur * SR))
    for d, a in [(0, 1), (.17, .5), (.34, .28), (.51, .15)]: put(out, x, d, a)
    return out * g
def tutupKuping(g=1.0): return fit(gesek(.25) * .8, thud(180, .12, 1) * .5) * g
def getar(dur=1.0, g=1.0): return fit(hum(dur, 1, 95) * .9, lp(noise(dur, 80, 2), 400) * .3) * g
def hembus(dur=.8, g=1.0): return lp(fit(whoosh(dur), noise(dur, 250, 2.5) * .4), 1800) * g
def rentetKres(n=3, step=.22, g=1.0, pelan=False):
    out = np.zeros(int((n * step + .3) * SR))
    for k in range(n): put(out, lp(crunch(), 1800) if pelan else crunch(), k * step, .9)
    return out * g

# 0 hook: frame 0 voice note Budi sudah diputar (cempreng), lalu nutup kuping
P(celoteh(2.6, 300, 1, True, 1), 0.0, .45, force=True); P(tutupKuping(), W(0, 'nutup', .05), .5)
# 1 nyalahin mikrofon: di kepala berat, di HP cempreng
P(klik(), W(1, 'mikrofon'), .45); P(pluck(196), W(1, 'rusak'), .35)
P(celoteh(.9, 120, 1, False, 2), W(1, 'suaraku', -.05), .35); P(celoteh(.8, 300, 1, True, 3), W(1, 'secempreng', .05), .35)
# 2 Rani masuk: "Persis."
P(langkah(3, .2), B[2] + .1, .4); P(ting(), W(2, 'persis'), .35)
# 3 naik level: rekam ulang pakai HP Rani, tetap cempreng
P(fit(chime(880, .3), chime(1320, .4) * .7), W(3, 'level'), .35); P(klik(), W(3, 'rekam'), .45)
P(celoteh(1.0, 305, 1, True, 5), W(3, 'tetap', -.05), .4)
# 4 HP Ibu, suara dibikin berat: tambah aneh, Rani ketawa
P(klik(), W(4, 'ibu'), .45); P(celoteh(1.1, 190, 1, True, 6), W(4, 'berat', -.1), .4); P(tawa(.9, 1, 380), W(4, 'tambah'), .3)
# 5 Rani rekam suaranya sendiri, diputar, ikut nutup kuping
P(klik(), W(5, 'rekam'), .45); P(celoteh(1.1, 420, 1, True, 7), W(5, 'diputar', -.05), .4); P(tutupKuping(), W(5, 'nutup', .05), .5)
# 6 buat Budi persis suara Rani
P(ting(), W(6, 'persis'), .35)
# 7 Ibu: tutup kupingmu, terus ngomong
P(langkah(2, .2), B[7] + .1, .4); P(tutupKuping(.8), W(7, 'tutup', .05), .45)
# 8 Budi nyoba: berat dan bergema
P(gema(1.6), W(8, 'kedengaran', -.1), .4); P(fit(chime(660, .5), chime(990, .5) * .6), W(8, 'bergema', .1), .3)
# 9 jadi begini: dua jalan, udara dan getaran tulang
P(chime(660, .6), W(9, 'begini'), .3); P(pop(520), W(9, 'dua'), .35); P(hembus(.8), W(9, 'udara', -.05), .4); P(getar(1.2), W(9, 'getaran', -.05), .4)
# 10 lewat tulang = lebih berat, cuma kamu yang dengar
P(getar(.9), W(10, 'berat', -.1), .35); P(ting(), W(10, 'sendiri'), .3)
# 11 rekaman cuma udara = suara yang didengar orang lain
P(klik(), W(11, 'rekaman'), .45); P(hembus(.7), W(11, 'udara', -.05), .4); P(pop(620), W(11, 'orang'), .35)
# 12 kerupuk: di kepala kencang, orang sebelah pelan
P(rentetKres(3, .2), W(12, 'kresnya', -.05), .55); P(rentetKres(2, .2, pelan=True), W(12, 'pelan', -.05), .18)
# 13 besoknya, mau kirim lagi: loop ke hook (rekam berhenti, voice note diputar di frame 0)
P(pluck(196), W(13, 'tetap'), .35); P(klik(), END - .55, .45)
whooshes([B[3], B[9], B[12], B[13]])
selesai([(0, B[9], 'p'), (B[9], B[13], 's'), (B[13], END, 'p')])
