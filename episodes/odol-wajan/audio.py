# Mitos Rumahan: kena wajan dioles odol (panasnya ketinggalan di dalam kulit; air mengalir 20 menit), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def tsss(dur=.9, g=1.0): return fit(hiss(dur), desis(dur) * .8, noise(.12, 5200, 20) * .7) * g
def lumer(g=1.0): return fit(squish(.3), pop(320) * .4) * g
def air(dur, g=1.0):
    n = int(dur * SR); t = T(n); a = noise(dur, 1700, 1.2 / max(dur, .2))[:n]; a = np.pad(a, (0, n - len(a))); return a * (.8 + .2*np.sin(2*np.pi*5*t)) * np.minimum(1, t/.15) * np.minimum(1, (dur-t)/.2) * .55 * g
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def dengkur(g=1.0): return fit(hum(.7,1,70) * .8, noise(.6, 420, 5) * .35) * g
def dingin(): return fit(chime(1318,.6) * .7, chime(1760,.5) * .5, sparkle_sfx() * .6)
def denyut(n=3):
    out = np.zeros(int((n * .7 + .3) * SR))
    for k in range(n): place(out, thud(66,.22,1), k*.7, 1)
    return out
# 0 hook
P(tsss(1.0), 0, .62); P(fit(crack()*.5, thud(90,.2,.9)), 0, .5); P(siul(700,1500,.3), .1, .32); P(brrr(.5), .3, .35); P(whoosh(.3), .34, .45); P(desis(1.5), .3, .3)
P(fit(boing(), thud(110,.15,.7)), W(0,'wajan'), .45); P(denyut(1), W(0,'wajan',.3), .5)
P(whoosh(.3), W(0,'terus'), .4)
for k in range(6): P(lumer(), W(0,'dioles')+k*.19, .5)
P(sparkle_sfx(), W(0,'putih'), .4); P(fit(chime(659,.6), chime(880,.6)), W(0,'sarung'), .42); P(boing(), W(0,'tangan',0,1), .35)
# 1 dingin
for k in range(4): P(tick(), B[1]+.05+k*.25, .45)
P(dingin(), W(1,'dingin',-.1), .5); P(siul(900,500,.5), W(1,'dingin'), .22); P(langkah(1), W(1,'budi'), .3); P(pluck(392), W(1,'senyum'), .35); P(fit(ting(), pluck(523)), W(1,'tuh'), .4); P(fit(chime(784,.6), chime(988,.6), chime(1175,.6)), W(1,'manjur'), .45)
# 2 panas lagi
for k in range(3): P(tick(), B[2]+.05+k*.22, .45)
P(siul(220,620,.6), W(2,'panasnya',-.1), .4); P(tsss(.6), W(2,'balik'), .5); P(fit(thud(70,.3,1), bang()*.25), W(2,'balik'), .55); P(brrr(.4), W(2,'lagi'), .35); P(trombone(.4), W(2,'lagi',.05), .3)
# 3 kecap
P(langkah(8), B[3]+.05, .55); P(fit(whoosh(.25), clang(700,.2)*.3), W(3,'dapur'), .4); P(fit(whoosh(.25), ting()), W(3,'kurang',-.05), .45); P(fit(boing(), pluck(330)), W(3,'kecap'), .42)
P(fit(klik(), pop(380)), W(3,'tangannya'), .4); P(tuang(.8), W(3,'disiram'), .7)
for k in range(4): P(lumer(), W(3,'disiram',.2)+k*.19, .42)
P(drip(380), W(3,'kecap',.4,1), .45)
# 4 masih panas, mentega, meses, martabak
P(tsss(.6), B[4]+.1, .42); P(denyut(1), W(4,'panas'), .55); P(whoosh(.3), W(4,'mentega',-.25), .45); P(fit(squish(.3), thud(95,.2,1)), W(4,'mentega'), .75); P(desis(.6), W(4,'mentega',.1), .35)
for k in range(10): P(tick(), W(4,'dikasih')+k*.085, .4)
P(sparkle_sfx(), W(4,'meses'), .35); P(whoosh(.3), W(4,'tangannya',-.05), .45); P(fit(thud(100,.15,.8), klik()), W(4,'jadi'), .5); P(fit(chime(523,.8), chime(659,.8), chime(784,.8), boing()*.4), W(4,'martabak'), .5); P(tawa(.4,2,430), W(4,'martabak',.35), .22)
# 5 Ibu pulang, diam
P(langkah(3), B[5]+.02, .5); P(fit(thud(120,.15,.8), gesek(.2)), W(5,'pulang',.1), .45); P(fit(pluck(220), boing()*.4), W(5,'ngelihat'), .4); P(trombone(.5), W(5,'tangan'), .25)
P(jangkrik(1.6), W(5,'diam',.05), 1.0)
for k in range(3): P(pop(340), W(5,'diam',.35)+k*.33, .4)
# 6 dibilas
P(gesek(.2), B[6]+.02, .4); P(air(W(6,'bukan')-B[6]-.05), B[6], .8)
for k in range(4): P(drip(520+80*k), W(6,'dibilas')+k*.15, .4)
P(sparkle_sfx(), W(6,'dibilas',.3), .3); P(fit(pluck(523), pluck(659)), W(6,'keran'), .38); P(chime(784,.5), W(6,'biasa'), .38)
P(fit(ting(), ting()), W(6,'bukan'), .4); P(fit(crack()*.7, dingin()*.6), W(6,'air'), .4); P(fit(thud(80,.25,1), clang(300,.2)*.3), W(6,'es'), .65)
# 7 menunggu
P(air(W(7,'diangkat')-B[7]), B[7], .55)
for a, w in [(0, B[7]), (1, W(7,'sepuluh')), (2, W(7,'dua'))]: P(fit(klik(), chime([523,587,784][a],.6)), w+.02, .5)
for k in range(4): P(tick(), B[7]+.35+k*.3, .4)
P(siul(420,240,.6), W(7,'bosan'), .3); P(dengkur(), W(7,'ngantuk'), .55); P(dengkur(), W(7,'ngantuk',.42), .0)
for k in range(8): P(tick(), W(7,'dua',.1)+k*.13, .4)
P(fit(klik(), whoosh(.3)), W(7,'diangkat'), .5); P(fit(chime(784,.6), chime(988,.6)), W(7,'diangkat',.1), .4)
# 8 berkurang
P(siul(900,300,1.2), W(8,'jauh',-.2), .32); P(fit(chime(659,.7), chime(784,.7), chime(988,.7)), W(8,'berkurang'), .45); P(sparkle_sfx(), W(8,'berkurang',.15), .3)
# 9 jadi begini
P(chime(660,.6), B[9]+.05, .45); P(siul(700,180,.5), W(9,'kena',-.2), .35); P(fit(tsss(.8), thud(62,.35,1)), W(9,'wajan'), .52); P(whoosh(.4), W(9,'panasnya',.05), .4)
for k in range(5): P(pop(300+50*k), W(9,'wajan',.25)+k*.36, .5)
P(tawa(.5,3,240), W(9,'ketinggalan'), .32); P(denyut(3), W(9,'kulitnya'), .55); P(tsss(.6), W(9,'kepanasan'), .38)
# 10 odol cuma dingin di luar
P(lumer(), B[10]+.05, .6); P(dingin(), W(10,'dingin'), .5); P(fit(ting(), ting()), W(10,'mentolnya'), .35); P(whoosh(.3), W(10,'panas',-.05), .4)
for k in range(6): P(knock(1,150+14*(k%3)), W(10,'di',.1,1)+k*.26, .55)
P(fit(clang(220,.3)*.4, thud(70,.3,1)), W(10,'ketutup'), .6)
# 11 nasi
P(pop(), B[11]+.05, .4); P(desis(.7), W(11,'nasi'), .4); P(chime(784,.5), W(11,'matang'), .35); P(whoosh(.2), W(11,'dirapetin',-.2), .4); P(fit(clang(520,.5)*.6, thud(88,.25,1), klik()), W(11,'dirapetin'), .5)
P(gelembung_air(1.0), W(11,'dalamnya'), .5); P(tsss(.5), W(11,'panas'), .38); P(brrr(.35), W(11,'panas'), .3)
# 12 air mengalir
P(air(B[13]-B[12]-.05), B[12], .85)
for k, h in enumerate([W(12,'panasnya',-.1), W(12,'dibawa'), W(12,'pergi'), W(12,'sedikit'), W(12,'sedikit',0,1)]): P(pop(420+60*k), h, .5); P(siul(500+60*k,1100+80*k,.3), h+.3, .3); P(drip(640+40*k), h+.45, .35)
P(sparkle_sfx(), W(12,'sedikit',.3,1), .35)
# 13 besoknya, loop
P(chime(659,.5), B[13]+.05, .35); P(gesek(.2), W(13,'ibu'), .4); P(pluck(247), W(13,'rumah'), .35); P(desis(W(13,'lupa')-W(13,'budi')), W(13,'budi'), .42); P(crack(), W(13,'telur',-.1), .5); P(fit(desis(.6), squish(.2)), W(13,'telur',.2), .5)
P(fit(boing(), pluck(220)), W(13,'lupa'), .42); P(trombone(.4), W(13,'lap'), .28); P(desis(END-W(13,'dan')), W(13,'dan'), .42); P(siul(400,900,.5), END-.6, .3); P(riser(.5), END-.52, .35)
whooshes([W(0,'putih',-.06), B[1], W(1,'budi',-.06), B[2], B[3], W(3,'tangannya',-.06), B[4], B[5], W(5,'diam',-.06), B[6], W(6,'tangannya',-.06), W(6,'bukan',-.06), B[7], W(7,'sepuluh',-.06), W(7,'dua',-.06), B[8], B[9], B[10], B[11], B[12], W(13,'budi',-.06), W(13,'lupa',-.06), W(13,'dan',-.06)])
selesai([(0, B[2], 'p'), (B[2], B[3], 's'), (B[3], B[5], 'p'), (B[5], B[6], 's'), (B[6], B[9], 'p'), (B[9], B[11], 's'), (B[11], B[13], 'p'), (B[13], END, 'p')])
