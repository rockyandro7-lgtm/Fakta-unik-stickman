# Mitos Rumahan: cicak jatuh tepat di kepala Budi (plafon basah kena uap, bulu kaki cicak lepas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (12-12-2026, 69,4 dtk mentah, 496 kredit). Timing kata dari alignment hasil generate (141/141 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
# 0 hook: cicak jatuh, PLUK di kepala
P(siul(1500,500,.4), 0, .55); P(desis(1.6), .3, .3); P(fit(thud(120,.18,.9), squish(.25)), .46, .95); P(boing(), .5, .45); P(drip(), 1.3, .4); P(pop(), W(0,'kepala'), .4)
P(trombone(.7), W(0,'katanya',.05), .3); P(bang(), W(0,'tanda',-.1), .28); P(fit(thud(70,.4,1.1), clang(300,.4)*.4), W(0,'sial'), .7)
# 1 Rani mundur tiga langkah
for k,w in enumerate(['mundur','tiga','langkah']): P(fit(thud(130,.1,.6), boing()*.5), W(1,w,.12), .6); P(pop(), W(1,w), .35)
P(whoosh(.3), W(1,'jangan'), .4); P(knock(1,900), W(1,'jangan'), .4); P(chime(1320,.4), W(1,'nular'), .4); P(boing(), W(1,'nular'), .45)
# 2 panik, jaga diri
P(alarm_bunyi(.6), W(2,'panik',-.05), .3); P(langkah(6,.11), B[2]+.05, .5); P(pluck(220), W(2,'seharian'), .5); P(siul(500,800,.3), W(2,'seharian',.2), .3)
P(sparkle_sfx(), W(2,'jaga'), .4); P(fit(pop(), ting()*.5), W(2,'jaga',-.05), .6); P(pluck(330), W(2,'sial'), .45)
# 3 helm, nabrak pintu
P(desis(.3), W(3,'ketiban'), .3); P(whoosh(.35), W(3,'pakai'), .4); P(fit(thud(110,.15,.8), clang(700,.15)*.6), W(3,'helm'), .6); P(klik(), W(3,'dalam'), .7); P(chime(1320,.5), W(3,'dalam',.15), .4)
P(langkah(5,.16), W(3,'nggak'), .7); P(trombone(.5), W(3,'kelihatan'), .25); P(fit(bang(), knock(1,300)), W(3,'nabrak',.1), .5); P(brrr(.3,.5), W(3,'nabrak',.25), .45)
for k in range(3): P(chime(1760+k*200,.25), W(3,'pintu')+k*.14, .28)
P(fit(pop(), thud(90,.15,.6)), W(3,'nabrak',.38), .6)
# 4 payung, gelas pecah
P(drip(), W(4,'cicak'), .4); P(whoosh(.3), W(4,'buka'), .4); P(fit(thud(140,.15,.8), whoosh(.25)), W(4,'payung',-.04), .9); P(chime(1046,.5), W(4,'payung',.1), .4)
for k in range(3): P(ting(), W(4,'tiga')+k*.16, .4)
P(fit(knock(2,1300), clang(1500,.15)*.5), W(4,'kesenggol'), .36); P(siul(1400,700,.3), W(4,'pecah',-.35), .35)
for k in range(3): P(pecah(), W(4,'pecah')+k*.1, .5-k*.07)
P(fit(pop(), thud(90,.15,.6)), W(4,'pecah',.2), .6)
# 5 merangkak, keinjek
P(gesek(.2), W(5,'kepleset'), .5); P(boing(), W(5,'kepleset',.1), .3)
for k in range(6): P(fit(thud(150,.08,.5), gesek(.08)*.5), W(5,'jalan')+k*.2, .5)
P(langkah(5,.12), W(5,'merangkak',.15), .6); P(fit(squish(.35), thud(85,.25,1)), W(5,'keinjek',.04), .95); P(boing(), W(5,'keinjek',.12), .5); P(fit(pop(), thud(90,.15,.6)), W(5,'keinjek',.26), .6)
# 6 malam, lemas
P(pluck(196), B[6]+.02, .5); P(siul(600,300,.5), W(6,'lemas'), .35); P(trombone(.8), W(6,'tuh'), .3); P(bang(), W(6,'sial',-.1), .25); P(fit(thud(70,.4,1.1), clang(300,.4)*.4), W(6,'sial'), .6)
# 7 Ibu nunjuk plafon basah
P(chime(660,.5), B[7]+.05, .4); P(whoosh(.3), W(7,'nunjuk'), .4); P(ting(), W(7,'atas'), .5); P(siul(500,1100,.35), W(7,'atas',.1), .3)
for k in range(5): P(drip(), W(7,'plafonnya',.1)+k*.3, .6)
P(chime(880,.5), W(7,'basah'), .4); P(desis(1.5), W(7,'tadi'), .45); P(gelembung_air(8), W(7,'uap'), .5); P(clang(900,.15), W(7,'kukusan'), .45)
# 8 jadi begini: bulu halus
P(chime(660,.6), B[8]+.05, .45)
for k in range(6): P(tick(), W(8,'cicak')+k*.11, .4)
P(squish(.2), W(8,'nempel'), .6); P(riser(.5), W(8,'jutaan',-.5), .35)
for k in range(7): P(pluck(440+k*60), W(8,'jutaan')+k*.1, .28)
P(sparkle_sfx(), W(8,'bulu'), .45); P(chime(1046,.5), W(8,'maunya'), .4); P(sparkle_sfx(), W(8,'kering'), .5)
# 9 basah, lepas, sandal
P(desis(1.4), B[9]+.05, .45)
for k in range(5): P(drip(), W(9,'terusterusan')+k*.18, .5)
P(gelembung_air(9), W(9,'basah'), .55); P(squish(.3), W(9,'basah',.1), .5); P(gesek(.25), W(9,'pegangannya',.2), .45); P(fit(squish(.25), pop()), W(9,'lepas'), .85); P(siul(1300,400,.4), W(9,'lepas',.1), .45)
P(langkah(9,.13), W(9,'lari'), .8)
for k in range(4): P(squish(.12), W(9,'lari')+k*.26, .4)
sb = W(9,'sandal',.42); P(fit(gesek(.5), siul(900,1700,.4)*.5), sb, .7); P(fit(bang()*.6, thud(75,.3,1.1)), sb+.5, .6)
# 10 bikinan sendiri
P(pluck(330), W(10,'cicaknya'), .4); P(fit(ting(), chime(1320,.6)), W(10,'nggak'), .6); P(boing(), W(10,'nggak',.2), .3); P(trombone(.5), W(10,'budi'), .28)
P(fit(pop(), thud(110,.12,.7)), W(10,'helm',-.04), .8); P(fit(pop(), whoosh(.2)), W(10,'payungnya',-.04), .8); P(fit(thud(75,.3,1.1), knock(1,900)*.6), W(10,'sendiri'), .8)
# 11 yang sial ya cicaknya
P(pluck(247), W(11,'beneran'), .45); P(ticks(.8,.2), W(11,'hari',-.1), .4); P(siul(1500,500,.3), W(11,'ya',-.25), .45); P(fit(thud(85,.3,1), squish(.2)), W(11,'ya',.05), .9); P(bang(), W(11,'cicaknya'), .25); P(trombone(.7), W(11,'cicaknya',.1), .3)
# 12 ngukus lagi
P(pluck(330), B[12]+.02, .45); P(klik(), W(12,'ngukus',-.05), .7); P(hiss(.5), W(12,'ngukus'), .35); P(desis(1.6), W(12,'ngukus',.2), .4); P(langkah(5,.15), W(12,'budi'), .7); P(ting(), W(12,'tempat'), .45); P(boing(), W(12,'sama'), .4)
P(drip(), W(12,'sama',.3), .5); P(gesek(.2), W(12,'dan',-.15), .4); P(siul(1500,900,.4), W(12,'dan',.1), .4)
whooshes([B[1], B[2], W(2,'seharian',-.06), B[3], W(3,'nggak',-.06), B[4], B[5], B[6], B[7], B[8], W(8,'jutaan',-.22), B[9], W(9,'kayak',-.06), B[10], W(10,'budi',-.06), B[11], B[12], W(12,'budi',-.06), W(12,'dan',-.02)])
selesai([(0, B[3], 's'), (B[3], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[10], 'p'), (B[10], END, 's')])
