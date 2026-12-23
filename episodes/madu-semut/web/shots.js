// ---------- Mitos Rumahan: "Madu disemutin, berarti palsu?" (VERSI 3D, ~60 dtk, tanpa CTA) ----------
// Bentuk cerita ke-58 "beli yang makin mahal": toples 25 ribu -> 60 ribu -> 150 ribu, semut makin banyak -> madu diperas langsung dari sarang tetap disemutin.
// Jawaban: semut nyari manis, bukan penguji madu. Analogi: nanya rasa masakan ke orang kelaparan. Solusi: cek label + izin edar, piring isi air. Loop: airnya kering, disemutin lagi.
const MY = MJ.y, SMZ = -.36, TPX = -.02, TPZM = .24;
const dapurM = t => dapur3d(t);
const TONG = [.82, 0, .3];
// semut yang menempel di toples saat toplesnya bergerak: posisi lokal toples
const semutTempel = (M, t, n = 9, o = {}) => { for (let i = 0; i < n; i++) { const a = -1.1 + (i * .61803 % 1) * 2.3, y = .03 + ((i * .37 + t * .035 * (1 + i % 3 * .3)) % 1) * TP.h * .92, r = TP.r * 1.05, p = M4.pt(M, [Math.sin(a) * r, y, Math.cos(a) * r]), nn = M4.dir(M, [Math.sin(a), 0, Math.cos(a)]), f = M4.dir(M, [Math.sin(i) * .4 * Math.cos(a), 1, -Math.sin(i) * .4 * Math.sin(a)]); semutDi(p, f, nn, o.s || .062, { t, id: i }); } };

// ===== 0 HOOK: Madu Budi dikerubungin semut, langsung mau dibuang. =====
const T0 = { ma: wt(0, 'madu'), di: wt(0, 'dikerubungin'), se: wt(0, 'semut'), la: wt(0, 'langsung'), mb: wt(0, 'mau'), bu: wt(0, 'dibuang') };
const M12 = { jd: wt(12, 'jadi') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, cx = TPX, an = easeInOut(inv(T0.la - .15, T0.bu + .05, lt)), ag = easeInOut(inv(-.55, .02, lt));
  const cam = goyang(kam(lt, [[-3, camS(cx, .2, .0)], [-.4, [cx, 1.4, 2.4, cx, 1.02, 0, 40], ease], [0, [cx, 1.35, 2.1, cx, 1.0, .1, 40], ease], [T0.se, [cx, 1.32, 1.85, cx, .99, .1, 40], ease], [T0.la, [cx + .02, 1.33, 1.95, cx + .02, 1.0, .1, 40], ease], [T0.bu, [.36, 1.35, 2.9, .34, .9, 0, 40], ease], [ls(1), [.36, 1.35, 2.75, .34, .9, 0, 40], ease]]), lt, [.02], .012);
  const f = EM(lt, [[-3, 'netral', { look: [0, .8] }], [-.35, 'kaget', { look: [0, .8] }], [T0.la - .1, 'meringis']], 1);
  draw3d(ctx, cam, () => {
    dapurM(te); meja3d(cx, { w: 1.1 }); tong3d(...TONG, 1);
    const a = [cx, MY, TPZM], b = [cx, MY + .05 + .012 * Math.sin(lt * 26) * (lt < T0.la ? 1 : 0), TPZM + .08], c = [.62, 1.02, .3], p = an > 0 ? V3.lerp(b, c, an) : V3.lerp(a, b, ag); if (an > 0) p[1] += Math.sin(an * Math.PI) * .12;
    const J = M4.chain(M4.T(p), M4.RZ(an * -.35 + .05 * Math.sin(lt * 22) * ag * (1 - an)), M4.RY(0)); toplesM3(J, { kelas: 0 }); semutTempel(J, te, 12);
    barisSemut(jalurToples(-.52, .46, cx, TPZM, MY, { a: -.4 }).slice(0, ag > 0 ? 7 : 12), te, { n: 14, s: .062 });
    orang({ x: lerp(cx, .24, an), z: SMZ + .05, yaw: .25 * an, t: te, tt: lt, face: f, headPitch: .14 * (1 - an), arms: ag > 0 ? { L: ke(M4.pt(J, [TP.r * .98, .12, .02]), [.9, -.6, 0], 2.4), R: ke(M4.pt(J, [-TP.r * .98, .12, .02]), [.9, -.6, 0], 2.4) } : { L: ke([cx + .36, MY + .04, .14], [.9, -.6, 0], 2.2), R: ke([cx - .36, MY + .04, .14], [.9, -.6, 0], 2.2) } });
  });
  tag(ctx, 'DISEMUTIN!', win(lt, T0.di - .1, T0.la - .05), '#ff6a5a', 540, 290, 134); tag(ctx, 'MAU DIBUANG', win(lt, T0.la, ls(1) + .2), '#ffd23a', 540, 290, 122, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Itu madu palsu! Yang asli nggak bakal disemutin." =====
const T1 = { it: wt(1, 'itu'), pa: wt(1, 'palsu'), ya: wt(1, 'yang'), as: wt(1, 'asli'), ng: wt(1, 'nggak') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.42, -.02, .06)], [T1.ya, camS(.44, .1, .06), ease], [ls(2), camS(.46, .2, .06), ease]]), tj = easeOut(inv(T1.it - .1, T1.it + .15, t)), fR = bicara(EM(t, [[ls(1), 'curiga', { look: [-.7, .4] }], [T1.ya, 'sombong', { look: [-.6, .1] }]], 3), t, T1.it - .05, ls(2)), fB = EM(t, [[ls(1), 'meringis'], [T1.pa, 'kaget', { look: [.7, 0] }], [T1.ng, 'cemas', { look: [.2, .7] }]], 4);
  draw3d(ctx, cam, () => { dapurM(t); const B0 = [-.02, .86, .24], J = M4.chain(M4.T(B0[0], B0[1] - .12, B0[2]), M4.RY(.1)); toplesM3(J, { kelas: 0 }); semutTempel(J, t, 10); orang({ x: -.06, z: -.18, yaw: .2, t, face: fB, headYaw: .1, arms: { L: ke(M4.pt(J, [TP.r * .98, .1, 0]), [.9, -.6, 0], 2.2), R: ke(M4.pt(J, [-TP.r * .98, .1, 0]), [.9, -.6, 0], 2.2) } });
    const R = orang({ P: RANI3, x: .86, z: -.14, yaw: -.35, t, face: fR, headYaw: -.12, arms: { L: camp(lok(.1, .72, .26, [.9, -.4, 0]), lok(.3, .98 + Math.sin(t * 9) * .015, .4, [.9, -.6, 0]), tj), R: lok(.02, .7, .25, [.9, -.4, 0]) } }); if (tj > .7) jari3(R.hand.L, [-.9, .1, .2], .1); });
  const a = G3.project([0, 1.0, .35]); scr(ctx, c => { const k = win(t, T1.pa - .05, T1.ya + .2); if (k > 0) { c.translate(a[0], a[1] + 40); c.rotate(-.16); const s = 1.5 - .5 * easeOut(clamp(k * 1.4)); c.scale(s, s); c.globalAlpha = clamp(k * 2); rrect(c, -190, -62, 380, 124, 22); c.lineWidth = 16; c.strokeStyle = '#e5392f'; c.stroke(); text(c, 'PALSU?', 0, 6, 104, '#e5392f', '#fff', 10); } });
  tag(ctx, 'MADU PALSU!', win(t, T1.pa - .1, T1.ya - .05), '#ff6a5a', 540, 290, 128); tag(ctx, 'YANG ASLI: 0 SEMUT', win(t, T1.as - .1, ls(2) + .2), '#ffd23a', 540, 290, 88, .04);
});

// ===== 2 Budi beli lagi, yang lebih mahal. Besoknya, disemutin. / 3 Beli lagi, yang paling mahal. Semutnya malah makin banyak. =====
const T2 = { be: wt(2, 'beli'), le: wt(2, 'lebih'), ma: wt(2, 'mahal'), bs: wt(2, 'besoknya'), di: wt(2, 'disemutin') }, T3 = { be: wt(3, 'beli'), pa: wt(3, 'paling'), ma: wt(3, 'mahal'), se: wt(3, 'semutnya'), mk: wt(3, 'makin'), by: wt(3, 'banyak') };
function beliScene(ctx, t, o) {   // o: { a, b (batas), kelas, taruh, bsk (waktu besoknya), n, seed, fB1, fB2 }
  const pagi = t > o.bsk, k = easeOut(inv(o.a, o.taruh, t)), cam = goyang(kam(t, pagi ? [[o.bsk, [TPX, 1.25, 1.95, TPX, .94, .1, 40]], [o.b, [TPX, 1.22, 1.6, TPX, .92, .1, 40], ease]] : [[o.a, [TPX + .05, 1.4, 2.6, TPX, 1.05, 0, 40]], [o.bsk, [TPX + .02, 1.38, 2.2, TPX, 1.02, 0, 40], ease]]), t, [o.taruh], .012), f = EM(t, pagi ? [[o.bsk - .1, 'netral', { look: [0, .8] }], [o.kena, 'kaget', { look: [0, .8] }]] : [[o.a, 'sombong', { look: [.2, .4] }], [o.taruh + .1, 'bangga']], o.seed + (pagi ? 1 : 0));
  draw3d(ctx, cam, () => {
    dapurM(t); meja3d(TPX, { w: 1.1 }); const p = V3.lerp([TPX + .1, 1.05, .34], [TPX, MY, TPZM], k), J = M4.T(p); toplesM3(J, { kelas: o.kelas });
    if (pagi) { const j0 = o.bsk - 1.4; [[-.55, .5, -.45], [.55, .5, .5], [-.5, .2, -1.0], [.52, .16, 1.0]].slice(0, o.jalur).forEach(([x, z, a], i) => barisSemut(jalurToples(x, z, TPX, TPZM, MY, { a }), t + i * .3, { n: o.n, s: .062, v: .2, mulai: o.sejak ? o.sejak : j0 - (o.kelas === 1 ? 2.2 : 3), putar: 1 })); semutTempel(J, t, Math.round(o.n * inv(o.kena - .6, o.kena + .6, t) * (o.kelas === 2 ? 1.3 : .7))); }
    orang({ x: TPX, z: SMZ, yaw: 0, t, face: f, headPitch: .1, arms: pagi ? { L: lok(.36, 1.03, .2, [.9, -.6, 0]), R: lok(.36, 1.03, .2, [.9, -.6, 0]) } : { L: ke(M4.pt(J, [TP.r, .14, 0]), [.9, -.6, 0], 2.4), R: ke(M4.pt(J, [-TP.r, .14, 0]), [.9, -.6, 0], 2.4) } });
  });
}
SH(ls(2), T2.bs - .06, { tr: 'whip' }, (ctx, lt, t) => { beliScene(ctx, t, { a: ls(2), b: T2.bs - .06, kelas: 1, taruh: T2.ma, bsk: T2.bs, n: 10, jalur: 2, seed: 5, kena: T2.di }); tag(ctx, 'BELI LAGI', win(t, T2.be - .1, T2.le - .05), '#9fd3ff', 540, 290, 128); tag(ctx, 'LEBIH MAHAL', win(t, T2.le, T2.bs + .1), '#ffd23a', 540, 290, 122, .04); });
SH(T2.bs - .06, ls(3), { tr: 'whip' }, (ctx, lt, t) => { beliScene(ctx, t, { a: ls(2), b: ls(3), kelas: 1, taruh: T2.ma, bsk: T2.bs - .07, n: 10, jalur: 2, seed: 5, kena: T2.di }); tag(ctx, 'BESOKNYA', win(t, T2.bs, T2.di - .05), '#ffd23a', 540, 290, 128); tag(ctx, 'DISEMUTIN!', win(t, T2.di, ls(3) + .2), '#ff6a5a', 540, 290, 134, .04); });
SH(ls(3), T3.se - .06, { tr: 'whip' }, (ctx, lt, t) => { beliScene(ctx, t, { a: ls(3), b: T3.se - .06, kelas: 2, taruh: T3.ma, bsk: T3.se, n: 16, jalur: 4, seed: 7, kena: T3.mk }); const a = G3.project([TPX, MY + .3, TPZM + .1]); scr(ctx, c => { glint(c, a[0] - 60, a[1], 100, t, T3.pa, .6); glint(c, a[0] + 80, a[1] + 60, 80, t, T3.ma, .5); }); tag(ctx, 'PALING MAHAL', win(t, T3.pa - .1, T3.se + .1), '#ffc21a', 540, 290, 116, .04); });
SH(T3.se - .06, ls(4), { tr: 'whip' }, (ctx, lt, t) => { beliScene(ctx, t, { a: ls(3), b: ls(4), kelas: 2, taruh: T3.ma, bsk: T3.se - .07, n: 16, jalur: 4, seed: 7, kena: T3.mk }); tag(ctx, 'MAKIN BANYAK!', win(t, T3.mk - .1, ls(4) + .2), '#ff6a5a', 540, 290, 118, .04); });

// ===== 4 Budi ngomel: "Masa semua madu di dunia ini palsu?" =====
const T4 = { ng: wt(4, 'ngomel'), ma: wt(4, 'masa'), se: wt(4, 'semua'), du: wt(4, 'dunia'), pa: wt(4, 'palsu') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = goyang(kam(t, [[ls(4), [0, 1.45, 3.0, 0, 1.02, 0, 40]], [T4.du, [0, 1.42, 2.65, 0, 1.03, 0, 40], ease], [ls(5), [0, 1.4, 2.45, 0, 1.03, 0, 40], ease]]), t, [T4.pa], .02), f = bicara(EM(t, [[ls(4), 'ngeden', { look: [0, .5] }], [T4.se, 'cemas', { look: [0, -.4], sweat: 1 }], [T4.pa, 'kaget']], 9), t, T4.ma - .05, ls(5)), g = Math.sin(t * 8) * .03;
  draw3d(ctx, cam, () => { dapurM(t); meja3d(0, { w: 1.25 }); [-.36, 0, .36].forEach((x, i) => { const J = M4.T(x, MY, .26); toplesM3(J, { kelas: i }); semutTempel(J, t + i * 3, 5 + i * 4); }); barisSemut(jalurToples(-.6, .47, .36, .26, MY, { a: -.2 }).slice(0, 7), t, { n: 14, s: .058 }); orang({ x: 0, z: SMZ, yaw: 0, t, face: f, arms: { L: lok(.38, 1.02 + g, .24, [.9, -.6, 0]), R: lok(.38, 1.02 - g, .24, [.9, -.6, 0]) } }); });
  tag(ctx, 'BUDI NGOMEL', win(t, T4.ng - .1, T4.se - .05), '#ff9a6a', 540, 290, 116); tag(ctx, 'SEMUANYA PALSU?', win(t, T4.se, ls(5) + .2), '#ffd23a', 540, 290, 102, .04);
});

// ===== 5 Ibu ngajak Budi ke kotak lebah di kebun. Madunya diperas langsung, di depan mata. =====
const T5 = { ng: wt(5, 'ngajak'), ko: wt(5, 'kotak'), ke: wt(5, 'kebun'), ma: wt(5, 'madunya'), di: wt(5, 'diperas'), de: wt(5, 'depan') };
const lebahX = (t, P) => P.forEach(([x, y, z, s], i) => { const a = t * (1.1 + i * .17) + i * 2; lebah3([x + Math.cos(a) * .16, y + Math.sin(a * 1.3) * .08, z + Math.sin(a) * .1], s || .62, t, { id: i, yaw: Math.cos(a) > 0 ? .3 : Math.PI - .3 }); });
SH(ls(5), T5.ma - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const j = easeOut(inv(ls(5), T5.ko, t)), cam = kam(t, [[ls(5), [.0, 1.4, 3.8, .0, 1.0, -.3, 40]], [T5.ma, [.0, 1.38, 3.35, .0, .98, -.3, 40], ease]]);
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, matahari: [.76, .32] }); stup3(.52, -.55, -.2); lebahX(t, [[.5, 1.25, -.2], [.2, 1.5, -.4], [.8, 1.05, -.1], [.62, 1.72, -.5]]); orang({ P: IBU3, x: lerp(-.9, -.05, j), z: -.25, yaw: .35, t, walk: j < 1 ? { dist: j * .85, amp: 1 } : null, face: EM(t, [[ls(5), 'lega', { look: [.6, .1] }]], 11), arms: { L: lok(.3, .9, .3, [.9, -.6, 0]), R: [.35, -.15] } }); orang({ x: lerp(-1.4, -.62, j), z: -.1, yaw: .3, t, walk: j < 1 ? { dist: j * .82, amp: 1 } : null, face: EM(t, [[ls(5), 'netral', { look: [.7, .1] }], [T5.ke, 'takjub', { look: [.7, 0] }]], 12), arms: { L: [.3, -.12], R: [.3, -.12] } }); });
  tag(ctx, 'KOTAK LEBAH', win(t, T5.ko - .1, T5.ma + .1), '#ffd23a', 540, 290, 122, .04);
});
SH(T5.ma - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const k = easeOut(inv(T5.di, T5.de + .3, t)), pr = win(t, T5.di - .05, ls(6), .15, .1), g = [.12, .97 + .01 * Math.sin(t * 14) * pr, .34], cam = kam(t, [[T5.ma - .06, [.0, 1.35, 3.0, -.02, 1.03, 0, 40]], [T5.di + .1, [.02, 1.32, 2.5, .0, 1.0, 0, 40], ease], [ls(6), [.06, 1.3, 2.2, .04, .98, 0, 40], ease]]);
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, matahari: null }); stup3(1.0, -1.0, -.3); lebahX(t, [[.75, 1.5, -.5], [.5, 1.68, -.4]]); meja3d(.05, { w: 1.2 }); bowl3d(M4.chain(M4.T(g[0] + .02, MY, .34), M4.S(1.5)), { isi: 0 }); if (k > .3) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(g[0] + .02, MY + .1, .34), M4.S(.125, .012, .125)), col: MD.madu, rim: 1 }); sarang3(M4.chain(M4.T(g), M4.RZ(.06 * Math.sin(t * 14) * pr)), k);
    orang({ P: IBU3, x: .3, z: SMZ + .08, yaw: -.15, t, face: EM(t, [[T5.ma - .1, 'netral', { look: [-.3, .7] }], [T5.de, 'bangga']], 13), arms: { L: ke([g[0] + .18, g[1], g[2] - .02], [.9, -.6, 0], 2.3), R: ke([g[0] - .18, g[1], g[2] - .02], [.9, -.6, 0], 2.3) } }); orang({ x: -.4, z: SMZ, yaw: .3, t, face: EM(t, [[T5.ma - .1, 'netral', { look: [.7, .5] }], [T5.di + .2, 'takjub', { look: [.7, .4] }]], 14), headYaw: .15, arms: { L: lok(.1, .74, .3, [.9, -.5, 0]), R: lok(.1, .74, .3, [.9, -.5, 0]) } }); });
  tag(ctx, 'DIPERAS LANGSUNG', win(t, T5.di - .1, ls(6) + .2), '#ffc64a', 540, 290, 96, .04);
});

// ===== 6 Ditetesin di meja, terus ditungguin. 10 menit kemudian, semutnya datang juga. =====
const T6 = { di: wt(6, 'ditetesin'), te: wt(6, 'terus'), tu: wt(6, 'ditungguin'), me: wt(6, 'menit'), ke: wt(6, 'kemudian'), se: wt(6, 'semutnya'), da: wt(6, 'datang') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const P = [.0, MY + .006, .34], jt = inv(T6.di, T6.di + .35, t), gn = backOut(inv(T6.di + .3, T6.di + .7, t)), cam = kam(t, [[ls(6), [0, 1.35, 2.9, 0, .96, .05, 40]], [T6.tu, [0, 1.36, 2.9, 0, .97, .05, 40], ease], [T6.se - .1, [0, 1.35, 2.7, 0, .95, .05, 40], ease], [T6.da + .3, [0, 1.4, 2.4, 0, .74, .1, 40], ease], [ls(7), [0, 1.4, 2.25, 0, .72, .1, 40], ease]]);
  const fB = EM(t, [[ls(6), 'netral', { look: [.3, .8] }], [T6.tu, 'curiga', { look: [.3, .8] }], [T6.se + .1, 'kaget', { look: [.3, .9] }]], 15), fI = EM(t, [[ls(6), 'netral', { look: [-.3, .8] }], [T6.se + .2, 'bangga']], 16);
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, matahari: null }); meja3d(0, { w: 1.3 }); if (jt < 1) { const y = lerp(.98, P[1], easeIn(jt)); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(P[0], y, P[2]), M4.S(.024, .034, .024)), col: MD.madu, line: .006, rim: 1 }); } if (gn > 0) genangM3(P, 1.1 * gn);
    if (t > T6.me) { const n0 = T6.se - 1.1; for (const [x, z, i] of [[-.6, .46, 0], [.6, .45, 1], [-.55, .14, 2]]) { const e = [P[0] + (x < 0 ? -.1 : .11), P[1], P[2] + (i === 2 ? -.03 : .03)], J = []; for (let q = 0; q <= 5; q++) J.push([lerp(x, e[0], q / 5), MY + .001, lerp(z, e[2], q / 5) + Math.sin(q * 2) * .015, 0, 1, 0]); barisSemut(J, t, { n: 9, s: .075, v: .3, mulai: n0 + i * .2, berhenti: .45 }); } }
    const tg = t < T6.te ? 1 : 0; const I = orang({ P: IBU3, x: .4, z: SMZ, yaw: -.2, t, face: fI, headPitch: .08, arms: { R: tg ? ke([P[0] + .08, 1.03, P[2]], [.9, -.6, 0], 2.6) : lok(.02, .72, .26, [.9, -.4, 0]), L: lok(.02, .72, .26, [.9, -.4, 0]) } }); if (tg) sendok3d(M4.chain(M4.T(V3.add(I.hand.R, [-.06, .0, .02])), M4.RZ(.2)), {}); orang({ x: -.4, z: SMZ, yaw: .2, t, face: fB, headPitch: .1, arms: { L: ke([-.2, MY + .05, .12], [.9, -.6, 0], 2.2), R: ke([-.6, MY + .05, .12], [.9, -.6, 0], 2.2) } }); });
  jamCepat(ctx, 540, 560, .85, 1 + easeInOut(inv(T6.tu, T6.ke, t)) * .5, { col: '#ffd23a' }) ; tag(ctx, 'DITUNGGUIN', win(t, T6.tu - .1, T6.me - .3), '#9fd3ff', 540, 290, 124); tag(ctx, '10 MENIT', win(t, T6.me - .3, T6.se - .05), '#ffd23a', 540, 290, 138); tag(ctx, 'DATANG JUGA!', win(t, T6.se, ls(7) + .2), '#ff6a5a', 540, 290, 122, .04);
});

// ===== 7 Jadi begini. Semut itu nyari yang manis. Madu asli isinya gula juga, jadi ya tetap didatengin. =====
const T7 = { se: wt(7, 'semut'), ny: wt(7, 'nyari'), mn: wt(7, 'manis'), ma: wt(7, 'madu'), gu: wt(7, 'gula'), te: wt(7, 'tetap'), di: wt(7, 'didatengin') };
const gula3 = (p, s, i) => G3.add({ mesh: G3.mesh.rbox(1, 1, 1, .12), M: M4.chain(M4.T(p), M4.RY(i * .9), M4.RZ(i * .3), M4.S(s)), col: '#ffffff', line: .008, rim: .5 });
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const jl = easeInOut(inv(T7.te - .3, T7.di + .3, t)), gl = easeOut(inv(T7.gu - .1, T7.gu + .35, t)), x = lerp(-.16, -.12, jl), cam = kam(t, [[ls(7), [-.1, .9, 2.3, -.14, .42, 0, 40]], [T7.mn, [-.08, .9, 2.15, -.12, .43, 0, 40], ease], [T7.ma, [.05, .95, 2.75, .04, .47, 0, 40], ease], [ls(8), [.04, .95, 2.55, .03, .47, 0, 40], ease]]), f = t < T7.mn - .1 ? { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 5) * .8, 0] } : t < T7.te ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'happy', mouth: 'grin' };
  draw3d(ctx, cam, () => { latar3d('#ffe3a0', '#fff1c8'); G3.add({ mesh: G3.mesh.lathe('md:lantai', [[2.4, 0], [2.4, -.05], [0, -.05], [0, 0]]), M: M4.T(0, .3, -.1), col: '#f2c266', cast: false }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, .3, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#f2c266', cast: false });
    semut3(M4.chain(M4.T(x, .3 + Math.abs(Math.sin(t * 7)) * .012, .1), M4.RY(-.75), M4.S(.56)), { sk: .56, t, id: 90, rinci: 1, jalan: jl > 0 && jl < 1 ? 1 : .25, f, muka: M4.RY(.15) }); if (t > T7.ma - .3) { const k = backOut(inv(T7.ma - .3, T7.ma + .05, t)); toplesM3(M4.chain(M4.T(.36, .3, 0), M4.S(k)), { kelas: 0, r: .17, h: .42, id: 'asli', label: (c, w, H) => { text(c, 'MADU', w / 2, 140, 116, '#d2691e', '#fff', 0); text(c, 'ASLI', w / 2, 290, 126, '#2fa84f', '#fff', 0); } }); for (let i = 0; i < 6; i++) if (gl > 0) { const a = i / 6 * TAU + t * .5; gula3([.36 + Math.cos(a) * .29 * gl, .56 + Math.sin(a * 2) * .05, .05 + Math.sin(a) * .2 * gl], .062 * gl, i); } } });
  const h = G3.project([x + .16, .72, .2]); const k = win(t, T7.ny - .05, T7.ma - .3); gelembung(ctx, h[0] + 200, h[1] - 200, 130, k, [h[0] + 30, h[1] - 40], c => { drawPermen2(c, h[0] + 200, h[1] - 200, 1); });
  tag(ctx, 'NYARI YANG MANIS', win(t, T7.ny - .1, T7.ma - .1), '#ff7aa8', 540, 290, 98); tag(ctx, 'ISINYA GULA JUGA', win(t, T7.gu - .4, T7.te - .05), '#ffffff', 540, 290, 98); tag(ctx, 'TETAP DIDATENGIN', win(t, T7.te, ls(8) + .2), '#ffd23a', 540, 290, 98, .04);
});
function drawPermen2(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.3); for (const q of [-1, 1]) { path(c, [[q * 46, 0], [q * 96, -34], [q * 96, 34]]); fillStroke(c, '#ff9ac0', 9); } circle(c, 0, 0, 54); fillStroke(c, '#ff5a8a', 11); c.beginPath(); c.arc(0, 0, 30, .3, 4.4); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }

// ===== 8 Dia nggak peduli manisnya dari lebah atau dari pabrik. =====
const T8 = { pe: wt(8, 'peduli'), le: wt(8, 'lebah'), at: wt(8, 'atau'), pa: wt(8, 'pabrik') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const kn = t > T8.at - .05, a = lerp(Math.PI + .5, -.5, easeInOut(inv(T8.at - .1, T8.pa - .1, t))), cam = kam(t, [[ls(8), [0, 1.0, 3.0, 0, .5, 0, 40]], [ls(9), [0, 1.0, 2.75, 0, .5, 0, 40], ease]]), f = { eyes: 'happy', mouth: 'grin' };
  draw3d(ctx, cam, () => { latar3d('#ffe3a0', '#fff1c8'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, .3, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#f2c266', cast: false }); lebah3([-.38, .86, -.1], 1.7, t, { yaw: .3 }); pabrik3(.38, .66 + backOut(inv(T8.at, T8.pa, t)) * .0, -.25, .62, t); G3.add({ mesh: G3.mesh.rbox(.52, .36, .34, .03), M: M4.T(.38, .48, -.25), col: '#d9a05b', line: .01 }); genangM3([-.38, .306, .2], .95); for (const [dx, i] of [[-.06, 0], [.06, 1], [0, 2]]) gula3([.38 + dx, i === 2 ? .43 : .34, .2], .085, i);
    semut3(M4.chain(M4.T(0, .3, .28), M4.RY(-a + .0), M4.S(.46)), { sk: .46, t, id: 91, rinci: 1, jalan: Math.abs(Math.sin(a)) > .6 ? 1 : .2, f, muka: M4.RY(kn ? .5 : -.5) }); });
  const L = G3.project([-.38, .22, .3]), R = G3.project([.38, .22, .3]); tag(ctx, 'LEBAH', win(t, T8.le - .1, ls(9) + .2), '#ffc62a', Math.max(L[0], 220), 900, 84, 0); tag(ctx, 'PABRIK', win(t, T8.pa - .1, ls(9) + .2), '#ff9a8a', Math.min(R[0], 830), 940, 84, 0); tag(ctx, 'NGGAK PEDULI', win(t, ls(8) + .1, ls(9) + .2), '#ffd23a', 540, 290, 118, .04);
});

// ===== 9 Kayak nanya rasa masakan ke orang yang lagi kelaparan. Semuanya dibilang enak. =====
const T9 = { na: wt(9, 'nanya'), or: wt(9, 'orang'), ke: wt(9, 'kelaparan'), se: wt(9, 'semuanya'), en: wt(9, 'enak') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const mk = t > T9.ke - .1, cam = kam(t, [[ls(9), camS(.3, .08, .04)], [T9.ke, camS(.2, .22, .04), ease], [ls(10), camS(.1, .45, .04), ease]]), kr = Math.sin(t * 15), f0 = EM(t, [[ls(9), 'cemas', { look: [0, .8] }], [T9.ke, 'lega', { look: [0, .8] }], [T9.se + .1, 'bangga']], 17), f = mk && t < T9.en ? Object.assign({}, f0, { eyes: 'happy', talk: .5 + .5 * kr }) : f0;
  draw3d(ctx, cam, () => { dapurM(t); meja3d(.05, { w: 1.3 }); const B = [[-.3, .3, '#f4e3c0'], [.02, .4, '#8a5a34'], [.34, .3, '#7cc05a']]; B.forEach(([x, z, c], i) => { bowl3d(M4.chain(M4.T(x, MY, z), M4.S(1.25)), { isi: 0 }); const sisa = clamp(1 - inv(T9.ke - .2 + i * .45, T9.ke + .4 + i * .45, t)); if (sisa > .05) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x, MY + .1, z), M4.S(.11, .05 * sisa, .11)), col: c, line: .006, rim: .2 }); });
    const i = clamp(Math.floor((t - T9.ke + .2) / .45), 0, 2), b = B[i], up = .5 + .5 * Math.sin(t * 13), H = mk ? V3.lerp([b[0] + .03, MY + .16, b[1]], [.03, 1.02, .02], up) : [.24, .9, .2]; const Bd = orang({ x: 0, z: SMZ, yaw: 0, t, face: f, headPitch: .1, arms: { L: t > T9.en - .15 ? lok(.34, 1.0, .3, [.9, -.6, 0]) : ke(H, [.9, -.6, 0], 2.4), R: ke([-.34, MY + .06, .1], [.9, -.6, 0], 2.2) } }); if (t > T9.en - .15) jari3(Bd.hand.L, [0, 1, .1], .1, .024); else sendok3d(M4.chain(M4.T(H), M4.RZ(-.3)), {});
    orang({ P: IBU3, x: .78, z: -.3, yaw: -.4, t, face: bicara(EM(t, [[ls(9), 'netral', { look: [-.7, .2] }], [T9.se, 'datar', { look: [-.7, .1] }]], 18), t, T9.na - .1, T9.or), arms: { L: lok(.02, .72, .26, [.9, -.4, 0]), R: lok(.02, .72, .26, [.9, -.4, 0]) } }); });
  tag(ctx, 'RASANYA GIMANA?', win(t, T9.na - .1, T9.or), '#9fd3ff', 540, 290, 98); tag(ctx, 'LAGI KELAPARAN', win(t, T9.ke - .1, T9.se - .05), '#ff9a6a', 540, 290, 106); tag(ctx, 'ENAK SEMUA!', win(t, T9.se, ls(10) + .2), '#7cf0a0', 540, 290, 124, .04);
});

// ===== 10 Jadi jangan tanya semut. Cek label sama izin edarnya. =====
const TA = { ja: wt(10, 'jangan'), se: wt(10, 'semut'), ce: wt(10, 'cek'), la: wt(10, 'label'), iz: wt(10, 'izin') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const a = t < TA.ce - .06, cam = kam(t, a ? [[ls(10), [0, 1.05, 1.95, 0, .7, .1, 40]], [TA.ce, [0, 1.03, 1.8, 0, .7, .1, 40], ease]] : [[TA.ce - .06, [0, 1.3, 2.5, 0, .92, 0, 40]], [TA.iz, [0, 1.25, 1.95, 0, .82, 0, 40], ease], [ls(11), [0, 1.24, 1.85, 0, .81, 0, 40], ease]]), ok = [TA.la, TA.iz];
  draw3d(ctx, cam, () => { dapurM(t); meja3d(0, { w: 1.2 }); if (a) { semut3(M4.chain(M4.T(-.02, MY, .28), M4.RY(-.7), M4.S(.46)), { sk: .46, t, id: 92, rinci: 1, jalan: .3, f: { eyes: 'normal', mouth: 'smirk', look: [.4, -.2] }, muka: M4.RY(.1) }); } else { toplesM3(M4.chain(M4.T(0, MY + .02, .36)), { kelas: 0, r: .165, h: .34, id: 'cek', label: (c, w, H) => { text(c, 'MADU', w / 2, 92, 96, '#d2691e', '#fff', 0); ['LABEL', 'IZIN EDAR'].forEach((s, i) => { const y = 212 + i * 118, k = backOut(inv(ok[i] + .05, ok[i] + .35, t)); circle(c, 78, y, 38); fillStroke(c, '#fff', 9); if (k > 0) { c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 17; c.strokeStyle = '#2fa84f'; c.beginPath(); c.moveTo(78 - 24 * k, y); c.lineTo(74, y + 20 * k); c.lineTo(78 + 34 * k, y - 30 * k); c.stroke(); } c.textAlign = 'center'; text(c, s, 284, y + 4, i ? 62 : 72, INK, '#fff', 0); }); } }); orang({ x: 0, z: SMZ - .02, yaw: 0, t, face: EM(t, [[TA.ce - .1, 'ngeden', { look: [0, .8] }], [TA.iz + .25, 'bangga']], 20), headPitch: .1, arms: { L: ke([.2, MY + .16, .32], [.9, -.6, 0], 2.3), R: ke([-.2, MY + .16, .32], [.9, -.6, 0], 2.3) } }); } });
  if (a) { const h = G3.project([.05, .9, .3]); silangS(ctx, h[0] + 190, h[1] - 60, 100, win(t, TA.se - .05, TA.ce)); } tag(ctx, 'JANGAN TANYA SEMUT', win(t, TA.ja - .1, TA.ce - .05), '#ff7a5a', 540, 290, 84); tag(ctx, 'CEK IZIN EDAR', win(t, TA.iz - .15, ls(11) + .2), '#7cf0a0', 540, 290, 112); tag(ctx, 'CEK LABEL', win(t, TA.ce, TA.iz - .2), '#ffd23a', 540, 290, 128, .04);
});

// ===== 11 Terus toplesnya ditaruh di piring isi air, biar semutnya nggak bisa nyeberang. =====
const TB = { to: wt(11, 'toplesnya'), pi: wt(11, 'piring'), ai: wt(11, 'air'), bi: wt(11, 'biar'), ng: wt(11, 'nggak'), ny: wt(11, 'nyeberang') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const C = [0, MY, .28], R = .27, dn = easeInOut(inv(TB.to, TB.pi + .25, t)), cam = kam(t, [[ls(11), [0, 1.45, 2.5, 0, 1.0, .05, 40]], [TB.ai, [0, 1.42, 2.1, 0, .95, .1, 40], ease], [TB.bi, [-.04, 1.32, 2.1, -.04, .84, .1, 40], ease], [ls(12), [-.06, 1.3, 1.85, -.06, .8, .12, 40], ease]]);
  draw3d(ctx, cam, () => { dapurM(t); meja3d(0, { w: 1.3 }); piringAir3(C, R, 1, t); const p = V3.lerp([.0, .84, .3], [C[0], C[1] + .02, C[2]], dn), J = M4.T(p); toplesM3(J, { kelas: 0 }); for (const [x, z, a, i] of [[-.62, .5, -.9, 0], [.62, .5, .9, 1], [-.58, .16, -1.6, 2]]) { const e = [C[0] + Math.sin(a) * R * 1.06, C[2] + Math.cos(a) * R * 1.06], P = []; for (let q = 0; q <= 5; q++) P.push([lerp(x, e[0], q / 5), MY + .001, lerp(z, e[1], q / 5), 0, 1, 0]); const L = Math.hypot(x - e[0], z - e[1]); barisSemut(P, t, { n: 6, s: .078, v: .3, mulai: TB.ai + i * .1, berhenti: L * .97, jarak: .085 }); }
    orang({ x: 0, z: SMZ, yaw: 0, t, face: EM(t, [[ls(11), 'netral', { look: [0, .7] }], [TB.ai + .1, 'bangga'], [TB.ng, 'licik', { look: [-.4, .7] }]], 21), headPitch: .1, arms: dn < 1 ? { L: ke(M4.pt(J, [TP.r, .14, 0]), [.9, -.6, 0], 2.4), R: ke(M4.pt(J, [-TP.r, .14, 0]), [.9, -.6, 0], 2.4) } : { L: lok(.34, 1.0, .22, [.9, -.6, 0]), R: lok(.34, 1.0, .22, [.9, -.6, 0]) } }); });
  tag(ctx, 'PIRING ISI AIR', win(t, TB.pi - .1, TB.bi - .05), '#7cc6ff', 540, 290, 112); tag(ctx, 'NGGAK BISA NYEBERANG', win(t, TB.ng - .1, ls(12) + .2), '#7cf0a0', 540, 290, 80, .04); const a = G3.project([-.3, MY + .1, .42]); sfxS(ctx, '?!', a[0], a[1] - 40, 90, win(t, TB.ny - .1, ls(12)), '#fff', -.1);
});

// ===== 12 Seminggu kemudian, airnya kering. Kata Rani: "Tuh kan, palsu!" Jadi, -> loop =====
const TC = { se: wt(12, 'seminggu'), ai: wt(12, 'airnya'), kr: wt(12, 'kering'), tu: wt(12, 'tuh'), pa: wt(12, 'palsu'), jd: wt(12, 'jadi') };
SH(ls(12), TC.tu - .25, { tr: 'whip' }, (ctx, lt, t) => {
  const C = [0, MY, .28], R = .27, ar = 1 - easeInOut(inv(ls(12) + .1, TC.kr, t)), cam = kam(t, [[ls(12), [0, 1.3, 1.8, 0, .84, .15, 40]], [TC.tu - .2, [0, 1.25, 1.5, 0, .82, .2, 40], ease]]);
  draw3d(ctx, cam, () => { dapurM(t); meja3d(0, { w: 1.3 }); piringAir3(C, R, ar > .06 ? ar : 0, t); const J = M4.T(C[0], C[1] + .02, C[2]); toplesM3(J, { kelas: 0 }); if (t > TC.ai) { for (const [x, z, a, i] of [[-.62, .5, -.6, 0], [.62, .5, .7, 1]]) barisSemut(jalurToples(x, z, C[0], C[2], MY + .012, { a }), t, { n: 14, s: .068, v: .42, mulai: TC.ai + .1 + i * .1, jarak: .08 }); } });
  jamCepat(ctx, 540, 520, .8, 1 + inv(ls(12), TC.kr, t) * 7, { col: '#ffd23a' }); tag(ctx, 'SEMINGGU KEMUDIAN', win(t, TC.se - .1, TC.ai - .05), '#ffd23a', 540, 290, 90); tag(ctx, 'AIRNYA KERING', win(t, TC.ai, TC.tu), '#ff9a6a', 540, 290, 112, .04);
});
SH(TC.tu - .25, TC.jd - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[TC.tu - .25, camS(.4, .0, .04)], [TC.jd, camS(.42, .22, .04), ease]]), fR = bicara(EM(t, [[TC.tu - .3, 'sombong', { look: [-.7, .2] }]], 22), t, TC.tu - .05, TC.jd - .2), fB = EM(t, [[TC.tu - .3, 'kaget', { look: [.2, .8] }], [TC.pa + .1, 'cemas', { look: [.6, 0] }]], 23);
  draw3d(ctx, cam, () => { dapurM(t); meja3d(TPX, { w: 1.1 }); piringAir3([TPX, MY, TPZM], .27, 0); const J = M4.T(TPX, MY + .02, TPZM); toplesM3(J, { kelas: 0 }); semutTempel(J, t, 11); barisSemut(jalurToples(-.52, .46, TPX, TPZM, MY + .012, { a: -.4 }), t, { n: 14, s: .062 }); orang({ x: TPX, z: SMZ, yaw: .1, t, face: fB, headYaw: .1, arms: { L: ke([.36, MY + .04, .14], [.9, -.6, 0], 2.2), R: ke([-.4, MY + .04, .14], [.9, -.6, 0], 2.2) } }); const Rn = orang({ P: RANI3, x: .9, z: -.12, yaw: -.35, t, face: fR, headYaw: -.12, arms: { L: lok(.3, .98 + Math.sin(t * 9) * .015, .4, [.9, -.6, 0]), R: lok(.02, .7, .25, [.9, -.4, 0]) } }); jari3(Rn.hand.L, [-.9, .1, .2], .1); });
  tag(ctx, 'TUH KAN, PALSU!', win(t, TC.tu - .1, TC.jd), '#ff6a5a', 540, 290, 106, .04);
});
SH(TC.jd - .1, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
