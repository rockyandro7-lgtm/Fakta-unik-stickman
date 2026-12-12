# Mitos Rumahan: kutu rambut nggak hilang padahal keramas tiga kali sehari (kutu cari darah, kaki bercapit, pindah lewat kepala nempel), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung, HP ditulis "hape"
#   (12-12-2026, 71,2 dtk mentah, 547 kredit). Timing kata dari alignment hasil generate (142/142 kata).
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def gosok(dur=1.0, g=1.0):                       # menggosok rambut berbusa (skrek-skrek)
    out = np.zeros(int(dur*SR)+4000)
    for k in range(int(dur/.18)): place(out, gesek(.15), k*.18, .8 - .2*(k % 2))
    return lp(out, 2600) * g
def kaki(dur=.6, g=1.0): return ticks(dur, .055) * .6 * g   # kaki kecil merayap
# 0 hook
P(gosok(1.6), 0, .7); P(squish(.5), .1, .4); P(boing(), W(0,'kutu',.15), .35); P(thud(95,.2,.8), W(0,'hilanghilang'), .6); P(tawa(.6,1,900), W(0,'hilanghilang',.25), .3); P(gosok(1.5), W(0,'keramas'), .6)
for k in ('tiga','kali','sehari'): P(pop(), W(0,k), .65)
# 1 Budi ngeledek
P(tawa(.6,1,300), W(1,'ngeledek'), .4); P(whoosh(.3), W(1,'kutuan',-.1), .3); P(thud(85,.3,1), W(1,'jorok'), .8); P(boing(), W(1,'jorok',.1), .35)
P(ticks(.5,.07), W(1,'seminggu',-.1), .5); P(pop(), W(1,'sekali'), .6); P(chime(1568,.5), W(1,'aman'), .55)
# 2 sampo mahal, busa
P(whoosh(.35), W(2,'ganti'), .3); P(sparkle_sfx(), W(2,'mahal'), .6); P(chime(2093,.6), W(2,'mahal',.1), .35)
P(gosok(.9), W(2,'busanya'), .6); P(siul(400,1100,.7), W(2,'busanya',.2), .4); P(pop(), W(2,'segunung'), .6); P(chime(1320,.4), W(2,'segunung',.3), .35)
# 3 dibilas
P(fit(tuang(.75), noise(.6,700,6)*.4), W(3,'dibilas'), .9); P(drip(), W(3,'dibilas',.6), .6); P(thud(100,.15,.7), W(3,'kutunya'), .6); P(trombone(.7), W(3,'lengkap'), .35); P(sparkle_sfx(), W(3,'wangi'), .5)
# 4 berenang + pulang
P(fit(tuang(.5), thud(70,.25,.8)), W(4,'berenang',-.1), .7); P(tuang(.4), W(4,'seharian',-.2), .5); P(tuang(.4), W(4,'seharian',.25), .45); P(langkah(8,.2), W(4,'pulangpulang'), .6); P(tawa(.6,1,900), W(4,'ikut'), .35)
# 5 sofa
P(pluck(262), B[5]+.1, .4); P(pop(), W(5,'nonton'), .45); P(knock(1,420), W(5,'nempel',.08), 1.0); P(kaki(.4), W(5,'nempel',.2), .7); P(boing(), W(5,'kepala',0,1), .35)
# 6 seminggu kemudian
P(ticks(1.0,.14), B[6]+.05, .6); P(gosok(1.2), W(6,'yang'), .5); P(pop(), W(6,'jadi',.1), .6); P(thud(85,.3,1), W(6,'dua'), .8); P(trombone(.6), W(6,'dua',.05), .3)
# 7 sisir serit
P(whoosh(.4), W(7,'ngeluarin'), .35); P(clang(1200,.5), W(7,'serit'), .35); P(sparkle_sfx(), W(7,'serit',.1), .4); P(tuang(.4), W(7,'basah'), .45); P(gesek(.9), W(7,'disisir'), .9)
for k in ('kutunya','nyangkut','satusatu'): P(klik(), W(7,k), .9); P(siul(1400,700,.25), W(7,k,.05), .35)
# 8 dunia rambut
P(pluck(196), W(8,'peduli'), .45); P(squish(.3), W(8,'kotor'), .5); P(chime(1760,.4), W(8,'wangi'), .4); P(kaki(.7), W(8,'yang'), .8); P(thud(80,.25,.9), W(8,'darah'), .7); P(seruput(.6), W(8,'darah',.15), .7); P(heartbeat(), W(8,'kulit'), .5)
# 9 capit
for d in (0,.12,.24): P(klik(), W(9,'capit',d), .8)
P(boing(), W(9,'pegangan'), .3); P(squish(.6), W(9,'disampoin'), .6); P(fit(tuang(1.2), noise(1.0,700,3)*.35), W(9,'diguyur'), .9); P(crack(.3), W(9,'pegangan',0,1), .7); P(chime(1046,.4), W(9,'kencang'), .35)
# 10 loncat, terbang, merayap, jembatan
P(boing(), W(10,'loncat',-.1), .45); P(pluck(131), W(10,'loncat',.2), .6); P(brrr(.5,.8), W(10,'terbang',-.1), .5); P(pluck(131), W(10,'terbang',.25), .6); P(kaki(1.0), W(10,'cuma'), .9)
P(knock(1,420), W(10,'nempel',.05), 1.0); P(kaki(1.6), W(10,'nempel',.2), .8); P(chime(1320,.5), W(10,'jembatannya'), .5)
# 11 diulang
for x in (W(11,'diulang',-.1), W(11,'tiga',-.05), W(11,'telurnya',-.1)): P(gesek(.5), x, .9); P(pop(), x, .4)
P(sparkle_sfx(), W(11,'habis'), .6)
# 12 bersih, selfie, loop
P(chime(1568,.6), W(12,'bersih',-.1), .5); P(sparkle_sfx(), W(12,'bersih'), .5); P(pop(), W(12,'selfie'), .5); P(fit(klik(), noise(.08,2500,50)), W(12,'kepala',-.25), 1.0); P(knock(1,420), W(12,'kepala',.2), .9); P(kaki(.8), W(12,'nempel',.05), .9); P(trombone(.5), W(12,'nempel',.1), .25); P(gosok(.8), END-.95, .6)
whooshes([B[1], W(1,'padahal'), B[2], B[3], W(4,'pulangpulang'), B[6], B[7], W(7,'disisir'), B[10], B[11], B[12], W(12,'terus'), W(12,'dan')])
selesai([(0, B[5], 'p'), (B[5], B[7], 's'), (B[7], B[8], 'p'), (B[8], B[11], 's'), (B[11], END, 'p')])
