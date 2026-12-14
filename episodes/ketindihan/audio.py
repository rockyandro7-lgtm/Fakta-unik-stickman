# Mitos Rumahan: ketindihan (badan udah bangun, otot telat dinyalain; sisa mimpi jadi bayangan), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung (HP ditulis hape).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66.4 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def jantung(n=2, jeda=.42):
    out = np.zeros(int((n * jeda + .4) * SR))
    for k in range(n): place(out, thud(62,.2,1), k*jeda, 1); place(out, thud(54,.2,.8), k*jeda+.15, 1)
    return out
def rantai(n=6, g=1.0):
    out = np.zeros(int((n * .06 + .4) * SR))
    for k in range(n): place(out, clang(1500 + 210 * ((k * 3) % 5), .14) * .5, k * .06, 1)
    return out * g
def kunci(g=1.0): return fit(rantai(5), thud(95,.22,1), klik()) * g
def seram(dur=1.2, g=1.0): return fit(siul(180, 128, dur) * .6, siul(191, 121, dur) * .5) * g
def dengkur(g=1.0): return fit(hum(.7,1,70) * .8, noise(.6, 420, 5) * .35) * g
def ketuk(): return fit(tick(), pop(900) * .4)
# 0 hook
P(fit(thud(58,.5,1), seram(.8)), 0, .6); P(jantung(3), .15, .55); P(seram(1.1), W(0,'ketindihan'), .4)
P(fit(pop(), pluck(330)), W(0,'melek'), .5); P(squish(.15), W(0,'melek',.28), .35); P(jangkrik(1.2), .2, .7)
P(kunci(), W(0,'badannya',-.02), .7); P(rantai(7), W(0,'gerak',-.05), .45); P(brrr(.45), W(0,'gerak'), .35); P(fit(clang(420,.3)*.5, thud(80,.25,.9)), W(0,'sekali'), .5)
# 1 teriak, bayangan
P(fit(siul(500,900,.35), riser(.35)), W(1,'teriak',-.1), .35); P(pop(), W(1,'teriak',.05), .5)
for k in range(3): P(tick(), W(1,'teriak',.2)+k*.13, .4)
P(trombone(.4), W(1,'suaranya'), .28); P(knock(2,180), W(1,'keluar'), .45)
P(seram(1.4), W(1,'terus'), .45); P(jantung(4,.4), W(1,'di'), .6); P(riser(.6), W(1,'bayangan',-.6), .3); P(fit(bang()*.4, thud(54,.6,1), seram(.7)), W(1,'bayangan'), .75); P(squish(.12), W(1,'hitam'), .35)
# 2 Rani: ditindih setan
P(chime(784,.5), B[2]+.05, .35); P(siul(900,1300,.25), B[2]+.2, .22); P(siul(1000,1400,.22), B[2]+.5, .2); P(langkah(2), W(2,'rani',-.1), .35); P(pluck(330), W(2,'yakin'), .4); P(fit(pop(), boing()*.5), W(2,'katanya'), .5)
P(seram(1.0), W(2,'ditindih'), .45)
for k in range(3): P(thud(70,.2,.9), W(2,'ditindih')+.1+k*.39, .45)
P(fit(bang()*.3, thud(60,.4,1)), W(2,'setan'), .55); P(tawa(.4,2,430), W(2,'bud'), .22)
# 3 malam kedua
P(fit(thud(72,.4,1), chime(330,.9)), B[3]+.04, .55); P(jangkrik(1.4), B[3]+.2, .8); P(gesek(.3), W(3,'tidur'), .4); P(whoosh(.35), W(3,'ditemenin'), .45); P(fit(gesek(.35), thud(130,.15,.8)), W(3,'sapu'), .65); P(dengkur(), W(3,'lidi',.1), .35)
P(kunci(), W(3,'ketindihan'), .7); P(seram(.6), W(3,'ketindihan',.1), .35); P(rantai(5), W(3,'lagi'), .4); P(boing(), W(3,'lagi',.1), .3)
# 4 malam ketiga
P(fit(thud(72,.4,1), chime(349,.9)), B[4]+.04, .55); P(jangkrik(.9), B[4]+.15, .7)
for k, w in enumerate(['semua','lampu','dinyalain']): P(fit(klik()*1.2, chime(660+130*k,.5)*.7), W(4,w), .6)
P(hum(.8,1,120), W(4,'dinyalain'), .3)
for k in range(4): P(fit(gesek(.28), thud(90,.12,.5)), W(4,'kasurnya')+k*.3, .6)
P(langkah(4), W(4,'kasurnya',.1), .35); P(fit(thud(75,.3,1), boing()*.3), W(4,'tamu',-.05), .6)
P(pluck(262), W(4,'tetap'), .4); P(kunci(), W(4,'ketindihan'), .75); P(trombone(.45), W(4,'ketindihan',.25), .3)
# 5 malam keempat, Ibu jaga
P(fit(thud(72,.4,1), chime(370,.9)), B[5]+.04, .55); P(jangkrik(1.8), B[5]+.15, .8); P(langkah(3), W(5,'ibu',-.2), .5); P(fit(thud(110,.15,.8), pluck(294)), W(5,'samping'), .4); P(dengkur(), W(5,'kasur'), .3)
P(seram(.6), W(5,'nggak'), .35); P(fit(klik()*1.4, thud(110,.1,.6)), W(5,'siapasiapa'), .75); P(fit(chime(784,.6), chime(988,.6)), W(5,'siapasiapa',.06), .4); P(boing(), W(5,'di',0,1), .4); P(tawa(.35,2,420), W(5,'situ'), .2)
# 6 melek lagi, kaku lagi, bisik
P(fit(pop(), pluck(330)), W(6,'melek'), .5); P(squish(.15), W(6,'melek',.25), .35); P(kunci(), W(6,'kaku'), .7); P(rantai(5), W(6,'lagi',0,1), .4); P(jantung(2), W(6,'kaku',.3), .45)
P(whoosh(.3), W(6,'ibu'), .4); P(noise(.5, 5200, 6)*.5, W(6,'bisik'), .4); P(pluck(440), W(6,'gerakin'), .35); P(pluck(494), W(6,'satu'), .35); P(fit(ting(), pluck(587)), W(6,'jari'), .45)
# 7 jari, tangan, lepas
for k in range(7): P(ketuk(), W(7,'goyang',-.1)+k*.12, .5)
P(pluck(392), B[7]+.1, .4); P(rantai(6), W(7,'tangannya',-.1), .5); P(fit(whoosh(.3), pluck(494)), W(7,'tangannya'), .5)
P(riser(.8), W(7,'lepas',-.8), .4); P(rantai(8), W(7,'badannya'), .55); P(brrr(.3), W(7,'badannya'), .3)
P(fit(bang()*.5, rantai(9), thud(70,.3,1)), W(7,'lepas'), .85); P(fit(chime(784,.7), chime(988,.7), chime(1175,.7)), W(7,'lepas',.06), .5); P(sparkle_sfx(), W(7,'lepas',.2), .35)
# 8 jadi begini
P(chime(660,.6), B[8]+.05, .45); P(dengkur(), B[8]+.35, .3); P(fit(pop(), siul(500,900,.3)*.5), W(8,'waktu'), .5); P(sparkle_sfx(), W(8,'mimpi',-.1), .4)
for k in range(5): P(langkah(1), W(8,'waktu',.25)+k*.2, .4)
P(siul(950,700,.16), W(8,'mimpi',.1), .25); P(siul(950,700,.16), W(8,'mimpi',.32), .22)
P(fit(pop(), boing()*.5), W(8,'otak'), .45); P(pluck(262), W(8,'sengaja'), .35); P(fit(klik()*1.5, thud(85,.22,1)), W(8,'ototmu',-.06), .85); P(siul(500,120,.5), W(8,'ototmu',0), .35)
for k in range(9): P(thud(95+8*(k%3),.12,.8), W(8,'biar',.05)+k*.21, .45)
P(gesek(.5), W(8,'lari'), .45); P(fit(bang()*.35, thud(75,.25,1)), W(8,'nendang'), .65); P(crack(), W(8,'nendang',.1), .3)
# 9 ketindihan
P(pluck(330), B[9]+.05, .4); P(fit(klik()*1.4, chime(784,.6)), W(9,'bangun',-.05), .7); P(fit(chime(988,.5), pop()), W(9,'bangun',.05), .4)
P(trombone(.4), W(9,'ototnya'), .28)
for k in range(5): P(tick(), W(9,'telat')+k*.2, .4)
P(siul(200,300,.5), W(9,'dinyalain'), .28); P(knock(2,200), W(9,'dinyalain',.2), .35)
P(whoosh(.5), W(9,'mimpinya'), .4); P(brrr(.6), W(9,'belum'), .28); P(hum(1.8,1,140), W(9,'belum'), .3); P(seram(1.2), W(9,'kelihatan'), .45); P(fit(thud(56,.5,1), bang()*.25), W(9,'bayangan'), .6)
# 10 HP
P(whoosh(.3), B[10]+.02, .4); P(fit(klik(), chime(660,.4)), W(10,'dinyalain'), .5); P(fit(chime(784,.5), chime(1046,.5)), W(10,'dinyalain',.14), .45); P(sparkle_sfx(), W(10,'hidup'), .4)
for k in range(5): P(fit(klik(), thud(160,.07,.6)), W(10,'tapi')+.12+k*.36, .6)
P(trombone(.4), W(10,'bisa'), .3); P(knock(2,180), W(10,'belum'), .35)
# 11 kurang tidur
P(dengkur(), B[11]+.1, .3); P(pluck(247), W(11,'kurang'), .4); P(siul(420,240,.5), W(11,'tidur'), .3)
for k in range(8): P(tick(), W(11,'dan')+k*.3, .45)
for k in range(4): P(gesek(.12), W(11,'budi')+k*.5, .4)
P(pop(), W(11,'hp'), .45); P(fit(chime(392,1.0), thud(70,.3,.9)), W(11,'dua'), .6)
# 12 janji, satu video, jam dua
P(fit(chime(880,.5), pluck(440)), W(12,'janji'), .4); P(sparkle_sfx(), W(12,'cepat'), .3); P(fit(pop(), klik()), W(12,'satu'), .5); P(gesek(.12), W(12,'video'), .45); P(gesek(.12), W(12,'lagi'), .45); P(tawa(.4,2,430), W(12,'katanya'), .22)
P(fit(thud(72,.4,1), chime(294,1.0)), W(12,'jam'), .55); P(jangkrik(1.1), W(12,'jam',.1), .7); P(seram(.9), END-.85, .45); P(riser(.5), END-.52, .3)
whooshes([B[1], W(1,'terus',-.06), B[3], W(3,'ketindihan',-.06), B[4], W(4,'kasurnya',-.06), W(4,'tetap',-.06), B[5], W(5,'nggak',-.06), B[6], W(6,'ibu',-.06), B[7], W(7,'terus',-.06), W(7,'terus',-.06,1), W(8,'otak',-.06), W(8,'biar',-.06), B[9], W(9,'mimpinya',-.06), B[10], B[11], W(12,'satu',-.06), W(12,'jam',-.06)])
selesai([(0, B[2], 's'), (B[2], B[3], 'p'), (B[3], B[5], 'p'), (B[5], B[7], 's'), (B[7], B[8], 'p'), (B[8], B[10], 's'), (B[10], B[12], 'p'), (B[12], END, 's')])
