# Mitos Rumahan: nutup semua aplikasi biar baterai HP awet? (aplikasi di belakang lagi tidur; ditutup = dibuka dari nol; yang rakus layar), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   ("HP" ditulis "hape", angka ditulis huruf) (21-12-2026, PAKET GRATIS, 70,2 dtk mentah, 966 kredit). Timing kata dari alignment hasil generate (142/142 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def sapu(g=1.0): return fit(whoosh(.2), noise(.06, 3200, 40) * .25) * g                 # jempol menyapu kartu aplikasi
def sapuRapat(n, step=.27, g=1.0):                                                         # sapuan beruntun = SATU bunyi
    out = np.zeros(int((n * step + .3) * SR))
    for k in range(n): place(out, sapu(.8 + .2 * (k % 2)), k * step)
    return out * g
def lowbat(g=1.0):
    out = np.zeros(int(.7 * SR)); place(out, chime(988, .22), 0); place(out, chime(740, .35), .2); return out * g
def dengkur(g=1.0): return fit(hum(.7, 1, 70) * .8, noise(.6, 420, 5) * .35) * g
def krucuk(g=1.0): return fit(boing(95, .45) * .7, gelembung_air(.5, 1, 9) * .6) * g
def butir(dur=1.0, g=1.0): return lp(fit(gesek(dur), noise(dur, 2400, 1.5 / dur) * .5), 5000) * g   # beras dituang

# 0 hook: frame 0 sudah di tengah sapuan, tiap kata kunci satu sapuan
for x in [0.0, .62, W(0, 'nutup'), W(0, 'aplikasi', .12), W(0, 'hpnya', .2), W(0, 'biar', .05)]: P(sapu(), x, .38)
P(chime(1320, .5), W(0, 'awet'), .35)
# 1 tumpukan 40 kartu Rani
P(gesek(.5), W(1, 'ada', -.2), .35); P(pop(), W(1, '40'), .6); P(pluck(330), W(1, 'nggak'), .4)
# 2 Budi ngeledek, gelembung HP mati
P(tawa(.6, 1, 300), W(2, 'ngeledek', .1), .35); P(pop(), W(2, 'hp', -.1), .45); P(fit(thud(80, .3, 1), siul(900, 200, .35) * .5), W(2, 'mati'), .7)
# 3 jam 7, dua-duanya 100
P(boing(260, .4), W(3, 'duaduanya'), .4); P(ting(), W(3, '100'), .45)
# 4 jam 12: Budi 55, Rani 72
P(ticks(.5, .08), B[4] + .05, .4); P(fit(siul(900, 520, .4) * .6, knock(1, 700) * .5), W(4, '55'), .6); P(chime(1046, .45), W(4, '72'), .35)
# 5 makin rajin, tiap menit, jempol pegal
P(sapuRapat(int((W(5, 'sampai') - B[5] - .35) / .27)), B[5] + .15, .3); P(ticks(1.0, .06), W(5, 'tiap'), .35)
P(fit(squish(.3) * .7, boing(150, .4) * .6), W(5, 'pegal'), .6)
# 6 jam 4 sore: Budi 9 persen, Rani 41
P(ticks(.5, .08), B[6] + .05, .4); P(lowbat(), W(6, '9'), .55); P(chime(1046, .45), W(6, '41'), .35)
# 7 Budi curiga, gelembung ngecas
P(langkah(2, .18), B[7] + .05, .5); P(pluck(196), W(7, 'curiga', .3), .45); P(pop(), W(7, 'diamdiam', -.1), .45); P(klik(), W(7, 'ngecas', .1), .55)
# 8 daftar pemakaian baterai Rani: semua tidur
P(scribble(.4), W(8, 'daftar'), .4); P(pluck(392), W(8, 'numpuk'), .4); P(dengkur(), W(8, 'hampir'), .45); P(ting(), W(8, 'nol'), .4)
# 9 HP Budi: layar paling rakus, terang mentok, kayak senter
P(riser(.8), W(9, 'rakus', -.1), .3); P(thud(100, .2, .8), W(9, 'layarnya', .1), .55); P(gesek(.45), W(9, 'terangnya'), .4)
P(fit(klik(), clang(900, .3) * .3), W(9, 'mentok', .1), .55); P(fit(klik(), siul(600, 1400, .3) * .4), W(9, 'kayak'), .5)
# 10 dunia di dalam HP: aplikasi tidur
P(chime(660, .6), W(10, 'begini'), .4); P(dengkur(), W(10, 'tidur'), .45); P(ting(), W(10, 'hampir'), .35)
# 11 ditutup -> dibuka dari nol -> kerja berat
P(fit(sapu(), siul(700, 1600, .4) * .5), W(11, 'ditutup'), .55); P(scribble(.5), W(11, 'dibukanya'), .45); P(hum(1.2, 1, 90), W(11, 'kerjanya'), .4); P(thud(85, .3, 1), W(11, 'berat'), .6)
# 12 nasi dibuang, lapar, masak beras dari awal
P(fit(squish(.35) * .8, thud(120, .2, .8)), W(12, 'dibuang', .25), .6); P(krucuk(), W(12, 'lapar'), .55); P(butir(1.0), W(12, 'beras', -.1), .35); P(ticks(.8, .07), W(12, 'dari'), .3)
# 13 layar redup, lalu loop ke hook (waktu negatif: geser kecerahan, switcher masuk)
P(siul(800, 500, .4), W(13, 'redup', -.35), .35)
P(gesek(.6), END - 1.73, .35); P(sapu(), END - .8, .3)
whooshes([B[3], B[8], B[10], B[12], W(13, 'tapi', -.05)])
selesai([(0, B[3], 's'), (B[3], B[10], 'p'), (B[10], B[13], 'p'), (B[13], END, 's')])
