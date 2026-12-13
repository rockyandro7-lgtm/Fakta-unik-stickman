# Mitos Rumahan: HP basah dikubur di beras (airnya di dalam, berasnya di luar; yang merusak = air ketemu listrik), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung,
#   "HP" ditulis "hape" (14-12-2026, 72,0 dtk mentah, 532 kredit). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def kresek(dur=.8, g=1.0):                      # beras bergeser
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 2600) * .16
    for k in range(int(dur * 60)): i = rng.integers(0, max(1, n - 300)); x[i:i+300] += noise(.02, 3200, 200)[:300] * rng.uniform(.2, .8)
    return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .12) * g * .6
def byur(g=1.0):
    n = int(.9 * SR); t = T(n); return (bp(rng.standard_normal(n), 300, 5200) * np.exp(-t * 4.2) * .7 + np.sin(2 * np.pi * (170 - 90 * t) * t) * np.exp(-t * 9) * .6) * g
def angin(dur, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1500) * (.8 + .2 * np.sin(2 * np.pi * 9 * t)) * .3 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .25)
def nyala(g=1.0):                               # nada HP menyala
    out = np.zeros(int(.8 * SR))
    for k, f in enumerate((784, 988, 1319)): place(out, chime(f, .5), k * .11, .6)
    return out * g
def zap(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n); return (np.sign(np.sin(2 * np.pi * 118 * t)) * .3 + hp(rng.standard_normal(n), 2500) * .35) * (rng.uniform(0, 1, n // 400 + 1).repeat(400)[:n] > .35) * np.exp(-t * 4) * g
# 0 hook
P(fit(thud(95,.2,.8), kresek(.4)), .02, .7); P(boing(), .05, .35); P(kresek(1.0), W(0,'dikubur',-.05), .9); P(squish(.25), W(0,'di'), .4); P(chime(660,.5), W(0,'tiga'), .4); P(tick(), W(0,'hari'), .4); P(pop(), W(0,'airnya',-.1), .5); P(seruput(.6), W(0,'kesedot',-.05), .6); P(sparkle_sfx(), W(0,'kesedot',.2), .3)
# 1 kolam
P(tawa(.5,1,430), B[1]+.1, .35); P(brrr(.35), W(1,'rebutan'), .45); P(gesek(.35), W(1,'rebutan',.1), .5); P(fit(klik(), chime(1760,.25)), W(1,'foto',-.04), .6); P(siul(1300,300,.6), W(1,'hp',.1), .4); P(byur(), W(1,'nyebur',.03), .75); P(byur(.8), W(1,'nyebur',.1), .6); P(gelembung_air(.8), W(1,'duaduanya'), .65); P(trombone(.6), W(1,'duaduanya',.1), .3)
# 2 Rani
P(fit(brrr(.25), knock(1,300)*.5), W(2,'nggak'), .5); P(gesek(.4), W(2,'beras'), .55); P(whoosh(.2), W(2,'langsung'), .3); P(fit(klik(), knock(1,600)), W(2,'dimatiin',.12), .75); P(siul(900,300,.35), W(2,'dimatiin',.18), .3)
for k in range(4): P(gesek(.2), W(2,'dilap')+k*.19, .55)
P(fit(knock(1,500), thud(110,.12,.6)), W(2,'diberdiriin',.25), .6); P(fit(klik(), np.zeros(10)), W(2,'kipas',-.25), .5); P(angin(1.2), W(2,'kipas',-.2), .9); P(drip(520), W(2,'kipas',.15), .4)
# 3 ngeledek
P(tawa(.5,1,380), B[3]+.1, .4); P(pop(), W(3,'semua'), .45)
for k in range(4): P(pluck(220+40*k), W(3,'semua')+k*.28, .35)
P(drip(450), W(3,'hp'), .45); P(fit(kresek(.4), pop()), W(3,'beras',-.08), .7); P(fit(chime(523,.6), chime(659,.6)), W(3,'beras'), .4)
# 4 hari pertama
P(chime(660,.5), B[4]+.08, .4); P(pluck(262), W(4,'penasaran'), .4); P(kresek(.8), W(4,'digali',-.15), .95); P(klik(), W(4,'dinyalain',.1), .55); P(brrr(.4,.5), W(4,'dinyalain',.15), .4); P(nyala(), W(4,'nyala',-.03), .6); P(sparkle_sfx(), W(4,'nyala',.1), .35); P(kresek(.6), W(4,'dikubur'), .9); P(thud(100,.15,.7), W(4,'lagi'), .45)
# 5 hari kedua
P(chime(740,.5), B[5]+.08, .4); P(kresek(.6), W(5,'digali',-.1), .9); P(zap(.35), W(5,'layarnya'), .35)
for k in range(5): P(tick(), W(5,'kedipkedip')+k*.12, .5)
P(zap(.45), W(5,'kedipkedip'), .4); P(siul(700,300,.4), W(5,'kedipkedip',.2), .25); P(whoosh(.3), W(5,'berasnya'), .35); P(kresek(1.3), W(5,'ditambah',-.1), 1.0); P(thud(75,.3,1.1), W(5,'sekarung'), .7)
# 6 hari ketiga
P(chime(830,.5), B[6]+.08, .4); P(angin(1.2), B[6]+.05, .7); P(riser(.5), W(6,'nyala',-.5), .3); P(nyala(), W(6,'nyala',-.03), .75); P(sparkle_sfx(), W(6,'kayak'), .4); P(tawa(.4,1,480), W(6,'biasa'), .3)
# 7 mati total
P(pluck(196), B[7]+.05, .45); P(kresek(.5), W(7,'budi'), .7); P(fit(thud(70,.4,1.2), bang()*.4), W(7,'mati'), .75); P(trombone(.8), W(7,'total'), .35); P(whoosh(.25), W(7,'dari'), .35); P(ting(), W(7,'lubang'), .4)
for k in range(4): P(knock(1,900), W(7,'casannya')+k*.13, .45)
P(kresek(1.0), W(7,'keluar',-.05), 1.0); P(boing(), W(7,'beras'), .35)
# 8 jadi begini
P(chime(660,.6), B[8]+.05, .45); P(hum(.8,1,180), W(8,'airnya',-.3), .3); P(gelembung_air(.9), W(8,'ada'), .65)
for k in range(6): P(pop(), W(8,'berasnya',-.05)+k*.07, .38)
P(brrr(.4), W(8,'nempel',.2), .35); P(byur(.7), W(8,'kebanjiran',-.05), .6); P(gelembung_air(.6), W(8,'kebanjiran',.3), .5); P(pluck(262), W(8,'tapi'), .4)
for k in range(4): P(gesek(.22), W(8,'dipel',-.1)+k*.24, .6)
P(tawa(.4,1,400), W(8,'terasnya',.2), .3)
# 9 air ketemu listrik
P(hum(1.8,1,110), B[9], .4); P(drip(480), W(9,'air'), .6); P(zap(.2), W(9,'ketemu'), .35); P(riser(.35), W(9,'listrik',-.35), .35); P(zap(.6), W(9,'listrik'), .8); P(fit(crack(.2), bang()*.5), W(9,'listrik'), .45)
for w_, o in (('nyalain',0), ('ngecek',0), ('karat',.1)): P(klik(), W(9,w_,o), .7); P(zap(.35), W(9,w_,o+.04), .5); P(crack(.25), W(9,w_,o+.12), .45)
P(squish(.6), W(9,'makin'), .5); P(siul(500,200,.6), W(9,'nyebar'), .3)
# 10 empat langkah
P(chime(660,.4), B[10]+.05, .35); P(fit(klik(), knock(1,600)), W(10,'matiin',.1), .75); P(whoosh(.25), W(10,'jangan'), .35); P(fit(brrr(.3), knock(1,300)*.6), W(10,'dicas'), .6); P(whoosh(.35), W(10,'lubangnya',-.1), .4); P(pluck(392), W(10,'hadap'), .45)
for k in range(5): P(drip(520-20*k), W(10,'bawah',.05)+k*.13, .5)
P(angin(1.4), W(10,'terus'), .95); P(fit(ting(), chime(1046,.6)), W(10,'angin'), .5)
# 11 HP baru, nyebur lagi, loop
P(fit(pop(), gesek(.2)), W(11,'beli'), .5); P(nyala(), W(11,'baru',-.05), .6); P(sparkle_sfx(), W(11,'baru',.1), .4)
for k in range(7): P(tick(), W(11,'seminggu')+k*.1, .4)
P(siul(1300,300,.35), W(11,'nyebur',-.32), .4); P(byur(), W(11,'nyebur',.03), .85); P(trombone(.5), W(11,'lagi',.1), .3); P(knock(2,600), W(11,'rani'), .45); P(siul(420,330,.5), W(11,'nggak'), .25); P(riser(.6), END-.62, .35); P(kresek(.4), END-.42, .5)
whooshes([B[1], B[2], W(2,'hpnya',-.06), W(2,'terus',-.06), B[3], W(3,'semua',-.06), B[5], W(5,'berasnya',-.06), B[6], B[7], W(8,'kayak',-.06), W(9,'tiap',-.06), B[10], W(11,'seminggu',-.06), W(11,'dan',-.06), W(11,'jadi',-.04)])
selesai([(0, B[2], 's'), (B[2], B[4], 'p'), (B[4], B[6], 's'), (B[6], B[7], 'p'), (B[7], B[8], 's'), (B[8], B[11], 'p'), (B[11], W(11,'jadi'), 'p'), (W(11,'jadi'), END, 's')])
