# Mitos Rumahan: listrik jeglek terus (20 alat ringan aman, 3 alat pemanas bikin MCB turun), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung, "TV" ditulis "tivi"
#   (14-12-2026, 76,9 dtk mentah, 549 kredit). Timing kata dari alignment hasil generate (149/149 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def jeglek(g=1.0): return fit(knock(1, 420), thud(80, .3, 1.1), noise(.06, 1800, 70) * .6) * g      # tuas MCB jatuh
def padam(g=1.0): return siul(520, 90, .5, g)                                                          # semua alat mati, nada turun
def setrum(dur=.4, g=1.0): return brrr(dur, g)
# 0 hook: tuas jatuh, gelap, senter
P(jeglek(), .02, .55); P(padam(), .1, .9); P(boing(), .35, .3); P(drip(), W(0,'listrik'), .35); P(trombone(.6), W(0,'mati',-.05), .3); P(klik(), W(0,'mati',-.1), .8)
P(whoosh(.3), W(0,'semua',-.1), .35)
for k in range(5): P(tick(), W(0,'semua')+k*.16, .45)
P(chime(880,.3), W(0,'lampu'), .3); P(pluck(220), W(0,'dimatiin',.2), .45)
# 1 kebanyakan colokan
P(pluck(196), W(1,'kesel'), .5); P(whoosh(.25), W(1,'ini',-.1), .4)
for k in range(5): P(fit(klik(), pop()*.5), W(1,'ini')+k*.17, .55)
P(brrr(.8), W(1,'kebanyakan'), .5); P(fit(pop(), thud(110,.14,.7)), W(1,'kebanyakan',-.03), .6); P(bang(), W(1,'colokan',-.02), .22)
# 2 cabut satu-satu, jalan pakai senter
for k in range(3): P(fit(klik(), pop(), gesek(.12)), W(2,'dicabut',.04,k), .6); P(siul(700-100*k,220,.3), W(2,'dicabut',.12,k), .4)
P(chime(1320,.3), W(2,'tv'), .28); P(hum(.9), W(2,'kipas',-.05), .45); P(ting(), W(2,'casan'), .28)
P(langkah(10,.22), W(2,'budi'), .55); P(klik(), W(2,'budi',.1), .6); P(pluck(165), W(2,'sendiri'), .45)
# 3 nyetrika, jeglek
P(hiss(.7), W(3,'lanjut'), .35); P(gesek(.5), W(3,'nyetrika',-.2), .45); P(riser(.5), W(3,'jeglek',-.55), .3); P(jeglek(), W(3,'jeglek'), .55); P(padam(), W(3,'jeglek',.1), .9); P(trombone(.7), W(3,'mati'), .32); P(boing(), W(3,'lagi'), .3)
# 4 naik daya, tunggu dulu
P(gesek(.2), W(4,'naikin',-.1), .5); P(pop(), W(4,'naikin'), .5)
for k in range(7): P(fit(gesek(.08), tick()), W(4,'daya')+k*.09, .55)
P(chime(1760,.3), W(4,'daya'), .3); P(whoosh(.25), W(4,'tunggu',-.1), .45); P(fit(thud(100,.2,.9), pop()), W(4,'tunggu'), .7)
# 5 Ibu nyalain semuanya, hitungan naik
P(fit(klik(), knock(1,700)), W(5,'nyalain'), .85); P(chime(660,.5), W(5,'nyalain',.1), .4); P(sparkle_sfx(), W(5,'semuanya'), .4)
L0, L1 = W(5,'lampu'), W(5,'tv',-.12)
for k in range(12): P(fit(tick(), chime(520*1.06**k,.25)*.6), L0 + (L1-L0)*k/12, .55)
P(fit(pop(), chime(1100,.3)), W(5,'tv'), .5); P(fit(pop(), hum(.6)*.8), W(5,'kipas'), .5); P(fit(pop(), thud(140,.15,.5)), W(5,'kulkas'), .5)
for k in range(4): P(ting(), W(5,'casan')+k*.12, .32)
P(whoosh(.45), W(5,'dua'), .4); P(fit(chime(1320,.7), chime(1650,.7)*.7), W(5,'nyala'), .38); P(fit(thud(90,.2,1), ting()), W(5,'aman'), .7)
# 6 dicabut, cuma tiga, jeglek
for k in range(10): P(tick(), W(6,'semuanya')+k*.09, .45)
P(siul(800,250,.5), W(6,'dicabut'), .35); P(pluck(330), W(6,'cuma'), .4)
for w in ('setrika','magic','dispenser'): P(fit(klik(), knock(1,600)*.7), W(6,w,.1), .8); P(hiss(.6), W(6,w,.2), .3)
P(gelembung_air(.9), W(6,'magic',.2), .4); P(hum(1.2,1,70), W(6,'nggak',-.1), .7); P(riser(.8), W(6,'jeglek',-.85), .38); P(ticks(.8,.08), W(6,'nggak'), .4)
P(jeglek(), W(6,'jeglek'), .62); P(padam(), W(6,'jeglek',.1), .95); P(boing(), W(6,'jeglek',.3), .4)
# 7 melongo
for k in range(3): P(pluck(260+60*k), W(7,'melongo')+k*.12, .45)
P(fit(pop(), thud(120,.12,.6)), W(7,'dua',-.05), .6); P(ting(), W(7,'aman'), .45); P(fit(pop(), thud(95,.14,.7)), W(7,'tiga',-.05), .6); P(brrr(.35), W(7,'mati'), .5)
# 8 jatah listrik
P(chime(660,.6), B[8]+.05, .45); P(tuang(1.0), W(8,'jatah',-.25), .5); P(pop(), W(8,'jatah'), .4)
for k in range(8): P(tick(), W(8,'dihitung')+k*.14, .35)
P(gesek(.2), W(8,'alat'), .45); P(whoosh(.3), W(8,'tapi'), .45); P(seruput(.7), W(8,'rakusnya'), .9)
for k in range(5): P(crunch(), W(8,'rakusnya')+k*.16, .4)
# 9 bikin panas, satu setrika = 40 lampu
for k,(w) in enumerate(['yang','rakus','alat']): P(fit(pop(), thud(110-10*k,.15,.7)), W(9,w), .6)
P(desis(1.2), W(9,'bikin'), .5); P(riser(.6), W(9,'panas',-.4), .3); P(hiss(.6), W(9,'panas'), .4); P(fit(thud(70,.35,1.2), knock(1,300)*.4), W(9,'satu',.06), .85)
a, b = W(9,'makannya'), W(9,'lampu')
for k in range(24): P(fit(tick(), chime(420*1.03**k,.12)*.4), a + (b-a)*k/24, .42)
P(fit(chime(1320,.6), ting()), W(9,'lampu',.05), .45)
# 10 prasmanan
P(chime(880,.6), W(10,'prasmanan',-.05), .4); P(sparkle_sfx(), W(10,'prasmanan'), .35)
for k in range(10): P(thud(150+10*(k%3),.07,.5), W(10,'dua',-.1)+k*.075, .55)
for k in range(6): P(crunch(), W(10,'kerupuk',-.15)+k*.12, .42)
P(tawa(.6,1,420), W(10,'aman'), .4); P(ting(), W(10,'aman'), .4)
for k in range(3): P(thud(95,.15,.9), W(10,'tiga',-.1)+k*.1, .7)
for k in range(8): P(squish(.12), W(10,'ngambil',0,1)+k*.15, .55)
P(tawa(.7,1,260), W(10,'semua'), .35); P(fit(thud(80,.25,1.1), knock(1,500)), W(10,'ludes'), .8); P(trombone(.6), W(10,'ludes',.15), .28)
# 11 gantian
P(fit(chime(880,.4), chime(1108,.4)), W(11,'gantian'), .4); P(hiss(.5), W(11,'nyetrika'), .35); P(fit(klik(), pop()), W(11,'baru'), .7); P(fit(klik(), knock(1,600)*.7), W(11,'masak'), .75); P(gelembung_air(.6), W(11,'nasi'), .4); P(ting(), W(11,'nasi',.1), .35)
# 12 bareng lagi
P(langkah(6,.13), W(12,'rani'), .6); P(siul(500,900,.4), W(12,'buruburu'), .3)
for k in range(3): P(fit(klik(), knock(1,600)*.6), W(12,'semuanya')+k*.3, .75)
P(hum(1.5,1,66), W(12,'bareng',-.3), .6); P(hiss(.8), W(12,'bareng'), .3); P(langkah(6,.13), W(12,'budi'), .7); P(whoosh(.3), W(12,'lari'), .35)
for k in range(6): P(tick(), W(12,'lampu',-.25)+k*.08, .45)
P(klik(), W(12,'lampu'), .7); P(riser(.7), W(12,'tapi',-.1), .4); P(hum(.9,1,75), W(12,'tapi',-.1), .6)
whooshes([B[1], B[2], W(2,'kipas',-.06), W(2,'casan',-.06), W(2,'budi',-.06), B[3], B[4], W(4,'ibu',-.06), B[5], W(5,'lampu',-.08), B[6], W(6,'ibu',-.06), B[7], B[8], W(8,'dihitung',-.3), B[9], W(9,'satu',-.06), B[10], W(10,'tiga',-.06), B[11], B[12], W(12,'budi',-.06)])
selesai([(0, B[2], 's'), (B[2], B[5], 'p'), (B[5], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[12], 'p'), (B[12], END, 's')])
