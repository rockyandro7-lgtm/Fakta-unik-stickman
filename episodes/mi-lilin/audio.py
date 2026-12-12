# Mitos Rumahan: air rebusan mi instan dikira lilin (mi digoreng dulu; yang mengilap itu minyak + tepung), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (12-12-2026, 72,3 dtk mentah, 518 kredit). Timing kata dari alignment hasil generate (141/141 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
# 0 hook
P(gelembung_air(2.6), 0, .45); P(tuang(.45), 0, .35); P(drip(), .5, .6); P(drip(1200), .8, .5)
P(tuang(.3), W(0,'direbus'), .5); P(thud(120,.12,.6), W(0,'direbus',.08), .7); P(whoosh(.3), W(0,'tiga',.05), .35); P(thud(120,.12,.6), W(0,'kali',.33), .8); P(tuang(.3), W(0,'kali',.28), .5)
P(whoosh(.35), W(0,'biar',-.1), .35); P(pop(), W(0,'lilinnya',-.08), .6); P(pluck(330), W(0,'hilang'), .6)
# 1 air rebusan
P(gelembung_air(1.4), B[1]+.2, .4); P(tick(), W(1,'keruh'), .6); P(tick(), W(1,'kuning'), .6); P(sparkle_sfx(), W(1,'mengilap'), .5); P(thud(95,.2,.8), W(1,'tuh'), .7); P(boing(), W(1,'lilinnya'), .35)
# 2 nyicip
P(seruput(.45), W(2,'nyicip',.1), .6); P(squish(.45), W(2,'lembek'), .6); P(pluck(165), W(2,'hambar'), .6); P(pop(), W(2,'kayak'), .5); P(gesek(.4), W(2,'benang'), .5)
# 3 tuang + sumbu
P(pluck(196), W(3,'peduli'), .45); P(whoosh(.3), W(3,'air',-.1), .3); P(tuang(1.1), W(3,'tuang',.1), .7); P(drip(), W(3,'sumbu'), .7); P(pop(), W(3,'sumbu',.05), .5); P(pop(), W(3,'lilin',-.15), .5); P(chime(1320,.5), W(3,'beneran'), .4)
# 4 Rani lelehin lilin
P(pop(), W(4,'ikutikutan'), .5); P(desis(1.0), W(4,'lelehin'), .5); P(tuang(.8), W(4,'gelas',-.05), .55); P(pop(), W(4,'sebelahnya'), .6); P(tick(), W(4,'sebelahnya',.1), .5)
# 5 pagi
P(siul(1500, 2100, .25), B[5]+.05, .35); P(siul(1700, 2300, .2), B[5]+.35, .35); P(whoosh(.3), W(5,'lilin',.1), .3); P(chime(1760,.4), W(5,'beku'), .45)
for d in (0, .37): P(knock(1, 1300), W(5,'keras', .05+d), .9)
P(hiss(.35), W(5,'disulut',-.35), .5); P(fit(whoosh(.35), thud(80,.2,.4)*.5), W(5,'nyala'), .6); P(sparkle_sfx(), W(5,'nyala',.05), .5)
# 6 Budi: masih cair, 10x, cesss
P(gelembung_air(.9, 1, 9), W(6,'masih'), .7); P(pluck(196), W(6,'cair'), .5)
for k in range(9): P(klik(), W(6,'disulut') + k*(W(6,'cuma')-W(6,'disulut'))/9.6, .55); P(hiss(.14), W(6,'disulut',.06) + k*(W(6,'cuma')-W(6,'disulut'))/9.6, .45)
P(hiss(1.1), W(6,'cesss'), 1.1); P(trombone(), W(6,'cesss',.35), .3)
# 7 Ibu
P(tawa(.8, 1, 420), B[7]+.15, .5); P(thud(100,.15,.6), W(7,'lilin'), .6); P(pop(), W(7,'minyak',-.1), .65); P(pop(), W(7,'tepung',-.1), .65)
# 8 pabrik
P(hum(3.6), B[8]+.6, .3); P(whoosh(.35), W(8,'mi'), .3); P(fit(tuang(.25)*.6, thud(95,.2,.6)*.6), W(8,'digoreng',-.05), .7); P(desis(W(8,'kering')-W(8,'digoreng')+.1), W(8,'digoreng',.03), .9); P(sparkle_sfx(), W(8,'kering'), .5)
P(gesek(.5), W(8,'makanya'), .6); P(chime(1320,.5), W(8,'awet'), .5); P(ting(), W(8,'cepat'), .5); P(tuang(.3), W(8,'cepat',.05), .35)
# 9 panci potongan
P(gelembung_air(4.6), B[9], .4); P(squish(.5), W(9,'direbus'), .4)
for k, d in enumerate((0,.12,.22,.34,.45,.58)): P(drip(700+k*130), W(9,'minyaknya', d), .55)
P(chime(1046,.4), W(9,'ngambang'), .4); P(gesek(.7), W(9,'tepungnya'), .4); P(pluck(220), W(9,'keruh'), .5); P(sparkle_sfx(), W(9,'mengilap'), .55)
# 10 bakso
P(thud(120,.12,.6), B[10]+.1, .5); P(pop(), W(10,'bakso'), .5); P(drip(900), W(10,'ngambang'), .5); P(sparkle_sfx(), W(10,'ngambang',.1), .4); P(thud(85,.25,1), W(10,'nuduh'), .7); P(boing(), W(10,'nuduh',.1), .35); P(trombone(.6), W(10,'dililin',.1), .35)
# 11 kenyal
P(tick(), W(11,'rebus'), .5); P(whoosh(.3), W(11,'sekali',.2), .3); P(boing(), W(11,'kenyal'), .8); P(chime(1568,.5), W(11,'kenyal',.1), .4)
# 12 malam, lapar, curiga
P(fit(brrr(.8, .9), squish(.8, .5)), W(12,'lapar'), .8); P(pluck(196), W(12,'curiga'), .5); P(gelembung_air(1.6), W(12,'dia'), .4); P(tuang(.4), END-.75, .4)
whooshes([B[1], W(1,'tuh'), B[2], B[3], W(3,'dikasih'), B[5], W(5,'disulut',-.5), B[6], W(6,'disulut'), B[7], W(8,'makanya'), B[10], W(10,'tapi'), B[11], W(12,'tapi')])
selesai([(0, B[4], 's'), (B[4], B[7], 'p'), (B[7], B[12], 'p'), (B[12], END, 's')])
