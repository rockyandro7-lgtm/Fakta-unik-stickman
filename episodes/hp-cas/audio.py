# Mitos Rumahan: HP dicabut jam dua malam biar nggak kepenuhan (penuh = berhenti sendiri; yang bikin tua itu panas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung ("HP" ditulis "hape")
#   (12-12-2026, 65,8 dtk mentah, 503 kredit). Timing kata dari alignment hasil generate (138/138 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
# 0 hook
P(alarm_bunyi(W(0,'dicabut')+.1), 0, .28); P(boing(), 0, .35); P(gesek(.5), .2, .45)
P(fit(pop(), thud(130,.2,.8)), W(0,'dicabut',.06), 1); P(hiss(.6), W(0,'dicabut',.1), .6); P(alarm_bunyi(W(0,'biar')-W(0,'jam')), W(0,'jam'), .3)
P(boing(), W(0,'baterainya'), .5); P(hiss(.35), W(0,'nggak',.1), .5); P(pluck(330), W(0,'kepenuhan'), .5)
# 1 Rani santai
P(siul(700,420,.5), B[1]+.1, .25); P(chime(880,.5), W(1,'santai'), .35); P(klik(), W(1,'nyolok'), .7); P(pop(), W(1,'nyolok',.05), .4); P(hum(1.0), W(1,'nyolok',.1), .25); P(tick(), W(1,'meja'), .5)
P(siul(1500,2100,.25), W(1,'sampai',.1), .4); P(siul(1800,2300,.2), W(1,'pagi',.1), .4); P(chime(1320,.5), W(1,'pagi'), .4)
# 2 ngeledek
P(tawa(.6,1,300), W(2,'ngeledek',.1), .45)
for k in range(3): P(knock(1,1200), W(2,'baterai')+.2*k, .55)
P(pop(), W(2,'baterai',-.1), .5); P(fit(thud(85,.3,1), hiss(.4)*.6), W(2,'soak'), .9); P(trombone(.6), W(2,'soak',.1), .25)
# 3 kembar
P(pop(), B[3]+.05, .7); P(pop(), W(3,'mereka',-.08), .7); P(chime(1046,.5), W(3,'kembar'), .5); P(sparkle_sfx(), W(3,'kembar',.1), .5); P(brrr(.35,.6), W(3,'belinya',-.05), .6); P(ting(), W(3,'barengan'), .6)
# 4 alarm, cabut, tidur, panda
P(ticks(W(4,'alarm')-B[4], .25), B[4], .6); P(alarm_bunyi(W(4,'cabut')-W(4,'alarm')), W(4,'alarm'), .55); P(boing(), W(4,'bangun'), .6)
P(fit(pop(), thud(130,.15,.8)), W(4,'cabut',.04), .95); P(fit(thud(80,.3,1), gesek(.25)*.6), W(4,'tidur'), .85)
for k in range(8): P(tick(), W(4,'tidur',.12)+k*.1, .4)
P(pluck(196), W(4,'matanya'), .5); P(pop(), W(4,'panda',-.04), .8); P(boing(), W(4,'panda'), .45)
# 5 setahun
for k in range(12): P(klik(), B[5]+.12+k*(W(5,'hp')-B[5]-.3)/12, .5); P(noise(.05), B[5]+.12+k*(W(5,'hp')-B[5]-.3)/12, .18)
P(whoosh(.3), W(5,'hp',-.1), .35); P(chime(1320,.5), W(5,'tahan'), .5); P(sparkle_sfx(), W(5,'seharian'), .55)
# 6 mati
P(pluck(247), W(6,'budi'), .5); P(tick(), W(6,'30'), .7); P(ting(), W(6,'persen'), .4); P(heartbeat(), W(6,'tibatiba',-.3), .5)
for k in range(5): P(klik(), W(6,'tibatiba')+k*.12, .7)
P(fit(thud(70,.35,1.2), siul(900,160,.35)*.7), W(6,'mati'), 1)
# 7 nggak terima, angkat bantal
for k in range(5): P(thud(110,.1,.7), B[7]+.1+k*.28, .6)
P(hiss(.5), W(7,'nggak'), .7); P(hiss(.5), W(7,'terima',.2), .6); P(pluck(220), W(7,'sampai'), .5); P(gesek(.6), W(7,'ngangkat'), .7); P(riser(.7), W(7,'ngangkat',.1), .35); P(desis(.5), W(7,'bantalnya',.2), .6)
# 8 panas, wajan
P(thud(90,.2,.8), B[8]+.03, .8); P(desis(W(8,'kayak')-B[8]-.1), B[8]+.05, .4); P(klik(), W(8,'dicas'), .7); P(hum(.9), W(8,'dicas'), .35); P(desis(.7), W(8,'panasnya'), .8)
P(desis(1.6), W(8,'kayak'), 1.0); P(clang(700,.35), W(8,'diangkat'), .6); P(thud(90,.2,.8), W(8,'wajan'), .7)
# 9 jadi begini
P(chime(660,.6), B[9]+.05, .45); P(riser(W(9,'penuh')-B[9]-.2), B[9]+.2, .3); P(ting(), W(9,'penuh',.05), .8); P(chime(1568,.5), W(9,'penuh',.1), .4)
P(fit(clang(300,.35)*.7, thud(80,.3,1.1)), W(9,'berhenti'), 1); P(siul(700,300,.3), W(9,'berhenti',.08), .3); P(pluck(330), W(9,'sendiri'), .5)
P(gesek(.5), W(9,'ada'), .5); P(fit(thud(80,.25,1), knock(1,900)), W(9,'kepenuhan',-.03), .95)
# 10 panas bikin tua
P(desis(2.4), B[10]+.1, .4); P(pluck(196), W(10,'cepat'), .5); P(boing(), W(10,'tua'), .5); P(trombone(.6), W(10,'tua',.05), .3); P(knock(1,700), W(10,'tua',.15), .6); P(fit(thud(75,.35,1.1), desis(.5)*.7), W(10,'panas'), 1)
P(whoosh(.3), W(10,'di'), .35); P(fit(squish(.3)*.6, thud(100,.2,.8)), W(10,'bawah',.08), .8)
for k in range(6): P(pop(), W(10,'panasnya')+k*.16, .35)
P(thud(90,.2,.8), W(10,'nggak'), .7); P(hiss(.4), W(10,'keluar'), .4)
# 11 lari pakai selimut
P(langkah(int((W(11,'tapi')-W(11,'disuruh'))/.2), .2), W(11,'disuruh'), .7); P(siul(1800,1900,.3), W(11,'lari',-.1), .4); P(whoosh(.35), W(11,'tapi'), .45); P(gesek(.5), W(11,'tapi',.1), .6)
P(langkah(4,.16), W(11,'pakai',.1), .6); P(boing(), W(11,'selimut'), .6); P(drip(), W(11,'selimut',.15), .6); P(drip(1200), W(11,'selimut',.3), .5)
# 12 di meja
P(fit(thud(120,.15,.8), knock(1,900)*.6), W(12,'meja'), .85); P(klik(), W(12,'meja',.1), .6); P(whoosh(.7), W(12,'kena'), .4); P(whoosh(.6), W(12,'udara',.1), .3); P(chime(1046,.5), W(12,'udara'), .35); P(siul(700,420,.5), W(12,'tidur',.1), .28); P(chime(880,.6), W(12,'nyenyak'), .4)
# 13 loop
P(siul(700,420,.45), W(13,'tidurnya'), .25); P(pop(), W(13,'meja'), .5); P(pluck(247), W(13,'tapi'), .5); P(alarm_bunyi(END-W(13,'karena',.1)), W(13,'karena',.1), .4); P(boing(), W(13,'kebiasaan'), .4)
whooshes([B[1], B[2], B[3], B[4], W(4,'bangun',-.1), W(4,'tidur',-.04), B[5], B[6], B[7], W(7,'sampai',-.05), B[9], W(9,'nggak',-.06), B[10], B[11], B[12], B[13], W(13,'tapi',-.05)])
selesai([(0, B[4], 's'), (B[4], B[7], 'p'), (B[7], B[12], 'p'), (B[12], END, 's')])
