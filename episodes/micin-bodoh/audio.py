# Mitos Rumahan: micin segunung, ulangan nol (glutamat sama ada di tomat, keju, air susu ibu; yang bikin nol buku yang nggak dibuka), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def curah(dur, g=1.0):                          # butiran dituang: srrrr
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 3200, 9000) * (.7 + .3 * np.sin(2 * np.pi * 23 * t)) * .34 * g * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .12)
def kertas(g=1.0): return fit(gesek(.22), noise(.12, 2600, 24) * .5) * g
def cap(g=1.0): return fit(thud(78, .28, 1), noise(.06, 700, 40) * .6) * g
def tingg(g=1.0): return fit(chime(1980, .7), chime(2970, .5) * .5, clang(1400, .2) * .18) * g
def kunyahk(g=1.0): return fit(crunch(), noise(.1, 1200, 30) * .4) * g
def pensil(g=1.0): return scribble(.2) * g
# 0 hook
P(curah(W(0,'besoknya')-.05), 0, .95); P(fit(pop(), thud(120,.15,.6)), 0, .5); P(siul(400,1300,1.6), .25, .3); P(sparkle_sfx(), W(0,'segunung'), .4); P(boing(), W(0,'masuk'), .35); P(fit(ting(), pop()), W(0,'bakso'), .4)
P(kertas(), W(0,'ulangannya'), .55); P(riser(.4), W(0,'nol',-.38), .3); P(cap(), W(0,'nol',.02), .9); P(trombone(.6), W(0,'nol',.12), .4)
# 1 tuh kan
P(langkah(2), B[1]+.05, .4); P(fit(whoosh(.25)*.6, tick()), W(1,'nunjuk'), .6); P(sparkle_sfx(), W(1,'mangkoknya'), .25); P(pluck(392), W(1,'tuh'), .45); P(pluck(330), W(1,'kan'), .45)
P(curah(1.9), W(1,'kebanyakan'), .7); P(siul(900,400,.7), W(1,'jadi'), .35); P(boing(), W(1,'bodoh'), .55); P(tawa(.4,1,420), W(1,'bodoh',.15), .2)
# 2 panik, seminggu
P(brrr(.6), W(2,'panik'), .5); P(siul(700,1300,.35), W(2,'panik'), .3)
for k in range(7): P(fit(pensil(), klik()*.7), W(2,'seminggu')+.02+k*(W(2,'micin')-W(2,'seminggu'))/7.02, .6)
P(gesek(.3), W(2,'nggak'), .45); P(fit(cap(), trombone(.3)*.3), W(2,'micin'), .6)
# 3 polos
for a in ('bakso','mi','telur'): P(whoosh(.25), W(3,a,-.06), .35); P(fit(ting(), thud(130,.14,.7)), W(3,a,.12), .5)
for k, f in enumerate((262, 233, 196)): P(pluck(f), W(3,'polos',0,k), .45)
P(trombone(.5), W(3,'polos',.1,2), .3); P(fit(gesek(.2), thud(110,.15,.7)), W(3,'rasanya'), .5)
for k in range(4): P(kunyahk(), W(3,'kardus')+k*.24, .65)
# 4 nol lagi
P(kertas(), W(4,'ulangan'), .55); P(ticks(.6), W(4,'lagi'), .35); P(riser(.4), W(4,'nol',-.38), .3); P(cap(), W(4,'nol',.02), .95); P(trombone(.6), W(4,'lagi',0,1), .42)
# 5 Rani
P(fit(chime(784,.4), chime(988,.4)), W(5,'rani'), .4)
for k in range(2): P(seruput(), W(5,'makan')+k*.45, .45)
P(gelembung_air(1.2), W(5,'panci'), .5); P(fit(clang(420,.3)*.4, thud(100,.2,.8)), W(5,'panci'), .5); P(whoosh(.3), W(5,'sama',-.05), .35); P(curah(.7), W(5,'micinnya'), .7); P(fit(ting(), ting()), W(5,'sama',0,1), .45)
P(kertas(), W(5,'dapet'), .5); P(cap(), W(5,'sembilan',.02), .75); P(fit(chime(784,.6), chime(988,.6), chime(1175,.7)), W(5,'sembilan',.06), .5); P(sparkle_sfx(), W(5,'puluh'), .4)
# 6 tas
P(knock(2,400), B[6]+.03, .4); P(pluck(220), W(6,'curiga'), .4); P(langkah(2), W(6,'terus'), .35); P(gesek(.45), W(6,'ngebuka'), .75); P(brrr(.35), W(6,'tas'), .3)
P(whoosh(.35), W(6,'buku'), .45); P(pop(), W(6,'buku',.2), .5); P(fit(gesek(.3), noise(.3,4200,9)*.5), W(6,'masih'), .5); P(ting(), W(6,'diplastikin'), .55); P(fit(gesek(.3), noise(.3,4200,9)*.5), W(6,'diplastikin',.2), .45); P(trombone(.5), W(6,'diplastikin',.35), .3)
# 7 jadi begini
P(chime(660,.6), B[7]+.05, .45); P(curah(.5), W(7,'rasa'), .4); P(sparkle_sfx(), W(7,'gurih'), .4); P(whoosh(.6), W(7,'datangnya',-.4), .4); P(fit(pop(), boing()), W(7,'glutamat'), .65); P(fit(chime(784,.5), chime(1046,.5)), W(7,'glutamat',.1), .4)
# 8 tomat keju asi
P(whoosh(.35), W(8,'tomat',-.2), .4); P(fit(pop(), pluck(523)), W(8,'tomat'), .7); P(whoosh(.35), W(8,'keju',-.25), .4); P(fit(pop(), pluck(659)), W(8,'keju'), .7); P(whoosh(.4), W(8,'air',-.3), .4); P(fit(pop(), pluck(784)), W(8,'air',.1), .7); P(tawa(.5,2,640), W(8,'ibu'), .3); P(tick(), W(8,'sama'), .35)
# 9 lidah
P(fit(drip(700), squish(.2)), B[9]+.3, .6); P(fit(drip(560), squish(.2)), B[9]+.48, .55)
for k in range(4): P(pluck(262 if k % 2 else 311), W(9,'bedain')+k*.22, .32)
P(pop(), W(9,'tomat'), .55); P(pop(), W(9,'micin'), .55); P(siul(900,500,.5), W(9,'micin',.15), .35); P(boing(), W(9,'micin',.2), .4)
# 10 air
P(fit(tuang(.4), ting()*.4), W(10,'gelas',-.1), .5); P(fit(tuang(.4), pop()*.4), W(10,'botol',-.1), .5); P(tuang(.9), W(10,'begitu',.1), .65)
for k in range(5): P(drip(500+40*(k%2)), W(10,'diminum')+k*.17, .5)
P(fit(chime(659,.5), chime(784,.5)), W(10,'samasama'), .45); P(drip(900), W(10,'air',0,2), .5)
# 11 pelakunya
P(kertas(), W(11,'yang'), .4); P(cap(), W(11,'nol'), .5); P(fit(chime(988,.6), chime(1318,.6)), W(11,'bukan'), .45); P(sparkle_sfx(), W(11,'micinnya'), .35)
P(fit(cap(), thud(60,.35,1)), W(11,'buku'), .5); P(hum(1.3,1,70), W(11,'nggak'), .45); P(siul(320,240,.7), W(11,'pernah'), .3); P(trombone(.6), W(11,'dibuka'), .35)
# 12 malam, loop
P(pluck(330), W(12,'janji'), .4); P(thud(90,.2,.7), W(12,'belajar'), .4); P(kertas(), W(12,'buka'), .65); P(tick(), W(12,'satu'), .4); P(langkah(3,.3), W(12,'abang'), .3); P(hum(1.2,1,95), W(12,'abang'), .3)
for a, d in (('lewat',0),): P(tingg(.7), W(12,a,d), .5)
for k in range(3): P(tingg(), W(12,'ting',-.01,k), .85)
P(boing(), W(12,'ting',.18,2), .35); P(fit(thud(120,.15,.7), ting()*.5), END-1.4, .5); P(whoosh(.35), END-1.0, .35); P(riser(.6), END-.62, .32); P(curah(.35), END-.36, .6)
whooshes([W(0,'besoknya',-.06), B[1], W(1,'kebanyakan',-.06), B[2], W(2,'seminggu',-.06), B[3], B[4], B[5], W(5,'panci',-.06), W(5,'dapet',-.06), B[6], W(6,'buku',-.06), B[8], B[9], B[10], W(10,'begitu',-.06), B[11], W(11,'tapi',-.06), W(12,'abang',-.06), W(12,'dan',-.35)])
selesai([(0, B[1], 'p'), (B[1], B[3], 's'), (B[3], B[5], 'p'), (B[5], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[10], 'p'), (B[10], B[11], 'p'), (B[11], B[12], 's'), (B[12], END, 'p')])
