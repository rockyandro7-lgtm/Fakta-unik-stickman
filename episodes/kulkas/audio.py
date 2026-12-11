# Mitos Rumahan: kulkas diputar ke angka paling dingin biar sayur awet (di bawah nol air sayur jadi es, kantong sel robek, cair = lembek), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (11-12-2026, 79,3 dtk mentah, 573 kredit). Timing kata dari Scribe (creative_transcribe_audio, 154/154 kata) -> scribe_raw.json.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66.6 (atempo 1,077) -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 15)]
END = WD[-1]['e'] + .6

noise = lambda dur, f=900, dec=22: hp(rng.standard_normal(int(dur * SR)), f) * np.exp(-T(int(dur * SR)) * dec)
def krek(g=1.0):                                 # tombol diputar satu klik
    return (tick() * .7 + noise(.04, 2500, 80) * .4) * g
def brrr(dur=1.0, g=1.0):                        # menggigil: dengung bergetar
    n = int(dur * SR); t = T(n); f = 140 + 8 * np.sin(2 * np.pi * 22 * t)
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 22 * t))), 1500) * np.sin(np.pi * t / dur) * .35 * g
def knock(g=1.0):                                # tok pada sawi beku (keras, kayu)
    n = int(.09 * SR); t = T(n)
    return (np.sin(2 * np.pi * 880 * t) * np.exp(-t * 60) * .5 + noise(.09, 1500, 70) * .4) * g
def crack(dur=.25, g=1.0):                       # retak / krak
    out = np.zeros(int(dur * SR))
    for k in range(5): place(out, noise(.03, 2000, 120), k * dur / 6 + rng.uniform(0, .01), .7 - k * .1)
    return out * g
def drip(f=1400, g=1.0):                         # plip tetes air
    n = int(.12 * SR); t = T(n); ff = f + 900 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t * 35) * .35 * g
def squish(dur=.4, g=1.0):                       # lembek hancur
    n = int(dur * SR); t = T(n)
    return lp(rng.standard_normal(n), 700) * (.5 + .5 * np.sin(2 * np.pi * 14 * t)) * np.sin(np.pi * t / dur) * .6 * g
def hiss(dur=.9, g=1.0):                         # PSSHH kaleng jebol
    n = int(dur * SR); t = T(n)
    return hp(rng.standard_normal(n), 2500) * np.minimum(1, t / .01) * np.exp(-t * 3) * .55 * g
def hum(dur=2.5, g=1.0):                         # mesin kulkas menderu
    n = int(dur * SR); t = T(n); f = 55 + 3 * np.sin(2 * np.pi * .7 * t)
    x = sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 2, 3, 4)) * (.8 + .2 * np.sin(2 * np.pi * 9 * t))
    return lp(x, 900) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .35 * g
def ticks(dur, step=.07, g=1.0):                 # jam berputar cepat
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / step)): place(out, tick() * (1 - .4 * (k % 2)), k * step, .5)
    return out * g
def crunch(g=1.0):                               # KRES sawi renyah dipatahkan
    out = np.zeros(int(.22 * SR))
    for k in range(7): place(out, noise(.04, 3000, 90), k * .025, .8 - k * .08)
    return out * g
def bang(g=1.0):                                 # JEBOL
    a = thud(90, .35, 1) * .8; b = noise(.25, 600, 18) * .6; a[:len(b)] += b; return a * g
def slide(dur=.4, g=1.0):                        # laci sayur ditutup
    n = int(dur * SR); t = T(n)
    return bp(rng.standard_normal(n), 300, 1500) * np.sin(np.pi * t / dur) * .4 * g
def trombone():
    out = []
    for f, d in ((233, .22), (220, .22), (207, .22), (196, .55)):
        n = int(d * SR); t = T(n); vib = 1 + .02 * np.sin(2 * np.pi * 6 * t) * (t > .2)
        out.append(sum(np.sin(2 * np.pi * f * h * vib * t) / h for h in (1, 2, 3)) * env(n, .02, d * 3, 2) * .25)
    return np.concatenate(out)

for tt in B[1:] + [W(2, 'sawi'), W(5, 'dia'), W(12, 'kayak'), W(14, 'ternyata')]:
    place(sfx, whoosh(.36), tt - .22, .3)
# 0 hook: Budi muter tombol 4 -> 7 (klik), kulkas menggigil (diulang di loop)
def hook_sfx(t0):
    for k in range(4): place(sfx, krek(), t0 + (W(0, 'dingin') + .15) * (k + .5) / 4, .55)
    place(sfx, chime(1975, .5), t0 + W(0, 'paling'), .2); place(sfx, brrr(1.6), t0 + W(0, 'dingin', .1), .5)
hook_sfx(0)
place(sfx, sparkle_sfx(), W(0, 'awet'), .3)
# 1 Rani nyindir, gelembung es batu, Budi cuek
place(sfx, pop(700), W(1, 'mau'), .3); place(sfx, chime(1568, .4), W(1, 'es'), .3); place(sfx, clang(1200, .4) * .4, W(1, 'batu'), .25)
place(sfx, boing(200, .4), W(1, 'cuek'), .3); place(sfx, pop(520), W(1, 'awet'), .3)
# 2 besok pagi: beku semua, tok tok, telur retak
place(sfx, chime(1318, .5), B[2] + .05, .25); place(sfx, slide(.5), W(2, 'isinya', -.2), .4); place(sfx, brrr(1.2), W(2, 'beku'), .45)
for k in range(4): place(sfx, knock(), W(2, 'kaku') + k * .21, .55)
place(sfx, crack(.3), W(2, 'retak'), .6)
# 3 Budi bangga: awet!
for k in range(3): place(sfx, chime(1568 + k * 200, .35), W(3, 'tuh') + k * .15, .25)
place(sfx, sparkle_sfx(), W(3, 'awet'), .5)
# 4 Ibu: begitu cair, lembek, bening, berair, hancur
place(sfx, riser(1.0) * .5, W(4, 'begitu', -.3), .3)
place(sfx, squish(.4), W(4, 'lembek'), .5); place(sfx, drip(1500), W(4, 'bening'), .5)
for k in range(5): place(sfx, drip(1200 + 150 * (k % 3)), W(4, 'berair') + k * .16, .45)
place(sfx, squish(.6), W(4, 'hancur'), .6); place(sfx, thud(120, .2, .5), W(4, 'tangan'), .35)
# 5 Budi: murah sih, beli yang paling mahal
place(sfx, boing(160, .45), W(5, 'murah'), .35); place(sfx, pop(900), W(5, 'beli'), .3)
place(sfx, chime(2093, .5), W(5, 'mahal'), .3); place(sfx, sparkle_sfx(), W(5, 'mahal', .1), .4)
# 6 besoknya sama, lembek, kaleng jebol
place(sfx, squish(.5), W(6, 'lembek'), .5); place(sfx, trombone(), W(6, 'lembek', .3), .22)
place(sfx, crack(.2), W(6, 'malah'), .4); place(sfx, bang(), W(6, 'jebol'), .5); place(sfx, hiss(1.0), W(6, 'jebol', .05), .5)
# 7 mesin nyala terus
place(sfx, hum(B[8] - W(7, 'mesin') + .2), W(7, 'mesin'), .75); place(sfx, ticks(B[8] - W(7, 'nyala')), W(7, 'nyala'), .5)
place(sfx, pop(300), W(7, 'istirahat'), .3)
# 8 Rani muter balik ke tengah, laci sayur
for k in range(3): place(sfx, krek(), W(8, 'muter') + k * .3, .5)
place(sfx, chime(1318, .5), W(8, 'tengah'), .3); place(sfx, whoosh(.5, up=False), W(8, 'tengah', .1), .3)
place(sfx, slide(.5), W(8, 'laci'), .45); place(sfx, thud(150, .15, .5), W(8, 'sayur'), .3)
# 9 hari ketujuh: KRES
place(sfx, pop(600), B[9] + .05, .3); place(sfx, crunch(), W(9, 'renyah'), .7); place(sfx, sparkle_sfx(), W(9, 'renyah', .15), .35)
# 10 jadi begini: masuk daun, kantong air
place(sfx, riser(1.3) * .6, B[10] - .1, .35); place(sfx, drip(1100), W(10, 'air'), .5)
for k in range(6): place(sfx, pluck(midi(72 + (k % 3) * 4), .3), W(10, 'kantongkantong') + k * .1, .25)
# 11 di bawah nol: jadi es, mengembang tajam, robek
place(sfx, brrr(1.0), W(11, 'nol'), .35)
for k in range(8): place(sfx, chime(1800 + k * 110, .3), W(11, 'jadi') + k * .07, .18)
place(sfx, riser(1.0) * .6, W(11, 'mengembang', -.2), .35); place(sfx, crack(.2), W(11, 'tajam'), .45)
place(sfx, crack(.35), W(11, 'robek'), .75); place(sfx, thud(90, .3, .8), W(11, 'robek'), .45)
# 12 cair, bocor, lembek, busuk; kaleng jebol
for k in range(6): place(sfx, drip(1000 + 120 * (k % 4)), W(12, 'bocor') + k * .14, .45)
place(sfx, squish(.5), W(12, 'lembek'), .45); place(sfx, trombone(), W(12, 'busuk'), .2)
place(sfx, slide(.3), W(12, 'isinya'), .3); place(sfx, brrr(.7), W(12, 'beku'), .35); place(sfx, bang(), W(12, 'jebol'), .55); place(sfx, hiss(.7), W(12, 'jebol', .05), .35)
# 13 angka tengah: dingin, nggak beku
place(sfx, krek(), W(13, 'angka'), .5); place(sfx, chime(1568, .5), W(13, 'tengah'), .3)
place(sfx, sparkle_sfx(), W(13, 'nggak'), .4); place(sfx, chime(2093, .6), W(13, 'beku'), .3)
# 14 seminggu kemudian, beku lagi, loop ke hook
place(sfx, chime(1318, .5), B[14] + .05, .2); place(sfx, slide(.5), W(14, 'kulkasnya', -.2), .35); place(sfx, brrr(1.0), W(14, 'beku'), .45)
place(sfx, boing(150, .5), W(14, 'lagi'), .3)
music = np.zeros(N)
import audio_lib as AL
AL.music = music
playful(0, B[10], DM, .8)
sneak(B[10], B[13], .8)
playful(B[13], END, DM, .8)
music = lp(music, 6000)
finish(music, sfx, music_gain=.2, sfx_gain=.75)
