# Mitos Rumahan: ular lewat di atas garam (bersisik dan kering; yang menarik ular = tikus + sampah), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung
#   (14-12-2026, 70,6 dtk mentah, 511 kredit). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def melata(dur=1.0, g=1.0):                     # badan ular bergeser di lantai
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 700, 3600) * (.35 + .65 * np.sin(2 * np.pi * 2.6 * t) ** 2) * np.minimum(1, t / .12) * np.minimum(1, (dur - t) / .2) * .34 * g
def taburan(dur=.8, g=1.0):                     # garam ditabur
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 3800) * .22
    for k in range(int(dur * 70)): i = rng.integers(0, max(1, n - 200)); x[i:i+200] += noise(.02, 4200, 260)[:200] * rng.uniform(.1, .5)
    return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .15) * g
def desisU(dur=.45, g=1.0): return desis(dur) * g
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def hujan(dur, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 7000) * .22 * g * np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .5)
def guntur(g=1.0):
    n = int(1.3 * SR); t = T(n); return lp(rng.standard_normal(n), 180) * np.exp(-t * 2.6) * 2.0 * g + fit(bang(), np.zeros(n)) * .25 * g
# 0 hook
P(melata(2.6), .0, 1.0); P(boing(), .04, .4); P(desisU(.4), .12, .5); P(pop(), W(0,'malah'), .4); P(siul(500,900,.35), W(0,'lewat'), .35); P(taburan(.4), W(0,'garam'), .5); P(jangkrik(2.4), .4, .5); P(desisU(.35), W(0,'ditabur'), .4); P(fit(ting(), pop()), W(0,'budi'), .4)
# 1 bingung, kurang banyak
P(pluck(220), B[1]+.05, .5); P(pluck(262), W(1,'lho'), .45); P(pop(), W(1,'ular',-.1), .45); P(desisU(.4), W(1,'ular',.1), .4); P(brrr(.35), W(1,'takut'), .45); P(whoosh(.25), W(1,'rani',-.05), .3)
P(fit(boing(), pop()), W(1,'kurang'), .5); P(siul(400,900,.35), W(1,'banyak'), .35); P(tawa(.5,1,480), W(1,'kali'), .35)
# 2 sekilo, pagar, lewat lagi
P(chime(660,.5), B[2]+.08, .4); P(fit(thud(90,.22,.9), taburan(.3)), W(2,'sekilo',-.05), .75); P(taburan(1.5), W(2,'muterin'), .9)
for k in range(7): P(langkah(), W(2,'muterin',.05)+k*.2, .35)
P(sparkle_sfx(), W(2,'pagar',.1), .4); P(melata(1.6), W(2,'ularnya'), 1.0); P(desisU(.4), W(2,'ularnya',.15), .5); P(trombone(.6), W(2,'lewat',.1), .32); P(boing(), W(2,'lagi'), .35)
# 3 lima kilo, salju
P(chime(740,.5), B[3]+.08, .4); P(siul(1300,400,.6), B[3]+.35, .3); P(fit(thud(70,.4,1.2), bang()*.5), W(3,'lima'), .85); P(taburan(.9), W(3,'terasnya'), 1.0); P(fit(whoosh(.5), chime(1320,.7)*.5), W(3,'putih',-.15), .5); P(tawa(.4,1,430), W(3,'semua'), .3)
P(brrr(.8,.5), W(3,'kayak'), .4)
for k, f in enumerate((1568, 1319, 1760, 1480)): P(chime(f,.5), W(3,'habis')+k*.2, .28)
P(pop(), W(3,'kayak',.02), .5)
# 4 hujan, larut
P(jangkrik(.9), B[4], .6); P(guntur(), W(4,'hujan'), .7); P(hujan(3.4), W(4,'hujan'), .95); P(gelembung_air(.5), W(4,'garamnya',.1), .5); P(desis(.7), W(4,'larut'), .5); P(siul(900,300,.6), W(4,'habis'), .35)
for k in range(3): P(drip(500+90*k), W(4,'nggak')+k*.2, .5)
P(trombone(.5), W(4,'bersisa'), .3)
# 5 Ibu turun tangan
P(chime(880,.5), B[5]+.05, .4)
for k in range(5): P(langkah(), B[5]+.15+k*.2, .5)
P(fit(thud(90,.2,.9), chime(523,.7)*.5), W(5,'turun'), .6); P(pluck(330), W(5,'tapi'), .4); P(fit(brrr(.25), knock(1,300)*.6), W(5,'garam'), .55); P(ting(), W(5,'sekali'), .4)
# 6 beres-beres
P(gesek(.8), W(6,'kardus'), .8)
for k in range(3): P(thud(130,.1,.7), W(6,'dibuang',-.1)+k*.14, .6)
P(whoosh(.3), W(6,'sampah',-.1), .35); P(fit(clang(330,.5), knock(1,420)), W(6,'ditutup',.04), .6); P(desis(.3), W(6,'celah'), .35); P(tick(), W(6,'bawah'), .4); P(gesek(.5), W(6,'pintu'), .7); P(squish(.3), W(6,'disumpal'), .6); P(fit(ting(), chime(1046,.5)*.5), W(6,'disumpal',.35), .5)
# 7 ular datang lagi
P(jangkrik(2.6), B[7]+.1, .7); P(melata(2.2), W(7,'ular'), 1.0); P(desisU(.4), W(7,'datang'), .55); P(riser(.5), W(7,'nyari',-.4), .25); P(desisU(.25), W(7,'nyari'), .4); P(knock(2,700), W(7,'masuk'), .5); P(siul(420,330,.4), W(7,'nggak'), .3); P(boing(), W(7,'ada'), .35); P(melata(1.0), W(7,'terus'), 1.0); P(fit(sparkle_sfx(), chime(880,.6)*.5), W(7,'pergi'), .45)
# 8 bekicot
P(chime(660,.6), B[8]+.05, .45); P(squish(.5), W(8,'yang'), .5); P(squish(.35), W(8,'tahan'), .45); P(fit(brrr(.3), siul(900,1500,.25)), W(8,'bekicot'), .5); P(pop(), W(8,'bekicot',-.03), .4)
for k in range(6): P(drip(480+60*(k%3)), W(8,'kulitnya')+k*.16, .55)
P(gelembung_air(.5), W(8,'basah'), .5)
# 9 sisik, pasir, sepatu
for k in range(8): P(knock(1,1500+90*(k%3)), B[9]+.35+k*.24, .4)
P(chime(988,.4), W(9,'sisik'), .35); P(fit(knock(2,900), thud(110,.1,.5)), W(9,'rapat'), .5); P(desis(.3), W(9,'kering'), .4); P(melata(1.4), W(9,'jalan'), 1.0)
for k, f in enumerate((784, 988, 1175)): P(pluck(f), W(9,'garam')+k*.18, .35)
for k in range(8): P(fit(langkah(), taburan(.12)*.6), W(9,'rasanya',.1)+k*.31, .6)
P(hujan(1.4,.35), W(9,'rasanya'), .4); P(fit(pop(), ting()), W(9,'sepatu'), .5)
# 10 bukan kamu, tikus, sampah
P(desisU(.4), B[10]+.1, .5); P(brrr(.3), W(10,'bukan'), .45); P(fit(pop(), brrr(.2)), W(10,'nyariin'), .4); P(melata(2.4), W(10,'ngikutin',-.3), .8); P(cit(), W(10,'tikus'), .5); P(whoosh(.25), W(10,'tikus',-.08), .4); P(ticks(1.0,.07), W(10,'tikusnya'), .5); P(cit(), W(10,'tikusnya',.1), .4); P(fit(whoosh(.25), clang(240,.3)*.4), W(10,'sampah',-.1), .5)
# 11 dua minggu, numpuk lagi, loop
for k in range(14): P(tick(), B[11]+.05+k*.062, .4)
P(fit(thud(100,.18,.8), chime(1046,.6)*.6), W(11,'aman'), .55); P(pluck(294), W(11,'sampai'), .4)
for k in range(5): P(thud(140-8*k,.1,.8), W(11,'numpuk')+k*.2, .65)
P(tawa(.4,1,430), W(11,'teras'), .3); P(taburan(1.3), W(11,'naburin',-.2), .95); P(chime(880,.5), W(11,'tenang'), .35); P(jangkrik(1.2), W(11,'malamnya'), .7); P(melata(1.1), END-1.15, .9); P(riser(.6), END-.62, .3)
whooshes([B[1], W(1,'rani',-.06), B[2], W(2,'muterin',-.06), W(2,'ularnya',-.06), B[3], W(3,'terasnya',-.06), B[4], B[6], W(6,'tempat',-.06), W(6,'celah',-.06), B[9], W(9,'jalan',-.05), W(9,'rasanya',-.06), B[10], W(10,'dia',-.06,1), W(11,'sampai',-.06), W(11,'terus',-.06), W(11,'malamnya',-.04)])
selesai([(0, B[2], 's'), (B[2], B[4], 'p'), (B[4], B[5], 's'), (B[5], B[7], 'p'), (B[7], B[8], 's'), (B[8], B[11], 'p'), (B[11], W(11,'malamnya'), 'p'), (W(11,'malamnya'), END, 's')])
