# Mitos Rumahan: kumis dicukur biar cepat tebal (silet cuma memotong ujung; akar tidak tersentuh; ujung tumpul terasa kasar dan tampak hitam), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung (8-12-2026, ~829 kredit).
# Timing: alignment kata hasil generate (tanpa Scribe) -> scribe_raw.json. Sinkron: tools/sync/tighten.py --keep .26 -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 12)]
END = WD[-1]['e'] + .6

def shave(dur=.8, g=1.0):                       # silet menyapu busa: desis kasar berirama
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 2500, 9000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 9 * t)))
    return x * np.sin(np.pi * t / dur) * .55 * g
def rasp(dur=.6, g=1.0):                        # jari meraba pangkal kumis (kresek)
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .02:
        m = int(.006 * SR); x = hp(rng.standard_normal(m), 3000) * np.exp(-T(m) * 700); i = int(tt * SR); out[i:i + m] += x[:len(out) - i]; tt += .006 + .012 * rng.random()
    return out * g
def foam(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.exp(-t * 6) * .35 * g
def snip(g=1.0):
    n = int(.12 * SR); t = T(n); return (hp(rng.standard_normal(n), 4000) * np.exp(-t * 60) + np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 80) * .4) * g
def cam_click(g=1.0):
    n = int(.15 * SR); t = T(n); return (hp(rng.standard_normal(n), 2000) * np.exp(-t * 90) * .8 + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60) * .3) * g

WHIP = [B[1] - 9, B[3], W(3, 'dan'), B[4], B[5], W(6, 'persis'), B[7], B[8], W(10, 'foto')]
for tt in WHIP:
    if tt > 0: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[1], B[11] + 0, W(11, 'soalnya')]: place(sfx, whoosh(.6, up=False), tt - .3, .18)
for tt in [W(8, 'silet'), B[9]]: place(sfx, riser(.6) * .5, tt - .4, .3)
# 0 hook: dua sapuan silet di busa
place(sfx, shave(1.0), .02, .55); place(sfx, shave(1.0), 1.5, .55)
place(sfx, pluck(330, .4), W(0, 'diamdiam'), .2)
place(sfx, sparkle_sfx(), W(0, 'cepat'), .3)
# 1 hari ketiga: raba kasar, Tuh kan
place(sfx, pop(800), B[1] + .05, .25)
place(sfx, rasp(1.0), W(1, 'dirabain'), .5); place(sfx, rasp(.5, 1.2), W(1, 'kasar'), .6)
place(sfx, boing(440, .4), W(1, 'tuh'), .3)
# 2 cermin: kilau
place(sfx, sparkle_sfx(), W(2, 'hitam'), .35)
# 3 silet Bapak, Bapak heran
place(sfx, pop(600), W(3, 'pakai'), .25); place(sfx, chime(1320, .4) * .5, W(3, 'bapak'), .3)
place(sfx, pluck(196, .6), W(3, 'heran'), .3); place(sfx, boing(150, .5), W(3, 'tumpul'), .3)
# 4 pagi dan malam: sapuan cepat
for k in range(4): place(sfx, shave(.45, .8), W(4, 'semangat') + k * .45, .45)
place(sfx, chime(1568, .5) * .5, W(4, 'pagi'), .3); place(sfx, chime(784, .7) * .5, W(4, 'malam'), .3)
# 5 disembunyikan
place(sfx, foam(.3), W(5, 'disembunyiin'), .4); place(sfx, boing(180, .5), W(5, 'bapak'), .3)
# 6 seminggu: kalender, tumbuh, tipis
for k in range(6): place(sfx, tick(), B[6] + .1 + k * .17, .35)
place(sfx, riser(1.0) * .4, W(6, 'tumbuh') - .3, .3); place(sfx, pluck(262, .5), W(6, 'tipis'), .3)
place(sfx, cam_click(), W(6, 'persis'), .5); place(sfx, cam_click(), W(6, 'sebulan'), .5)
# 7 Lho
place(sfx, boing(220, .6), W(7, 'lho'), .35)
# 8 Rani, penampang: silet memotong ujung, akar aman
place(sfx, pluck(660, .4), B[8] + .05, .2)
place(sfx, shave(.8, 1.2), W(8, 'cuma') - .1, .5)
for k in range(3): place(sfx, snip(), W(8, 'motong') + k * .18, .4)
place(sfx, chime(1046, .5) * .5, W(8, 'akarnya'), .3); place(sfx, sparkle_sfx(), W(8, 'kesentuh'), .35)
# 9 helai: runcing, dipotong tumpul, kasar
place(sfx, chime(2093, .4) * .4, W(9, 'runcing'), .3); place(sfx, snip(1.4), W(9, 'jadi') + .05, .6); place(sfx, thud(140, .2, .5), W(9, 'tumpul'), .3)
place(sfx, rasp(.5, 1.2), W(9, 'kasar'), .6); place(sfx, pop(400), W(9, 'hitam'), .25)
# 10 Bapak, foto lama
place(sfx, pluck(392, .4), B[10], .2); place(sfx, cam_click(), W(10, 'foto'), .5); place(sfx, sparkle_sfx(), W(10, 'tipis'), .3)
# 11 beli silet sendiri; loop: tangan mengambil silet
place(sfx, pop(700), W(11, 'beli'), .3); place(sfx, chime(1568, .4) * .5, W(11, 'sendiri'), .3)
place(sfx, foam(.4), END - .9, .3)

playful(.15, B[5] - .1, DM, .55)
sneak(B[5], B[8], .55)
playful(B[8], END, DMAJ, .5)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
