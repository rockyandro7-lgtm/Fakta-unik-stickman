# Mitos Rumahan: cicak jalan terbalik di langit-langit, kok nggak jatuh (bukan lem, bukan sedot: bulu halus bercabang, lepas digulung), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (11-12-2026, 73,1 dtk mentah, 541 kredit). Timing dari alignment hasil generate -> scribe_raw.json (147/147 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 (tanpa atempo, 65,3 dtk) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 12)]
END = WD[-1]['e'] + .6

noise = lambda dur, f=900, dec=22: hp(rng.standard_normal(int(dur * SR)), f) * np.exp(-T(int(dur * SR)) * dec)
def taps(dur, step=.12, g=1.0):                 # langkah cicak: tap tap tap
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / step)): place(out, (noise(.04, 3000, 90) * .5 + tick() * .4) * (1 - .4 * (k % 2)), k * step)
    return out * g
def squeak(g=1.0):                              # gantungan sedot lepas
    n = int(.35 * SR); t = T(n); f = 1500 - 900 * t / .35
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .35) * .3 * g
def laugh(dur=1.0, g=1.0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .17)):
        n = int(.12 * SR); t = T(n); f = 320 - 12 * k
        place(out, (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * env(n, .01, .08, 3) * .4, k * .17)
    return out * g
def tape(dur=.6, g=1.0):                        # selotip dikelupas: sreeet
    n = int(dur * SR); t = T(n)
    return bp(rng.standard_normal(n), 1500, 6000) * (.6 + .4 * np.sin(2 * np.pi * 45 * t)) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .1) * .5 * g
def strain(dur=.8, g=1.0):                      # tarik keras: nngh (dengung rendah bergetar)
    n = int(dur * SR); t = T(n); f = 120 + 10 * np.sin(2 * np.pi * 9 * t)
    return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3, 900) * np.sin(np.pi * t / dur) * .5 * g
def trombone():
    out = []
    for f, d in ((233, .22), (220, .22), (207, .22), (196, .55)):
        n = int(d * SR); t = T(n); vib = 1 + .02 * np.sin(2 * np.pi * 6 * t) * (t > .2)
        out.append(sum(np.sin(2 * np.pi * f * h * vib * t) / h for h in (1, 2, 3)) * env(n, .02, d * 3, 2) * .25)
    return np.concatenate(out)

for tt in B[1:] + [W(11, 'sementara')]:
    place(sfx, whoosh(.36), tt - .22, .3)
# 0 hook: cicak lari terbalik (diulang di loop)
place(sfx, taps(2.4), 0, .5); place(sfx, boing(180, .4), W(0, 'nggak'), .3); place(sfx, chime(1318, .4), W(0, 'jatuh', .2), .25)
# 1 Budi: lem
place(sfx, pop(520), W(1, 'yakin'), .35); place(sfx, pop(900), W(1, 'kakinya'), .3); place(sfx, boing(140, .5), W(1, 'lemnya'), .4)
# 2 Rani: nyedot
place(sfx, thud(200, .15, .6), W(2, 'ngaco'), .4); place(sfx, pop(700), W(2, 'nyedot'), .35); place(sfx, squeak(.6), W(2, 'nyedot', .2), .3)
place(sfx, pop(1000), W(2, 'gantungan'), .3)
# 3 kaca pembesar, bersih
place(sfx, scribble(.18), W(3, 'ngintip'), .3); place(sfx, riser(.9) * .6, W(3, 'pembesar', -.5), .25)
place(sfx, sparkle_sfx(), W(3, 'bersih'), .55); place(sfx, boing(160, .4), W(3, 'lem'), .35)
# 4 gantungan jatuh 2x
place(sfx, pop(400), W(4, 'tembok'), .4); place(sfx, squeak(), W(4, 'jatuh', -.15), .5); place(sfx, clang(700, .4) * .5, W(4, 'jatuh', .3), .35)
place(sfx, strain(1.0), W(4, 'ditekan'), .45); place(sfx, squeak(), W(4, 'jatuh', -.15, 1), .5); place(sfx, clang(640, .4) * .5, W(4, 'jatuh', .3, 1), .35)
place(sfx, trombone(), W(4, 'lagi', .1), .3)
# 5 cicak jalan santai lewat gantungan
place(sfx, taps(3.4, .2, .8), W(5, 'jalan'), .45); place(sfx, chime(988, .5), W(5, 'atas'), .25)
# 6 Ibu ketawa
place(sfx, laugh(1.2), W(6, 'ketawa'), .55); place(sfx, thud(110, .3, .7), W(6, 'salah'), .45); place(sfx, sparkle_sfx(), W(6, 'bulu'), .45)
# 7 telapak -> mikro bulu -> bercabang
place(sfx, riser(1.2) * .6, B[7] - .1, .3); place(sfx, sparkle_sfx(), W(7, 'telapak'), .35)
place(sfx, whoosh(.3), W(7, 'rambut', -.15), .4); place(sfx, thud(70, .4, .8), W(7, 'rambut'), .35)
for k in range(4): place(sfx, pluck(midi(76 + k * 3), .4), W(7, 'bercabang') + k * .12, .3)
# 8 nempel dikit, jutaan, kuat
place(sfx, chime(1760, .3), W(8, 'nempel'), .25)
for k in range(14): place(sfx, chime(1500 + k * 90, .25), W(8, 'jumlahnya') + k * .07, .12)
place(sfx, riser(1.0) * .5, W(8, 'digabung', -.3), .3); place(sfx, thud(90, .4, .9), W(8, 'jauh'), .5); place(sfx, chime(1318, .6), W(8, 'badannya'), .3)
# 9 lari: tarik lurus gagal, digulung lepas
place(sfx, taps(1.3, .09), B[9], .5); place(sfx, strain(.8), W(9, 'ditarik'), .4); place(sfx, boing(150, .4), W(9, 'lurus'), .35)
place(sfx, tape(.5), W(9, 'digulung'), .5); place(sfx, chime(1046, .4), W(9, 'ujung'), .3)
# 10 selotip
place(sfx, strain(1.0), W(10, 'ditarik'), .45); place(sfx, thud(150, .2, .6), W(10, 'susah'), .35)
place(sfx, tape(.8), W(10, 'dikelupas', .1), .6); place(sfx, chime(1318, .4), W(10, 'gampang'), .3)
# 11 Budi manjat pakai sendal berlem, jatuh 3x, loop
place(sfx, pop(380), W(11, 'lem', -.1), .4)
for k in ('tiga', 'kali', 'jatuh'): place(sfx, thud(80, .35, 1), W(11, k, .05), .6); place(sfx, noise(.15, 400, 30), W(11, k, .05), .3)
place(sfx, trombone(), W(11, 'jatuh', .3), .3)
place(sfx, taps(1.5), END - 1.5, .45)
music = np.zeros(N)
import audio_lib as AL
AL.music = music
playful(0, B[7], DM, .8)
sneak(B[7], B[10], .8)
playful(B[10], END, DM, .8)
music = lp(music, 6000)
finish(music, sfx, music_gain=.2, sfx_gain=.75)
