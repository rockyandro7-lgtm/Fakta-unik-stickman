# Mitos Rumahan: lalat kamar mandi (lahir di lendir pipa, bukan masuk dari luar), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def byur(g=1.0): return fit(noise(.5, 1500, 7) * 1.0, squish(.25) * .7, thud(120,.15,.6)) * g
def tetes(n=4, g=1.0):
    out = np.zeros(int((n * .11 + .4) * SR))
    for k in range(n): place(out, drip(620 + 90 * ((k * 2) % 5)), k * .11, 1)
    return out * g
def dengung(dur=.6, f=230, g=1.0):
    n = int(dur * SR); t = T(n); return (np.sign(np.sin(2*np.pi*f*t + 3*np.sin(2*np.pi*7*t))) * .12 + np.sin(2*np.pi*f*2*t) * .1) * np.minimum(1, t/.08) * np.minimum(1, (dur-t)/.12) * g
def plak(g=1.0): return fit(noise(.07, 2200, 40) * 1.1, thud(150,.12,1), clang(900,.08) * .2) * g
def kwek(g=1.0):
    n = int(.17 * SR); t = T(n); f = 520 - 900 * t; s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .35 * np.exp(-t*12); out = np.zeros(int(.45*SR)); place(out, s, 0, 1); place(out, s, .2, .9); return out * g
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def mesin(dur, g=1.0):
    out = np.zeros(int((dur + .3) * SR)); k = 0
    while k * .24 < dur: place(out, fit(thud(88,.12,.8), clang(340,.08) * .3) if k % 2 == 0 else klik() * .7, k * .24, 1); k += 1
    return out * g
def lakban(dur=.5, g=1.0): return fit(noise(dur, 3300, 4) * .9, gesek(dur) * .5) * g
def gosok(g=1.0): return fit(noise(.16, 2600, 12) * .9, gesek(.16) * .5) * g
# 0 hook: tiga siraman
P(whoosh(.22), 0, .5); P(byur(), .1, .5); P(tetes(4), .35, .4); P(dengung(.5), .75, .4)
P(whoosh(.25), W(0,'disiram',-.16), .45); P(byur(), W(0,'disiram',.12), .45); P(whoosh(.25), W(0,'kali',-.16), .45); P(byur(), W(0,'kali',.12), .5)
P(fit(boing(), pluck(392)), W(0,'basah'), .45); P(tetes(5), W(0,'basah',.2), .45); P(fit(ting(), tawa(.35,2,620)*.5), W(0,'nggak'), .4)
# 1 kesel, bebek
for k in range(3): P(thud(95,.14,.9), W(1,'kesel',-.05)+k*.16, .5)
P(brrr(.4), W(1,'kesel'), .35); P(fit(pop(), tetes(3)*.6), W(1,'lalat',-.05), .5); P(dengung(.4), W(1,'lalat',.1), .35); P(kwek(), W(1,'bebek'), .6); P(tetes(3), W(1,'bebek',.25), .3)
# 2 sandal
P(langkah(2), W(2,'budi'), .35); P(whoosh(.35), W(2,'senjata',-.14), .5); P(fit(clang(700,.4)*.5, chime(392,.7), thud(80,.3,.9)), W(2,'senjata'), .6); P(sparkle_sfx(), W(2,'senjata',.12), .3)
TP = [W(2,'ditepok',.1), W(2,'satusatu',-.05), W(2,'satusatu',.3), W(2,'sandal',-.1), W(2,'sandal',.3)]
for k, h in enumerate(TP): P(whoosh(.16), h-.15, .35); P(plak(), h, .48); P(siul(700-60*k,260,.22), h+.05, .22)
P(gosok(), W(2,'sampai'), .4); P(gosok(), W(2,'sampai',.2), .4); P(fit(chime(784,.7), chime(988,.7), chime(1318,.7)), W(2,'bersih'), .45); P(sparkle_sfx(), W(2,'bersih',.1), .35)
# 3 nongol lagi
P(chime(659,.5), B[3]+.05, .35); P(siul(900,1300,.22), B[3]+.35, .2); P(langkah(3), W(3,'paginya'), .35); P(fit(pop(), boing()*.5), W(3,'nongol'), .55); P(dengung(.4), W(3,'nongol',.1), .4)
for k, h in enumerate([W(3,'lagi'), W(3,'malah'), W(3,'malah',.16), W(3,'nambah'), W(3,'nambah',.12), W(3,'nambah',.24)]): P(pop(480+70*k), h, .5)
P(dengung(.7, 250), W(3,'nambah',.1), .5); P(trombone(.45), W(3,'nambah',.1), .35)
# 4 jendela
P(knock(2,400), B[4]+.05, .35); P(pluck(330), W(4,'bilang'), .35); P(dengung(1.0, 240), W(4,'masuknya'), .45); P(whoosh(.3), W(4,'jendela',-.1), .4); P(pluck(440), W(4,'jendela'), .4)
P(gesek(.4), W(4,'jendelanya'), .5); P(fit(bang()*.5, thud(80,.3,1), clang(420,.25)*.3), W(4,'ditutup'), .6); P(knock(2,300), W(4,'ditutup',.15), .35)
P(langkah(2), W(4,'ventilasinya'), .35); P(lakban(.34), W(4,'dilakban',-.3), .65); P(lakban(.32), W(4,'dilakban',.05), .65); P(fit(klik(), chime(880,.5)), W(4,'dilakban',.38), .5)
# 5 sepuluh
P(siul(500,800,.35), B[5]+.05, .28)
for k in range(10): P(pop(430+50*k), W(5,'sepuluh',-.1)+k*.07, .5)
P(fit(thud(75,.3,1), bang()*.25), W(5,'ekor'), .55); P(dengung(1.2, 215), W(5,'ekor',.1), .45); P(fit(pluck(262), pluck(330), pluck(392)), W(5,'nempel'), .4); P(fit(pluck(294), pluck(370), pluck(440)), W(5,'santai'), .4); P(tawa(.4,2,620), W(5,'tembok'), .22)
# 6 air mendidih
P(gelembung_air(1.2), B[6]+.05, .5); P(tuang(1.1), W(6,'air',-.1), .7); P(hiss(1.0), W(6,'mendidih'), .5); P(tawa(.5,3,260), W(6,'ke'), .28)
P(chime(523,.6), W(6,'dua'), .4); P(jangkrik(1.0), W(6,'dua',.1), .8); P(fit(klik(), chime(587,.6)), W(6,'hari'), .4); P(siul(700,900,.3), W(6,'sepi'), .2)
for k in range(10): P(pop(430+50*k), W(6,'terus')+k*.06, .42)
P(dengung(.8, 225), W(6,'balik'), .5); P(trombone(.45), W(6,'lagi'), .38); P(thud(75,.3,1), W(6,'balik'), .45)
# 7 selotip
P(langkah(2), B[7]+.02, .4); P(lakban(1.1), W(7,'nempelin',.1), .6); P(fit(klik(), thud(120,.12,.8)), W(7,'lubang',.05), .5); P(pluck(392), W(7,'air'), .3)
for k in range(5): P(tick(), W(7,'tungguin')+k*.2, .5)
P(jangkrik(1.0), W(7,'tungguin'), .7); P(fit(chime(392,1.0)), W(7,'semalam'), .4)
# 8 penuh lalat
P(chime(659,.5), B[8]+.05, .35); P(langkah(2), B[8]+.2, .3); P(fit(boing(), pluck(294)), W(8,'selotipnya'), .4); P(riser(.5), W(8,'penuh',-.5), .35); P(fit(bang()*.4, thud(62,.4,1)), W(8,'penuh'), .7); P(dengung(.9, 260), W(8,'penuh'), .55)
P(whoosh(.35), W(8,'nempelnya',-.05), .45)
for k in range(5): P(squish(.1), W(8,'nempelnya',-.1)+k*.16, .5)
P(siul(260,760,.5), W(8,'bawah',-.15), .4)
# 9 jadi begini
P(chime(660,.6), B[9]+.05, .45); P(dengung(.5), W(9,'begini'), .3); P(fit(knock(1,220), thud(90,.2,.9)), W(9,'masuk',-.02), .55); P(fit(clang(260,.2)*.3, thud(80,.2,.8)), W(9,'luar'), .5)
P(siul(800,220,.7), W(9,'mereka',.05,1), .4); P(whoosh(.6), W(9,'mereka',0,1), .5); P(fit(pop(), squish(.2)), W(9,'lahir'), .55)
for k in range(4): P(drip(380+40*k), W(9,'di')+k*.22, .45)
P(dengung(.8, 240), W(9,'pipa'), .4)
# 10 lendir, telur
P(squish(.5), W(10,'dinding'), .6); P(squish(.5), W(10,'lendir'), .7); P(brrr(.4), W(10,'lendir',.1), .3)
for k in range(6): P(pop(700+60*k), W(10,'sabun',-.1)+k*.06, .35)
P(gesek(.35), W(10,'rambut'), .45); P(gelembung_air(.6), W(10,'sisa'), .35); P(dengung(.4), W(10,'situ'), .4)
for k in range(16): P(pop(520+26*k), W(10,'bertelur')+k*.1, .4)
P(riser(.6), W(10,'seratus',-.5), .3); P(fit(chime(523,.8), chime(659,.8), chime(784,.8), thud(75,.3,.9)), W(10,'seratus',.22), .5)
# 11 salah alamat
for h in [W(11,'ngebasmi'), W(11,'ngebasmi',.4), W(11,'tembok'), W(11,'tembok',.42)]: P(whoosh(.14), h-.14, .3); P(plak(), h, .45)
P(siul(700,180,.7), W(11,'padahal'), .4); P(whoosh(.6), W(11,'padahal',.05), .45); P(fit(bang()*.3, thud(64,.4,1)), W(11,'pabriknya'), .55); P(mesin(B[12]-W(11,'pabriknya')-.05), W(11,'pabriknya'), .6); P(hum(1.5,1,90), W(11,'pabriknya'), .35); P(clang(520,.6), W(11,'jalan'), .25)
# 12 disikat, tutup
P(whoosh(.35), W(12,'lendirnya',-.1), .4)
for k in range(9): P(gosok(), W(12,'lendirnya',.1)+k*.19, .6)
for k in range(4): P(squish(.14), W(12,'disikat')+k*.2, .45)
P(fit(chime(784,.6), chime(988,.6), chime(1318,.6)), W(12,'bersih'), .45); P(sparkle_sfx(), W(12,'bersih',.08), .35)
P(mesin(.6), W(12,'pabriknya'), .5); P(siul(420,70,.75), W(12,'langsung',.05), .45); P(fit(klik()*1.3, bang()*.4, thud(66,.4,1)), W(12,'tutup'), .8); P(clang(240,.5), W(12,'tutup',.05), .25)
# 13 dua minggu, males, loop
for k in range(7): P(tick(), B[13]+.1+k*.2, .35)
P(fit(chime(784,.5), chime(988,.5)), W(13,'sepi'), .4)
for k, f in enumerate([523,587,659,784]): P(pluck(f), W(13,'kamar')+k*.22, .35)
P(pluck(247), W(13,'terus'), .35); P(trombone(.4), W(13,'males'), .32); P(siul(500,300,.35), W(13,'nyikat'), .25)
P(dengung(1.1), W(13,'dan'), .5); P(fit(byur()*.4, tetes(2)), W(13,'pagi'), .4); P(whoosh(.25), END-.3, .45); P(riser(.5), END-.55, .3)
whooshes([B[1], W(1,'lalat',-.06), B[2], W(2,'ditepok',-.06), W(2,'sampai',-.06), B[3], W(4,'jendelanya',-.06), W(4,'ventilasinya',-.06), B[5], B[6], W(6,'dua',-.06), B[7], B[8], B[10], W(10,'di',-.06,1), B[11], B[12], B[13], W(13,'terus',-.06), W(13,'dan',-.06)])
selesai([(0, B[3], 'p'), (B[3], B[4], 's'), (B[4], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[9], 'p'), (B[9], B[11], 's'), (B[11], B[13], 'p'), (B[13], END, 'p')])
