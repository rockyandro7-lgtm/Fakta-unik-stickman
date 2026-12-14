# Mitos Rumahan: tempe bintik hitam (jamur tempe yang dekat lubang plastik tua duluan; bukan busuk), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def titik(f=620, g=1.0): return fit(pop(f), tick() * .5) * g
def piring(g=1.0): return fit(clang(1250, .25) * .35, ting() * .5, thud(150, .1, .5)) * g
def plastik(g=1.0): return fit(gesek(.3) * .7, noise(.35, 4200, 9) * .6) * g
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def kokok(g=1.0):
    out = np.zeros(int(.95 * SR)); place(out, siul(620, 900, .18), 0, 1); place(out, siul(880, 760, .14), .2, 1); place(out, siul(900, 1150, .22), .36, 1); place(out, siul(1150, 620, .36), .58, 1); return out * .6 * g
def tumbuh(dur=.8, g=1.0): return (siul(260, 760, dur) * .6) * g
# 0 hook
P(desis(B[1]+.2), 0, .55); P(fit(pop(), thud(110,.18,.7)), 0, .55); P(clang(900,.2), .05, .25); P(brrr(.4), W(0,'ini'), .35)
for k in range(5): P(titik(560+50*k), W(0,'bintik',-.05)+k*.12, .5)
P(siul(800,400,.5), W(0,'tapi'), .28); P(boing(), W(0,'mau'), .4); P(fit(desis(.8), crunch()*.3), W(0,'digoreng'), .55); P(tawa(.4,1,420), W(0,'ibu'), .2)
# 1 tarik piring
for k in range(3): P(gesek(.2), W(1,'langsung')+k*.2, .55)
P(piring(), W(1,'narik'), .5); P(whoosh(.3), W(1,'piringnya'), .45); P(fit(boing(), piring()*.5), W(1,'itu',-.08), .5); P(pluck(196), W(1,'jamuran'), .45); P(brrr(.4), W(1,'jamuran',.1), .35); P(fit(thud(70,.3,1), clang(260,.3)*.25), W(1,'buang'), .75)
# 2 dibuang, beli baru
P(whoosh(.4), W(2,'tempenya',.1), .45); P(siul(700,1200,.3), W(2,'tempenya',.1), .25); P(fit(thud(85,.3,1), clang(330,.35)*.35), W(2,'dibuang',.16), .8); P(fit(thud(120,.15,.9), clang(480,.3)*.35), W(2,'dibuang',.32), .7)
P(langkah(2), W(2,'budi'), .35); P(fit(ting(), ting()), W(2,'beli'), .45); P(gesek(.25), W(2,'baru'), .4); P(sparkle_sfx(), W(2,'putih'), .45); P(fit(chime(784,.6), chime(988,.6), chime(1318,.6)), W(2,'mulus'), .45)
# 3 semalam
P(thud(105,.2,.9), B[3]+.12, .55); P(klik(), W(3,'meja'), .4); P(jangkrik(W(3,'paginya')-W(3,'semalam')+.1), W(3,'semalam'), .9); P(siul(300,240,.8), W(3,'semalam',.1), .25)
P(kokok(), W(3,'paginya',-.02), .4)
for k in range(12): P(titik(520+34*k), W(3,'bintik')+k*.055, .5)
P(trombone(.5), W(3,'lagi',.05), .4); P(thud(80,.2,.8), W(3,'lagi'), .5)
# 4 curiga penjual
P(pluck(220), W(4,'curiga'), .4); P(pluck(208), W(4,'curiga',.22), .35); P(fit(pop(), gesek(.2)), W(4,'yang'), .55); P(tawa(.6,2,230), W(4,'nih'), .3); P(tick(), W(4,'pasti'), .4); P(fit(knock(1,420), thud(110,.15,.8)), W(4,'lama'), .6)
# 5 kaca pembesar
P(gesek(.3), W(5,'ngambil'), .45); P(fit(whoosh(.25)*.5, ting()), W(5,'kaca'), .5); P(boing(), W(5,'pembesar'), .4); P(siul(300,520,.5), W(5,'aneh'), .35); P(hum(1.2,1,110), W(5,'aneh'), .35)
for k in range(6): P(tick(), W(5,'bintiknya')+k*.14, .4)
P(pluck(392), W(5,'rapi'), .45); P(whoosh(.4), W(5,'berbaris',-.04), .45); P(fit(pluck(440), pluck(554)), W(5,'berbaris'), .4)
for k in range(6): P(klik(), W(5,'jaraknya')+k*.075, .5)
P(fit(ting(), pluck(659)), W(5,'semua'), .4)
# 6 dicocokin
P(plastik(), B[6]+.05, .7); P(plastik(.8), W(6,'sama'), .55); P(riser(.5), W(6,'pas',-.45), .3); P(fit(klik()*1.2, thud(100,.2,.9), ting()), W(6,'pas',.05), .5)
for k in range(12): P(pluck([523,587,659,698,784,880][k%6]*(1 if k<6 else 1.5)), W(6,'banget')+k*.1, .24)
P(sparkle_sfx(), W(6,'lubanglubang'), .35); P(plastik(.6), W(6,'plastiknya'), .45)
# 7 yakin
P(knock(2,400), B[7]+.05, .4); P(pluck(330), W(7,'yakin'), .4); P(tick(), W(7,'tuh'), .45); P(pop(), W(7,'jamurnya'), .5)
for k in range(5): P(pop(500+60*k), W(7,'masuk')+k*.2, .4)
P(tawa(.4,2,480), W(7,'lubang'), .25)
# 8 Ibu ketawa, jamur
P(tawa(.9,4,400), W(8,'ketawa',-.05), .4); P(pluck(262), W(8,'mana'), .4); P(riser(.6), W(8,'jamur',-.56), .35); P(fit(bang()*.5, thud(58,.5,1)), W(8,'jamur'), .8); P(fit(chime(523,.8), chime(659,.8), chime(784,.8)), W(8,'jamur',.03), .5)
# 9 jadi begini
P(chime(660,.6), B[9]+.05, .45); P(whoosh(.7), W(9,'putihputih',-.45), .4)
for k in range(6): P(fit(pop(420+60*k), tumbuh(.22)*.4), W(9,'putihputih')+k*.24, .45)
P(fit(pluck(523), pluck(659)), W(9,'jamur'), .4)
for k in range(6): P(fit(pop(520+50*k), tumbuh(.2)*.4), W(9,'awal')+k*.24, .4)
P(sparkle_sfx(), W(9,'ditumbuhin'), .4)
# 10 udara
P(plastik(.6), B[10]+.04, .5); P(whoosh(.6), W(10,'udara',-.1), .5); P(gelembung_air(1.4), W(10,'udara'), .5); P(siul(500,900,.5), W(10,'banyak'), .25); P(siul(620,260,.9), W(10,'jadi'), .4); P(brrr(.5), W(10,'tua'), .35); P(trombone(.4), W(10,'duluan'), .25)
for k in range(12): P(titik(680-30*k), W(10,'keluar')+k*.095, .5)
P(thud(90,.2,.8), W(10,'hitam'), .5)
# 11 uban
for k in range(8): P(tick(), W(11,'uban')+k*.11, .4)
P(fit(knock(1,260), thud(120,.12,.8)), W(11,'kepala'), .5); P(knock(1,260), W(11,'tandanya',.1), .45); P(fit(boing(), pluck(294)), W(11,'berumur'), .4)
P(chime(880,.5), W(11,'bukan'), .4); P(fit(thud(78,.28,1), noise(.06,700,40)*.6), W(11,'busuk'), .7); P(sparkle_sfx(), W(11,'busuk',.15), .35)
# 12 yang dibuang
P(tick(), W(12,'harus'), .4); P(fit(thud(80,.25,.9), clang(260,.3)*.2), W(12,'dibuang'), .5); P(squish(.5), W(12,'berlendir',-.05), .75); P(drip(420), W(12,'berlendir',.4), .5); P(hiss(.7), W(12,'baunya'), .4); P(siul(900,500,.5), W(12,'nyengat'), .3); P(fit(pop(), boing()*.6), W(12,'warnanya',-.1), .5); P(brrr(.4), W(12,'pink'), .4)
# 13 goreng, nambah, loop
P(desis(W(13,'rani')-B[13]+.2), B[13], .8); P(fit(crunch(), desis(.5)), W(13,'digoreng'), .55)
for k in range(4): P(crunch(), W(13,'rani')+k*.4, .5)
P(piring(), W(13,'nambah',.15), .6); P(piring(), W(13,'tiga',.1), .6); P(fit(ting(), pluck(784)), W(13,'kali'), .4)
P(langkah(5), W(13,'pas'), .5); P(desis(END-W(13,'pas')-.05), W(13,'pas'), .45); P(clang(900,.2), W(13,'lagi'), .25); P(fit(siul(500,1100,.35), boing()*.5), END-.75, .4); P(riser(.6), END-.62, .3)
whooshes([B[1], B[2], W(2,'budi',-.06), W(3,'paginya',-.06), B[4], B[5], W(5,'aneh',-.06), B[7], B[8], W(8,'tempe',-.06), B[9], W(10,'keluar',-.06), B[11], W(11,'bukan',-.06), B[12], W(12,'baunya',-.06), W(12,'warnanya',-.28), W(13,'rani',-.06), W(13,'pas',-.06)])
selesai([(0, B[2], 'p'), (B[2], B[4], 'p'), (B[4], B[7], 's'), (B[7], B[9], 'p'), (B[9], B[11], 's'), (B[11], B[12], 'p'), (B[12], B[13], 's'), (B[13], END, 'p')])
