# Mitos Rumahan: nyamuk sengaja ngiung di kuping? (nyamuk nyari napas dari muka; ngiung = suara sayap yang pelan; angin kipas membuyarkan jejak napas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (angka ditulis huruf) (v2 22-12-2026, paket Starter berlisensi komersial, 71,2 dtk mentah, 480 kredit; v1 paket gratis ada di riwayat git). Timing kata dari alignment hasil generate (143/143 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *

def ngiung(dur=1.0, g=1.0, bentuk='naik', f0=480):
    """dengung sayap nyamuk ±480 Hz dengan goyang nada; bentuk: naik (mendekat), lewat (datang lalu pergi), pergi."""
    n = int(dur * SR); t = T(n); q = np.minimum(t / dur, 1)
    f = f0 * (1 + .035 * np.sin(2 * np.pi * 3.1 * t) + .018 * np.sin(2 * np.pi * 7.7 * t + 1))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + .55 * np.sin(2 * ph) + .3 * np.sin(3 * ph) + .15 * np.sin(4 * ph)
    am = {'naik': .45 + .55 * q ** 1.5, 'lewat': np.sin(np.pi * q) ** .8, 'pergi': (1 - q) ** 1.4}[bentuk]
    am = am * np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .06) * (.8 + .2 * np.sin(2 * np.pi * 1.9 * t))
    return lp(x * am * .3, 3800) * g
def plak(g=1.0): return fit(thud(150, .16, 1) * .9, noise(.09, 1600, 45) * .9) * g        # tepok kuping sendiri
def rentet(n, step=.1, g=1.0):                                                               # bentol muncul beruntun = SATU bunyi
    out = np.zeros(int((n * step + .3) * SR))
    for k in range(n): place(out, pop(620 + 60 * k), k * step, .7)
    return out * g
def kipas(dur=1.5, g=1.0): return fit(hum(dur, 1, 115) * .6, lp(noise(dur, 300, .4), 1800) * .35) * g   # motor kipas + angin
def hembus(dur=.9, g=1.0): return lp(fit(whoosh(dur), noise(dur, 250, 2.5) * .4), 1800) * g           # napas / jejak napas
def angin(dur=1.3, g=1.0): return lp(noise(dur, 250, 1.2), 2600) * g
def dengkur(g=1.0): return fit(hum(.7, 1, 70) * .8, noise(.6, 420, 5) * .35) * g
def gerah(g=1.0): return lp(noise(.55, 150, 5), 900) * g                                     # hembusan "hhh" kepanasan

# 0 hook: frame 0 dengungnya sudah jalan, makin dekat ke kuping
P(ngiung(3.9, .9, 'naik'), 0.0, .55, force=True)
# 1 tepok kuping sendiri, nyamuk kabur
P(plak(), W(1, 'kupingnya', .02), .75, force=True); P(ngiung(.9, 1, 'pergi', 520), W(1, 'nyamuknya', -.1), .35); P(pluck(196), W(1, 'nggak', .05), .4)
# 2 Budi bangun ngomel
P(gesek(.5), B[2] + .12, .4); P(ngiung(1.0, 1, 'lewat'), W(2, 'ngiung', -.1), .3)
# 3 kamar sebelah: Rani nyenyak, nol ngiung
P(dengkur(), W(3, 'nyenyak'), .4); P(pop(), W(3, 'nggak', -.05), .45); P(ting(), W(3, 'sekali'), .3)
# 4 naik level: selimut ditarik nutup kepala
P(fit(chime(880, .3), chime(1320, .4) * .7), W(4, 'level'), .4); P(gesek(.6), W(4, 'ditarik'), .45); P(thud(110, .25, .8), W(4, 'kepala'), .45)
# 5 lima menit, gerah, kepala keluar, nyamuk balik
P(ticks(.8, .08), B[5] + .02, .35); P(gerah(), W(5, 'gerah'), .5); P(fit(gesek(.35), pop(420) * .6), W(5, 'keluar', -.1), .45)
P(ngiung(1.3, 1, 'naik'), W(5, 'nyamuknya', -.2), .55)
# 6 lampu nyala: nyamuk ngilang; lampu mati: ngiung lagi
P(klik(), W(6, 'dinyalain', .15), .6); P(boing(260, .4), W(6, 'ngilang'), .3); P(klik(), W(6, 'dimatiin', .1), .6)
P(ngiung(1.1, 1, 'naik'), W(6, 'ngiung', -.2), .55)
# 7 pagi: Budi bentol 7, Rani nol
P(tweet(), B[7] + .3, .3); P(rentet(7, .1), W(7, 'bentol', -.1), .4); P(ting(), W(7, 'nol'), .4)
# 8 Budi ngintip: ternyata kipas angin ngadep ke muka Rani
P(langkah(2, .18), W(8, 'ngintip'), .45); P(kipas(2.3), W(8, 'kipas', -.1), .35)
# 9 jadi begini: napas keluar dari muka, nyamuk ngikutin
P(chime(660, .6), W(9, 'begini'), .35); P(hembus(1.0), W(9, 'napas', -.1), .45); P(pop(), W(9, 'muka', -.14), .35)
# 10 suara sayap: pelan, baru kedengaran sedekat kuping
P(ngiung(1.4, 1, 'lewat'), W(10, 'sayap', -.1), .14); P(ngiung(1.2, 1, 'naik'), W(10, 'sedekat', -.15), .55)
# 11 angin kipas bikin jejak napas buyar, nyamuk hilang arah
P(kipas(1.4), W(11, 'kipas', -.1), .4); P(fit(hembus(.6), noise(.3, 900, 9) * .3), W(11, 'buyar'), .45); P(boing(320, .5), W(11, 'kehilangan'), .35)
# 12 nyari tukang sate dari bau asap, tapi angin kencang
P(desis(1.0), W(12, 'sate', -.1), .3); P(angin(1.4), W(12, 'anginnya', -.1), .45); P(boing(200, .5), W(12, 'manamana'), .35)
# 13 Budi pasang kipas, tapi ngadep ke kaki, lalu loop ke hook (dengung datang lagi)
P(fit(klik() * 1.6, np.concatenate([np.zeros(int(.15 * SR)), kipas(1.0) * .55])), W(13, 'pasang', .1), .55); P(pluck(196), W(13, 'kaki'), .4)
P(ngiung(1.25, .9, 'naik'), END - 1.25, .4)
whooshes([B[3], B[7], B[10], B[12], W(13, 'tapi', -.05)])
selesai([(0, B[7], 's'), (B[7], B[13], 'p'), (B[13], END, 's')])
