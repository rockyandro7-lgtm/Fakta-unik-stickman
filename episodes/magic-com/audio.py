# Mitos Rumahan: magic com dicolok seharian biar nasi tetap anget (mode anget tetap memanaskan nasi seharian: air nguap, nasi kuning-keras, listrik ngangetin ngalahin listrik masak), tanpa CTA. Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung (10-12-2026).
# Timing: Scribe (alignment generate tidak kembali; 'magicom' dipecah jadi 'Magic' + 'com') -> scribe_raw.json. Sinkron: tighten.py --keep .22 --target 66.6 -> mapwords.py -> snaponset.py -> align_scribe.py.
from audio_lib import *
import json
WD = json.load(open('audio/words_new.json'))
n_ = lambda x: ''.join(ch for ch in x.lower() if ch.isalnum())
def W(line, key, d=0.0, k=0):
    return [w['s'] for w in WD if w['line'] == line and n_(w['w']) == key][k] + d
LS = lambda i: next(w['s'] for w in WD if w['line'] == i)
B = [0] + [LS(i) for i in range(1, 14)]
END = WD[-1]['e'] + .6

# ---- suara
def hum(dur=1.0, g=1.0, f=100):                 # dengung pemanas magic com
    n = int(dur * SR); t = T(n); x = np.sin(2 * np.pi * f * t) * .5 + np.sin(2 * np.pi * 2 * f * t) * .25 + bp(rng.standard_normal(n), 200, 900) * .1
    return x * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * .4 * g
def steam(dur=1.0, g=1.0):                      # desis uap
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 2500, 7000) * .18 * np.minimum(1, t / .15) * np.minimum(1, (dur - t) / .3) * g
def click(g=1.0):
    n = int(.05 * SR); t = T(n); return (hp(rng.standard_normal(n), 2000) * np.exp(-t * 300) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 200) * .5) * g
def knock(g=1.0):                                # centong menghantam nasi keras: KLETAK
    n = int(.25 * SR); t = T(n); return (np.sin(2 * np.pi * 900 * t) * np.exp(-t * 40) * .6 + np.sin(2 * np.pi * 1450 * t) * np.exp(-t * 60) * .4 + hp(rng.standard_normal(n), 1500) * np.exp(-t * 90) * .6) * g
def digit(g=1.0):                                # bip angka meteran
    n = int(.06 * SR); t = T(n); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 60) * .35 * g
def laugh(dur=1.0, g=1.0):                       # HAHAHA (ketukan bernada)
    out = np.zeros(int(dur * SR))
    for k in range(int(dur / .16)):
        n = int(.12 * SR); t = T(n); f = 260 - 10 * k; x = bp(np.sign(np.sin(2 * np.pi * f * t)) * .4 + rng.standard_normal(n) * .2, 300, 2500) * np.sin(np.pi * t / .12)
        place(out, x, k * .16, .6)
    return out * g
def fridge_door(g=1.0):
    n = int(.4 * SR); t = T(n); return lp(rng.standard_normal(n), 600) * np.exp(-t * 12) * .6 * g + np.sin(2 * np.pi * 120 * t) * np.exp(-t * 20) * .3 * g
def clocktick(dur=2.0, rate=8, g=1.0):           # jam berputar cepat
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * rate)): place(out, tick(), k / rate, .5)
    return out * g

# ---- transisi
WHIP = [W(0, 'malamnya'), W(0, 'kuning'), B[1], B[2], W(2, 'malamnya'), B[4], W(4, 'nasinya'), W(4, 'malamnya'), B[5], B[6], B[7], B[9], B[10], B[12]]
for tt in WHIP: place(sfx, whoosh(.36), tt - .22, .25)
for tt in [B[3], B[8], B[13], W(13, 'soalnya')]: place(sfx, whoosh(.6, up=False), tt - .3, .18)
for tt in [W(10, 'nasinya'), B[11]]: place(sfx, riser(.7) * .6, tt - .5, .3); place(sfx, sparkle_sfx(), tt, .2)

# ===== 0 hook: tombol ditekan, masak, time-lapse sampai malam
place(sfx, click(), 0, .6); place(sfx, steam(1.4), .3, .4); place(sfx, hum(3.3), .2, .25)
place(sfx, pop(900), W(0, 'nyala'), .2)
place(sfx, clocktick(2.2, 9), 1.0, .4); place(sfx, chime(1046, .5) * .5, 1.6, .25)
place(sfx, sparkle_sfx(), W(0, 'anget'), .25)
# 0b malamnya: tutup dibuka, kuning, keras, KLETAK
place(sfx, clang(900, .4) * .4, W(0, 'malamnya') + .1, .25)
place(sfx, boing(200, .5), W(0, 'kuning'), .3); place(sfx, thud(140, .2, .6), W(0, 'keras'), .35)
place(sfx, knock(), W(0, 'kletak'), .9); place(sfx, boing(520, .3), W(0, 'kletak') + .1, .2)
# 1 nyalahin beras
place(sfx, thud(90, .25, .5), W(1, 'ini'), .35); place(sfx, pop(400), W(1, 'beras'), .25); place(sfx, pop(300), W(1, 'murah'), .3)
# 2 beras premium -> kuning lagi
place(sfx, sparkle_sfx(), W(2, 'paling'), .4); place(sfx, chime(1568, .6) * .5, W(2, 'mahal'), .3)
place(sfx, clang(900, .4) * .4, W(2, 'malamnya'), .25); place(sfx, boing(150, .7), W(2, 'kuning'), .35)
# 3 nasi Ibu putih pulen
place(sfx, steam(1.6, .8), W(3, 'ibu'), .3); place(sfx, pop(500), W(3, 'beras'), .25)
place(sfx, sparkle_sfx(), W(3, 'putih'), .35); place(sfx, boing(300, .4), W(3, 'pulen'), .25)
# 4 Ibu: TING matang, CABUT, kulkas, kukus
place(sfx, chime(1760, .6) * .7, W(4, 'matang'), .35)
place(sfx, click(1.2), W(4, 'dicabut'), .7); place(sfx, pop(600), W(4, 'dicabut') + .05, .3)
place(sfx, fridge_door(), W(4, 'nasinya'), .5); place(sfx, thud(110, .2, .4), W(4, 'kulkas'), .3); place(sfx, fridge_door(.7), W(4, 'malamnya') - .3, .4)
place(sfx, steam(1.3), W(4, 'dikukus') - .1, .6); place(sfx, clang(1200, .3) * .3, W(4, 'dikukus'), .3)
# 5 Budi ketawa
place(sfx, laugh(.9), W(5, 'ketawa'), .45); place(sfx, boing(330, .4), W(5, 'dicabut'), .3)
place(sfx, pop(700), W(5, 'listriknya'), .25); place(sfx, pluck(880, .4), W(5, 'kecil'), .3)
# 6 Rani pasang alat ukur
place(sfx, thud(150, .2, .4), W(6, 'magic'), .35); place(sfx, click(), W(6, 'budi'), .7); place(sfx, digit(), W(6, 'budi') + .15, .4)
# 7 pas masak: angka naik cepat, berhenti
place(sfx, hum(3.2, 1.0, 110), W(7, 'masak'), .35); place(sfx, steam(3.0, .7), W(7, 'masak'), .3)
for k in range(11): place(sfx, digit(), W(7, 'naik') + k * .17, .35)
place(sfx, clocktick(1.0, 6), W(7, 'setengah'), .3)
place(sfx, thud(80, .3, .6), W(7, 'berhenti'), .4); place(sfx, chime(880, .5) * .4, W(7, 'berhenti'), .2)
# 8 mode anget: naik pelan, tidak berhenti
place(sfx, hum(3.6, .7, 95), B[8], .25)
for k in range(9): place(sfx, digit(.8), W(8, 'naiknya') + k * .4, .3)
place(sfx, clocktick(2.6, 10), W(8, 'naiknya'), .35); place(sfx, boing(200, .5), W(8, 'nggak'), .25)
# 9 malamnya ngalahin
for k in range(8): place(sfx, digit(), B[9] + .2 + k * .28, .3)
place(sfx, riser(1.6) * .6, W(9, 'ngangetin') - .6, .35)
place(sfx, thud(70, .4, .8), W(9, 'ngalahin'), .5); place(sfx, sparkle_sfx(), W(9, 'ngalahin') + .1, .3); place(sfx, boing(180, .6), W(9, 'ngalahin') + .3, .3)
# 10 bukan istirahat + potongan magic com
place(sfx, pluck(660, .4), B[10], .25); place(sfx, thud(110, .25, .6), W(10, 'bukan'), .45); place(sfx, boing(400, .35), W(10, 'bukan') + .05, .25)
place(sfx, hum(3.4, 1.0, 120), W(10, 'nasinya'), .35); place(sfx, clocktick(1.0, 8), W(10, 'seharian') - .2, .3); place(sfx, chime(1320, .5) * .5, W(10, 'seharian'), .25)
# 11 dunia mikro: air nguap, kering, berubah warna
for k in range(10): place(sfx, pop(900 + 70 * k), W(11, 'nguap') + k * .2, .2)
place(sfx, scribble(.25), W(11, 'kering'), .35); place(sfx, boing(170, .7), W(11, 'kering') + .1, .25)
place(sfx, riser(.9) * .5, W(11, 'berubah') - .3, .3); place(sfx, sparkle_sfx(), W(11, 'warna'), .3)
# 12 sayur diangetin
place(sfx, steam(4.0, .7), B[12], .3); place(sfx, clocktick(1.8, 8), W(12, 'pagi') - .2, .3)
place(sfx, chime(1568, .5) * .5, W(12, 'basi'), .3); place(sfx, boing(160, .6), W(12, 'beda'), .35); place(sfx, scribble(.2), W(12, 'rasa'), .3)
# 13 nyabut tiap pagi
place(sfx, click(1.2), W(13, 'nyabut'), .7); place(sfx, pop(600), W(13, 'nyabut') + .05, .3); place(sfx, sparkle_sfx(), W(13, 'pagi'), .3)
# loop: menguap subuh, tangan ke tombol (bertemu KLIK di awal video)
place(sfx, pop(350), END - 1.2, .2)

# musik: playful minor saat masalah, sneak saat uji alat ukur, mayor saat penjelasan
playful(.15, B[6] - .1, DM, .55)
sneak(B[6], B[10], .55)
playful(B[10], END, DMAJ, .5)
music = lp(music, 6000)
finish(music, sfx, music_gain=.18, sfx_gain=.8)
