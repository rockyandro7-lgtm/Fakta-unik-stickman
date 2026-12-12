# Mitos Rumahan: tikus lewat di depan keju (tikus curiga barang baru; umpan gratis dulu, jebakan disetel belakangan), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (12-12-2026, 73,7 dtk mentah, 523 kredit). Timing kata dari alignment hasil generate (145/145 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def lari(a, n, step=.11, g=.35):
    for k in range(n): P(tick(), a+k*step, g)
# 0 hook
lari(0, 30, .115, .4); P(cit(), .02, .5); P(sparkle_sfx(), W(0,'depan'), .45); P(chime(1320,.5), W(0,'keju'), .45); P(trombone(.6), W(0,'nengok',.1), .3); P(thud(95,.2,.8), W(0,'nggak'), .7); P(boing(), W(0,'nggak',.05), .35)
# 1 kartun
P(pop(), W(1,'yakin'), .5); P(chime(1046,.4), W(1,'banget'), .35); P(pop(), W(1,'di',-.1), .7); lari(W(1,'di',.1), 18, .1, .3); P(cit(), W(1,'tikus'), .5); P(boing(), W(1,'ngejar'), .45); P(sparkle_sfx(), W(1,'keju'), .45)
# 2 keju impor
P(pluck(247), W(2,'malam'), .5); P(clang(900,.15), W(2,'diganti',.2), .45); P(chime(1568,.6), W(2,'impor'), .5)
for k in range(5): P(pop(), W(2,'bolongbolong')+k*.13, .42)
P(siul(1500,2100,.25), W(2,'masih',-.1), .4); P(fit(thud(90,.2,.8), pluck(165)), W(2,'utuh'), .75)
# 3 ikan asin hilang
P(cit(), B[3]+.05, .5); P(pluck(196), W(3,'hilang'), .5); lari(W(3,'malah'), 9, .085, .5); P(whoosh(.45), W(3,'malah',.05), .5); P(boing(), W(3,'ibu'), .5); P(thud(100,.2,.8), W(3,'meja'), .7)
# 4 ide
P(ting(), W(4,'dapat'), .7); P(chime(1760,.6), W(4,'ide'), .5); P(pluck(247), W(4,'malam'), .5); P(squish(.3), W(4,'diisi'), .6); P(clang(900,.15), W(4,'diisi',.15), .45); P(sparkle_sfx(), W(4,'ikan'), .4)
# 5 datang, berhenti, muter
lari(B[5]-.02, 10, .115, .5); P(cit(), W(5,'datang'), .6); P(fit(gesek(.15), thud(130,.1,.5)), W(5,'berhenti'), .7); P(pop(), W(5,'berhenti',.08), .55)
for k in range(3): P(noise(.06), W(5,'berhenti',.35)+k*.14, .14)
lari(W(5,'terus'), 15, .11, .45); P(siul(500,900,.5), W(5,'muter'), .35); P(trombone(.6), W(5,'belakang'), .3)
# 6 frustrasi, Ibu
P(gesek(.5), B[6]+.05, .6)
for k in range(4): P(thud(110,.1,.7), B[6]+.12+k*.26, .6)
P(hiss(.6), W(6,'frustrasi'), .65); P(chime(660,.5), W(6,'ibu'), .4)
for k in range(3): P(knock(1,1100), W(6,'jangan')+k*.16, .5)
P(clang(700,.2), W(6,'disetel',.15), .5); P(pluck(330), W(6,'dulu'), .45)
# 7 gratis tiga malam
P(fit(thud(120,.12,.6), clang(800,.12)*.5), W(7,'ditaruh',.15), .7); P(fit(pop(), ting()*.6), W(7,'gratis',-.04), .8)
P(pluck(247), W(7,'malam'), .5); lari(W(7,'malam',.1), 15, .115, .45); P(thud(95,.15,.6), W(7,'dicuekin'), .6); P(trombone(.5), W(7,'dicuekin',.1), .25)
P(pluck(294), W(7,'kedua',-.32), .5); lari(W(7,'kedua',-.2), 7, .12, .4); P(crunch(), W(7,'digigit'), .9); P(cit(), W(7,'digigit',.15), .5); P(crunch(), W(7,'dikit'), .5)
P(pluck(330), W(7,'ketiga',-.36), .5)
for k in range(6): P(crunch(), W(7,'ketiga',-.2)+k*.14, .55)
P(chime(880,.6), W(7,'habis'), .5); P(brrr(.25,.5), W(7,'habis',.25), .5); P(clang(1200,.1), W(7,'habis',.05), .35)
# 8 klek
P(pluck(247), W(8,'malam'), .5); P(clang(700,.15), W(8,'baru'), .6); P(klik(), W(8,'baru',.1), .7); lari(W(8,'baru',.2), 11, .12, .45); P(heartbeat(), W(8,'disetel',-.3), .5); P(cit(), W(8,'disetel',.3), .4)
P(fit(clang(420,.5), thud(70,.35,1.2), bang()*.5), W(8,'klek',.03), .42); P(cit(), W(8,'klek',.18), .7)
# 9 curigaan
P(chime(660,.6), B[9]+.05, .45); P(pluck(196), W(9,'tikus'), .5); P(siul(400,700,.4), W(9,'itu'), .35); P(boing(), W(9,'curigaan'), .45)
P(siul(1500,500,.22), W(9,'barang'), .4); P(fit(thud(80,.3,1.1), knock(1,600)), W(9,'barang',.21), .7); P(cit(), W(9,'barang',.3), .5); P(pluck(220), W(9,'jalurnya'), .45); lari(W(9,'dia',.1), 9, .11, .45); P(whoosh(.5), W(9,'pilih'), .4)
# 10 warung
P(pop(), W(10,'warung'), .5); P(chime(880,.5), W(10,'baru'), .4); P(ticks(1.2,.3), W(10,'awalnya',.2), .45); P(pluck(165), W(10,'berani'), .5)
P(riser(.5), W(10,'dikasih',-.1), .35); P(fit(thud(110,.2,.8), ting()), W(10,'gratisan',-.02), .85); P(langkah(7,.12), W(10,'gratisan',.2), .7); P(whoosh(.5), W(10,'gratisan',.25), .4)
P(tawa(.6,1,300), W(10,'langganan',.1), .4); P(sparkle_sfx(), W(10,'langganan'), .5); P(cit(), W(10,'langganan',.2), .5)
# 11 cuma di kartun; ikan asin, kelapa bakar
P(klik(), B[11]+.02, .6); lari(W(11,'keju',-.3), 9, .1, .3); P(fit(thud(75,.3,1.1), knock(1,900)*.6), W(11,'kartun'), 1); P(cit(), W(11,'tikus'), .5); P(boing(), W(11,'doyan'), .4)
P(pop(), W(11,'ikan',-.04), .75); P(chime(1046,.4), W(11,'ikan'), .4); P(pop(), W(11,'kelapa',-.04), .75); P(chime(1320,.5), W(11,'kelapa'), .4); P(crunch(), W(11,'bakar'), .5)
# 12 tikus baru, Budi habisin, keju lagi
P(pluck(247), W(12,'minggu'), .45); P(cit(), W(12,'ada'), .65); lari(W(12,'ada'), 4, .1, .5); P(boing(), W(12,'baru'), .4)
for k in range(5): P(crunch(), W(12,'asinnya')+k*.27, .6)
P(tawa(.5,1,300), W(12,'budi'), .35); P(clang(1200,.12), W(12,'dihabisin'), .45); P(pluck(196), W(12,'jadi'), .5); P(clang(900,.15), W(12,'keju',-.1), .5); P(sparkle_sfx(), W(12,'keju'), .4); lari(W(12,'dan'), 9, .115, .4)
whooshes([B[1], B[2], B[3], B[4], W(4,'malam',-.06), B[5], B[6], W(6,'ibu',-.06), B[7], W(7,'pertama',-.32), W(7,'kedua',-.38), W(7,'ketiga',-.42), B[8], W(9,'ada',-.06), B[10], B[11], W(11,'tikus',-.06), W(12,'ikan',-.06), W(12,'jadi',-.06), W(12,'dan',-.02)])
selesai([(0, B[4], 's'), (B[4], B[7], 'p'), (B[7], B[9], 's'), (B[9], B[12], 'p'), (B[12], END, 's')])
