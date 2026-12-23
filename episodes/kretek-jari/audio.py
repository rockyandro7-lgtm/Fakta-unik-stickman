# Mitos Rumahan: jari dikretekin terus, nanti rematik? (krek = rongga gas di cairan sendi, bukan tulang patah), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6 + aturan SFX 21-12-2026 (pelan, jarang, satu momen = satu bunyi).
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = audio/prompt.txt
#   (paket Starter berlisensi komersial, 23-12-2026). Timing kata dari alignment hasil generate (134/134 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py -> mulut.py.
from sfx_lib import *

def put(out, x, at, g=1.0):
    i = int(at * SR); j = min(len(out), i + len(x))
    if 0 <= i < len(out): out[i:j] += x[:j - i] * g
def seri(*xs):
    out = np.zeros(max(int(at * SR) + len(x) for x, at, g in xs) + 1)
    for x, at, g in xs: put(out, x, at, g)
    return out
def krek(f=900, g=1.0):                          # bunyi sendi: dua letupan pendek kering
    def c(ff, d):
        n = int(d * SR); t = T(n); return (bp(noise(d)[:n], ff * .7, ff * 3.2) * .8 + np.sin(2 * np.pi * ff * t) * .5) * np.exp(-t / .009)
    return seri((c(f, .06), 0, 1.0), (c(f * 1.35, .05), .022, .7), (c(f * .8, .06), .043, .45)) * g
def rentet(n, step, f0=820, df=45): return seri(*[(krek(f0 + df * (i % 5)), i * step, 1.0 - .03 * i) for i in range(n)])

te = W(0, 'teriak')
# 0 hook: 10 kali krek (satu rentetan), Ibu teriak
P(rentet(10, .215), .0, .5, force=True); P(fit(boing(260, .3), bang() * .18), te - .02, .34, force=True)
# 1 berhenti, rematik
P(pop(300), W(1, 'berhenti'), .34); P(boing(190, .35), W(1, 'rematik'), .28)
# 2 penasaran, cuma kiri, kanan dibiarin
P(pop(520), W(2, 'penasaran'), .26); P(rentet(2, .28), W(2, 'dikretekin'), .42); P(rentet(3, .4, 860), W(2, 'cuma', .16), .4); P(ting(), W(2, 'kanannya'), .26)
# 3 dua kali, setahun, 10, 50
P(rentet(2, .35), W(3, '2'), .42); P(ticks(5, .13), W(3, 'setahun', .05), .3); P(fit(krek(860), chime(660, .5) * .4), W(3, '10', .05), .38); P(fit(krek(800), chime(520, .6) * .4), W(3, '50', .05), .38)
# 4 putih, bungkuk, juri
P(sparkle_sfx(), W(4, 'putih'), .22); P(seri(*[(knock(1, 300), i * .42, 1) for i in range(3)]), W(4, 'jalannya', .1), .34); P(ting(), W(4, 'jurinya', -.05), .28)
# 5 kanan nggak, kiri eh nggak juga
P(gesek(.35), W(5, 'kanan'), .22); P(chime(784, .5), W(5, 'rematik'), .3); P(ticks(4, .16), W(5, 'kiri', .05), .28); P(fit(chime(784, .5), chime(1175, .6) * .8), W(5, 'rematik', .02, 1), .32)
# 6 ngarang, beneran, 50 tahun
P(boing(170, .35), W(6, 'ngarang'), .28); P(rentet(3, .26, 880), W(6, 'orang'), .34); P(pop(560), W(6, 'beneran', -.05), .24); P(fit(chime(880, .5), chime(1319, .7) * .7), W(6, '50'), .3)
# 7 krek dari mana, bukan patah
P(krek(900), W(7, 'kreknya', .02), .5); P(pop(480), W(7, 'mana', -.05), .26); P(knock(1, 240), W(7, 'patah', .12), .36)
# 8 sela, cairan, ditarik, melebar, rongga, krek
P(pop(520), W(8, 'sela', -.05), .24); P(gelembung_air(), W(8, 'cairan'), .28); P(gesek(.45), W(8, 'ditarik'), .26); P(siul(260, 620, .5), W(8, 'melebar', .1), .24); P(fit(pop(380), gelembung_air() * .4), W(8, 'muncul'), .4); P(krek(860, 1.1), W(8, 'krek', -.02), .55)
# 9 termos: plop
P(cit(), W(9, 'nyabut', .1), .22); P(fit(pop(260), pop(420) * .7), W(9, 'plop'), .6); P(chime(880, .5), W(9, 'rusak'), .28)
# 10 krek sekali, lalu sepi, tunggu 20 menit
P(krek(900), W(10, 'bunyi', .05), .48); P(gesek(.18), W(10, 'nggak'), .2); P(gesek(.18), W(10, 'bunyi', 0, 1), .2); P(ticks(8, .15), W(10, 'tunggu', .05), .3)
# 11 jangan dipaksa, bengkak, berhenti
P(boing(210, .3), W(11, 'dipaksa'), .26); P(heartbeat(), W(11, 'bengkak', -.05), .32); P(pop(300), W(11, 'berhenti'), .32)
# 12 loop
P(ting(), W(12, '20'), .24); P(whoosh(.2), END - .3, .24)
whooshes([B[2], B[4], B[6] - .02, B[8], B[9], B[11], B[12]])
selesai([(0, B[2], 'p'), (B[2], B[4], 'p'), (B[4], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[11], 'p'), (B[11], END, 'p')])
