# Mitos Rumahan: beras jalan sendiri padahal toples rapat (telur kutu sudah di dalam butir), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (14-12-2026, 73,5 dtk mentah, 564 kredit). Timing kata dari Scribe (0 kredit, 151/151 kata) karena alignment hasil generate tidak keluar.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def kresek(dur=.8, g=1.0):                      # beras bergeser
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 2600) * .16
    for k in range(int(dur * 60)): i = rng.integers(0, max(1, n - 300)); x[i:i+300] += noise(.02, 3200, 200)[:300] * rng.uniform(.2, .8)
    return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .12) * g
def kaki(dur=.6, g=1.0): return ticks(dur, .045, g) * .6     # kaki kutu berlari
def lakban(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 4200) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 46 * t))) * np.minimum(1, t / .03) * .4 * g
def rantai(g=1.0):
    out = np.zeros(int(.5 * SR))
    for k in range(8): place(out, chime(2400 + 300 * (k % 3), .08), k * .045, .4)
    return out * g
# 0 hook
P(kresek(1.5), .0, .75); P(boing(), .04, .4); P(kaki(1.2), .1, .5); P(pop(), W(0,'jalan'), .45); P(siul(500,900,.35), W(0,'sendiri'), .35); P(brrr(.7,.6), W(0,'toplesnya'), .45); P(gesek(.5), W(0,'toplesnya',.1), .5); P(fit(knock(1,700), thud(110,.15,.7)), W(0,'rapat'), .6)
# 1 kaca pembesar, kutu
P(whoosh(.3), W(1,'ngintip',-.1), .4); P(ting(), W(1,'ngintip',.1), .4); P(riser(.3), W(1,'itu',-.25), .28); P(fit(pop(), squish(.2)), W(1,'kutu',-.05), .8); P(kaki(.6), W(1,'kutu',.05), .8); P(bang(), W(1,'kutu'), .2); P(kresek(.9), W(1,'isinya'), .7); P(kaki(1.0), W(1,'isinya'), .9); P(siul(1500,700,.35), W(1,'semua'), .35)
# 2 bingung
P(pluck(220), B[2]+.05, .5); P(pluck(262), W(2,'bingung'), .45)
for k in range(4): P(fit(whoosh(.2)*.5, knock(1,1300)*.7), W(2,'masuk',.3)+k*.12, .5)
P(hum(1.0,1,170), W(2,'nggak',-.1), .3); P(chime(1760,.3), W(2,'lubangnya'), .35); P(brrr(.25), W(2,'sekali'), .4)
# 3 dibuang, beli baru, bersih
P(kresek(.5), B[3]+.1, .9); P(fit(bang()*.5, clang(260,.4)*.5), W(3,'dibuang',.15), .5); P(siul(1000,400,.3), W(3,'beli'), .3); P(fit(thud(85,.3,1.1), kresek(.25)), W(3,'baru',-.04), .8); P(pluck(330), W(3,'kali'), .35)
for k in range(5): P(kresek(.14), W(3,'dicek')+k*.2, .5)
P(sparkle_sfx(), W(3,'bersih'), .5); P(fit(knock(1,500), thud(100,.15,.7)), W(3,'bersih',-.03), .55)
for k in range(3): P(ting(), W(3,'nggak')+k*.25, .28)
P(chime(1320,.4), W(3,'seekor'), .35)
# 4 dilakban, digembok, dijagain
P(lakban(.75), W(4,'dilakban',-.1), .8); P(pop(), W(4,'dilakban',.65), .4); P(rantai(), W(4,'digembok',-.2), .55); P(fit(klik(), knock(1,480), thud(100,.18,.8)), W(4,'digembok',.31), .85)
P(klik(), W(4,'dijagain'), .55)
for k in range(8): P(tick(), W(4,'malam',-.3)+k*.16, .4)
P(pluck(165), W(4,'senter'), .4); P(whoosh(.35), W(4,'nggak',-.1), .25); P(siul(420,330,.5), W(4,'yang'), .25); P(ticks(.5,.12), W(4,'lewat',-.2), .3)
# 5 sebulan, utuh, jalan lagi
for k in range(12): P(gesek(.07), B[5]+.02+k*.085, .6)
P(fit(chime(880,.5), thud(90,.15,.6)), W(5,'kemudian',.35), .4); P(ting(), W(5,'lakbannya'), .45); P(fit(knock(1,500), thud(100,.18,.8)), W(5,'utuh'), .6); P(riser(.5), W(5,'jalan',-.5), .3); P(kresek(1.0), W(5,'berasnya',.2), .95); P(kaki(1.0), W(5,'jalan'), .9); P(bang(), W(5,'jalan',.05), .25); P(trombone(.6), W(5,'lagi'), .3)
# 6 nuduh, sebutir beras
P(fit(whoosh(.2), pop()), W(6,'nuduh',-.05), .5); P(boing(), W(6,'rani'), .4); P(pluck(294), W(6,'ibu'), .4); P(kresek(.25), W(6,'ngambil'), .6); P(ting(), W(6,'sebutir'), .4); P(whoosh(.35), W(6,'kelihatan',-.1), .35); P(sparkle_sfx(), W(6,'mulus'), .45); P(chime(660,.6), W(6,'lihat'), .35)
# 7 jebol
for k in range(4): P(crack(.12), B[7]+.05+k*.12, .5)
P(brrr(.5), B[7]+.05, .45); P(fit(crack(.3), bang()*.5, crunch()), W(7,'jebol'), .8); P(pop(), W(7,'dalam'), .4); P(squish(.35), W(7,'dan'), .6); P(kaki(1.0), W(7,'keluar'), 1.0); P(boing(), W(7,'seekor'), .35); P(fit(pop(), ting()), W(7,'kutu'), .45)
# 8 jadi begini
P(chime(660,.6), B[8]+.05, .45); P(kaki(1.2), W(8,'kutunya'), .6)
for k in (.2, .6, 1): a, b = W(8,'kutunya'), W(8,'masuk',.3); P(knock(1,1200), a+(b-a)*k, .6)
P(fit(brrr(.25), knock(1,300)*.5), W(8,'nggak'), .5); P(whoosh(.3), W(8,'dia',-.1), .35); P(hum(1.4,1,190), W(8,'dalam',-.2), .35)
for k in range(5): P(chime(700+110*k,.25), W(8,'dalam')+k*.11, .32)
P(pluck(196), W(8,'awal'), .5)
# 9 induk ngelubangin
P(kaki(.6), B[9]+.05, .8)
for k in range(7): P(fit(knock(1,1500)*.6, crack(.08)), W(9,'ngelubangin')+k*.2, .55)
P(fit(pop(), squish(.2)), W(9,'telur',-.25), .8); P(drip(500), W(9,'telur',-.22), .6); P(kaki(.4), W(9,'terus'), .7)
for k in range(3): P(squish(.14), W(9,'ditambal',-.2)+k*.18, .6)
P(sparkle_sfx(), W(9,'lagi'), .45); P(fit(ting(), chime(1320,.6)*.6), W(9,'mulus'), .5)
# 10 ngunci rumah, maling di kolong
for k in range(4): P(fit(klik(), knock(1,480)), W(10,'ngunci')+k*.2, .5)
P(chime(988,.4), W(10,'rapatrapat'), .35); P(siul(700,300,.5), W(10,'padahal'), .3); P(bang(), W(10,'malingnya'), .22)
P(hum(.8,1,48), W(10,'tidur',-.1), .6); P(siul(300,500,.5), W(10,'tidur',.5), .25); P(trombone(.6), W(10,'kolong'), .3)
# 11 freezer
P(gesek(.2), W(11,'beras'), .45); P(fit(klik(), whoosh(.3)), W(11,'masukin',-.1), .5); P(thud(90,.2,.8), W(11,'freezer',.2), .6); P(fit(thud(80,.25,1), knock(1,350)), W(11,'empat',-.05), .7)
for k in range(4): P(fit(tick(), chime(900+120*k,.2)), W(11,'empat')+k*.16, .5)
P(sparkle_sfx(), W(11,'biar'), .4); P(crack(.4), W(11,'telurnya'), .5); P(siul(1500,900,.5), W(11,'telurnya'), .22); P(fit(brrr(.3), thud(90,.2,.8)), W(11,'mati'), .55); P(whoosh(.25), W(11,'ditutup',-.1), .35); P(fit(knock(1,600), thud(95,.25,1)), W(11,'rapat'), .75); P(ting(), W(11,'rapat',.1), .4)
# 12 penuh es krim
P(pluck(330), B[12]+.02, .45); P(fit(klik(), whoosh(.25)), W(12,'freezernya',-.1), .5); P(fit(bang()*.4, pop()), W(12,'penuh'), .5)
for k in range(4): P(thud(150,.08,.6), W(12,'penuh',.35)+k*.09, .6)
P(seruput(.4), W(12,'rani'), .5); P(tawa(.5,1,480), W(12,'rani',.1), .3); P(kresek(1.0), W(12,'jadi',.1), .65); P(fit(knock(1,600), thud(95,.22,.9)), W(12,'toples',.1), .7)
for k in range(8): P(gesek(.07), W(12,'sebulan')+k*.055, .5)
P(riser(.6), END-.62, .35); P(kresek(.5), END-.5, .8)
whooshes([B[1], W(1,'isinya',-.04), B[2], B[3], W(3,'beli',-.06), W(3,'dicek',-.08), B[4], B[5], W(5,'lakbannya',-.06), W(5,'berasnya',-.06), B[6], W(6,'ibu',-.06), B[8], B[10], W(10,'padahal',-.06), B[11], W(11,'baru',-.06,1), W(12,'jadi',-.06), W(12,'sebulan',-.04)])
selesai([(0, B[3], 's'), (B[3], B[5], 'p'), (B[5], B[8], 's'), (B[8], B[11], 'p'), (B[11], W(12,'sebulan'), 'p'), (W(12,'sebulan'), END, 's')])
