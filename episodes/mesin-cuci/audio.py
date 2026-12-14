# Mitos Rumahan: mesin cuci jalan sendiri (bebannya numpuk di satu sisi; ditambah satu selimut di seberang = diem), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1,
#   prompt = script.json digabung (563 kredit). Timing kata dari Scribe.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def dug(g=1.0): return fit(thud(88, .16, .9), clang(170, .18) * .18, noise(.05, 900, 60) * .3) * g
def mesin(dur, f=62, g=1.0):                    # dengung motor + getar
    n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * f * t) * .5 + np.sin(2 * np.pi * f * 2.02 * t) * .28 + lp(rng.standard_normal(n), 500) * .35) * (.75 + .25 * np.sin(2 * np.pi * 9 * t)) * .5 * g * np.minimum(1, t / .12) * np.minimum(1, (dur - t) / .15)
def putar(dur, g=1.0):                          # spin makin cepat
    n = int(dur * SR); t = T(n); f = 60 + 230 * np.minimum(1, t / (dur * .6)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bp(rng.standard_normal(n), 300, 2200) * .16) * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2)
def dugs(t0, t1, step=.3, g=.5):
    t = t0
    while t < t1: P(dug(), t, g); t += step
def bata(g=1.0): return fit(thud(140, .14, .9), noise(.09, 700, 40) * .6) * g
def byur(g=1.0): return fit(tuang(.35), noise(.2, 800, 18) * .4) * g
# 0 hook
P(fit(dug(), boing()*.3), .0, .75); dugs(.3, W(0,'belakang'), .3, .42); P(mesin(W(0,'belakang',.2)), 0, .4)
for k, f in enumerate((784, 988, 880, 1175)): P(siul(f, f*1.05, .22), .25+k*.3, .22)
P(siul(700,1200,.4), W(0,'pelanpelan'), .22); P(riser(.6), W(0,'belakang',-.4), .3); P(fit(bang()*.7, clang(300,.4)*.4), W(0,'belakang',.2), .75); P(boing(), W(0,'belakang',.28), .5)
# 1 kesurupan
dugs(B[1]+.1, B[2], .34, .3); P(tick(), W(1,'teriak'), .4); P(whoosh(.3), W(1,'teriak'), .4); P(siul(500,260,.6), W(1,'kesurupan'), .45); P(brrr(.6), W(1,'kesurupan',.1), .45); P(thud(48,.5,1), W(1,'kesurupan',-.02), .7); P(pluck(196), W(1,'bud'), .4)
# 2 dorong, 10 menit
P(gesek(.5), W(2,'dorong'), .7); P(gesek(.35), W(2,'lagi'), .6); P(fit(thud(80,.3,1), clang(240,.25)*.2), W(2,'pojok',.2), .7); P(ticks(1.6), W(2,'sepuluh'), .55); dugs(W(2,'sepuluh',.1), W(2,'pintu'), .27, .38); P(gesek(.5), W(2,'mesinnya'), .45); P(fit(dug(), ting()), W(2,'pintu',.1), .6); P(boing(), W(2,'pintu',.22), .35)
# 3 bata
P(whoosh(.25), W(3,'diganjal'), .35); P(bata(), W(3,'diganjal',.3), .85); P(bata(), W(3,'batu',.05), .85); P(tick(), W(3,'bata'), .35)
for k in range(5): P(fit(gesek(.16), dug()*.6), W(3,'batanya')+k*.3, .7)
P(trombone(.6), W(3,'kedorong'), .35)
# 4 didudukin
P(pluck(262), W(4,'naik'), .4); P(pluck(392), W(4,'level'), .45); P(siul(400,1100,.45), W(4,'mesinnya',.1), .4); P(fit(bang()*.5, clang(220,.35)*.35), W(4,'didudukin',.08), .75); P(gesek(.25), W(4,'didudukin',.35), .3)
P(mesin(B[5]-W(4,'sekarang')), W(4,'sekarang'), .7); dugs(W(4,'sekarang',.05), B[5], .24, .5); P(boing(), W(4,'jalan'), .45); P(boing(260), W(4,'gendong'), .4); P(tawa(.5,2,300), W(4,'budi',0,1), .25)
# 5 nyerah
P(trombone(.8), W(5,'nyerah'), .4); dugs(W(5,'ini'), B[6], .4, .22); P(fit(pluck(174), thud(90,.2,.6)), W(5,'rusak'), .5); P(pop(), W(5,'harus'), .6); P(fit(ting(), ting()), W(5,'baru'), .55); P(sparkle_sfx(), W(5,'baru',.15), .35)
# 6 Ibu matiin, buka tutup
P(langkah(3), B[6]+.02, .5); dugs(B[6]+.1, W(6,'mesinnya')-.1, .3, .3); P(klik(), W(6,'mesinnya',-.02), .9); P(siul(500,180,.5), W(6,'mesinnya',.05), .35); P(gesek(.3), W(6,'buka'), .5); P(fit(klik(), thud(160,.12,.6)), W(6,'tutupnya',.1), .6)
P(chime(660,.5), W(6,'isinya'), .35); P(pop(), W(6,'satu'), .55); P(squish(.3), W(6,'selimut'), .5); P(thud(80,.2,.8), W(6,'tebal'), .5)
for k in range(5): P(drip(900-60*k), W(6,'basah')+k*.15, .5)
P(squish(.35), W(6,'numpuk'), .55); P(tick(), W(6,'sisi'), .5); P(pluck(330), W(6,'sisi',.05), .35)
# 7 tambah satu
P(langkah(5), B[7]+.05, .5); P(pluck(330), W(7,'nambahin'), .4); P(pluck(392), W(7,'satu'), .4); P(whoosh(.3), W(7,'ditaruh'), .45); P(fit(squish(.25), thud(95,.2,.9)), W(7,'sisi',.04), .75); P(fit(chime(784,.5), chime(988,.5)), W(7,'seberangnya'), .4)
# 8 protes
P(boing(), W(8,'lho'), .5); P(brrr(.35), W(8,'ditambah'), .35); P(pop(), W(8,'nanti'), .55); P(mesin(1.0,80), W(8,'nanti'), .45); dugs(W(8,'makin'), W(8,'ngamuk')+.5, .13, .55); P(thud(50,.4,1), W(8,'ngamuk'), .6)
# 9 muter kencang, diem
P(klik(), B[9]+.02, .7); P(putar(B[10]-B[9]-.05), B[9]+.06, .75); P(whoosh(.5), W(9,'kencang'), .35); P(sparkle_sfx(), W(9,'sedikit'), .4); P(ting(), W(9,'geser'), .45); P(fit(chime(784,.6), chime(1046,.6)), W(9,'pun',-.1), .4)
# 10 jadi begini
P(chime(660,.6), B[10]+.05, .45); P(gesek(.3), W(10,'selimut'), .35)
for k in range(5): P(drip(880-50*k), W(10,'basah')+k*.14, .45)
P(siul(700,260,.5), W(10,'basah',.2), .3); P(fit(thud(70,.3,1), clang(380,.3)*.3), W(10,'berat',.04), .75)
P(putar(W(10,'terus')-W(10,'numpuk')), W(10,'numpuk'), .5); P(squish(.25), W(10,'sisi'), .45); P(whoosh(.3), W(10,'tiap'), .4); P(fit(gesek(.4), thud(75,.25,.9)), W(10,'ketarik'), .7); P(dug(), W(10,'sisi',0,1), .5)
for k in range(6): P(fit(dug(), gesek(.12)*.6), W(10,'terus')+k*.3, .55)
# 11 ember
for k in range(5): P(whoosh(.4), B[11]+.1+k*.56, .4)
P(byur(), W(11,'ember'), .5); P(byur(.8), W(11,'penuh'), .4); P(siul(900,400,.5), W(11,'badanmu'), .35); P(fit(gesek(.35), byur(.6)), W(11,'ketarik'), .6); P(brrr(.35), W(11,'ikut'), .35)
P(fit(byur(), pop()), W(11,'ember',0,1), .6); P(whoosh(.4), W(11,'tangan'), .4); P(whoosh(.4), W(11,'sebelahnya',.2), .35); P(fit(chime(659,.6), chime(784,.6), chime(988,.6)), W(11,'seimbang'), .5); P(sparkle_sfx(), W(11,'seimbang',.1), .35)
# 12 loop
P(langkah(2), B[12]+.1, .35); P(whoosh(.25), W(12,'satu'), .4); P(fit(squish(.25), thud(95,.2,.8)), W(12,'selimut',.1), .65); P(fit(klik(), thud(160,.12,.6)), W(12,'soalnya',-.12), .55); P(gesek(.4), W(12,'yang'), .4); P(seruput(), W(12,'rani',-.1), .4); P(langkah(4), W(12,'aja'), .5); P(mesin(.9), END-1.0, .35); dugs(END-.75, END, .25, .35); P(riser(.7), END-.72, .32)
whooshes([B[1], W(1,'kesurupan',-.06), B[2], B[3], W(3,'batanya',-.06), B[4], W(4,'sekarang',-.06), B[5], B[6], B[7], W(7,'ditaruh',-.06), B[8], B[9], W(9,'nggak',-.06), B[10], W(10,'kalau',-.06), W(10,'terus',-.06), B[11], W(11,'ember',-.06,1), W(12,'soalnya',-.06), W(12,'baru',-.06)])
selesai([(0, B[1], 'p'), (B[1], B[2], 's'), (B[2], B[5], 'p'), (B[5], B[7], 's'), (B[7], B[9], 'p'), (B[9], B[10], 'p'), (B[10], B[11], 's'), (B[11], END, 'p')])
