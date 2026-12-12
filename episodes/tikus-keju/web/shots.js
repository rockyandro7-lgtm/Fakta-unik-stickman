// ---------- Mitos Rumahan: "Tikus lewat di depan keju, nengok pun nggak" (~66 dtk, tanpa CTA) ----------
// Bentuk cerita ke-33 "dikasih gratisan dulu": dua dugaan soal umpan gagal (keju, keju impor), ikan asin pun gagal; ternyata jebakannya yang masih baru. Penanda malam 1-4.
// Jawaban: tikus curiga sama barang baru; umpan gratis dulu, jebakan disetel belakangan. Loop: shot terakhir = hook dengan waktu negatif, frame terakhir = frame 0.
setTokoh(TKL.ft, TKL.s);
const HY = TKL.hy, [JX, JY] = TKL.jebak, [UX, UY] = TKL.umpan, RY = TKL.tikusY;
const gelapT = (ctx, n) => { if (n > 0) scr(ctx, c => { const g = c.createRadialGradient(540, 900, 430, 540, 980, 1250); g.addColorStop(0, 'rgba(14,16,58,0)'); g.addColorStop(1, `rgba(14,16,58,${.5 * n})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
// Budi mengintip dari balik kulkas
const intip = (ctx, t, face, n) => { tokoh(ctx, t, BUDI, TKL.intip, face, { R: [.1, -.1], L: [.1, -.1] }, 1, { lean: -.46, headTilt: .34, shadow: false }); kulkasT(ctx, n); handDot(ctx, TKL.kulkas[0] + 4, 1210, 19); handDot(ctx, TKL.kulkas[0] + 4, 1256, 19); };
// lantai dapur + jebakan. o: { night, umpan(c), isi(c), belakang(c), depan(c), jebak, intip: face, tokoh(c) }
function lantai(ctx, t, cam, o = {}) {
  const n = o.night == null ? 1 : o.night; dapurT(ctx, t, cam, { night: n, bulan: o.bulan }); if (o.intip) intip(ctx, t, o.intip, n); else if (!o.tanpaKulkas) kulkasT(ctx, n);
  if (o.tokoh) o.tokoh(ctx); if (o.belakang) o.belakang(ctx); if (o.jebak !== false) { jebakBack(ctx, JX, JY, 1, o.jebak); if (o.umpan) o.umpan(ctx); if (o.isi) o.isi(ctx); jebakFront(ctx, JX, JY, 1, o.jebak); } if (o.depan) o.depan(ctx); gelapT(ctx, n);
}
const keju = (c, t, f, o = {}) => drawKeju(c, UX, UY, .86, Object.assign({ t, face: f }, o));
const ikanGantung = (c, g = 0, rot = 0) => drawIkanAsin(c, UX - 4, UY - 6, .95, { rot: 1.2 + rot, gigit: g });
const malamTag = (ctx, n, k) => tag(ctx, 'MALAM KE-' + n, k, '#9fd3ff', 540, 290, 124);

// ===== 0 HOOK: Tikus ini lewat di depan keju Budi, nengok pun nggak. =====
const H0 = { le: wt(0, 'lewat'), de: wt(0, 'depan'), ke: wt(0, 'keju'), ne: wt(0, 'nengok'), ng: wt(0, 'nggak') };
function hookScene(ctx, lt, t) {
  const te = lt + 60, rx = 300 + lt * 176, cam = CKS(lt, [[-2.4, { x: 560, y: 1380, z: 1.3 }], [0, { x: 560, y: 1390, z: 1.36 }, ease], [H0.ke, { x: 575, y: 1375, z: 1.45 }, ease], [H0.ne, { x: 600, y: 1350, z: 1.5 }, ease], [ls(1), { x: 650, y: 1345, z: 1.45 }, ease]], 1.5);
  lantai(ctx, te, cam, { intip: EM(lt, [[-9, 'licik', { look: [-.8, .7] }], [H0.ke, 'kaget', { look: [-.5, .8] }], [H0.ng, 'datar', { look: [0, .8] }]], 1), jebak: { set: 1 },
    umpan: c => keju(c, te, EM(lt, [[-9, 'takjub', { look: [-.8, .4] }], [H0.ne, 'cemas', { look: [.6, .4], sweat: 0 }]], 2), { glow: 1 }),
    depan: c => { ellipse(c, rx, RY + 2, 170, 18); c.fillStyle = 'rgba(20,15,40,.3)'; c.fill(); drawTikus(c, rx, RY, 1, { walk: te * 11, t: te, face: EM(lt, [[-9, 'datar', { look: [.8, 0] }], [H0.ng, 'sombong', { look: [.8, 0] }]], 3) }); } });
  tag(ctx, 'KEJU!', win(lt, H0.ke - .2, H0.ne), '#ffd23a', 540, 290, 150); tag(ctx, 'NENGOK PUN NGGAK', win(lt, H0.ne - .05, ls(1) + .2), '#ff9a6a', 540, 290, 100, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Padahal Budi yakin banget: "Di kartun, tikus pasti ngejar keju!" =====
const T1 = { ya: wt(1, 'yakin'), di: wt(1, 'di'), ka: wt(1, 'kartun'), pa: wt(1, 'pasti'), ng: wt(1, 'ngejar'), ke: wt(1, 'keju') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 440, y: 1190, z: 1.45 }], [T1.di, { x: 520, y: 1090, z: 1.3 }, ease], [ls(2), { x: 530, y: 1070, z: 1.38 }, ease]]), h = [480, 1150 - Math.abs(Math.sin(t * 6)) * 14];
  lantai(ctx, t, cam, { night: .1, jebak: false, tokoh: c => { tokoh(c, t, RANI, 720, EM(t, [[ls(1), 'netral', { look: [-.8, 0] }], [T1.pa, 'curiga', { look: [-.6, -.5] }]], 4), idleArms(t), -1); tokoh(c, t, BUDI, 310, EM(t, [[ls(1), 'bangga'], [T1.di, 'sombong', { look: [.7, -.4] }], [T1.ng, 'bangga']], 5), { R: armTo(310, 1, h[0], h[1] + 30, -1), L: armTo(310, 1, 214, 1290, 1) }, 1); drawKeju(c, h[0] + 30, h[1] - 26, .72, { t, face: EM(t, [[ls(1), 'bangga']], 6), glow: .6 }); handDot(c, h[0], h[1] + 30, 18); } });
  const k = win(t, T1.di - .1, ls(2) + .2, .2); if (k > 0) scr(ctx, c => { const q = backOut(k); c.save(); c.translate(560, 440); c.scale(q, q); for (const [a, b, r] of [[-150, 250, 26], [-190, 300, 16]]) { circle(c, a, b, r); fillStroke(c, '#fff', 8); } c.save(); rrect(c, -330, -220, 660, 440, 120); c.clip(); c.translate(0, 30); c.scale(1.25, 1.25); kartunT(c, t); c.restore(); rrect(c, -330, -220, 660, 440, 120); fillStroke(c, null, 14); c.restore(); });
});

// ===== 2 Malam kedua, kejunya diganti yang impor, yang bolong-bolong. Masih utuh. =====
const T2 = { ke: wt(2, 'kedua'), kj: wt(2, 'kejunya'), di: wt(2, 'diganti'), im: wt(2, 'impor'), bo: wt(2, 'bolongbolong'), ma: wt(2, 'masih'), ut: wt(2, 'utuh') };
SH(ls(2), T2.ma - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 620, y: 1340, z: 1.45 }], [T2.im, { x: 640, y: 1330, z: 1.58 }, ease], [T2.ma, { x: 640, y: 1330, z: 1.64 }, ease]]), q = easeOut(inv(T2.kj, T2.di + .3, t)), kx = lerp(690, UX, q), ky = lerp(1250, UY, q), off = easeOut(inv(T2.im + .3, T2.bo, t)), h = [lerp(kx + 70, 800, off), lerp(ky + 20, 1240, off)];
  lantai(ctx, t, cam, { tanpaKulkas: true, jebak: { set: 1 }, umpan: c => { if (q > .55) drawKeju(c, kx, ky, .86, { t, bolong: 1, face: EM(t, [[ls(2), 'sombong', { look: [.3, 0] }]], 7), glow: 1 }); }, tokoh: c => tokoh(c, t, BUDI, 850, EM(t, [[ls(2), 'licik', { look: [.8, .5] }], [T2.bo, 'bangga']], 8), { R: armTo(850, -1, h[0], h[1], 1), L: armTo(850, -1, 950, 1290, -1) }, -1),
    depan: c => { if (q <= .55) drawKeju(c, kx, ky, .86, { t, bolong: 1, face: EM(t, [[ls(2), 'sombong', { look: [.3, 0] }]], 7), glow: 1 }); handDot(c, h[0], h[1], 18); } });
  malamTag(ctx, 2, win(t, ls(2) + .1, T2.im - .1)); tag(ctx, 'KEJU IMPOR', win(t, T2.im - .05, T2.ma), '#ffd23a', 540, 290, 124, .04);
});
SH(T2.ma - .06, ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.ma - .1, { x: 630, y: 1340, z: 1.5 }], [ls(3), { x: 630, y: 1340, z: 1.62 }, ease]]);
  lantai(ctx, t, cam, { night: .05, jebak: { set: 1 }, intip: EM(t, [[T2.ma - .1, 'kaget', { look: [-.6, .8] }], [T2.ut + .3, 'datar', { look: [-.3, .8] }]], 9), umpan: c => drawKeju(c, UX, UY, .86, { t, bolong: 1, face: EM(t, [[T2.ma - .1, 'datar']], 10) }) });
  tag(ctx, 'MASIH UTUH', win(t, T2.ma, ls(3) + .2), '#fff', 540, 290, 132);
});

// ===== 3 Yang hilang malah ikan asin Ibu di meja makan. =====
const T3 = { hi: wt(3, 'hilang'), ma: wt(3, 'malah'), ik: wt(3, 'ikan'), ib: wt(3, 'ibu'), me: wt(3, 'meja') }, [MX, MY] = TKL.meja;
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: MX - 60, y: 1110, z: 1.7 }], [T3.ik, { x: MX - 60, y: 1110, z: 1.6 }, ease], [T3.ib, { x: MX + 30, y: 1090, z: 1.45 }, ease], [ls(4), { x: MX + 40, y: 1080, z: 1.55 }, ease]]), g = easeIn(inv(T3.ma - .1, T3.ib + .1, t)), rx = MX - 210 - g * 520, gone = t > T3.ma - .15, night = t < T3.ib ? .8 : lerp(.8, 0, inv(T3.ib, T3.ib + .15, t));
  dapurT(ctx, t, cam, { night }); const ik = backOut(inv(T3.ib - .05, T3.ib + .25, t)); if (ik > 0) tokoh(ctx, t, IBU, MX + 170, EM(t, [[T3.ib - .1, 'kaget', { look: [-.7, .6] }]], 11), { R: armTo(MX + 170, -1, MX + 80, 1010, -1), L: armTo(MX + 170, -1, MX + 262, 1010, 1) }, -1, { y: TKL.ft + 460 * (1 - ik), shadow: false });
  mejaT(ctx, night); piringT(ctx, MX - 40, MY, 1, gone ? 0 : 3); if (ik > .5) { handDot(ctx, MX + 80, 1010, 18); handDot(ctx, MX + 262, 1010, 18); }
  if (g < 1) { const up = backOut(inv(ls(3), ls(3) + .25, t)); ctx.save(); ctx.beginPath(); ctx.rect(-3000, 0, 5000, MY + 2); ctx.clip(); drawTikus(ctx, rx, MY + 260 * (1 - up), .92, { flip: gone ? -1 : 1, t, walk: gone ? t * 22 : 0, face: EM(t, [[ls(3), 'licik', { look: [.8, .3] }], [T3.ma, 'bangga']], 12) }); if (gone) for (let i = 0; i < 3; i++) drawIkanAsin(ctx, rx - 96 + i * 20, MY - 86 - i * 26, .8, { rot: -.2 + i * .2 }); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const p = inv(T3.ma, T3.ib + .2, t) - i * .12; if (p > 0 && p < 1) uap(ctx, MX - 260 - i * 110, MY - 20, 26 + 40 * p, .7 * (1 - p), '240,225,200'); } gelapT(ctx, night);
  tag(ctx, 'HILANG!', win(t, T3.hi - .05, T3.ib), '#ff5a3c', 540, 290, 150); tag(ctx, 'IKAN ASIN IBU', win(t, T3.ib, ls(4) + .2), '#ffd23a', 540, 290, 116, .04);
});

// ===== 4 Budi dapat ide. Malam ketiga, jebakannya diisi ikan asin. =====
const T4 = { da: wt(4, 'dapat'), id: wt(4, 'ide'), ma: wt(4, 'malam'), ke: wt(4, 'ketiga'), je: wt(4, 'jebakannya'), di: wt(4, 'diisi'), ik: wt(4, 'ikan') };
SH(ls(4), T4.ma - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 450, y: 1120, z: 1.5 }], [T4.ma, { x: 450, y: 1080, z: 1.75 }, ease]]), k = backOut(inv(T4.da, T4.da + .25, t)), up = easeOut(inv(T4.da - .1, T4.da + .15, t));
  lantai(ctx, t, cam, { night: 0, jebak: false, tokoh: c => { tokoh(c, t, BUDI, 450, EM(t, [[ls(4), 'datar', { look: [0, .5] }], [T4.da, 'takjub', { look: [.2, -.8] }], [T4.da + .75, 'licik']], 13), { R: armTo(450, 1, lerp(560, 590, up), lerp(1300, 940, up), -1), L: idleArms(t).L }); drawLampuIde(c, 450, 850, k, t); } });
  tag(ctx, 'IDE!', win(t, T4.id - .05, T4.ma + .1), '#ffd23a', 800, 330, 150, .08);
});
SH(T4.ma - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.ma - .1, { x: 640, y: 1330, z: 1.4 }], [T4.di, { x: 640, y: 1330, z: 1.55 }, ease], [ls(5), { x: 640, y: 1330, z: 1.64 }, ease]]), q = easeOut(inv(T4.je, T4.di + .1, t)), kx = lerp(690, UX - 4, q), ky = lerp(1220, UY - 6, q), off = easeOut(inv(T4.ik, T4.ik + .4, t)), h = [lerp(kx + 24, 800, off), lerp(ky - 60, 1240, off)], ikan = c => drawIkanAsin(c, kx, ky, .95, { rot: 1.2 + Math.sin(t * 5) * .06 });
  lantai(ctx, t, cam, { tanpaKulkas: true, jebak: { set: 1 }, umpan: c => { if (q > .5) ikan(c); }, tokoh: c => tokoh(c, t, BUDI, 850, EM(t, [[T4.ma - .1, 'licik', { look: [.8, .5] }], [T4.ik, 'bangga']], 14), { R: armTo(850, -1, h[0], h[1], 1), L: armTo(850, -1, 950, 1290, -1) }, -1), depan: c => { if (q <= .5) ikan(c); handDot(c, h[0], h[1], 18); for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; if (q >= 1) { c.beginPath(); const x = UX - 40 + i * 40, y = UY - 150 - p * 90; c.moveTo(x, y); c.bezierCurveTo(x - 20, y - 24, x + 20, y - 44, x, y - 70); c.lineWidth = 9; c.lineCap = 'round'; c.strokeStyle = `rgba(255,205,110,${.8 * (1 - p)})`; c.stroke(); } } } });
  malamTag(ctx, 3, win(t, T4.ma + .05, T4.di - .1)); tag(ctx, 'ISI IKAN ASIN', win(t, T4.di - .05, ls(5) + .2), '#ffd23a', 540, 290, 114, .04);
});

// ===== 5 Tikusnya datang, berhenti, terus muter lewat belakang. =====
const T5 = { da: wt(5, 'datang'), be: wt(5, 'berhenti'), te: wt(5, 'terus'), mu: wt(5, 'muter'), le: wt(5, 'lewat'), bl: wt(5, 'belakang') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 400, y: 1440, z: 1.5 }], [T5.be, { x: 380, y: 1440, z: 1.75 }, ease], [T5.mu, { x: 480, y: 1400, z: 1.4 }, ease], [ls(6), { x: 600, y: 1390, z: 1.45 }, ease]]);
  const a = easeOut(inv(ls(5) - .2, T5.be, t)), m = inv(T5.te, ls(6) + .1, t), p = [[214, RY], [60, 1580], [140, 1496], [480, 1476], [790, 1484], [900, 1560]], u = clamp(m) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(u)), f = u - i, rx = m > 0 ? lerp(p[i][0], p[i + 1][0], f) : lerp(-180, 214, a), ry = m > 0 ? lerp(p[i][1], p[i + 1][1], f) : RY, mv = a < 1 || m > 0, behind = m > 0 && ry < JY - 10, flip = m > 0 && i === 0 ? -1 : 1, sz = lerp(1, .86, inv(RY, 1480, ry));
  const tik = c => { ellipse(c, rx, ry + 2, 160 * sz, 17); c.fillStyle = 'rgba(20,15,40,.3)'; c.fill(); drawTikus(c, rx, ry, sz, { flip, t, walk: mv ? t * 13 : 0, tilt: !mv ? Math.sin(t * 9) * .02 - .03 : 0, face: EM(t, [[ls(5), 'takjub', { look: [.8, 0] }], [T5.be, 'curiga', { look: [.8, -.3] }], [T5.mu + .2, 'sombong', { look: [.8, 0] }]], 15) }); };
  const jal = c => { const q = inv(T5.te, T5.bl, t); if (q > 0) { c.save(); c.globalAlpha = .9; c.setLineDash([26, 22]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(214, RY + 14); c.bezierCurveTo(-20, 1640, 20, 1500, 260, 1492); c.lineTo(lerp(260, 800, q), 1492); c.lineWidth = 13; c.lineCap = 'round'; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); } };
  lantai(ctx, t, cam, { intip: EM(t, [[ls(5), 'licik', { look: [-.8, .7] }], [T5.mu, 'kaget', { look: [-.6, .8] }]], 16), jebak: { set: 1 }, belakang: c => { jal(c); if (behind) tik(c); }, umpan: c => ikanGantung(c), depan: c => { if (!behind) tik(c); const k = win(t, T5.be, T5.te, .12); if (k > 0) popText(c, '?', rx + 110, 1330, 150, k, '#ffd23a', INK, .12); } });
  tag(ctx, 'BERHENTI', win(t, T5.be - .05, T5.te), '#fff', 540, 290, 124); tag(ctx, 'MUTER LEWAT BELAKANG', win(t, T5.mu - .05, ls(6) + .2), '#ff9a6a', 540, 290, 82, .03);
});

// ===== 6 Budi frustrasi. Ibu cuma bilang: "Jebakannya jangan disetel dulu." =====
const T6 = { fr: wt(6, 'frustrasi'), ib: wt(6, 'ibu'), je: wt(6, 'jebakannya'), ja: wt(6, 'jangan'), di: wt(6, 'disetel'), du: wt(6, 'dulu') };
SH(ls(6), T6.ib - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 470, y: 1180, z: 1.5 }], [T6.ib, { x: 470, y: 1140, z: 1.75 }, ease]], 6), sh = Math.sin(t * 26) * 7;
  lantai(ctx, t, cam, { night: 0, jebak: false, tokoh: c => { tokoh(c, t, BUDI, 470 + sh, EM(t, [[ls(6), 'ngeden']], 17), { R: armTo(470, 1, 570, HY - 60, 1), L: armTo(470, 1, 370, HY - 60, -1) }); handDot(c, 570 + sh, HY - 60, 18); handDot(c, 370 + sh, HY - 60, 18); for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const p = (t * 1.6 + i * .5) % 1; uap(c, 470 + sd * (130 + 80 * p), HY - 30 - 60 * p, 26 + 30 * p, .85 * (1 - p)); } } });
  sfxS(ctx, 'AAARGH!', 540, 360, 150, win(t, T6.fr - .1, T6.ib + .1), '#ff5a3c', -.06);
});
SH(T6.ib - .06, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T6.ib - .1, { x: 600, y: 1260, z: 1.35 }], [T6.je, { x: 560, y: 1300, z: 1.4 }, ease], [ls(7), { x: 540, y: 1310, z: 1.5 }, ease]]), w = t > T6.ja - .1 ? Math.sin((t - T6.ja) * 14) * 26 * (1 - inv(T6.di, T6.du, t)) : 0, h = [640 + w, 1170];
  lantai(ctx, t, cam, { night: 0, tanpaKulkas: true, jebak: { set: t < T6.di + .15 }, umpan: c => ikanGantung(c), tokoh: c => { tokoh(c, t, BUDI, 250, EM(t, [[T6.ib - .1, 'datar', { look: [.8, 0] }], [T6.di, 'kaget', { look: [.8, .3] }]], 18), idleArms(t)); tokoh(c, t, IBU, 800, EM(t, [[T6.ib - .1, 'lega'], [T6.je, 'licik', { look: [.7, .3] }]], 19), { R: armTo(800, -1, h[0], h[1], 1), L: armTo(800, -1, 900, 1290, -1) }, -1); }, depan: c => { line(c, h[0], h[1], h[0] - 34, h[1] + 4, 12); handDot(c, h[0], h[1], 18); } });
  tag(ctx, 'JANGAN DISETEL DULU', win(t, T6.ja - .05, ls(7) + .2), '#7cf0a0', 540, 290, 88);
});

// ===== 7 Ikan asinnya ditaruh di situ, gratis. Malam pertama, dicuekin. Malam kedua, digigit dikit. Malam ketiga, habis. =====
const T7 = { di: wt(7, 'ditaruh'), si: wt(7, 'situ'), gr: wt(7, 'gratis'), m1: wt(7, 'malam'), pe: wt(7, 'pertama'), dc: wt(7, 'dicuekin'), m2: wt(7, 'malam', 0, 1), gi: wt(7, 'digigit'), dk: wt(7, 'dikit'), m3: wt(7, 'malam', 0, 2), ke: wt(7, 'ketiga'), ha: wt(7, 'habis') };
const FX = 520, FY = 1500, ikanLantai = (c, g = 0) => drawIkanAsin(c, FX, FY, .95, { gigit: g, rot: -.04, bg: '#545272' });
SH(ls(7), T7.m1 - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 620, y: 1330, z: 1.45 }], [T7.si, { x: 620, y: 1340, z: 1.58 }, ease], [T7.m1, { x: 620, y: 1330, z: 1.62 }, ease]]), q = easeOut(inv(ls(7), T7.di + .2, t)), off = easeOut(inv(T7.si, T7.si + .3, t)), h = [lerp(lerp(760, 600, q), 780, off), lerp(lerp(1180, 1470, q), 1260, off)];
  lantai(ctx, t, cam, { night: .1, tanpaKulkas: true, jebak: { set: 0, gratis: inv(T7.gr - .06, T7.gr + .16, t) }, tokoh: c => tokoh(c, t, BUDI, 830, EM(t, [[ls(7), 'curiga', { look: [.7, .6] }], [T7.gr, 'cemas', { look: [.7, .3] }]], 20), { R: armTo(830, -1, h[0], h[1], 1), L: armTo(830, -1, 930, 1290, -1) }, -1), umpan: c => { const g = [lerp(760, FX, q), lerp(1200, FY, q)]; drawIkanAsin(c, g[0], g[1], .95, { rot: -.04 }); }, depan: c => handDot(c, h[0], h[1], 18) });
});
const malamGratis = (s, e, n, tr, draw) => SH(s, e, { tr }, (ctx, lt, t) => { draw(ctx, lt, t, n); });
malamGratis(T7.m1 - .06, T7.m2 - .06, 1, 'whip', (ctx, lt, t) => {
  const cam = CKS(t, [[T7.m1 - .1, { x: 480, y: 1430, z: 1.5 }], [T7.m2, { x: 560, y: 1430, z: 1.65 }, ease]]), rx = lerp(60, 800, inv(T7.m1 - .1, T7.m2 + .05, t));
  lantai(ctx, t, cam, { bulan: .2, tanpaKulkas: true, jebak: { set: 0, gratis: 1 }, umpan: c => ikanLantai(c), depan: c => { ellipse(c, rx, RY + 2, 170, 18); c.fillStyle = 'rgba(20,15,40,.3)'; c.fill(); drawTikus(c, rx, RY, 1, { t, walk: t * 12, face: EM(t, [[T7.m1 - .1, 'curiga', { look: [.2, -.8] }], [T7.dc, 'sombong', { look: [.8, 0] }]], 21) }); } });
  malamTag(ctx, 1, win(t, T7.m1, T7.dc)); tag(ctx, 'DICUEKIN', win(t, T7.dc - .03, T7.m2 + .1), '#fff', 540, 290, 136, .04);
});
malamGratis(T7.m2 - .06, T7.m3 - .06, 2, 'whip', (ctx, lt, t) => {
  const cam = CKS(t, [[T7.m2 - .1, { x: 440, y: 1430, z: 1.6 }], [T7.gi, { x: 450, y: 1430, z: 1.95 }, ease], [T7.m3, { x: 450, y: 1430, z: 2.1 }, ease]]), a = easeOut(inv(T7.m2 - .1, T7.gi - .05, t)), b = easeInOut(inv(T7.dk + .05, T7.m3, t)), rx = lerp(150, 308, a) - b * 60, nyam = t > T7.gi && b === 0 ? Math.sin((t - T7.gi) * 26) * 6 : 0;
  lantai(ctx, t, cam, { bulan: .5, tanpaKulkas: true, jebak: { set: 0, gratis: 1 }, umpan: c => ikanLantai(c, t > T7.gi ? .34 * inv(T7.gi, T7.gi + .1, t) : 0), isi: c => drawTikus(c, rx, JY - 24 + nyam * .3, .8, { t, walk: a < 1 ? t * 10 : 0, face: EM(t, [[T7.m2 - .1, 'curiga', { look: [.8, .5] }], [T7.gi + .05, 'kaget', { look: [.6, .4] }], [T7.dk + .2, 'takjub']], 22) }) });
  malamTag(ctx, 2, win(t, T7.m2, T7.gi)); tag(ctx, 'DIGIGIT DIKIT', win(t, T7.gi - .03, T7.m3 + .1), '#ffd23a', 540, 290, 116, .04); sfxS(ctx, 'KRES', 880, 930, 130, win(t, T7.gi, T7.dk + .1), '#fff', .1);
});
malamGratis(T7.m3 - .06, ls(8), 3, 'whip', (ctx, lt, t) => {
  const cam = CKS(t, [[T7.m3 - .1, { x: 500, y: 1420, z: 1.6 }], [T7.ha, { x: 500, y: 1420, z: 1.95 }, ease], [ls(8), { x: 500, y: 1420, z: 2.05 }, ease]]), e = inv(T7.m3 + .1, T7.ha - .05, t), d = e >= 1;
  lantai(ctx, t, cam, { bulan: .8, tanpaKulkas: true, jebak: { set: 0, gratis: 1 }, isi: c => { drawTikus(c, 440, JY - 24, .62, { sit: 1, t, belly: e, face: EM(t, [[T7.m3 - .1, 'takjub'], [T7.ha, 'lega']], 23), hold: d ? null : c2 => { drawIkanAsin(c2, 0, -122 + Math.sin(t * 22) * 5, 1, { gigit: e > .5 ? .4 : .1 }); for (const sd of [-1, 1]) { line(c2, sd * 66, -150, sd * 56, -108, 25); line(c2, sd * 66, -150, sd * 56, -108, 12, TKP.buluDk); } } }); if (d) drawIkanAsin(c, 606, JY - 52, .72, { gigit: 1, rot: .1 }); } });
  malamTag(ctx, 3, win(t, T7.m3, T7.ha)); tag(ctx, 'HABIS!', win(t, T7.ha - .03, ls(8) + .2), '#7cf0a0', 540, 290, 160, .04);
});

// ===== 8 Malam keempat, baru jebakannya disetel. Klek! =====
const T8 = { ke: wt(8, 'keempat'), ba: wt(8, 'baru'), je: wt(8, 'jebakannya'), di: wt(8, 'disetel'), kl: wt(8, 'klek') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = t > T8.kl, sk = hitShake(t, [T8.kl + .05], 20), cam = shCam(CKS(t, [[ls(8), { x: 580, y: 1370, z: 1.45 }], [T8.je, { x: 520, y: 1400, z: 1.6 }, ease], [T8.kl - .05, { x: 500, y: 1400, z: 1.75 }, ease], [T8.kl + .1, { x: 490, y: 1400, z: 2.0 }, ease], [ls(9), { x: 490, y: 1400, z: 2.05 }, ease]]), sk), a = easeInOut(inv(T8.ba + .15, T8.kl - .06, t)), set = t > T8.ba - .1;
  lantai(ctx, t, cam, { bulan: 1, jebak: { set: set && !hit, door: easeIn(inv(T8.kl - .02, T8.kl + .07, t)), gratis: 1 }, intip: EM(t, [[ls(8), 'licik', { look: [-.8, .6] }], [T8.kl + .05, 'bangga']], 24), umpan: c => ikanGantung(c, 0, hit ? Math.sin(t * 20) * .1 : 0), isi: c => { if (a > 0) drawTikus(c, lerp(-60, 436, a), JY - 24, .8, { t, walk: a < 1 ? t * 13 : 0, tilt: hit ? -.1 * (1 - inv(T8.kl, T8.kl + .3, t)) : 0, face: EM(t, [[ls(8), 'bangga'], [T8.kl + .02, 'kaget', { look: [-.8, 0] }]], 25) }); } });
  malamTag(ctx, 4, win(t, ls(8) + .05, T8.ba)); tag(ctx, 'DISETEL', win(t, T8.di - .05, T8.kl), '#ff5a3c', 540, 290, 136, .04); sfxS(ctx, 'KLEK!', 540, 370, 210, win(t, T8.kl, ls(9) + .2), '#ffd23a', -.08);
});

// ===== 9 Jadi begini. Tikus itu curigaan. Ada barang baru di jalurnya, dia pilih muter. =====
const T9 = { ti: wt(9, 'tikus'), cu: wt(9, 'curigaan'), ad: wt(9, 'ada'), ba: wt(9, 'barang'), ja: wt(9, 'jalurnya'), di: wt(9, 'dia'), pi: wt(9, 'pilih'), mu: wt(9, 'muter') };
SH(ls(9), T9.ad - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 980, z: 1.0 }], [T9.cu, { x: 540, y: 960, z: 1.25 }, ease], [T9.ad, { x: 540, y: 960, z: 1.32 }, ease]]); applyCam(ctx, cam, 1); const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1250); g.addColorStop(0, '#ffeab0'); g.addColorStop(1, '#ffbf66'); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000);
  ellipse(ctx, 540, 1236, 280, 30); ctx.fillStyle = 'rgba(90,50,10,.22)'; ctx.fill(); const sw = Math.sin(t * 3) * 40; drawTikus(ctx, 540, 1230, 1.5, { sit: 1, t, face: EM(t, [[ls(9), 'netral', { look: [.5, 0] }], [T9.ti, 'curiga', { look: [.8, 0] }], [T9.cu + .1, 'curiga', { look: [-.8, 0] }]], 26), hold: c => { for (const sd of [-1, 1]) { const hx = sd < 0 ? -30 : 118 + sw * .3, hy = sd < 0 ? -112 : -150; line(c, sd * 66, -150, hx, hy, 25); line(c, sd * 66, -150, hx, hy, 12, TKP.buluDk); } drawLupT(c, 118 + sw * .3, -262, .82, .12); } });
  tag(ctx, 'CURIGAAN', win(t, T9.cu - .06, T9.ad + .1), '#fff', 540, 290, 144);
});
SH(T9.ad - .06, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T9.ad - .1, { x: 540, y: 960, z: 1.0 }], [T9.di, { x: 540, y: 950, z: 1.05 }, ease], [ls(10), { x: 560, y: 960, z: 1.15 }, ease]]), drop = easeIn(inv(T9.ba, T9.ba + .22, t)), s1 = easeOut(inv(T9.ad - .3, T9.ja - .1, t)), m = easeInOut(inv(T9.di + .1, ls(10) - .05, t));
  applyCam(ctx, shCam(cam, hitShake(t, [T9.ba + .22], 12)), 1); petaBG(ctx, t); const Y = 830; ctx.save(); ctx.setLineDash([30, 24]); ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.beginPath(); ctx.moveTo(-200, Y + 14); ctx.lineTo(1300, Y + 14); ctx.stroke(); ctx.restore();
  const B = u => { const v = 1 - u; return [v * v * v * 215 + 3 * v * v * u * 300 + 3 * v * u * u * 800 + u * u * u * 930, v * v * v * Y + 3 * v * v * u * 1330 + 3 * v * u * u * 1330 + u * u * u * Y]; };
  if (m > 0) { ctx.save(); ctx.setLineDash([30, 24]); ctx.lineDashOffset = -t * 70; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.strokeStyle = '#e8453c'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const q = B(i / 30); i ? ctx.lineTo(q[0], q[1] + 14) : ctx.moveTo(q[0], q[1] + 14); } ctx.stroke(); ctx.restore(); }
  if (drop > 0) { ctx.save(); ctx.globalAlpha = .3 * drop; ellipse(ctx, 560, Y + 8, 140, 24); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); kotakBaru(ctx, 560, Y + 6 - 900 * (1 - drop), 1.05); } const r = m > 0 ? B(m) : [lerp(-160, 215, s1), Y]; drawTikus(ctx, r[0], r[1], .72, { t, walk: s1 < 1 || m > 0 ? t * 13 : 0, face: EM(t, [[T9.ad - .1, 'netral', { look: [.8, 0] }], [T9.ba + .2, 'kaget', { look: [.8, 0] }], [T9.di, 'curiga', { look: [.6, -.5] }]], 27) });
  tag(ctx, 'BARANG BARU', win(t, T9.ba, T9.di), '#ffd23a', 540, 290, 120); tag(ctx, 'PILIH MUTER', win(t, T9.pi - .05, ls(10) + .2), '#ff5a3c', 540, 290, 124, .04);
});

// ===== 10 Kayak warung baru. Awalnya nggak ada yang berani masuk, begitu dikasih gratisan, langsung langganan. =====
const T10 = { wa: wt(10, 'warung'), aw: wt(10, 'awalnya'), ng: wt(10, 'nggak'), br: wt(10, 'berani'), be: wt(10, 'begitu'), gr: wt(10, 'gratisan'), la: wt(10, 'langsung'), lg: wt(10, 'langganan') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 740, y: 1030, z: 1.35 }], [T10.aw, { x: 420, y: 1110, z: 1.06 }, ease], [T10.be, { x: 600, y: 1130, z: 1.2 }, ease], [T10.gr, { x: 660, y: 1130, z: 1.3 }, ease], [T10.lg, { x: 700, y: 1085, z: 1.26 }, ease], [ls(11), { x: 700, y: 1085, z: 1.32 }, ease]]);
  warungT(ctx, t, cam, { gratis: inv(T10.gr - .1, T10.gr + .12, t) }); const go = easeInOut(inv(T10.gr + .1, T10.lg, t)), run = go > 0 && go < 1, OR = [[RANI, 400, 780, 28, .16], [IBU, 230, 960, 29, .1], [BUDI, 60, 580, 30, 0]];
  OR.forEach(([P, x0, x1, sd, d]) => { const g = easeInOut(inv(T10.gr + .05 + d, T10.lg - .1 + d, t)), x = lerp(x0, x1, g), rn = g > 0 && g < 1, wc = walkCycle(g * (x1 - x0), 600, 1, { amp: 1.1 }), dn = g >= 1, hop = dn ? Math.abs(Math.sin(t * 8 + sd)) * 12 : 0, h = [x + 84, 1270 - hop]; tokoh(ctx, t, P, x, EM(t, [[ls(10), 'curiga', { look: [.8, 0] }], [T10.gr, 'takjub', { look: [.8, 0] }], [T10.lg, 'bangga']], sd), rn ? wc.arms : dn ? { R: armTo(x, 1, h[0], h[1], -1), L: idleArms(t).L } : idleArms(t, sd), 1, rn ? { legs: wc.legs, bob: wc.bob, footDir: 1, y: 1560 } : { y: 1560 - hop }); if (dn) { ctx.save(); ctx.translate(h[0], h[1]); ellipse(ctx, 0, 0, 58, 14); fillStroke(ctx, '#fff', 7); drawIkanAsin(ctx, 0, -20, .42); ctx.restore(); handDot(ctx, h[0], h[1] + 10, 16); } });
  const rt = easeOut(inv(T10.la, T10.lg + .2, t)); if (rt > 0) drawTikus(ctx, lerp(0, 400, rt), 1640, .72, { t, walk: rt < 1 ? t * 15 : 0, face: EM(t, [[T10.la - .1, 'takjub', { look: [.8, 0] }]], 31) });
  tag(ctx, 'NGGAK ADA YANG BERANI', win(t, T10.ng - .05, T10.be), '#fff', 540, 290, 80); tag(ctx, 'LANGGANAN!', win(t, T10.lg - .06, ls(11) + .2), '#7cf0a0', 540, 215, 120, .04);
});

// ===== 11 Dan soal keju, itu cuma di kartun. Tikus rumah lebih doyan ikan asin sama kelapa bakar. =====
const T11 = { ke: wt(11, 'keju'), it: wt(11, 'itu'), cu: wt(11, 'cuma'), ka: wt(11, 'kartun'), ti: wt(11, 'tikus'), do: wt(11, 'doyan'), ik: wt(11, 'ikan'), kl: wt(11, 'kelapa') };
const bgT = (ctx, a, b) => { const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1250); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000); };
SH(ls(11), T11.ti - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 540, y: 960, z: 1.15 }], [T11.it, { x: 540, y: 940, z: 1.2 }, ease], [T11.ti, { x: 540, y: 940, z: 1.28 }, ease]]); applyCam(ctx, cam, 1); bgT(ctx, '#d9f0ff', '#86c4ea'); ctx.fillStyle = '#c68a55'; ctx.fillRect(-1500, 1240, 4200, 900); line(ctx, -1500, 1240, 2700, 1240, 9); tvT(ctx, 540, 925, 1.0, t); const k = inv(T11.ka - .08, T11.ka + .06, t); if (k > 0) { ctx.save(); ctx.translate(500, 930); ctx.rotate(-.14); const s = lerp(1.9, 1, easeOut(k)); ctx.scale(s, s); ctx.globalAlpha = k; rrect(ctx, -300, -84, 600, 168, 22); ctx.lineWidth = 34; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#e8453c'; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); text(ctx, 'CUMA KARTUN', 0, 6, 76, '#e8453c', '#fff', 0); ctx.restore(); }
});
SH(T11.ti - .06, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T11.ti - .1, { x: 540, y: 980, z: 1.05 }], [T11.ik, { x: 540, y: 970, z: 1.12 }, ease], [ls(12), { x: 540, y: 970, z: 1.2 }, ease]]); applyCam(ctx, cam, 1); bgT(ctx, '#ffeab0', '#ffb862'); const a = backOut(inv(T11.ik - .06, T11.ik + .18, t)), b = backOut(inv(T11.kl - .06, T11.kl + .18, t)), hop = Math.abs(Math.sin(t * 8)) * 16 * inv(T11.ik, T11.ik + .1, t);
  ellipse(ctx, 540, 1226, 420, 34); ctx.fillStyle = 'rgba(90,50,10,.2)'; ctx.fill(); drawKeju(ctx, 880, 690, .62, { t, face: EM(t, [[T11.ti - .1, 'cemas', { look: [-.8, .4], sweat: 0 }]], 32) }); drawTikus(ctx, 540, 1200 - hop, 1.25, { sit: 1, t, face: EM(t, [[T11.ti - .1, 'netral', { look: [0, 0] }], [T11.do, 'takjub', { look: [0, .5] }], [T11.kl + .1, 'bangga']], 33) });
  if (a > 0) { ctx.save(); ctx.translate(270, 1150 - hop * .4); ctx.scale(a, a); drawIkanAsin(ctx, 0, 0, 1.35, { rot: -.35 }); ctx.restore(); } if (b > 0) { ctx.save(); ctx.translate(820, 1120 - hop * .4); ctx.scale(b, b); drawKelapaBakar(ctx, 0, 0, 1.25, { rot: .08 }); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const p = (t * .9 + i / 4) % 1; if (t > T11.do) text(ctx, '♥', 420 + i * 80, 780 - p * 150, 70 * (1 - p * .4), `rgba(255,74,106,${1 - p})`, INK, 0); } tag(ctx, 'IKAN ASIN', win(t, T11.ik - .05, T11.kl), '#fff', 540, 290, 140); tag(ctx, 'KELAPA BAKAR', win(t, T11.kl - .05, ls(12) + .2), '#fff', 540, 290, 120, .04);
});

// ===== 12 Minggu depannya, ada tikus baru. Ikan asinnya keburu dihabisin Budi, jadi balik lagi ke keju, dan (loop) =====
const T12 = { de: wt(12, 'depannya'), ad: wt(12, 'ada'), ba: wt(12, 'baru'), ik: wt(12, 'ikan'), ke: wt(12, 'keburu'), di: wt(12, 'dihabisin'), ja: wt(12, 'jadi'), bl: wt(12, 'balik'), kj: wt(12, 'keju'), dan: wt(12, 'dan') };
SH(ls(12), T12.ik - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const [lx, ly] = TKL.lubang, cam = CKS(t, [[ls(12), { x: lx + 120, y: 1330, z: 1.6 }], [T12.ba, { x: lx + 50, y: 1330, z: 2.1 }, ease], [T12.ik, { x: lx + 50, y: 1330, z: 2.2 }, ease]]), k = backOut(inv(T12.ad - .1, T12.ad + .25, t));
  lantai(ctx, t, cam, { jebak: false, tanpaKulkas: true, belakang: c => { if (k > 0) drawTikus(c, lx - 150 + 130 * k, ly + 44, .72, { t, walk: k < 1 ? t * 14 : 0, face: EM(t, [[T12.ad - .1, 'curiga', { look: [.8, 0] }], [T12.ba, 'sombong', { look: [.8, 0] }]], 34) }); } });
  tag(ctx, 'TIKUS BARU', win(t, T12.ba - .2, T12.ik + .1), '#ff9a6a', 540, 290, 132);
});
SH(T12.ik - .06, T12.ja - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const bx = MX + 60, cam = CKS(t, [[T12.ik - .1, { x: MX, y: 1090, z: 1.5 }], [T12.ja, { x: MX + 20, y: 1080, z: 1.72 }, ease]]), n = t < T12.ke ? 2 : t < T12.di ? 1 : 0, w = (Math.sin(t * 11) + 1) / 2, h = [lerp(bx - 90, bx - 34, w), lerp(1130, HY + 66, w)];
  dapurT(ctx, t, cam, { night: 0 }); tokoh(ctx, t, BUDI, bx, EM(t, [[T12.ik - .1, 'lega'], [T12.di, 'bangga'], [T12.di + .9, 'sadar', { look: [0, .6] }]], 35), { R: armTo(bx, -1, h[0], h[1], 1), L: armTo(bx, -1, bx + 100, 1170, -1) }, -1, { shadow: false }); mejaT(ctx, 0); piringT(ctx, MX - 130, MY, .9, n); for (let i = 0; i < 4 - n; i++) drawIkanAsin(ctx, MX + 160 + i * 34, MY - 14 - (i % 2) * 12, .5, { gigit: 1, rot: .3 * i - .4 }); if (t < T12.di + .6) drawIkanAsin(ctx, h[0] - 18, h[1] - 12, .55, { gigit: .5, rot: -.4, bg: '#f4f1ea' }); handDot(ctx, h[0], h[1], 18);
  tag(ctx, 'DIHABISIN BUDI', win(t, T12.di - .05, T12.ja + .1), '#ffd23a', 540, 290, 110);
});
SH(T12.ja - .06, T12.dan - .02, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T12.ja - .1, { x: 640, y: 1330, z: 1.45 }], [T12.kj, { x: 640, y: 1330, z: 1.58 }, ease], [T12.dan, { x: 640, y: 1330, z: 1.64 }, ease]]), q = easeOut(inv(T12.ja, T12.kj, t)), kx = lerp(690, UX, q), ky = lerp(1250, UY, q), off = easeOut(inv(T12.kj + .1, T12.kj + .5, t)), h = [lerp(kx + 70, 800, off), lerp(ky + 20, 1240, off)], K2 = c => drawKeju(c, kx, ky, .86, { t, face: EM(t, [[T12.ja - .1, 'takjub', { look: [-.6, .3] }]], 36), glow: 1 });
  lantai(ctx, t, cam, { tanpaKulkas: true, jebak: { set: 1 }, umpan: c => { if (q > .55) K2(c); }, tokoh: c => tokoh(c, t, BUDI, 850, EM(t, [[T12.ja - .1, 'cemas', { look: [.8, .5] }], [T12.kj, 'licik', { look: [.7, .4] }]], 37), { R: armTo(850, -1, h[0], h[1], 1), L: armTo(850, -1, 950, 1290, -1) }, -1), depan: c => { if (q <= .55) K2(c); handDot(c, h[0], h[1], 18); } });
  tag(ctx, 'KEJU LAGI', win(t, T12.kj - .1, T12.dan + .1), '#ffd23a', 540, 290, 132);
});
SH(T12.dan - .02, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));
