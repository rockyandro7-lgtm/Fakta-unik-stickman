# Mitos Rumahan: AC diset 16 derajat biar cepat dingin (setpoint = tujuan, bukan gas), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   2-12-2026 take 1 (66,4 dtk, ~929 kredit) membaca "A C"; 3-12-2026 take 2 prompt "ase" terbaca "A S E"; take 3 (dipakai) prompt "asé"/"asénya" (dipilih pemilik dari klip uji), 66,1 dtk mentah, ~932 kredit. Timing: Scribe eleven_scribe_v1 -> scribe_raw.json (~403 kredit; 131/131 kata cocok;
#   merge.json: enam belas/dua puluh lima/tiga puluh/dua puluh delapan -> 16/25/30/28, tit tit tit -> tit-tit-tit, remot -> remote).
# Sinkron: tools/sync/tighten.py --keep 0.26 (tanpa atempo) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
def WE(line, key, k=0):
    return [w['e'] for w in WD if w['line'] == line and n_(w['w']) == key][k]
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 12)]
END = WD[-1]['e'] + .6
T11G = W(11, 'garagara')

# ---- suara
def beep(f=2600, dur=.09, g=1.0):           # bip remote / meteran
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .004) * np.minimum(1, (dur - t) / .01) * .5 * g
def cicada(dur, g=1.0):                      # tonggeret siang terik
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 4200, 7000) * (.6 + .4 * np.sin(2 * np.pi * 38 * t) ** 2) * (.7 + .3 * np.sin(2 * np.pi * .7 * t))
    return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .25 * g
def acwind(dur, g=1.0, hard=0.0):            # hembusan AC + dengung motor kipas
    n = int(dur * SR); t = T(n); x = lp(bp(rng.standard_normal(n), 150, 2500), 1800) * .5 + np.sin(2 * np.pi * (98 + 30 * hard) * t) * .12 * (1 + hard)
    if hard > 0: x += np.sign(np.sin(2 * np.pi * 31 * t)) * .03 * hard * bp(rng.standard_normal(n), 300, 1200)
    return x * np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .25) * g
def compressor(dur, g=1.0, f0=60):           # kompresor unit luar menderu
    n = int(dur * SR); t = T(n); x = sum(np.sign(np.sin(2 * np.pi * f0 * k * t)) / k for k in (1, 2, 3)) * .15 + lp(rng.standard_normal(n), 400) * .4
    return lp(x, 900) * (1 + .15 * np.sin(2 * np.pi * 7 * t)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * g
def powerdown(dur=.9, g=1.0):                # AC melambat (kalem)
    n = int(dur * SR); t = T(n); f = 160 * np.exp(-t * 1.4); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 2.2) * .4 * g
def knock(g=1.0):
    x = thud(420, .12, .8)[:int(.12 * SR)].copy(); tk = tick(); x[:len(tk)] += tk * .5; return x * g
def chatter(dur, g=1.0):                      # gigi gemeletuk
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .05: place(out, tick() * (.5 + .4 * rng.random()), tt); tt += .05 + .03 * rng.random()
    return out * g
def slide(f0, f1, dur, g=1.0):               # nada turun (kolom termometer)
    n = int(dur * SR); t = T(n); f = f0 * (f1 / f0) ** (t / dur); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .05) * .25 * g
def scooter(dur, g=1.0):                     # motor matic melaju
    n = int(dur * SR); t = T(n); x = sum(np.sin(2 * np.pi * 85 * k * t) / k for k in (1, 2, 3, 4)) * .2 + lp(rng.standard_normal(n), 600) * .3
    return lp(x, 1500) * (1 + .1 * np.sin(2 * np.pi * 5 * t)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * g
def ticktock(dur, g=1.0):
    out = np.zeros(int(dur * SR)); k = 0; tt = 0.0
    while tt < dur - .1: place(out, tick() * (1 if k % 2 == 0 else .6), tt); tt += .5; k += 1
    return out * g

# transisi whip
for tt in [B[1], B[2], B[3], B[4], W(4, 'budi'), B[5], B[6], W(7, 'dan'), B[9], W(9, 'bedanya'), B[10], B[11], T11G]:
    place(sfx, whoosh(.36), tt - .22, .25)
place(sfx, whoosh(.6, up=False), B[7] - .3, .2)                      # dissolve: sejam kemudian
place(sfx, whoosh(.5), B[9] - .3, .3)                               # match ke papan

# ===== 0 hook: siang terik, remote dipencet, AC menyala, angka turun ke 16, angin
place(sfx, cicada(W(0, 'biar') + .6), 0, .8)
place(sfx, beep(2300, .12), W(0, 'nyalain') - .05, .7)
place(sfx, chime(1320, .4), W(0, 'ac') - .05, .25)
tt = W(0, 'mencet'); k = 0
while tt < W(0, '16') + .05: place(sfx, beep(2600 - 40 * k, .07), tt, .55); tt += .24; k += 1
place(sfx, sparkle_sfx(), W(0, '16'), .35)
place(sfx, acwind(B[1] - W(0, 'ac') + .2, 1.0, .2), W(0, 'ac'), .5)
place(sfx, whoosh(.8), W(0, 'biar') - .2, .35)
# 1 kamar Rani: bip dua kali, AC kedua menyala
place(sfx, acwind(B[3] - B[1], .9, .2), B[1], .4)
place(sfx, beep(2300, .12), W(1, 'pakai') - .05, .6); place(sfx, beep(2600, .1), W(1, 'pasang'), .6)
place(sfx, pop(900), W(1, 'sama') + .1, .35); place(sfx, chime(1568, .5), W(1, '25'), .3)
# 2 termometer ditempel, puff pindah kamar
place(sfx, knock(.9), W(2, 'termometer') + .1, .5); place(sfx, knock(.9), W(2, 'kamar') + .1, .5)
for tp in [W(2, 'dua') - .12, W(2, 'mau') - .08]: place(sfx, whoosh(.3), tp - .05, .35); place(sfx, pop(500), tp, .4)
place(sfx, boing(300, .35), W(2, 'duluan'), .25)
# 3-5 split: jam berdetak, kolom turun bersamaan
place(sfx, ticktock(W(4, 'budi') - B[3], .9), B[3], .45)
place(sfx, acwind(W(4, 'budi') - B[3], .9, .2), B[3], .35)
for ln, key in [(3, '30'), (4, '28')]:
    place(sfx, slide(900, 700, .6), W(ln, 'duaduanya'), .4); place(sfx, chime(1760, .5), W(ln, key), .3); place(sfx, chime(1760 * 1.003, .5), W(ln, key) + .02, .2)
# 4b tok tok
for k in range(6): place(sfx, knock(), W(4, 'ngetokngetok') + k * .285, .55)
place(sfx, boing(260, .4), W(4, 'dikira'), .3)
# 5 dua kamar 25, AC Rani kalem
place(sfx, ticktock(B[6] - B[5], .9), B[5], .4)
place(sfx, acwind(W(5, 'dan') - B[5] + .3, .9, .2), B[5], .35)
place(sfx, slide(900, 640, .8), W(5, 'kamar'), .4); place(sfx, chime(2093, .7), WE(5, '25'), .35)
place(sfx, powerdown(1.0), W(5, 'dan'), .6); place(sfx, sparkle_sfx(), W(5, 'kalem'), .3)
# 6 AC Budi ngebut terus
place(sfx, acwind(B[7] - B[6], 1.0, .3), B[6], .45)
place(sfx, riser(1.0) * .6, W(6, 'tapi') - .4, .3); place(sfx, acwind(B[7] - W(6, 'tapi'), 1.0, 1.0), W(6, 'tapi'), .55)
# 7a menggigil
place(sfx, acwind(W(7, 'dan') - B[7], 1.0, 1.0), B[7], .4)
place(sfx, chatter(W(7, 'dan') - W(7, 'menggigil') + .2), W(7, 'menggigil'), .5)
# 7b meteran bunyi tit-tit-tit, kompresor menderu
TI = W(7, 'tittittit')
for k, dt in enumerate([0, .36, .69]): place(sfx, beep(2900, .14), TI + dt, .75)
place(sfx, compressor(B[8] - W(7, 'dan') + .2), W(7, 'dan'), .45)
# 8 Rani: tujuan, bukan gas
place(sfx, acwind(B[9] - B[8], .8, .8), B[8], .3)
place(sfx, pop(1000), W(8, 'tujuan'), .45); place(sfx, sparkle_sfx(), W(8, 'tujuan') + .05, .3)
place(sfx, pop(500), W(8, 'bukan'), .45); place(sfx, boing(160, .5), W(8, 'gas'), .4)
# 9 papan: turun sama cepat, 25 berhenti, 16 nggak pernah sampai
place(sfx, slide(1000, 600, max(.4, WE(9, 'cepat') - W(9, 'suhunya'))), W(9, 'suhunya'), .45)
place(sfx, slide(1003, 602, max(.4, WE(9, 'cepat') - W(9, 'suhunya'))), W(9, 'suhunya'), .35)
place(sfx, chime(2093, .7), W(9, 'bedanya'), .35)
place(sfx, boing(230, .45), W(9, 'nggak'), .3)
place(sfx, compressor(B[10] - W(9, 'jadi') + .1), W(9, 'jadi'), .4)
# 10 ojek
place(sfx, scooter(B[11] - B[10] + .2), B[10] - .1, .5)
place(sfx, pop(800), W(10, 'ke', k=1) - .1, .4)
place(sfx, whoosh(.7), W(10, 'kebablasan') - .3, .4); place(sfx, boing(180, .6), W(10, 'kebablasan') + .1, .35)
# 11 remote disita Rani
place(sfx, sparkle_sfx(), W(11, 'dipegang'), .4); place(sfx, chime(1760, .5), W(11, 'rani'), .3)
# 12 loop: tonggeret + bip remote pra-gulir (waktu negatif) menyambung ke detik 0
place(sfx, cicada(END - T11G + .1), T11G, .8)

# musik: lucu-santai saat percobaan, tegang saat ngebut/menggigil, ringan saat jawaban
playful(.15, B[6] - .1, DMAJ, .65)
playful(B[6], B[8], DM, .7)
place(music, strings((50, 57, 62, 66), B[10] - B[8], .2), B[8])
playful(B[10], END, DMAJ, .65)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
