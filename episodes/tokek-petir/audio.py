# Mitos Rumahan: digigit tokek, katanya lepas kalau ada petir (gigit karena takut; kakinya napak + diem = dilepas), tanpa CTA.
# Semua cue dari waktu kata (audio/words_new.json), aturan v6.
# Suara (audio/vo_raw.mp3): ElevenLabs eleven_v4, voice Jonathan Wiratama (QC3gSHMyKh8m20lGyUNZ), generations_count 1, prompt = script.json digabung,
#   "HP" ditulis "hape", "TV" ditulis "tivi" (14-12-2026, 74,64 dtk mentah, 533 kredit). Timing kata dari alignment hasil generate.
# Sinkron: tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 -> mapwords.py -> snaponset.py -> align_scribe.py.
from sfx_lib import *
def jangkrik(dur=2.0, g=1.0):
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 24 * t) > .2) * (np.sin(2 * np.pi * 1.6 * t) > 0) * .12 * g * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def hujan(dur, g=1.0):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 900, 7000) * .22 * g * np.minimum(1, t / .25) * np.minimum(1, (dur - t) / .5)
def guntur(g=1.0):
    n = int(1.3 * SR); t = T(n); return lp(rng.standard_normal(n), 180) * np.exp(-t * 2.6) * 2.0 * g + fit(bang(), np.zeros(n)) * .25 * g
def gunturHP(g=1.0):                            # petir dari speaker HP: tipis
    n = int(.9 * SR); t = T(n); return bp(rng.standard_normal(n), 600, 2600) * np.exp(-t * 3.4) * .6 * g
def tok(f=520, dur=.2):
    n = int(dur * SR); t = T(n); return np.tanh(2.4 * np.sin(2 * np.pi * (f - 260 * t / dur) * t)) * np.exp(-t * 13) * .7
def tokkek(g=1.0):
    out = np.zeros(int(.62 * SR)); place(out, tok(560, .16), 0, 1); place(out, tok(360, .34), .22, 1.1); return out * g
def melar(dur=.5, g=1.0):                       # kulit ditarik
    n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * (180 + 520 * (t / dur) ** 2) * t) * (.5 + .5 * np.sin(2 * np.pi * 34 * t)) * .4 * g * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .08)
def lengket(g=1.0): return fit(squish(.16), pop()) * g
def detak(g=1.0): return fit(thud(62, .12, .9), np.zeros(10)) * g
# 0 hook
P(fit(crunch(), boing()), .0, .75); P(tok(620, .2), .04, .5); P(siul(900, 1500, .3), .1, .3); P(melar(.35), W(0,'gigit'), .4); P(crunch(), W(0,'jari'), .5); P(cit(), W(0,'budi'), .4); P(pop(), W(0,'katanya'), .55); P(brrr(.3), W(0,'lepas'), .4); P(guntur(.6), W(0,'petir',-.05), .6)
# 1 cerah
P(langkah(3), B[1]+.05, .4); P(knock(1,500), W(1,'ke'), .4); P(sparkle_sfx(), W(1,'langitnya'), .35); P(fit(chime(784,.6), chime(988,.6)), W(1,'cerah'), .45); P(cit(), W(1,'cerah',.15), .25); P(pluck(262), W(1,'bud'), .35)
for k in range(3): P(knock(1,700), W(1,'sabar')+k*.17, .45)
# 2 ditarik
P(pluck(196), W(2,'nggak'), .4); P(brrr(.3), W(2,'sabar'), .35); P(melar(.6), W(2,'ditarik'), .8); P(boing(), W(2,'ditarik',.45), .4); P(whoosh(.25), W(2,'tokeknya',-.05), .35); P(crunch(), W(2,'gigit'), .75); P(siul(1500,900,.3), W(2,'lebih'), .25); P(fit(crunch(), thud(100,.15,.8)), W(2,'kencang'), .8)
# 3 suara petir di HP
for k in range(3): P(tick(), W(3,'nyetel')+k*.12, .5)
P(gunturHP(), W(3,'petir',-.04), .75); P(gunturHP(.7), W(3,'hp'), .6)
for k in range(5): P(klik(), W(3,'volumenya')+k*.11, .35+.05*k)
P(fit(gunturHP(1.3), thud(70,.3,.8)), W(3,'mentok'), .8); P(trombone(.4), W(3,'cuma',-.1), .25); P(pop(), W(3,'kedip'), .55); P(pop(), W(3,'kedip',.28), .5)
# 4 panci
P(whoosh(.4), W(4,'mukul'), .4); P(riser(.4), W(4,'bleng',-.42), .35); P(clang(), W(4,'bleng',-.01), .85); P(clang(), W(4,'bleng',.16), .35); P(brrr(.5), W(4,'bleng',.2), .35); P(tawa(.4,1,460), W(4,'bleng',.35), .25); P(crunch(), W(4,'makin'), .55); P(crunch(), W(4,'lepas'), .7)
# 5 sejam
P(ticks(.9), B[5]+.05, .6); P(alarm_bunyi(.35), W(5,'sejam',.1), .3)
for k in range(2): P(fit(ting(), crunch()*.5), W(5,'makan')+k*.3, .5)
P(hum(.9,1,180), W(5,'nonton'), .35); P(tawa(.6,3,300), W(5,'tv',-.1), .3)
for k in range(6): P(gesek(.11), W(5,'sikat')+k*.14, .5)
P(gelembung_air(.5), W(5,'gigi'), .4); P(langkah(4), W(5,'tokeknya'), .5); P(boing(), W(5,'ikut'), .35); P(siul(700,1000,.3), W(5,'terus'), .25)
# 6 petir beneran
P(hujan(B[8]-W(6,'hujan')+.3), W(6,'hujan',-.15), .75); P(drip(600), W(6,'hujan'), .45); P(drip(520), W(6,'turun'), .4); P(guntur(.4), W(6,'petir'), .5); P(crack(.3), W(6,'nyambar'), .6); P(riser(.35), W(6,'duar',-.37), .4); P(fit(guntur(1.1), bang()*.5), W(6,'duar',-.03), .62); P(crack(.35), W(6,'duar'), .5)
# 7 masih di situ
P(brrr(.3), W(7,'ngelihat'), .35); P(riser(.5), W(7,'tokeknya',-.5), .25); P(pluck(262), W(7,'tokeknya'), .4); P(trombone(.8), W(7,'masih'), .42); P(pop(), W(7,'situ'), .4)
# 8 Ibu
P(knock(2,400), B[8]+.02, .5); P(langkah(4), W(8,'ibu',.1), .5); P(gesek(.4), W(8,'nempelin'), .5); P(whoosh(.3), W(8,'tangan'), .3); P(fit(thud(105,.18,.9), lengket()), W(8,'tembok',.05), .7); P(fit(klik(), chime(660,.4)), W(8,'diem'), .45); P(tick(), W(8,'jangan'), .45); P(tick(), W(8,'gerak'), .45)
# 9 napak, kebuka, pergi
for k in range(4): P(lengket(), W(9,'kaki',.1)+k*.3+.08, .65)
P(ticks(.8), W(9,'pelanpelan'), .4); P(melar(.5,.6), W(9,'mulutnya'), .3); P(fit(squish(.3), pop()), W(9,'kebuka',.1), .7); P(fit(chime(784,.6), chime(1046,.6)), W(9,'kebuka',.3), .4); P(langkah(6), W(9,'terus',.05), .55); P(sparkle_sfx(), W(9,'pergi'), .45)
# 10 jadi begini
P(chime(660,.6), B[10]+.05, .45); P(hum(1.4,1,90), B[10]+.2, .4)
for k in range(9): P(detak(), W(10,'tokek')+k*.2, .6)
P(brrr(.5), W(10,'takut'), .5); P(siul(600,300,.4), W(10,'takut'), .25); P(melar(.5), W(10,'tarik',-.05), .6); P(crunch(), W(10,'makin',0,1), .5); P(pop(), W(10,'dia'), .5); P(fit(ting(), ting()), W(10,'mau'), .5); P(crunch(), W(10,'dimakan',.1), .5)
# 11 kora-kora
for k, f in enumerate((523,659,784,659,523,659,784,1046)): P(pluck(f), B[11]+.1+k*.22, .32)
for k in range(4): P(whoosh(.55), W(11,'naik')+k*.9, .4+.04*k)
P(tawa(.6,3,430), W(11,'pasar'), .25); P(siul(500,1100,.5), W(11,'diayun'), .35); P(brrr(.4), W(11,'pegangannya'), .4); P(fit(crunch(), clang()*.35), W(11,'kencang'), .55)
# 12 tiga langkah
for k in range(4): P(lengket(), W(12,'kakinya')+k*.13, .6)
P(tick(), W(12,'diem'), .5)
for k, dt in enumerate((0,.42,.95,1.55,2.2,2.9)): P(detak(.9), W(12,'kakinya')+dt, .5)
P(fit(chime(659,.6), chime(784,.6)), W(12,'aman'), .45); P(fit(squish(.25), pop()), W(12,'dilepas'), .7); P(sparkle_sfx(), W(12,'dilepas',.1), .35); P(guntur(.3), W(12,'petirnya'), .45); P(boing(), W(12,'nggak'), .35); P(trombone(.5), W(12,'ikutikutan',.1), .3)
# 13 malamnya, loop
P(jangkrik(END-B[13]-.1), B[13], .8); P(pluck(330), W(13,'balik'), .35); P(knock(1,300), W(13,'lemari'), .35); P(tokkek(1.2), W(13,'tokkek',-.02), .85); P(pluck(262), W(13,'penasaran'), .4); P(langkah(2), W(13,'penasaran',.3), .4); P(gesek(.3), W(13,'ngulurin'), .4); P(riser(.8), END-.82, .38)
whooshes([B[1], W(1,'sabar',-.06), B[2], B[3], B[4], W(5,'budi',-.06), W(5,'nonton',-.04), W(5,'sikat',-.04), B[6], W(6,'petir',-.06), B[7], B[8], B[9], W(9,'terus',-.06), B[11], B[12], W(12,'petirnya',-.06), W(13,'budi',-.06)])
selesai([(0, B[1], 's'), (B[1], B[2], 'p'), (B[2], B[5], 's'), (B[5], B[6], 'p'), (B[6], B[8], 's'), (B[8], B[10], 'p'), (B[10], B[11], 's'), (B[11], B[13], 'p'), (B[13], END, 's')])
