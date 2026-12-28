# Mitos Rumahan: Ular masuk kamar jam 2 malam (video full 16:9, tanpa CTA). Semua cue dari waktu kata (audio/words_new.json).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt (paket Starter, 28-12-2026, 2.534 kredit).
# Sinkron: kata.py (Scribe -> scribe_raw.json + daftar --jeda) -> tighten.py --keep .3 --jeda "..." -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *
ular = lambda d=.7: hiss(d)
def jantung(n=3, step=.85, g=1.0):
    out = np.zeros(int((n * step + .8) * SR))
    for k in range(n): place(out, heartbeat(), k * step)
    return out * g
def hujan(dur, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 5200) * .2 * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .5) * g
def krek(g=1.0):                                  # lantai / pintu kayu berderit
    n = int(.55 * SR); t = T(n); f = 210 + 90 * t / .55 + 18 * np.sin(2 * np.pi * 9 * t)
    return bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 31 * t))), 300, 2600) * np.sin(np.pi * t / .55) * .4 * g
def sirene(dur=1.4, g=1.0):
    n = int(dur * SR); t = T(n); f = 620 + 260 * np.sin(2 * np.pi * 1.4 * t); return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR), 2600) * np.sin(np.pi * t / dur) * .28 * g
def dering(g=1.0): return fit(chime(1300, .5), np.concatenate([np.zeros(int(.09 * SR)), chime(1600, .5)])) * .7 * g
def kunci(L):                                     # L = [(bunyi, waktu, keras), ...]
    for x, at, g in L: P(x, at, g)
# --- pembuka
P(gesek(.5), W(0, 'kaki', .1), .26, force=True); P(pop(420), W(0, 'dikira', .1), .22)
P(thud(80, .4, 1), W(1, 'mata', .1), .34); P(ticks(.7, .35), W(1, 'jam'), .34); P(ular(.9), W(1, 'berdiri'), .34); P(bang(), W(1, 'natap'), .26)
P(pluck(520), W(2, 'jaraknya', .2), .2); P(krek(), W(2, 'kebuka'), .26); P(siul(300, 240, .7), W(2, 'tidur'), .14)
P(chime(880, .6), W(3, 'enakenaknya'), .18); P(tick(), W(3, 'berisik'), .3)
kunci([(pop(420), W(4, 'budi', .12), .2), (chime(1040, .6), W(4, 'satu', .1), .24), (thud(110, .3, 1), W(4, 'dua', .28), .3), (alarm_bunyi(.5), W(4, 'rumah'), .1)])
# --- babak 1
kunci([(whoosh(.4), W(5, 'tendang'), .28), (langkah(5, .12), W(5, 'lari'), .26)])
kunci([(pop(500), W(6, 'budi', .15), .18), (crack(.25), W(6, 'kaku'), .3), (chime(1040, .6), W(6, 'nyelametin'), .24)])
kunci([(ular(.5), W(7, 'soalnya'), .2), (boing(240, .3), W(7, 'kegedean'), .22), (whoosh(.35), W(7, 'megar'), .24)])
kunci([(langkah(4, .2), W(8, 'jalan'), .2), (thud(60, .6, 1), W(8, 'gedung'), .4), (brrr(.6), W(8, 'bangun'), .2), (bang(), W(8, 'melotot'), .28), (pluck(440), W(8, 'budi'), .22)])
kunci([(siul(300, 420, .6), W(9, 'pelan'), .14), (whoosh(.3), W(9, 'mendadak', .05), .28), (ular(.7), W(9, 'serangan', -.1), .32)])
kunci([(jantung(2, .9), W(10, 'diam', .3), .34), (ticks(.5, .25), W(10, 'dua'), .26), (squish(.4), W(10, 'gatal'), .16), (jantung(2, .8), W(11, 'tiga', .3), .34), (drip(900), W(11, 'netes', .3), .4), (squish(.5), W(11, 'gatal'), .2)])
kunci([(siul(420, 200, .6), W(12, 'mengempis'), .16), (gesek(.8), W(12, 'turun'), .22), (gesek(.7), W(12, 'menjuntai'), .2), (gesek(.6), W(12, 'masuk'), .22)])
kunci([(hp(rng.standard_normal(int(.6 * SR)), 1200) * np.sin(np.pi * T(int(.6 * SR)) / .6) * .3, W(13, 'napas', .1), .3), (scribble(.4), W(13, 'garuk', .1), .26)])
# --- babak 2
kunci([(pluck(300), W(14, 'nggak'), .2), (thud(55, .5, 1), W(14, 'lebih'), .34)])
kunci([(klik(), W(15, 'nyalain', .1), .4), (gesek(.5), W(15, 'nunduk'), .22), (thud(100, .35, 1), W(15, 'ini', .08), .38)])
kunci([(bang(), W(16, 'jangan'), .26), (whoosh(.3), W(16, 'mukanya'), .26)]); P(squish(.45), W(16, 'crot'), .55, force=True)
kunci([(drip(700), W(17, 'nempel'), .32), (drip(560), W(17, 'layar', .2), .28), (alarm_bunyi(.4), W(17, 'kena'), .12)])
kunci([(ular(.6), W(18, 'nyemburin'), .34), (ting(), W(18, '2'), .2), (thud(120, .25, 1), W(18, 'muka'), .32)])
kunci([(thud(140, .2, 1), W(19, 'jangan', .05), .3), (tuang(1.4), W(19, 'bilas'), .22), (chime(1040, .5), W(19, 'banyak'), .22), (langkah(3), W(19, 'rumah'), .2)])
# --- babak 3
kunci([(gesek(.4), W(20, 'kolong'), .18), (pop(400), W(20, 'tiga', -.1), .22), (pop(520), W(20, 'langkah', .15), .22)])
kunci([(boing(260, .35), W(21, 'ancangancang'), .22), (thud(140, .2, 1), W(21, 'gelenggeleng', .1), .28), (siul(700, 250, .4), W(21, 'kepeleset'), .18), (bang(), W(21, 'jatuhnya', .1), .34)])
kunci([(ular(.5), W(22, 'nongol'), .26), (thud(120, .2, 1), W(22, 'satunya'), .24), (chime(1040, .5), W(22, 'dibelakangin', .25), .2)])
kunci([(thud(90, .2, 1), W(23, 'langkah'), .3), (ular(.4), W(23, 'noleh'), .26), (jantung(2, .7), W(23, 'berhenti'), .34)]); P(krek(), W(23, 'bunyi', -.2), .5, force=True)
kunci([(thud(95, .2, 1), W(24, 'langkah', .1), .28), (thud(100, .2, 1), W(24, 'langkah', .1, 1), .28), (bang(), W(24, 'ditutup', .25), .34)])
kunci([(chime(880, .5), W(25, 'aman'), .2), (thud(110, .3, 1), W(25, 'belum'), .34), (whoosh(.35), W(25, 'lihat', .1), .18), (knock(), W(25, 'tiga'), .32)])
kunci([(gesek(.6), W(26, 'masuk'), .22), (gesek(.6), W(26, 'keluar'), .22), (thud(60, .5, 1), W(26, 'ibu'), .36)])
kunci([(gesek(.5), W(27, 'gulung'), .24), (squish(.5), W(27, 'disumpalin'), .22), (chime(1040, .6), W(27, 'dikurung'), .24)])
# --- babak 4
kunci([(langkah(4, .22), W(28, 'balik'), .24), (boing(300, .35), W(28, 'sini'), .22), (thud(100, .35, 1), W(28, 'ini', .08), .38)])
kunci([(klik(), W(29, 'megang', .1), .34), (thud(70, .4, 1), W(29, 'ibu'), .32)])
kunci([(pluck(440), W(30, 'berapa', .3), .18), (pluck(560), W(30, 'semeter', .3), .18), (tick(), W(30, 'budi', .5), .3), (ular(.6), W(30, 'dua'), .32)])
kunci([(ular(.6), W(31, 'ngelawan'), .28), (thud(140, .2, 1), W(31, 'sapu', .1), .2), (klik(), W(31, 'telepon'), .34), (ting(), W(31, 'kulkas'), .18)])
kunci([(dering(), LS(32) - .35, .24), (pluck(480), W(32, 'pak'), .16), (thud(90, .3, 1), W(32, 'kobra'), .3)])
kunci([(tick(), W(33, 'kaget'), .3), (sirene(1.0), W(33, 'ciamis'), .14), (whoosh(.8), W(33, '130'), .22), (whoosh(.4), W(33, '156', -.12), .22), (bang(), W(33, '156', .28), .28)])
# --- babak 5
kunci([(ticks(1.6, .4), W(34, 'dua'), .28), (ticks(1.2, .4), W(34, 'nggak', .1), .28)])
kunci([(pop(460), W(35, 'nanya', .1), .2), (ticks(1.0, .08), W(35, 'tinggal'), .12)])
kunci([(thud(130, .2, 1), W(36, 'geleng'), .24), (gelembung_air(.8, 1, 9), W(36, 'masuk'), .24), (seruput(.5), W(36, 'sedot'), .22), (thud(140, .2, 1), W(36, 'keluar'), .28)])
kunci([(gesek(.3), W(37, 'kakimu'), .24), (thud(130, .25, 1), W(37, 'rusak', .1), .3), (pluck(420), W(37, 'disayat', .4), .16), (thud(120, .25, 1), W(37, 'dua', .15), .3)])
kunci([(pop(420), W(38, 'bener'), .2), (thud(60, .5, 1), W(38, 'diam'), .36)])
kunci([(squish(.4), W(39, 'ototmu'), .22), (gelembung_air(.7, 1, 9), W(39, 'kedorong'), .22), (langkah(7, .13), W(39, 'larilarian'), .22), (whoosh(.3), W(39, 'mompa'), .24), (whoosh(.3), W(39, 'seluruh'), .24)])
kunci([(knock(1, 420), W(40, 'papan'), .4), (langkah(5, .22), W(40, 'digotong'), .2), (thud(140, .2, 1), W(40, 'usah'), .26)])
# --- babak 6
P(sirene(1.6), W(41, 'tiga'), .2, force=True); kunci([(krek(), W(41, 'dibuka'), .32), (klik(), W(41, 'disenterin'), .34)])
kunci([(thud(75, .4, 1), W(42, 'kosong'), .4), (gesek(.5), W(43, 'belakang'), .26), (thud(80, .35, 1), W(43, 'kosong'), .34), (gesek(.4), W(43, 'gorden', -.1), .28), (thud(85, .35, 1), W(43, 'kosong', 0, 1), .34), (pop(420), W(43, 'masih'), .18)])
kunci([(whoosh(.3), W(44, 'nunjuk'), .22), (squish(.6), W(44, 'kotor'), .16), (trombone(.5), W(44, 'dicuci', -.1), .14)])
P(gesek(.7), W(45, 'gerak', -.1), .46, force=True); P(ular(.5), W(45, 'gerak', .55), .3)
kunci([(klik(), W(46, 'wadah'), .4), (whoosh(.4), W(46, 'semeter'), .2)])
kunci([(chime(880, .5), W(47, 'lega'), .2), (gesek(.6), W(47, 'bawah'), .24), (thud(70, .5, 1), W(47, 'kulit'), .36), (crunch(), W(47, 'kering'), .24)])
kunci([(thud(65, .5, 1), W(48, 'malam'), .28), (boing(280, .4), W(48, 'ngekos'), .24)])
# --- babak 7
kunci([(ting(), W(49, 'inget'), .24), (cit(), W(49, 'plafon'), .3), (langkah(6, .09, 1, 240), W(49, 'plafon', .5), .16)])
kunci([(cit(), W(50, 'tikusnya'), .26), (thud(130, .2, 1), W(50, 'pindah', .2), .26), (fit(squish(.4), thud(90, .3, .6)), W(50, 'dimakan'), .34)])
kunci([(whoosh(.3), W(51, 'nyari'), .2), (cit(), W(51, 'tikusnya'), .24), (crunch(), W(51, 'remahremah'), .24), (thud(75, .35, 1), W(51, 'kolong'), .28)])
kunci([(chime(1040, .5), W(52, 'sepi'), .2), (klik(), W(52, 'jebakan'), .34), (pluck(320), W(52, 'dulu'), .2), (klik(), W(52, 'senter'), .32), (thud(130, .25, 1), W(52, 'tangan'), .3)])
kunci([(gesek(.5), W(53, 'dibongkar'), .24), (scribble(.5), W(53, 'dikosongin'), .24), (gelembung_air(.8, 1, 9), W(53, 'dicuci'), .26), (knock(1, 300), W(53, 'karet'), .34)])
P(hujan(5.2), W(54, 'musim'), .3, force=True); kunci([(crack(.3), W(54, 'netas'), .34), (cit(.7), W(54, 'kecil'), .14), (ular(.5), W(54, 'bisanya'), .28)])
kunci([(pop(420), W(55, 'diam'), .26), (pop(470), W(55, 'mundur'), .26), (bang(), W(55, 'tutup', .25), .22), (pop(560), W(55, 'sumpal'), .26), (dering(), W(55, 'telepon', .1), .22)])
# --- penutup
kunci([(sparkle_sfx(), W(56, 'bersih'), .2), (ticks(.7, .35), W(56, 'jam'), .34), (thud(80, .4, 1), W(56, 'kebangun'), .32), (thud(55, .6, 1), W(56, 'berat'), .38)])
kunci([(crack(.25), W(57, 'patung'), .28), (jantung(2, .8), W(57, 'semenit', .4), .32), (jantung(2, .8), W(57, 'sejam', .4), .32)])
kunci([(klik(), W(58, 'nyalain', .12), .42)]); P(boing(220, .5), W(58, 'guling', .1), .32, force=True)
whooshes([B[i] for i in (3, 8, 14, 18, 20, 26, 28, 34, 39, 41, 46, 49, 52, 53, 54, 56)])
selesai([(0, B[8] - .2, 's'), (B[8], B[10] - .3, 'p'), (B[10], B[18], 's'), (B[18], B[20] - .5, 'p'), (B[20], B[28] - .5, 's'), (B[28], B[34] - .5, 'p'), (B[34], B[36], 's'), (B[36], B[41] - .5, 'p'), (B[41], B[45] - .5, 's'), (B[46], B[49] - .5, 'p'), (B[49], B[51], 's'), (B[51], B[56] - .7, 'p'), (B[56], B[58] - .5, 's'), (W(58, 'guling', .3), END + .5, 'p')])
