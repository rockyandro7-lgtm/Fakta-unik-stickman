// ---------- Mitos Rumahan: "Habis gorengan minum es, lemaknya beku?" (3D, ~59 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-62 "bukti yang salah tempat": minyak beku di gelas es -> Budi ngira perutnya berisi lilin (kantong panas, loncat, dijemur kayak ikan asin) -> Ibu mengulang uji dengan air sehangat badan: cair.
// Jawaban: gelas es dingin terus, perut 37 derajat; es teh ikut hangat ±setengah jam. Analogi: mentega di wajan panas. Loop: "buat mastiin," -> celup gorengan lagi.
const MY = MJ.y, GZ = .3;
const dapurG = t => dapur3d(t);

// ===== 0 HOOK: Budi nyelupin gorengan ke air es, minyaknya malah beku. =====
const T0 = { ny: wt(0, 'nyelupin'), ai: wt(0, 'air'), es: wt(0, 'es'), mi: wt(0, 'minyaknya'), be: wt(0, 'beku') };
function hookScene(ctx, lt) {
  const te = lt + 80, cl = easeInOut(inv(-.75, T0.ny + .35, lt)), bk = inv(T0.mi + .1, T0.be + .45, lt), G0 = [0, MY, GZ];
  const cam = potong(lt, [[-9, lht(0, .86, 0, 2.7, .12, .12), lht(0, .84, .05, 2.05, .02, .12)], [T0.ai - .12, lht(0, MY + .16, GZ, 1.3, -.4, .62), lht(0, MY + .15, GZ, 1.05, -.15, .5)], [T0.mi + .28, lht(0, .94, .05, 2.35, .3, .04), lht(0, .92, .1, 1.95, .08, .05), { hentak: [T0.be] }]], ls(1));
  draw3d(ctx, cam, () => {
    dapurG(te); meja3d(0, { w: 1.25 }); piringG3(M4.T(-.42, MY, .28), 2); const y = lerp(.99, MY + .19, cl) + .012 * Math.sin(lt * 9) * cl, P = [.01, y, GZ + .01]; gorengan3(M4.chain(M4.T(P), M4.RZ(1.25), M4.RX(.2)), { id: 9 });
    gelasB3(M4.T(G0), { es: 6, t: te, isi: .8 + .06 * cl, minyak: inv(T0.ai, T0.es + .3, lt) * (1 - bk), naik: 1, lemak: bk, embun: 1 });
    orang({ x: 0, z: -.36, yaw: 0, t: te, tt: lt, face: EM(lt, [[-3, 'netral', { look: [0, .8] }], [T0.ai, 'curiga', { look: [0, .8] }], [T0.mi + .3, 'kaget', { look: [0, .8] }]], 1), headPitch: .12, arms: { R: ke([.055, y + .07, GZ + .02], [.9, -.2, 0], 2.2), L: ke([-.19, MY + .1, GZ + .02], [.9, -.6, 0], 2.2) } });
  });
  if (lt > T0.ai && lt < T0.ai + .5) { const a = G3.project([0, MY + .27, GZ + .05]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(T0.ai, T0.ai + .45, lt), 90, 9, '#c8ecff')); }
  tag(ctx, 'AIR ES', win(lt, T0.ai - .05, T0.mi), '#9fe0ff', 540, 290, 150); tag(ctx, 'MALAH BEKU!', win(lt, T0.be - .3, ls(1) + .2), '#ffffff', 540, 290, 126, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Putih, keras, nempel di gelas. Budi pelan-pelan ngelihat perutnya sendiri. =====
const T1 = { ke: wt(1, 'keras'), ne: wt(1, 'nempel'), bu: wt(1, 'budi'), pe: wt(1, 'pelanpelan'), ng: wt(1, 'ngelihat'), pr: wt(1, 'perutnya') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const tk = [T1.ke, T1.ke + .28], ay = ayunSendok(t, tk), cam = potong(t, [[ls(1), lht(.05, MY + .17, GZ, 1.25, .45, .3), lht(.04, MY + .16, GZ, 1.05, -.2, .24), { goyang: tk, amp: .006 }], [T1.bu - .08, lht(0, .98, -.15, 2.1, -.2, .02), () => lht(0, lerp(1.05, .98, easeInOut(inv(T1.ng, T1.pr + .2, t))), -.15, lerp(2.0, 1.75, inv(T1.bu, ls(2), t)), .05, .03), { hentak: [T1.pr + .15] }]], ls(2));
  draw3d(ctx, cam, () => { dapurG(t); if (t < T1.bu - .08) { meja3d(0, { w: 1.25 }); gelasB3(M4.T(0, MY, GZ), { es: 5, t, lemak: 1, embun: 1 }); const h = [.21 + ay * .09, MY + .2 + ay * .03, GZ + .13]; batang3(M4.I(), h, [h[0] + .3, h[1] + .06, h[2] + .16], .009, '#c8d2e0'); G3.add({ mesh: SPH(), M: M4.chain(M4.T(h), M4.RZ(.3), M4.S(.038, .014, .028)), col: '#dfe6f0', line: .007, rim: .6 }); }
    else { const k = easeInOut(inv(T1.ng, T1.pr + .15, t)); orang({ x: 0, z: -.2, yaw: 0, t, headPitch: .06 + .34 * k, face: EM(t, [[ls(1), 'sadar', { look: [0, .1] }], [T1.ng, 'kaget', { look: [0, .9] }]], 2), arms: { L: lok(lerp(.3, .16, k), lerp(.62, .66, k), lerp(.1, .24, k), [.9, -.4, 0]), R: lok(lerp(.3, .16, k), lerp(.62, .66, k), lerp(.1, .24, k), [.9, -.4, 0]) } }); } });
  if (t < T1.bu) { const a = G3.project([.17, MY + .2, GZ + .1]); sfxS(ctx, 'TOK TOK', Math.min(820, a[0] + 40), a[1] - 230, 84, win(t, T1.ke, T1.ne + .2), '#fff', .08); }
  tag(ctx, 'PUTIH, KERAS', win(t, ls(1) + .05, T1.ne), '#ffffff', 540, 290, 122); tag(ctx, 'NEMPEL!', win(t, T1.ne, T1.bu), '#ffd23a', 540, 290, 140, .04); tag(ctx, 'PERUTKU...?', win(t, T1.pr, ls(2) + .1), '#ff9a6a', 540, 290, 122, .03);
});

// ===== 2 Soalnya tadi dia makan 5 gorengan, minumnya es teh. =====
const T2 = { ma: wt(2, 'makan'), li: wt(2, '5'), go: wt(2, 'gorengan'), mi: wt(2, 'minumnya'), es: wt(2, 'es'), te: wt(2, 'teh') };
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const gg = Array.from({ length: 5 }, (_, i) => ls(2) + .15 + i * (T2.mi - .25 - ls(2)) / 5), n = nHit(t, gg), nx = gg[n] == null ? 9 : gg[n], up = easeInOut(inv(nx - .32, nx - .04, t)), cam = potong(t, [[ls(2), lht(0, .98, .05, 2.7, -.3, .06), lht(0, 1.0, .05, 2.3, -.05, .04), { goyang: gg, amp: .01 }], [T2.mi - .08, lht(.02, 1.08, 0, 1.95, .5, -.08), lht(.02, 1.1, 0, 1.7, .3, -.04)]], ls(3)), mn = t > T2.mi - .08;
  draw3d(ctx, cam, () => { dapurG(t); meja3d(0, { w: 1.25 }); piringG3(M4.T(-.3, MY, .26), Math.max(0, 5 - n - (n < 5 ? 1 : 0))); const H = V3.lerp([-.1, .72, .2], [.03, 1.0, .02], up);
    if (!mn) { gorengan3(M4.chain(M4.T(V3.add(H, [0, .03, .04])), M4.RZ(.4), M4.RX(.6), M4.S(.95)), { id: 3 + n, gigit: up > .8 ? 1 : 0 }); gelasB3(M4.T(.34, MY, .28), { air: GR3.teh, pekat: .7, es: 4, t, sedot: 1 }); }
    const isi = lerp(.85, .15, inv(T2.mi, ls(3) - .1, t)), G = [.12, .9, .12]; if (mn) gelasB3(M4.chain(M4.T(G[0], G[1] - .12, G[2]), M4.RZ(.12)), { air: GR3.teh, pekat: .7, es: 4, t, isi });
    orang({ x: 0, z: -.3, yaw: mn ? .1 : 0, t, face: mn ? Object.assign({}, EXPR.lega, { mouth: 'o' }) : Object.assign({}, EXPR.lega, { talk: .25 + .7 * Math.abs(Math.sin(t * 12)) }), headPitch: mn ? -.06 : .06, arms: mn ? { R: ke([G[0] + .13, G[1], G[2] + .02], [.9, -.6, 0], 2.2), L: ke([-.3, MY + .04, .12], [.9, -.6, 0], 2.2) } : { R: ke(H, [.9, -.5, 0], 2.3), L: ke([-.42, MY + .04, .16], [.9, -.6, 0], 2.2) } }); });
  scr(ctx, c => { c.globalCompositeOperation = 'multiply'; c.fillStyle = '#ffe9c4'; c.fillRect(0, 0, W, H); });
  if (!mn && n > 0) hitungan(ctx, n + ' GORENGAN', 1, '#ffd23a', 1 - inv(gg[n - 1], gg[n - 1] + .25, t), { s: .82 }); tag(ctx, '+ ES TEH', win(t, T2.es - .15, ls(3) + .1), '#ffb46a', 540, 290, 140, .04);
});

// ===== 3 Kata Rani: "Berarti di dalam perutmu sekarang ada lilin." =====
const T3 = { be: wt(3, 'berarti'), pe: wt(3, 'perutmu'), se: wt(3, 'sekarang'), li: wt(3, 'lilin') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const kx = inv(T3.pe - .1, T3.pe + .25, t), cam = potong(t, [[ls(3), lht(.42, 1.12, -.2, 1.9, -.35, .02), lht(.4, 1.12, -.2, 1.65, -.2, .02)], [T3.pe - .1, lht(.04, .88, -.2, 3.3, .1, .05), lht(-.26, .86, -.1, 2.0, .05, .04), { e: geserDi(T3.pe - .1, ls(4), T3.se - .05, T3.li - .05), hentak: [T3.li] }]], ls(4));
  draw3d(ctx, cam, () => { dapurG(t); const fB = EM(t, [[ls(3), 'cemas', { look: [.6, 0] }], [T3.pe, 'kaget', { look: [.2, .8] }]], 3); const B = orang({ x: -.32, z: -.2, yaw: .12, t, face: fB, headPitch: .1, arms: { L: lok(.36, .82, .16, [.9, -.4, 0]), R: lok(.36, .82, .16, [.9, -.4, 0]) } });
    perutX3(B, kx, (c, w) => { c.save(); c.translate(w / 2 - 26, w / 2 + 120); const g = 1 + .12 * Math.sin(t * 17); rrect(c, -34, -120, 68, 122, 14); fillStroke(c, '#fffdf4', 11); line(c, 0, -120, 0, -142, 8); c.beginPath(); c.moveTo(0, -142 - 78 * g); c.quadraticCurveTo(44, -160, 0, -138); c.quadraticCurveTo(-44, -160, 0, -142 - 78 * g); c.fillStyle = '#ff9a2c'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(0, -156, 13, 0, TAU); c.fillStyle = '#fff3a0'; c.fill(); c.restore(); });
    const Rn = orang({ P: RANI3, x: .42, z: -.22, yaw: -.35, t, face: bicara(EM(t, [[ls(3), 'sombong', { look: [-.6, .2] }]], 4), t, T3.be - .05, ls(4)), headYaw: -.08, arms: { L: lok(.34, .86 + .015 * Math.sin(t * 9), .3, [.9, -.6, 0]), R: lok(.06, .7, .25, [.9, -.4, 0]) } }); jari3(Rn.hand.L, [-.9, -.15, .1], .1); });
  tag(ctx, 'KATA RANI', win(t, ls(3) - .05, T3.pe), '#ffb46a', 540, 290, 124); tag(ctx, 'ADA LILIN!', win(t, T3.li - .15, ls(4) + .1), '#ffd23a', 540, 290, 140, .04);
});

// ===== 4 Budi panik. Perutnya ditempelin botol air panas. / 5 Nggak yakin, dia loncat-loncat. Masih nggak yakin, dia jemuran di halaman kayak ikan asin. =====
const T4 = { pa: wt(4, 'panik'), pe: wt(4, 'perutnya'), di: wt(4, 'ditempelin'), bo: wt(4, 'botol'), pn: wt(4, 'panas') };
SH(ls(4), ls(5), {}, (ctx, lt, t) => {
  const st = easeIn(inv(T4.di - .15, T4.di + .12, t)), cam = potong(t, [[ls(4), lht(0, .98, -.1, 2.0, .3, .05), lht(0, 1.0, -.1, 1.7, -.15, .03), { goyang: deret(ls(4), 5, .2), amp: .01 }], [T4.pe - .08, lht(0, .92, -.05, 2.5, -.45, .02), lht(0, .96, -.05, 2.15, -.12, .04), { hentak: [T4.di + .08], goyang: [T4.di + .1], amp: .014 }]], ls(5)), pk = t < T4.pe - .08; let Bk;
  draw3d(ctx, cam, () => { dapurG(t); Bk = orang({ x: pk ? Math.sin(t * 15) * .03 : 0, z: -.15, yaw: pk ? Math.sin(t * 15) * .3 : 0, t, face: pk ? { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .25, sweat: 1 } : EM(t, [[T4.pe - .1, 'ngeden', { look: [0, .7] }], [T4.di + .12, 'meringis'], [T4.pn, 'lega']], 5), headPitch: pk ? 0 : .12, arms: pk ? { L: lok(.27, 1.12, .12, [1, -.2, 0]), R: lok(.27, 1.12, .12, [1, -.2, 0]) } : { L: lok(.17, .68, lerp(.6, .33, st), [.9, -.4, 0]), R: lok(.17, .68, lerp(.6, .33, st), [.9, -.4, 0]) } }); if (!pk) botolPanas3(M4.mul(Bk.B, M4.T(0, .45 * SK, lerp(.55, .235, st)))); });
  if (st >= 1) { const a = G3.project([0, .8, .15]); scr(ctx, c => { for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; uap(c, a[0] - 170 + i * 68 + Math.sin(q * 6 + i) * 20, a[1] - 60 - q * 330, 46 + q * 50, .5 * Math.sin(q * Math.PI)); } }); }
  tag(ctx, 'PANIK!', win(t, T4.pa - .1, T4.pe), '#ff6a5a', 540, 290, 150); tag(ctx, 'BOTOL AIR PANAS', win(t, T4.bo - .1, ls(5) + .1), '#ff9a6a', 540, 290, 102, .04);
});
const T5 = { lo: wt(5, 'loncatloncat'), ma: wt(5, 'masih'), dj: wt(5, 'jemuran'), ha: wt(5, 'halaman'), ik: wt(5, 'ikan'), as: wt(5, 'asin') };
SH(ls(5), T5.dj - .12, { tr: 'whip' }, (ctx, lt, t) => {
  const hp = deret(T5.lo - .3, 4, .42), cam = potong(t, [[ls(5), lht(0, 1.0, -.2, 3.2, .35, -.02), lht(0, 1.12, -.2, 2.8, -.1, .02), { goyang: hp.map(h => h + .4), amp: .016 }], [T5.ma - .06, lht(0, 1.12, -.15, 1.75, -.3, .1), lht(0, 1.1, -.15, 1.55, -.1, .06)]], T5.dj);
  draw3d(ctx, cam, () => { dapurG(t); const B = orang({ x: 0, z: -.2, yaw: 0, t, tt: t, hop: hp, hopH: .34, kaget: false, face: EM(t, [[ls(5), 'curiga', { look: [0, .8] }], [T5.lo - .3, 'ngeden'], [T5.ma - .05, 'curiga', { look: [0, .9] }]], 6), headPitch: t > T5.ma ? .22 : 0, keep: 1, arms: { L: lok(.17, .68, .33, [.9, -.4, 0]), R: lok(.17, .68, .33, [.9, -.4, 0]) } }); botolPanas3(M4.mul(B.B, M4.T(0, .45 * SK, .235))); });
  tag(ctx, 'LONCAT-LONCAT', win(t, T5.lo - .1, T5.ma), '#9fe0ff', 540, 290, 112); tag(ctx, 'MASIH NGGAK YAKIN', win(t, T5.ma, T5.dj), '#ffd23a', 540, 290, 92, .03);
});
SH(T5.dj - .12, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const Y = .42, cam = potong(t, [[T5.dj - .12, [-.18, 3.6, 1.6, -.18, .5, .02, 40], [-.18, 3.0, 1.45, -.18, .48, .04, 40], { roll: [.1, -.03] }], [T5.ik - .1, lht(-.28, .6, .05, 2.5, 1.25, .78), lht(-.36, .6, .05, 2.05, 1.4, .72), { hentak: [T5.as] }]], ls(6));
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, matahari: [.7, .3] }); bale3(0, .05, { w: 2.0, d: 1.35 }); for (const [x, z, a] of [[-.62, .52, .1], [-.05, .55, -.12], [.52, .5, .08], [-.6, -.42, -.1], [.0, -.45, .1], [.58, -.42, -.05]]) ikanAsin3(M4.chain(M4.T(x, Y + .035, z), M4.RY(a + Math.PI * 0)), { lirik: Math.sin(t * 2) , lirik2: z > 0 ? -1 : 1 });
    stick3d({ key: 'budi', cols: BUDI3.cols, hat: 'tuft', x: .55, y: Y + .17, z: .05, rot: ROT_TELENTANG, t, face: EM(t, [[T5.dj - .2, 'datar', { look: [0, -.2] }], [T5.ik + .1, 'curiga', { look: [.8, .1] }]], 7), headYaw: t > T5.ik ? .55 : .1, arms: { L: [1.4, .1], R: [1.4, .1] }, legs: { L: [.3, 0], R: [.3, 0] }, armLen: 1.5 }); });
  scr(ctx, c => { const g = c.createRadialGradient(880, 120, 40, 880, 120, 900); g.addColorStop(0, 'rgba(255,240,170,.55)'); g.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
  tag(ctx, 'DIJEMUR', win(t, T5.dj - .05, T5.ik - .05), '#ffd23a', 540, 290, 140); tag(ctx, 'KAYAK IKAN ASIN', win(t, T5.ik - .1, ls(6) + .1), '#ff9a6a', 540, 290, 104, .04);
});

// ===== 6 Ibu ngambil gelas baru. Airnya hangat, sehangat badan. Gorengannya dicelup lagi. / 7 Minyaknya cair. Nggak ada yang beku sama sekali. =====
const T6 = { ge: wt(6, 'gelas'), ba: wt(6, 'baru'), ai: wt(6, 'airnya'), ha: wt(6, 'hangat'), se: wt(6, 'sehangat'), bd: wt(6, 'badan'), go: wt(6, 'gorengannya'), di: wt(6, 'dicelup') }, T7 = { ca: wt(7, 'cair'), ng: wt(7, 'nggak'), be: wt(7, 'beku'), se: wt(7, 'sekali') };
const uapG = (ctx, p, t, k = 1) => { const a = G3.project(p); scr(ctx, c => { for (let i = 0; i < 4; i++) { const q = (t * .55 + i / 4) % 1; uap(c, a[0] - 60 + i * 40 + Math.sin(q * 5 + i) * 18, a[1] - q * 230, 34 + q * 40, .42 * k * Math.sin(q * Math.PI)); } }); };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const tr = easeInOut(inv(ls(6), T6.ba, t)), cl = easeInOut(inv(T6.go + .1, T6.di + .3, t)), cam = potong(t, [[ls(6), lht(-.06, .94, -.05, 3.1, .3, .08), lht(-.02, .94, -.02, 2.7, .1, .08)], [T6.ai - .06, lht(.1, MY + .18, GZ, 1.45, -.4, .6), lht(.1, MY + .17, GZ, 1.2, -.15, .5)], [T6.go - .06, lht(.06, .94, .0, 2.5, .2, .1), lht(.1, .92, .1, 1.95, .05, .1), { e: easeInOut }]], ls(7));
  draw3d(ctx, cam, () => { dapurG(t); meja3d(0, { w: 1.3 }); gelasB3(M4.T(-.38, MY, .3), { es: 4, t, lemak: 1 }); const G = V3.lerp([.25, 1.0, .1], [.1, MY, GZ], tr); gelasB3(M4.T(G), { air: GR3.airHangat, pekat: .3, isi: .8, t, minyak: inv(T6.di + .1, ls(7) + .2, t), naik: 1 }); const y = lerp(.98, MY + .19, cl), P = [.11, y, GZ + .01]; if (t > T6.go - .06) gorengan3(M4.chain(M4.T(P), M4.RZ(1.25), M4.RX(.2)), { id: 9 });
    orang({ P: IBU3, x: .1, z: -.36, yaw: 0, t, headPitch: .1, face: EM(t, [[ls(6), 'netral', { look: [0, .6] }], [T6.ha, 'lega'], [T6.go, 'netral', { look: [0, .8] }]], 8), arms: t < T6.go - .06 ? { L: ke([G[0] - .12, G[1] + .13, G[2]], [.9, -.5, 0], 2.3), R: ke([G[0] + .12, G[1] + .13, G[2]], [.9, -.5, 0], 2.3) } : { R: ke([P[0] + .05, y + .07, P[2] + .01], [.9, -.2, 0], 2.2), L: ke([-.1, MY + .1, GZ], [.9, -.6, 0], 2.2) } });
    orang({ x: -.62, z: -.5, yaw: .5, t, face: EM(t, [[ls(6), 'cemas', { look: [.7, .5] }]], 9), arms: { L: lok(.1, .72, .25, [.9, -.4, 0]), R: lok(.1, .72, .25, [.9, -.4, 0]) } }); });
  if (t > T6.ba) uapG(ctx, [.1, MY + .3, GZ], t); termoS(ctx, 250, 760, .95, win(t, T6.ha - .1, T6.go - .08), .35 + .4 * easeOut(inv(T6.ha, T6.bd, t)), '37°', '#ff7a4a');
  tag(ctx, 'GELAS BARU', win(t, T6.ge - .1, T6.ai - .02), '#ffffff', 540, 290, 124); tag(ctx, 'SEHANGAT BADAN', win(t, T6.se - .1, T6.go - .03), '#ffb46a', 540, 290, 104, .04); tag(ctx, 'CELUP LAGI', win(t, T6.di - .1, ls(7) + .05), '#ffd23a', 540, 290, 124);
});
SH(ls(7), ls(8), {}, (ctx, lt, t) => {
  const cam = potong(t, [[ls(7), lht(.17, MY + .15, GZ, .95, -.3, .34), lht(.17, MY + .14, GZ, .85, .0, .22), { darat: 1, hentak: [T7.ca] }], [T7.ng - .06, lht(0, .92, .05, 2.4, .3, .1), lht(0, .93, .05, 2.15, .05, .08)]], ls(8)), d = t > T7.ng - .06;
  draw3d(ctx, cam, () => { dapurG(t); meja3d(0, { w: 1.3 }); gelasB3(M4.T(-.17, MY, .32), { es: 5, t, lemak: 1, embun: 1 }); gelasB3(M4.T(.17, MY, .32), { air: GR3.airHangat, pekat: .3, t, minyak: 1 }); if (d) orang({ x: 0, z: -.3, yaw: 0, t, headPitch: .14, headYaw: .2, face: EM(t, [[ls(7), 'takjub', { look: [.6, .9] }]], 10), arms: { L: ke([-.4, MY + .03, .2], [.9, -.6, 0], 2.2), R: ke([.42, MY + .03, .2], [.9, -.6, 0], 2.2) } }); });
  uapG(ctx, [.17, MY + .3, .32], t); const a = G3.project([-.17, MY + .1, .44]), b = G3.project([.17, MY + .1, .44]); if (d) { silangS(ctx, a[0], a[1] + 210, 62, win(t, T7.be - .35, ls(8) + .2)); centangS(ctx, b[0], b[1] + 210, 62, win(t, T7.be - .15, ls(8) + .2)); }
  tag(ctx, 'CAIR!', win(t, T7.ca - .1, T7.ng), '#ffd23a', 540, 290, 160); tag(ctx, 'NGGAK BEKU!', win(t, T7.ng, ls(8) + .1), '#7cf0a0', 540, 290, 124, .03);
});

// ===== 8 Jadi begini. Gelas es itu dinginnya tahan lama. Perut kamu nggak. =====
const T8 = { ge: wt(8, 'gelas'), di: wt(8, 'dinginnya'), la: wt(8, 'lama'), pe: wt(8, 'perut'), ng: wt(8, 'nggak') };
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: 420, y: 900 } }, (ctx, lt, t) => {
  const pr = t > T8.pe - .06, cam = potong(t, [[ls(8), lht(0, .42, 0, 1.85, -.42, .56), lht(0, .42, 0, 1.55, -.2, .44)], [T8.di - .06, lht(.05, .47, 0, 1.6, .3, .1), lht(.04, .45, 0, 1.3, .06, .08), { hentak: [T8.la] }], [T8.pe - .06, lht(0, .92, -.1, 2.5, .3, .03), lht(0, .94, -.05, 2.05, .0, .03), { hentak: [T8.ng] }]], ls(9));
  draw3d(ctx, cam, () => { if (!pr) { latar3d('#9ed8ff', '#e2f4ff'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, .3, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#bfe3f7', cast: false }); const br = Math.sin(t * 30) * .004; gelasB3(M4.chain(M4.T(br, .3, 0), M4.S(1.45)), { es: 7, t, embun: 1 }); kartu3('gr:mukaGelas', M4.T(br, .44, .19), .26, .2, 400, 300, (c, w, h) => propFace(c, w / 2, h / 2, 250, { eyes: 'half', mouth: 'smirk', browOne: 1 }, { t })); }
    else { latar3d('#ffc7a0', '#ffeedd'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#f7c9a2', cast: false }); const B = orang({ x: 0, z: -.1, yaw: 0, t, face: EM(t, [[ls(8), 'netral', { look: [0, .7] }], [T8.ng, 'takjub', { look: [0, .9] }]], 11), headPitch: .16, arms: { L: lok(.36, .84, .14, [.9, -.4, 0]), R: lok(.36, .84, .14, [.9, -.4, 0]) } }); perutX3(B, inv(T8.pe - .05, T8.pe + .2, t), (c, w) => { propFace(c, w / 2 - 34, w / 2 + 20, 170, { eyes: 'happy', mouth: 'grin' }, { t }); }, { id: 'b' }); } });
  if (!pr) termoS(ctx, 790, 640, .85, win(t, T8.di - .2, T8.pe), .12, '5°', '#4aa8ff'); else { const a = G3.project([.2, .7, .2]); scr(ctx, c => { for (let i = 0; i < 5; i++) { const q = (t * .7 + i / 5) % 1; uap(c, 360 + i * 90, a[1] - q * 380, 44 + q * 40, .4 * Math.sin(q * Math.PI), '255,190,120'); } }); }
  tag(ctx, 'DINGIN TERUS', win(t, T8.di - .05, T8.pe), '#2f8fe0', 540, 290, 122); tag(ctx, 'PERUT KAMU NGGAK', win(t, T8.pe, ls(9) + .1), '#ff7a4a', 540, 290, 96, .04);
});

// ===== 9 Di dalam badan itu 37 derajat. Es teh yang masuk, sekitar setengah jam udah ikut hangat. =====
const T9 = { da: wt(9, 'dalam'), tj: wt(9, '37'), es: wt(9, 'es'), ma: wt(9, 'masuk'), st: wt(9, 'setengah'), ik: wt(9, 'ikut'), ha: wt(9, 'hangat') };
SH(ls(9), ls(10), { tr: 'portal', zoomOut: { x: 540, y: 1000 } }, (ctx, lt, t) => {
  const isi = easeOut(inv(T9.es, T9.ma + .4, t)), hg = easeInOut(inv(T9.st - .2, T9.ha, t)), cam = potong(t, [[ls(9), lht(.05, .92, 0, 3.7, .1, .0), lht(.05, .9, 0, 3.3, .0, .0), { hentak: [T9.tj] }], [T9.es - .06, lht(-.1, 1.2, 0, 2.5, .25, .1), lht(-.1, .94, 0, 2.3, .05, .02), { e: easeOut }], [T9.st - .3, lht(-.02, .9, 0, 2.35, -.2, .02), lht(.04, .92, 0, 3.0, .05, .0)]], ls(10));
  draw3d(ctx, cam, () => { latar3d(mixC('#ff9a7a', '#ff8a5a', hg), '#ffd0b0'); kartu3('gr:lambungB', M4.T(0, .92, -.12), 1.5, 1.5, 1024, 1024, (c, w) => { lambungS(c, w / 2, w / 2, 2.05, '#ffb0a8', c2 => { if (isi > 0) { const y = lerp(150, -40, isi); c2.fillStyle = hg < .5 ? mixC('#5fb8f0', '#f3d9b0', hg * 2) : mixC('#f3d9b0', '#ff9a4a', hg * 2 - 1); c2.beginPath(); c2.moveTo(-230, y); for (let x = -230; x <= 230; x += 20) c2.lineTo(x, y + Math.sin(x * .05 + t * 6) * 5); c2.lineTo(230, 230); c2.lineTo(-230, 230); c2.closePath(); c2.fill(); } if (t > T9.es - .05 && t < T9.ma + .5) { c2.fillStyle = '#5fb8f0'; c2.beginPath(); c2.roundRect(-50 + Math.sin(t * 20) * 3, -210, 32, 330, 14); c2.fill(); } c2.fillStyle = 'rgba(255,255,255,.28)'; ellipse(c2, -130, -60, 16, 44, .3); c2.fill(); }); const f = hg > .5 ? { eyes: 'happy', mouth: 'grin' } : isi > .2 ? { eyes: 'flinch', mouth: 'wobble' } : { eyes: 'happy', mouth: 'smile' }; propFace(c, w / 2 - 105, w / 2 + 70, 235, f, { t }); });
    const n = 3; for (let i = 0; i < n; i++) { const d = t - T9.es - .12 - i * .16; if (d < 0) continue; const x = -.3 + i * .14, y = Math.max(.985 + Math.sin(t * 3 + i) * .012, 1.6 - d * d * 4.5), z = .085 * (1 - hg * .97); if (z > .012) G3.add({ mesh: G3.mesh.rbox(1, 1, 1, .18), M: M4.chain(M4.T(lerp(-.1, x, clamp(d * 1.8)), y, .06), M4.RZ(t * .6 + i), M4.S(z)), col: GR3.es, line: .007, rim: 1 }); } });
  termoS(ctx, 760, 560, .82, win(t, T9.tj - .25, T9.es), .78, '37°', '#ff5a3c'); if (t > T9.st - .3) scr(ctx, c => { c.translate(870, 560); jamCepat(c, 0, 0, .95 * backOut(inv(T9.st - .3, T9.st, t)), .5 * easeInOut(inv(T9.st - .1, T9.ha, t)), { col: '#ff9a3c' }); });
  tag(ctx, '37 DERAJAT', win(t, T9.tj - .1, T9.es), '#ffffff', 540, 290, 134); tag(ctx, 'ES TEH MASUK', win(t, T9.es, T9.st - .15), '#5fb8f0', 540, 290, 118); tag(ctx, 'IKUT HANGAT', win(t, T9.ik - .1, ls(10) + .1), '#ffd23a', 540, 290, 124, .04);
});

// ===== 10 Kayak mentega ditaruh di wajan panas. Mau sedingin apa pun dari kulkas, tetap aja leleh. =====
const TA = { me: wt(10, 'mentega'), di: wt(10, 'ditaruh'), wa: wt(10, 'wajan'), pa: wt(10, 'panas'), se: wt(10, 'sedingin'), ku: wt(10, 'kulkas'), te: wt(10, 'tetap'), le: wt(10, 'leleh') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const WX = .15, WY = 1.14, WZ = -.78, jt = easeIn(inv(TA.di, TA.wa - .05, t)), lh = easeInOut(inv(TA.te - .15, TA.le + .3, t)) * .96 + .02 * inv(TA.wa, TA.te, t), kl = t > TA.se - .3 && t < TA.te - .12, cam = potong(t, [[ls(10), lht(WX, WY + .1, WZ, 1.9, -.4, .5), lht(WX, WY - .03, WZ, 1.6, -.1, .5), { goyang: [TA.wa - .05], amp: .012 }], [TA.se - .3, lht(KL3.x, .86, -.6, 2.3, .4, .06), lht(KL3.x + .02, .8, -.6, 1.6, .15, .04)], [TA.te - .12, lht(WX, WY - .06, WZ, 1.5, .35, .5), lht(WX, WY - .1, WZ, 1.2, .05, .72), { hentak: [TA.le] }]], ls(11)); 
  const fm = kl ? { eyes: 'squint', mouth: 'wobble' } : t < TA.di ? { eyes: 'half', mouth: 'smirk' } : lh > .25 ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'wide', mouth: 'o' };
  draw3d(ctx, cam, () => { dapurG(t); if (kl) { const x = KL3.x, z = KL3.z + .36, H = 1.45; G3.add({ mesh: G3.mesh.rbox(.86, H, .7, .06), M: M4.T(x, H / 2, KL3.z), col: '#dfeaf2', line: .012 }); G3.add({ mesh: G3.mesh.rbox(.74, H - .14, .02, .03), M: M4.T(x, H / 2, z), col: '#8fc9ee', recv: false }); for (const y of [.42, .74, 1.08]) G3.add({ mesh: G3.mesh.rbox(.72, .025, .1, .008), M: M4.T(x, y, z + .05), col: '#eaf6ff', line: .006 }); mentega3(x + Math.sin(t * 40) * .006, .755, z + .1, t, 0, fm, { s: 1.6, id: 'k' }); G3.add({ mesh: G3.mesh.rbox(.1, .22, .1, .03), M: M4.T(x - .25, 1.2, z + .06), col: '#ffffff', line: .007 }); G3.add({ mesh: G3.mesh.rbox(.16, .14, .1, .05), M: M4.T(x + .2, 1.17, z + .06), col: '#7cc05a', line: .007 }); G3.add({ mesh: G3.mesh.rbox(.2, .12, .1, .04), M: M4.T(x + .16, .5, z + .06), col: '#ff9a6a', line: .007 }); }
    else { wajan3(WX, WY, WZ, { t }); mentega3(WX - .02, lerp(WY + .34, WY - .083, jt), WZ, t, lh, fm, { s: 1.25, yaw: -.12 }); } });
  if (!kl && jt >= 1) { const a = G3.project([WX, WY, WZ]); scr(ctx, c => { for (let i = 0; i < 5; i++) { const q = (t * .9 + i / 5) % 1; uap(c, a[0] - 150 + i * 75, a[1] - 40 - q * 300, 40 + q * 50, .45 * Math.sin(q * Math.PI)); } }); } if (kl) scr(ctx, c => { for (let i = 0; i < 7; i++) uap(c, (i * 190 + t * 70) % 1300 - 100, 1180 + 40 * Math.sin(i + t), 170, .5, '225,243,255'); });
  tag(ctx, 'MENTEGA', win(t, TA.me - .1, TA.wa - .05), '#ffe06a', 540, 290, 140); tag(ctx, 'WAJAN PANAS', win(t, TA.wa - .15, TA.se - .34), '#ff9a6a', 540, 290, 122, .04); tag(ctx, 'SEDINGIN APA PUN', win(t, TA.se - .1, TA.te - .1), '#9fe0ff', 540, 290, 96); tag(ctx, 'TETAP LELEH', win(t, TA.te, ls(11) + .1), '#ffd23a', 540, 290, 124, .04);
});

// ===== 11 Yang perlu direm itu gorengannya, bukan esnya. =====
const TB = { di: wt(11, 'direm'), go: wt(11, 'gorengannya'), bu: wt(11, 'bukan'), es: wt(11, 'esnya') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const g = easeInOut(inv(TB.di - .05, TB.go + .3, t)), cam = potong(t, [[ls(11), lht(.06, .94, 0, 3.5, .25, .08), lht(.08, .94, .0, 3.15, .05, .08), { hentak: [TB.go] }], [TB.bu - .06, lht(-.28, MY + .2, .3, 1.5, -.3, .58), lht(-.28, MY + .19, .3, 1.25, -.08, .48)]], ls(12)), px = lerp(-.02, .4, g);
  draw3d(ctx, cam, () => { dapurG(t); meja3d(.05, { w: 1.5 }); piringG3(M4.T(px, MY, .32), 4); gelasB3(M4.T(-.3, MY, .34), { air: GR3.teh, pekat: .7, es: 5, t, sedot: 1, embun: 1 }); if (t > TB.bu - .06) kartu3('gr:mukaTeh', M4.T(-.3, MY + .13, .46), .17, .13, 400, 300, (c, w, h) => propFace(c, w / 2, h / 2, 260, { eyes: 'happy', mouth: 'grin' }, { t }));
    orang({ x: -.34, z: -.36, yaw: .15, t, face: EM(t, [[ls(11), 'lega'], [TB.go, 'cemas', { look: [.8, .6] }]], 12), headYaw: .2, arms: { R: ke([lerp(.0, .16, g) - .06, MY + .14, .24], [.9, -.5, 0], 2.4), L: ke([-.46, MY + .06, .16], [.9, -.6, 0], 2.2) } }); orang({ P: IBU3, x: .46, z: -.36, yaw: -.15, t, face: EM(t, [[ls(11), 'netral', { look: [-.4, .7] }], [TB.di + .1, 'sombong', { look: [-.6, .3] }]], 13), arms: { L: ke([px - .17, MY + .06, .3], [.9, -.5, 0], 2.4), R: ke([px + .2, MY + .06, .3], [.9, -.5, 0], 2.4) } }); });
  tag(ctx, 'YANG DIREM INI', win(t, TB.di - .1, TB.bu), '#ff7a5a', 540, 290, 110); tag(ctx, 'BUKAN ESNYA', win(t, TB.bu, ls(12) + .1), '#7cf0a0', 540, 290, 122, .04);
});

// ===== 12 Budi lega, langsung makan gorengan keenam. Tapi buat mastiin, -> loop =====
const TC = { le: wt(12, 'lega'), la: wt(12, 'langsung'), ma: wt(12, 'makan'), ke: wt(12, 'keenam'), ta: wt(12, 'tapi'), bu: wt(12, 'buat'), mt: wt(12, 'mastiin') };
SH(ls(12), TC.bu - .05, {}, (ctx, lt, t) => {
  const kr = Math.abs(Math.sin(t * 12)), up = easeInOut(inv(TC.la, TC.ma + .1, t)) * (1 - easeInOut(inv(TC.ta - .05, TC.ta + .25, t))), cam = potong(t, [[ls(12), lht(0, 1.0, -.1, 2.2, -.25, .02), lht(0, 1.0, -.1, 1.9, -.05, .02), { darat: 1 }], [TC.la - .08, lht(0, .95, 0, 2.6, .35, .08), lht(0, .95, 0, 2.0, .1, .06), { hentak: [TC.ke] }]], TC.bu);
  draw3d(ctx, cam, () => { dapurG(t); meja3d(0, { w: 1.25 }); piringG3(M4.T(-.42, MY, .28), up > .3 ? 2 : 3); gelasB3(M4.T(0, MY, GZ), { es: 6, t, embun: 1 }); const H = V3.lerp([.24, .82, .2], [.05, 1.0, .0], up); if (t > TC.la) gorengan3(M4.chain(M4.T(V3.add(H, [-.03, .03, .05])), M4.RZ(.4), M4.RX(.6)), { id: 9, gigit: t > TC.ke ? .6 : 0 });
    orang({ x: 0, z: -.36, yaw: 0, t, face: t > TC.ma && t < TC.ta ? Object.assign({}, EXPR.lega, { talk: .25 + .7 * kr }) : EM(t, [[ls(12), 'lega'], [TC.la, 'bangga'], [TC.ta + .05, 'curiga', { look: [0, .8] }]], 14), headPitch: t > TC.ta ? .1 : 0, arms: t < TC.la ? { L: lok(.16, .7, .24, [.9, -.4, 0]), R: lok(.16, .7, .24, [.9, -.4, 0]) } : { R: ke(H, [.9, -.5, 0], 2.3), L: ke([-.34, MY + .04, .14], [.9, -.6, 0], 2.2) } }); });
  tag(ctx, 'LEGA~', win(t, TC.le - .1, TC.la), '#7cf0a0', 540, 290, 146); tag(ctx, 'GORENGAN KE-6', win(t, TC.ke - .35, TC.ta + .1), '#ffd23a', 540, 290, 114, .04);
});
SH(TC.bu - .05, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
