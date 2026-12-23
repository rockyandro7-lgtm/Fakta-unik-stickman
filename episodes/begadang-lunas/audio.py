# Mitos Rumahan: habis begadang dibayar tidur seharian, lunas? (jam badan patokannya cahaya pagi; bangun sore = jamnya ikut telat), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def weker(d=.7, g=1.0): return alarm_bunyi()[:int(d * SR)] * g
def terompet(g=1.0):                                                                                                # terompet kertas: nada sengau naik turun
    n = int(.42 * SR); t = np.arange(n) / SR; f = 330 + 60 * np.sin(2 * np.pi * 7 * t); x = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.hanning(n) ** .4
    return x * .3 * g
def dengkur(g=1.0): n = int(.7 * SR); t = np.arange(n) / SR; return noise(.7, 210, 2.2)[:n] * np.hanning(n) * (.6 + .4 * np.sin(2 * np.pi * 24 * t)) * g

# 0 hook: nabrak pintu, pusing, weker 10 jam
P(seri((knock(1.0, 150), 0, .9), (thud(75, .3, 1), .01, .9)), W(0, 'nabrak', .06), .62, force=True); P(boing(150, .4), W(0, 'pintu', .12), .28); P(ticks(.7, .09), W(0, 'tidur'), .3); P(ting(), W(0, '10', .25), .28)
# 1 pesta, ambruk
P(terompet(), W(1, 'begadang', -.1), .34); P(pop(700), W(1, 'tahun'), .26); P(thud(70, .32, 1), W(1, 'merem'), .5, force=True); P(dengkur(), W(1, 'subuh', .05), .3)
# 2 tenang, lunas
P(pop(330), W(2, 'tenang'), .24); P(seri((thud(95, .2, 1), 0, .9), (klik(.8), .01, .5)), W(2, 'lunas'), .5, force=True)
# 3 jam 10, senter
P(ticks(.8, .12), W(3, 'jam', -.1), .26); P(klik(1.0), W(3, 'melek'), .4); P(chime(), W(3, 'senter'), .22)
# 4 jam 12, jam 2, cicak
P(ting(), W(4, '12'), .28); P(ting(), W(4, '2'), .28); P(cit(), W(4, 'ngitung', .05), .24); P(cit(), W(4, 'plafon'), .24)
# 5 tidur, alarm
P(dengkur(), W(5, 'tidur', -.05), .3); P(weker(.75), W(5, 'alarmnya'), .36, force=True); P(boing(260, .35), W(5, 'bunyi', .05), .28)
# 6 sabun muka, kecap
P(gesek(.6), W(6, 'sikat', .05), .3); P(squish(), W(6, 'sabun', .05), .3); P(tuang(.6), W(6, 'dikasih', .1), .34); P(boing(110, .35), W(6, 'kecap'), .28)
# 7 rani begadang, pulas
P(terompet(), W(7, 'rani', .1), .3); P(ticks(.7, .12), W(7, 'jam', -.1), .24); P(dengkur(), W(7, 'pulas', -.05), .3)
# 8 dua weker, bangun jam 8, tidur sebentar
P(ticks(1.0, .1), W(8, 'bedanya', .1), .26); P(weker(.45), W(8, 'jam', -.1), .3, force=True); P(sparkle_sfx(), W(8, 'siangnya', -.2), .2); P(dengkur(), W(8, 'sebentar', -.05), .28)
# 9 jam badan, cahaya pagi
P(pop(420), W(9, 'begini'), .24); P(ting(), W(9, 'jam'), .28); P(riser(.8), W(9, 'cahaya', -.6), .2); P(chime(), W(9, 'pagi'), .3)
# 10 bangun sore, ikut telat, dikira sore
P(whoosh(.4), W(10, 'bangunnya'), .2, force=True); P(siul(700, 260, .7), W(10, 'ikut', -.1), .24); P(ting(), W(10, '10'), .26); P(pop(520), W(10, 'dikira', .1), .26)
# 11 pesawat, ternyata di kasur
P(noise(1.1, 420, 1.2) * np.hanning(int(1.1 * SR))[:len(noise(1.1, 420, 1.2))] * .6, W(11, 'terbang', -.1), .34); P(boing(120, .4), W(11, 'nggak'), .28)
# 12 benar salah, matahari, tidur sebentar
P(ting(), W(12, 'bangunnya', .1), .26); P(knock(.6, 230), W(12, 'kesorean', -.2), .32); P(tweet(), W(12, 'matahari', .1), .22); P(dengkur(), W(12, 'sebentar', -.05), .28)
# 13 tiga hari, normal, bola jam 2 pagi
P(ticks(1.0, .08), W(13, 'hari'), .26); P(chime(), W(13, 'normal'), .28); P(siul(1800, 1900, .4), W(13, 'bola', -.1), .22); P(ting(), W(13, '2'), .26)
whooshes([B[1], B[7], B[11]])
selesai([(0, B[9], 'p'), (B[9], B[11], 's'), (B[11], END, 'p')])
