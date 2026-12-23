// ---------- Mitos Rumahan: "Nonton TV kedeketan bikin mata rusak?" (3D, ~61 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-63 "pelaku yang ternyata korban": Budi nempel di TV -> Ibu nyeret -> lakban BATAS BUDI -> nyipit -> nggak tahu skor segede kepala -> tes jari -> mata minus duluan.
// Analogi: payung bukan penyebab hujan. Loop: kacamatanya kedudukan Ibu, "Jadi," -> hidung nempel TV lagi.
const TX = .62, TZ = -.42, TY = -.95, BX = -.02;       // TV + tempat Budi menempel
const dekat = (o = {}) => orang(Object.assign({ x: BX, z: -.36, yaw: .92, pitch: .16, headPitch: -.04 }, o));
const RT = (t, o = {}) => ruang3d(t, Object.assign({ hujan: 0, colok: 1, karpet: false }, o));

// ===== 0 HOOK: dilihat dari dalam TV, muka Budi makin gede. Ibu datang, nyeret. =====
const T0 = { ha: wt(0, 'hampir'), ne: wt(0, 'nempel'), tv: wt(0, 'tv'), ib: wt(0, 'ibu'), ny: wt(0, 'nyeret'), mu: wt(0, 'mundur') };
function hookScene(ctx, lt) {
  const te = lt + 60, k = easeInOut(inv(-.7, T0.ne + .15, lt)), a = lt < T0.ib - .1, dg = easeInOut(inv(T0.ny - .12, ls(1) + .1, lt)), cam = potong(lt, [[-9, lht(0, 1.17, -.2, 2.0, .05, .0), lht(0, 1.15, -.2, 1.55, -.03, .0)], [T0.ib - .1, lht(.02, .88, -.35, 3.35, -.1, .06), lht(-.16, .9, -.35, 2.95, .1, .06), { hentak: [T0.ny], goyang: [T0.ny], amp: .014 }]], ls(1));
  draw3d(ctx, cam, () => {
    RT(te);
    if (a) { const z = lerp(-.42, .2, k); orang({ x: .02 * Math.sin(te * 3), z, yaw: 0, pitch: .1 * k, t: te, tt: lt, face: { eyes: 'wide', mouth: 'grin', browUp: .8, look: [.55 * Math.sin(te * 3.1), .15 * Math.sin(te * 5)] }, arms: { L: lok(.3, .92, .3, [.9, -.5, 0]), R: lok(.3, .92, .3, [.9, -.5, 0]) } }); const q = easeOut(inv(T0.ha, T0.ib, lt)); orang({ P: IBU3, x: lerp(-1.25, -.62, q), z: -.75, yaw: .5, t: te, tt: lt, face: EXPR.ngeden, walk: { dist: q * 1.2, amp: 1 }, arms: { L: [1.6, .5], R: [1.7, .5] } }); }
    else { tvBola(TX, TZ, TY, te); const x = BX - .42 * dg; const B = dekat({ x, t: te, tt: lt, pitch: lerp(.16, -.1, dg), y: .02 * Math.abs(Math.sin(te * 14)) * (dg > 0 && dg < 1 ? 1 : 0), face: EM(lt, [[0, 'takjub', { look: [.7, 0] }], [T0.ny - .05, 'kaget', { look: [.8, 0] }]], 1), arms: { L: ke([x + lerp(.36, .5, dg), .84, -.16], [.6, -.5, 0], 2.3), R: ke([x + lerp(.4, .55, dg), .84, -.4], [.6, -.5, 0], 2.3) } }); const ix = lerp(-1.1, -.5, easeOut(inv(T0.ib - .3, T0.ny - .1, lt))) - .3 * dg; orang({ P: IBU3, x: ix, z: -.56, yaw: .95, t: te, tt: lt, pitch: -.16 * dg, face: EXPR.ngeden, walk: { dist: lt * 1.4, amp: .8 }, arms: { R: ke([x - .1, .78, -.42], [.6, -.5, 0], 2.4), L: ke([x - .14, .66, -.3], [.6, -.5, 0], 2.4) } }); }
  });
  if (a) bingkaiTV(ctx, te); tag(ctx, 'NEMPEL DI TV', win(lt, T0.ne - .1, T0.ib - .05), '#ffd23a', 540, 290, 118); tag(ctx, 'DISERET!', win(lt, T0.ny - .1, ls(1) + .15), '#ff6a5a', 540, 290, 150, .04);
}
SH(0, ls(1), {}, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 "Jangan dekat-dekat! Nanti matamu rusak!" =====
const T1 = { de: wt(1, 'dekatdekat'), na: wt(1, 'nanti'), ma: wt(1, 'matamu'), ru: wt(1, 'rusak') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const b = t > T1.ma - .06, cam = potong(t, [[ls(1), bdk(.02, -.2, 2.0, .3, .02), bdk(.02, -.2, 1.7, .12, .02), { hentak: [T1.de] }], [T1.ma - .06, bdk(0, -.2, 1.6, -.25, .1), bdk(0, -.2, 1.35, -.08, .06), { hentak: [T1.ru] }]], ls(2));
  draw3d(ctx, cam, () => { RT(t); if (!b) { const I = orang({ P: IBU3, x: 0, z: -.25, yaw: .1, t, pitch: .06, face: bicara({ eyes: 'normal', browAng: -.55, look: [.3, .2] }, t, ls(1), ls(2)), arms: { R: lok(.26, 1.0 + .03 * Math.sin(t * 16), .42, [.9, -.6, 0]), L: lok(.2, .62, .12, [1.2, -.1, -.2]) } }); jari3(I.hand.R, [.1, .8, .5], .1); } else { const g = Math.sin(t * 40) * .008; orang({ x: g, z: -.25, yaw: 0, t, face: { eyes: 'spiral', mouth: 'wobble', browAng: .4, sweat: 1 }, arms: { L: lok(.24, 1.08, .24, [1, -.3, 0]), R: lok(.24, 1.08, .24, [1, -.3, 0]) } }); } });
  tag(ctx, 'JANGAN DEKAT!', win(t, T1.de - .25, T1.ma - .05), '#ff8a6a', 540, 290, 112); tag(ctx, 'NANTI RUSAK!', win(t, T1.ma, ls(2) + .1), '#ff5a4a', 540, 290, 122, .04);
});

// ===== 2 Baru 5 menit, Budi udah maju lagi. Diseret lagi, maju lagi. =====
const T2 = { me: wt(2, 'menit'), ma: wt(2, 'maju'), di: wt(2, 'diseret'), m2: wt(2, 'maju', 0, 1) };
SH(ls(2), ls(3), {}, (ctx, lt, t) => {
  const s1 = T2.di - .1, s2 = T2.m2 - .12, cam = potong(t, [[ls(2), lht(-.02, .8, -.35, 3.5, .35, .1), lht(.05, .86, -.35, 2.9, .1, .06)], [s1, lht(-.06, .84, -.35, 3.6, -.4, .3), lht(-.2, .82, -.35, 3.3, -.25, .22), { hentak: [T2.di], roll: [.04, -.03] }], [s2, lht(0, 1.17, -.2, 1.9, -.08, .0), lht(0, 1.15, -.2, 1.5, .04, .0)]], ls(3));
  draw3d(ctx, cam, () => { RT(t); if (t < s2) { tvBola(TX, TZ, TY, t); const seret = t > s1, q = seret ? 1 - easeInOut(inv(s1, T2.di + .5, t)) : easeInOut(inv(ls(2) + .2, T2.ma + .3, t)), x = lerp(-.62, BX, q), st = !seret && q > .02 && q < .98;
      dekat({ x, t, tt: t, pitch: seret ? -.12 : .16, walk: { dist: x * 2.2, amp: st ? .55 : 0 }, face: seret ? Object.assign({}, EXPR.kaget, { look: [.8, 0] }) : EM(t, [[ls(2), 'licik', { look: [.8, 0] }], [T2.ma, 'takjub', { look: [.7, 0] }]], 2), arms: seret ? { L: ke([x + .5, .84, -.16], [.6, -.5, 0], 2.3), R: ke([x + .55, .84, -.4], [.6, -.5, 0], 2.3) } : { L: ke([x + .3, .8 + .02 * Math.sin(t * 10), -.16], [.6, -.5, 0], 2.3), R: ke([x + .34, .8 - .02 * Math.sin(t * 10), -.4], [.6, -.5, 0], 2.3) } });
      if (seret) orang({ P: IBU3, x: x - .46, z: -.56, yaw: .95, t, pitch: -.14, face: EXPR.ngeden, walk: { dist: t * 1.4, amp: .8 }, arms: { R: ke([x - .1, .78, -.42], [.6, -.5, 0], 2.4), L: ke([x - .14, .66, -.3], [.6, -.5, 0], 2.4) } }); }
    else { const k = easeOut(inv(s2 - .05, ls(3), t)); orang({ x: .02 * Math.sin(t * 3), z: lerp(-.3, .2, k), yaw: 0, pitch: .1, t, face: { eyes: 'wide', mouth: 'grin', browUp: .8, look: [.55 * Math.sin(t * 3.1), .1] }, arms: { L: lok(.3, .92, .3, [.9, -.5, 0]), R: lok(.3, .92, .3, [.9, -.5, 0]) } }); } });
  if (t > s2) bingkaiTV(ctx, t); if (t < s1) scr(ctx, c => { c.translate(850, 540); jamCepat(c, 0, 0, .9 * backOut(inv(ls(2), ls(2) + .2, t)), .083 * easeInOut(inv(ls(2) + .1, T2.me + .3, t)) + .5, { col: '#ff9a3c' }); });
  tag(ctx, '5 MENIT KEMUDIAN', win(t, ls(2), T2.ma - .1), '#ffffff', 540, 290, 94); tag(ctx, 'MAJU LAGI', win(t, T2.ma, s1 + .05), '#ffd23a', 540, 290, 134, .04); tag(ctx, 'DISERET LAGI', win(t, s1 + .05, s2), '#ff6a5a', 540, 290, 122); tag(ctx, 'MAJU LAGI', win(t, s2 + .05, ls(3) + .1), '#ffd23a', 540, 290, 134, .04);
});

// ===== 3 Sampai lantainya dikasih lakban: batas Budi. =====
const T3 = { la: wt(3, 'lantainya'), lk: wt(3, 'lakban'), ba: wt(3, 'batas'), bu: wt(3, 'budi') }, LZT = .12;
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const p = easeInOut(inv(ls(3) + .1, T3.lk + .5, t)), cam = potong(t, [[ls(3), lht(-.35, .22, LZT, 1.7, -.5, .3), lht(.2, .18, LZT, 1.6, -.2, .32)], [T3.ba - .08, lht(0, .12, LZT + .1, 1.9, .1, .75), lht(0, .7, -.1, 3.5, .0, .16), { e: geserDi(T3.ba - .08, ls(4), T3.bu - .25, T3.bu + .3), hentak: [T3.bu] }]], ls(4)), b = t > T3.ba - .08;
  draw3d(ctx, cam, () => { RT(t); lakban3(-.75, .75, LZT, b ? 1 : p); if (!b) { const x = -.75 + 1.5 * p, I = orang({ P: IBU3, x: x - .1, z: -.28, yaw: .45, t, pitch: .75, headPitch: -.4, face: EXPR.ngeden, arms: { R: ke([x + .02, .13, LZT], [.9, -.2, 0], 2.6), L: ke([x - .12, .08, LZT - .02], [.9, -.2, 0], 2.6) } }); } else orang({ x: 0, z: -.2, yaw: 0, t, face: EM(t, [[T3.ba, 'datar', { look: [0, .8] }], [T3.bu + .2, 'cemas', { look: [0, .6] }]], 3), arms: { L: lok(.2, .62, .02, [1, -.3, 0]), R: lok(.2, .62, .02, [1, -.3, 0]) } }); });
  tag(ctx, 'DIKASIH LAKBAN', win(t, T3.la, T3.ba - .06), '#ffd23a', 540, 290, 106); tag(ctx, 'BATAS BUDI', win(t, T3.bu - .15, ls(4) + .1), '#ffd23a', 540, 290, 132, .04);
});

// ===== 4 Budi nurut. Tapi dari belakang garis, matanya disipitin terus. =====
const T4 = { nu: wt(4, 'nurut'), ta: wt(4, 'tapi'), ma: wt(4, 'matanya'), di: wt(4, 'disipitin'), te: wt(4, 'terus') };
SH(ls(4), ls(5), {}, (ctx, lt, t) => {
  const cam = potong(t, [[ls(4), lht(.16, .74, -.3, 4.0, -.35, .1), lht(.14, .78, -.3, 3.6, -.12, .08)], [T4.ma - .1, bdk(0, -.2, 1.7, .25, .02), bdk(0, -.2, 1.15, .02, .0), { hentak: [T4.di], e: geserDi(T4.ma - .1, ls(5), T4.di - .1, T4.te + .4) }]], ls(5)), b = t > T4.ma - .1;
  draw3d(ctx, cam, () => { RT(t); if (!b) { tvBola(.72, TZ, TY, t); lakban3(-.75, .3, .16, 1); orang({ x: -.36, z: -.2, yaw: .85, t, pitch: .1 * inv(T4.ta, T4.ma, t), face: EM(t, [[ls(4), 'datar', { look: [.6, 0] }], [T4.ta, 'curiga', { look: [.7, 0] }]], 4), arms: { L: lok(.16, .62, -.12, [1, -.3, -.3]), R: lok(.16, .62, -.12, [1, -.3, -.3]) } }); } else orang({ x: 0, z: -.2, yaw: 0, t, pitch: .1, face: { eyes: 'squint', mouth: 'wobble', browAng: -.35, browUp: -.2, look: [0, 0] }, headTilt: Math.sin(t * 2.2) * .06, arms: { L: lok(.2, .62, .02, [1, -.3, 0]), R: lok(.2, .62, .02, [1, -.3, 0]) } }); });
  tag(ctx, 'NURUT...', win(t, T4.nu - .1, T4.ta + .1), '#7cf0a0', 540, 290, 136); tag(ctx, 'NYIPIT TERUS', win(t, T4.di - .1, ls(5) + .1), '#9fe0ff', 540, 290, 120, .04);
});

// ===== 5 Rani: "Skornya berapa?" Budi: "Emang ada skornya?" / 6 Rani melongo. Angkanya segede kepala. =====
const T5 = { is: wt(5, 'iseng'), sk: wt(5, 'skornya'), be: wt(5, 'berapa'), bu: wt(5, 'budi'), em: wt(5, 'emang') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(5), lht(-.05, .84, -.3, 3.5, .4, .06), lht(0, .84, -.3, 3.1, .15, .06)], [T5.sk - .08, bdk(.38, -.3, 1.8, -.35, .02), bdk(.36, -.3, 1.55, -.2, .02)], [T5.bu - .08, bdk(-.3, -.25, 1.7, .35, .02), bdk(-.3, -.25, 1.45, .15, .02), { hentak: [T5.em] }]], ls(6));
  const g = inv(T5.em, ls(6), t);
  draw3d(ctx, cam, () => { RT(t); lakban3(-.85, .0, .2, 1); orang({ x: -.32, z: -.24, yaw: .25, t, face: t < T5.bu - .08 ? { eyes: 'squint', mouth: 'flat', browAng: -.3, look: [.5, 0] } : bicara(EM(t, [[T5.bu - .1, 'datar', { look: [.5, 0] }], [T5.em, 'kaget', { look: [.5, 0] }]], 5), t, T5.em - .05, ls(6)), arms: { L: t > T5.em ? lok(.44, .78 + .02 * Math.sin(t * 9), .2, [1, -.6, 0]) : lok(.2, .62, .02, [1, -.3, 0]), R: t > T5.em ? lok(.44, .78 - .02 * Math.sin(t * 9), .2, [1, -.6, 0]) : lok(.2, .62, .02, [1, -.3, 0]) } });
    const mk = easeOut(inv(ls(5) - .1, T5.is + .3, t)), Rn = orang({ P: RANI3, x: lerp(1.0, .4, mk), z: -.3, yaw: -.35, t, walk: { dist: mk * 1.1, amp: mk < 1 ? .8 : 0 }, face: bicara(EM(t, [[ls(5), 'licik', { look: [-.6, 0] }]], 6), t, T5.sk - .05, T5.bu - .1), arms: { L: lok(.2, .62, .1, [1.1, -.2, 0]), R: t > T5.sk - .1 ? lok(.36, .98, .24, [.9, -.6, 0]) : lok(.2, .62, .1, [1.1, -.2, 0]) } }); if (t > T5.sk - .1) jari3(Rn.hand.R, [.9, .3, .1], .1); });
  tag(ctx, 'SKORNYA BERAPA?', win(t, T5.sk - .1, T5.bu), '#ffb46a', 540, 290, 100); tag(ctx, 'EMANG ADA?', win(t, T5.em - .05, ls(6) + .1), '#ffd23a', 540, 290, 124, .04);
});
const T6 = { me: wt(6, 'melongo'), an: wt(6, 'angkanya'), se: wt(6, 'segede'), ke: wt(6, 'kepala') };
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const b = t > T6.an - .1, cam = potong(t, [[ls(6), bdk(0, -.2, 1.7, -.2, .02), bdk(0, -.2, 1.25, -.02, .02), { hentak: [T6.me] }], [T6.an - .1, lht(.05, .84, 0, 3.2, .3, .02), lht(.04, .78, 0, 3.7, .05, .04), { hentak: [T6.ke] }]], ls(7));
  draw3d(ctx, cam, () => { RT(t); if (!b) orang({ P: RANI3, x: 0, z: -.2, yaw: 0, t, face: { eyes: 'wide', mouth: 'o', browUp: 1, look: [0, 0] }, arms: { L: lok(.2, .6, .05, [1, -.3, 0]), R: lok(.2, .6, .05, [1, -.3, 0]) } }); else { tvBola(.28, -.3, -.12, t); orang({ P: RANI3, x: -.42, z: -.1, yaw: .4, t, face: EM(t, [[T6.an - .2, 'kaget', { look: [.8, .1] }], [T6.ke, 'curiga', { look: [.8, .1] }]], 7), arms: { R: lok(.38, 1.0, .22, [.9, -.6, 0]), L: lok(.2, .62, .1, [1, -.3, 0]) } }); } });
  tag(ctx, 'HAH?', win(t, T6.me - .1, T6.an - .08), '#ffd23a', 540, 290, 170); tag(ctx, 'SEGEDE KEPALA!', win(t, T6.se - .05, ls(7) + .1), '#ff8a6a', 540, 290, 108, .04);
});

// ===== 7 Dites pakai jari: "Ini berapa?" Dekat, betul. Mundur ke pintu, ngawur semua. =====
const T7 = { ja: wt(7, 'jari'), in: wt(7, 'ini'), de: wt(7, 'dekat'), be: wt(7, 'betul'), mu: wt(7, 'mundur'), pi: wt(7, 'pintu'), ng: wt(7, 'ngawur'), se: wt(7, 'semua') };
const tigaJari = (h, d = 1) => { jari3(h, [-.35 * d, .9, .1], .1); jari3(h, [0, 1, .1], .115); jari3(h, [.35 * d, .9, .1], .1); };
SH(ls(7), ls(8), {}, (ctx, lt, t) => {
  const jh = t > T7.mu - .08, cam = potong(t, [[ls(7), lht(.32, 1.05, 0, 1.9, -.3, .02), lht(.28, 1.08, 0, 1.65, -.1, .02), { hentak: [T7.in] }], [T7.de - .1, lht(0, .8, -.2, 3.5, .3, .04), lht(0, .82, -.2, 3.15, .1, .04), { hentak: [T7.be] }], [T7.mu - .08, [.5, 1.05, 2.2, -.1, .75, -.8, 40], [.45, 1.02, 1.9, -.12, .8, -.8, 40], { e: easeOut }], [T7.ng - .08, bdk(-.3, -.95, 1.75, .2, .02), bdk(-.3, -.95, 1.5, .0, .02), { goyang: [T7.ng + .1, T7.ng + .5, T7.se], amp: .012 }]], ls(8));
  draw3d(ctx, cam, () => { RT(t); if (!jh) { const Rn = orang({ P: RANI3, x: .42, z: -.2, yaw: -.4, t, face: bicara(EM(t, [[ls(7), 'licik', { look: [-.4, 0] }]], 8), t, T7.in - .05, T7.de - .1), arms: { L: lok(.22, 1.0, .34, [.9, -.6, 0]), R: lok(.2, .62, .08, [1, -.3, 0]) } }); tigaJari(Rn.hand.L, -1); orang({ x: -.4, z: -.24, yaw: .4, t, face: bicara(EM(t, [[ls(7), 'curiga', { look: [.7, 0] }], [T7.de + .1, 'bangga', { look: [.6, 0] }]], 9), t, T7.de, T7.be + .3), arms: { L: lok(.2, .62, .05, [1, -.3, 0]), R: lok(.2, .62, .05, [1, -.3, 0]) } }); }
    else { if (t < T7.ng - .08) { const h = [.36, .98, 1.1]; batang3(M4.I(), [.62, .62, 1.55], h, .03, INK, 0); G3.add({ mesh: SPH(), M: M4.chain(M4.T(h), M4.S(.052)), col: INK }); tigaJari(h); } const mz = easeInOut(inv(T7.mu - .1, T7.pi + .4, t)); orang({ x: -.3, z: lerp(-.1, -.95, mz), yaw: 0, t, walk: { dist: -mz * 1.6, amp: mz < 1 && mz > 0 ? .8 : 0 }, face: bicara({ eyes: 'squint', mouth: 'wobble', browAng: -.3, look: [.2, 0] }, t, T7.ng - .05, ls(8)), headTilt: Math.sin(t * 5) * .08, arms: { L: lok(.3, .9, .24, [1, -.6, 0]), R: lok(.3, .9, .24, [1, -.6, 0]) } }); } });
  if (t > T7.de && t < T7.mu) { hitungan(ctx, 'TIGA!', win(t, T7.de, T7.mu), '#ffffff', 0, { x: 330, y: 300, s: .8 }); centangS(ctx, 760, 300, 84, win(t, T7.be - .1, T7.mu)); } if (t > T7.ng) { const A = ['TUJUH?', 'DUA?', 'SEBELAS?'], n = Math.min(2, Math.floor((t - T7.ng) / .42)); hitungan(ctx, A[n], 1, '#ffd23a', 1 - inv(T7.ng + n * .42, T7.ng + n * .42 + .2, t), { x: 400, y: 300, s: .74 }); silangS(ctx, 900, 300, 80, inv(T7.ng + .1, T7.ng + .3, t)); }
  tag(ctx, 'INI BERAPA?', win(t, T7.in - .15, T7.de - .05), '#ffb46a', 540, 290, 124); tag(ctx, 'MUNDUR KE PINTU', win(t, T7.mu, T7.ng - .05), '#ffffff', 540, 290, 100, .03);
});

// ===== 8 Jadi begini. Bukan TV yang bikin matanya rusak. Justru kebalik. =====
const T8 = { bu: wt(8, 'bukan'), tv: wt(8, 'tv'), ma: wt(8, 'matanya'), ru: wt(8, 'rusak'), ju: wt(8, 'justru'), ke: wt(8, 'kebalik') };
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const kb = easeInOut(inv(T8.ju + .1, T8.ke + .15, t)), cam = potong(t, [[ls(8), lht(.1, .66, 0, 4.4, .15, .06), lht(.1, .68, 0, 4.1, .0, .06), { hentak: [T8.bu] }], [T8.ju - .06, lht(.1, .68, 0, 3.8, -.25, .08), lht(.1, .66, 0, 4.2, .02, .06), { hentak: [T8.ke] }]], ls(9));
  draw3d(ctx, cam, () => { latar3d('#8fb4ff', '#dfe8ff'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#b9cbf5', cast: false }); const g = t > T8.bu && t < T8.ju ? Math.sin(t * 24) * .01 : 0; const TV = M4.T(.46 + g, 0, -.2); tv3d(.46 + g, -.2, -.25, { t, isi: (c, w, h) => { c.fillStyle = '#7fd0ff'; c.fillRect(0, 0, w, h); propFace(c, w / 2, h / 2, 420, t < T8.ju ? { eyes: 'flinch', mouth: 'wobble', sweat: 1 } : { eyes: 'happy', mouth: 'grin' }, { t }); } }); orang({ x: -.46, z: -.1, yaw: .3, t, face: EM(t, [[ls(8), 'cemas', { look: [.7, 0] }], [T8.ke, 'sadar', { look: [.4, 0] }]], 10), arms: { L: lok(.2, .62, .05, [1, -.3, 0]), R: lok(.2, .62, .05, [1, -.3, 0]) } }); });
  const a = win(t, T8.bu - .1, ls(9) + .2); if (a > 0) scr(ctx, c => { c.translate(560, 600); c.rotate(Math.PI * (1 + kb)); c.scale(a, a); panahTebal(c, -150, 0, 0, 300, mixC('#ff5a3c', '#2cb35e', kb), 56); }); silangS(ctx, 560, 600, 92, win(t, T8.ru - .15, T8.ju + .1));
  tag(ctx, 'BUKAN TV-NYA', win(t, T8.tv - .1, T8.ju), '#ffffff', 540, 290, 118); tag(ctx, 'KEBALIK!', win(t, T8.ke - .1, ls(9) + .1), '#ffd23a', 540, 290, 150, .04);
});

// ===== 9 Mata Budi udah minus duluan. Yang jauh kelihatan burem, makanya dia maju terus. =====
const T9 = { mi: wt(9, 'minus'), du: wt(9, 'duluan'), ja: wt(9, 'jauh'), bu: wt(9, 'burem'), mk: wt(9, 'makanya'), ma: wt(9, 'maju'), te: wt(9, 'terus') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const pv = t > T9.ja - .35, mj = easeInOut(inv(T9.mk, T9.te + .25, t)), cam = potong(t, [[ls(9), bdk(0, -.2, 1.6, -.15, .02), lht(-.1, 1.17, 0, .8, .0, .0), { e: geserDi(ls(9), T9.ja - .35, T9.mi - .4, T9.mi + .2), hentak: [T9.mi] }], [T9.ja - .35, lht(0, .95, -.6, 4.0, .0, .02), lht(0, .88, -.6, 1.35, .0, .0), { e: () => mj * .94 + .06 * inv(T9.ja, ls(10), t) }]], ls(10));
  draw3d(ctx, cam, () => { RT(t); if (pv) { tvBola(0, -.75, 0, t); } else orang({ x: 0, z: -.2, yaw: 0, t, face: { eyes: 'wide', mouth: 'flat', look: [0, 0] }, arms: { L: lok(.2, .62, .05, [1, -.3, 0]), R: lok(.2, .62, .05, [1, -.3, 0]) } }); });
  if (pv) { kaburS(ctx, 26 * (1 - mj) * inv(T9.ja - .35, T9.ja - .1, t)); const by = 26 * Math.sin(t * 9) * (mj > 0 && mj < 1 ? 1 : .2); scr(ctx, c => { for (const s of [-1, 1]) { c.save(); c.translate(540 + s * 330, 1720 + s * by); line(c, s * 170, 330, 0, 0, 62); circle(c, 0, 0, 74); c.fillStyle = INK; c.fill(); c.restore(); } }); }
  tag(ctx, 'MINUS DULUAN', win(t, T9.mi - .1, T9.ja - .33), '#ff8a6a', 540, 290, 118); tag(ctx, 'JAUH: BUREM', win(t, T9.ja - .1, T9.mk + .1), '#ffffff', 540, 290, 118); tag(ctx, 'MAJU: JELAS!', win(t, T9.ma - .05, ls(10) + .1), '#7cf0a0', 540, 290, 118, .04);
});

// ===== 10 Kayak payung. Tiap hujan ada yang buka payung, tapi bukan payungnya yang bikin hujan. =====
const TA = { pa: wt(10, 'payung'), hu: wt(10, 'hujan'), bk: wt(10, 'buka'), ta: wt(10, 'tapi'), pn: wt(10, 'payungnya'), bi: wt(10, 'bikin') };
const hujanS = (ctx, t, k) => { if (k <= 0) return; scr(ctx, c => { c.fillStyle = `rgba(60,80,140,${.3 * k})`; c.fillRect(0, 0, W, H); const r = rng(21); c.lineCap = 'round'; for (let i = 0; i < 70 * k; i++) { const v = 1900 + r() * 900, x = r() * (W + 300), y = (r() * H + t * v) % (H + 160) - 120, L = 70 + r() * 60; c.lineWidth = 6; c.strokeStyle = `rgba(220,236,255,${.35 + r() * .35})`; c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * .2, y + L); c.stroke(); } }); };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const hj = inv(TA.hu - .35, TA.hu + .1, t), op = backOut(inv(TA.bk - .1, TA.bk + .3, t)), b = t > TA.ta - .08, cam = potong(t, [[ls(10), lht(.05, 1.0, 0, 3.0, -.35, .0), lht(.03, 1.05, 0, 3.3, -.1, .02), { hentak: [TA.bk + .1] }], [TA.ta - .08, lht(.1, 1.5, 0, 2.7, .3, -.06), lht(.1, 1.52, 0, 2.3, .05, -.04), { hentak: [TA.bi] }]], ls(11));
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, rumah: -1 }); const pM = M4.chain(M4.T(.16, .84, .16), M4.RZ(.04 * Math.sin(t * 3))); payung3(pM, { buka: op }); orang({ P: RANI3, x: 0, z: 0, yaw: .1, t, face: EM(t, [[ls(10), 'netral', { look: [.4, -.4] }], [TA.hu, 'cemas', { look: [0, -.8] }], [TA.bk + .2, 'lega']], 11), arms: { R: ke([.16, .86, .17], [.9, -.6, 0], 2.2), L: t < TA.bk ? lok(.2, .62, .1, [1, -.3, 0]) : lok(.34, .9, .24, [1, -.5, 0]) } }); });
  hujanS(ctx, t, hj); if (b) { const p = G3.project([.05, 2.05, .1]); silangS(ctx, 880, 760, 88, win(t, TA.bi - .1, ls(11) + .2)); }
  if (b) { const a = G3.project([.16, 1.72, .5]); scr(ctx, c => propFace(c, a[0], a[1], 620 / a[2], { eyes: 'wide', mouth: 'wobble', browAng: .5, browUp: .4, look: [0, .3] }, { t })); }
  tag(ctx, 'KAYAK PAYUNG', win(t, TA.pa - .2, TA.hu - .1), '#ffffff', 540, 290, 122); tag(ctx, 'HUJAN? BUKA', win(t, TA.hu, TA.ta - .05), '#9fe0ff', 540, 290, 118, .03); tag(ctx, 'BUKAN DIA!', win(t, TA.pn - .1, ls(11) + .1), '#ffd23a', 540, 290, 136, .04);
});

// ===== 11 Nonton kedeketan paling bikin mata capek. Kalau maju terus, jangan cuma diomelin. Periksain matanya. =====
const TB = { ke: wt(11, 'kedeketan'), ca: wt(11, 'capek'), ka: wt(11, 'kalau'), ja: wt(11, 'jangan'), di: wt(11, 'diomelin'), pe: wt(11, 'periksain'), ma: wt(11, 'matanya') };
SH(ls(11), TB.pe - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > TB.ja - .1, cam = potong(t, [[ls(11), lht(.1, .82, -.35, 3.6, -.1, .05), lht(.1, .86, -.35, 3.1, .1, .05)], [TB.ca - .3, bdk(.0, -.3, 1.9, .55, .04), bdk(.0, -.3, 1.65, .4, .04), { hentak: [TB.ca] }], [TB.ja - .1, lht(-.08, .76, -.3, 3.7, .3, .06), lht(-.08, .8, -.3, 3.3, .1, .06), { hentak: [TB.di] }]], TB.pe);
  draw3d(ctx, cam, () => { RT(t); tvBola(TX + .04, TZ, TY, t); dekat({ t, pitch: .1, x: BX, face: EM(t, [[ls(11), 'takjub', { look: [.7, 0] }], [TB.ca - .2, 'cemas', { eyes: 'half', look: [.5, 0] }], [TB.di, 'meringis']], 12), arms: { L: ke([.3, .8, -.16], [.6, -.5, 0], 2.3), R: ke([.34, .8, -.4], [.6, -.5, 0], 2.3) } }); if (b) { const I = orang({ P: IBU3, x: -.55, z: -.3, yaw: .7, t, face: bicara({ eyes: 'normal', browAng: -.55, look: [.6, 0] }, t, TB.ja, TB.pe), arms: { R: lok(.2, .98 + .03 * Math.sin(t * 15), .36, [.9, -.6, 0]), L: lok(.2, .62, .1, [1.1, -.2, -.2]) } }); jari3(I.hand.R, [.5, .5, .4], .1); } });
  if (b) scr(ctx, c => { const k = backOut(inv(TB.di - .25, TB.di, t)); if (k <= 0) return; c.translate(560, 480); c.scale(k * .8, k * .8); rrect(c, -200, -78, 400, 150, 60); fillStroke(c, '#fff', 11); text(c, 'BLA BLA!', 0, 4, 76, '#ff5a4a', INK, 0); }); silangS(ctx, 730, 440, 60, win(t, TB.di + .15, TB.pe + .1));
  tag(ctx, 'CUMA CAPEK', win(t, TB.ca - .15, TB.ka + .3), '#9fe0ff', 540, 290, 130); tag(ctx, 'JANGAN CUMA DIOMELIN', win(t, TB.ja, TB.pe), '#ff8a6a', 540, 290, 80, .03);
});
SH(TB.pe - .1, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[TB.pe - .1, lht(.05, .72, -.5, 4.0, .35, .06), lht(.07, .78, -.5, 3.6, .1, .05), { hentak: [TB.ma] }]], ls(12));
  draw3d(ctx, cam, () => { latar3d('#a6ecd2', '#eafff6'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(8, 4.2, 1)), col: '#c5eedd', cast: false }); kartuHuruf3(.42, 1.12, -1.05, 1.05); const B = orang({ x: -.38, z: -.3, yaw: .35, t, face: EM(t, [[TB.pe - .2, 'kaget', { look: [.6, 0] }], [TB.ma, 'takjub', { look: [.6, 0] }]], 13), arms: { L: lok(.16, .98, .28, [1, -.6, 0]), R: lok(.2, .62, .05, [1, -.3, 0]) } }); kacamata3(B.HM, { col: '#ff6a5a' }); });
  tag(ctx, 'PERIKSA MATA', win(t, TB.pe - .05, ls(12) + .1), '#18a06a', 540, 290, 122, .03);
});

// ===== 12 Sekarang Budi pakai kacamata, nonton dari sofa pun jelas. Sampai kacamatanya kedudukan Ibu. Jadi, -> loop =====
const TC = { bu: wt(12, 'budi'), ka: wt(12, 'kacamata'), no: wt(12, 'nonton'), so: wt(12, 'sofa'), je: wt(12, 'jelas'), sa: wt(12, 'sampai'), kn: wt(12, 'kacamatanya'), ke: wt(12, 'kedudukan'), ib: wt(12, 'ibu'), jd: wt(12, 'jadi') };
const SX = 1.62, SZ = -.62;
SH(ls(12), TC.jd - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const c1 = t < TC.no - .1, c3 = t > TC.sa - .08, dd = easeIn(inv(TC.ke - .05, TC.ke + .22, t)), cam = potong(t, [[ls(12), bdk(0, -.2, 1.9, -.3, .02), bdk(0, -.2, 1.45, .0, .02), { hentak: [TC.ka] }], [TC.no - .1, lht(SX, .92, SZ, 3.3, -.4, .06), lht(SX, .98, SZ, 2.6, -.1, .05), { hentak: [TC.je] }], [TC.sa - .08, lht(SX + .52, .55, SZ + .1, 1.5, .3, .4), lht(SX + .5, .52, SZ + .1, 1.2, .15, .34)], [TC.ke - .1, lht(SX + .24, .84, SZ, 3.6, .3, .06), lht(SX + .24, .88, SZ, 3.3, .1, .05), { hentak: [TC.ke + .22], goyang: [TC.ke + .24], amp: .018 }]], TC.jd);
  draw3d(ctx, cam, () => { RT(t, { sofa: 1 }); if (c1) { const B = orang({ x: 0, z: -.2, yaw: 0, t, face: EM(t, [[ls(12), 'netral'], [TC.ka, 'bangga']], 14), arms: { R: lok(.27, 1.16, .2, [1, -.5, 0]), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); kacamata3(B.HM); }
    else { const lp = c3, B = orang({ x: SX - (lp ? .1 : 0), z: SZ, sit: .44, yaw: lp ? .3 : -.05, t, face: lp ? (t > TC.ke + .2 ? Object.assign({}, EXPR.kaget, { look: [.8, .4] }) : { eyes: 'happy', mouth: 'smile' }) : EM(t, [[TC.no - .2, 'lega'], [TC.je, 'takjub', { look: [0, .1] }]], 15), arms: { L: lok(.24, .7, .26, [1, -.5, 0]), R: lok(.24, .7, .26, [1, -.5, 0]) } }); if (!lp) kacamata3(B.HM); const kx = SX + .52, kz = SZ + .12; if (lp && dd < 1) kacamata3(M4.chain(M4.T(kx, .47, kz - .06), M4.RX(-.5))); if (lp) { const iy = lerp(.2, 0, dd); if (t > TC.ke - .2) orang({ P: IBU3, x: SX + .56, z: SZ, sit: .44, y: iy + .02 * Math.max(0, Math.sin(inv(TC.ke + .22, TC.ke + .6, t) * Math.PI)), yaw: -.2, t, face: t > TC.ke + .2 ? { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [-.3, .8] } : EXPR.lega, arms: { L: lok(.28, .72, .2, [1, -.5, 0]), R: lok(.28, .72, .2, [1, -.5, 0]) } }); } } });
  if (t > TC.ka - .05 && c1) { const a = kepalaScr([0, 1.15, -.2]); scr(ctx, c => { const q = inv(TC.ka, TC.ka + .5, t); c.globalAlpha = Math.sin(q * Math.PI); star5(c, a[0] + a[2] * .55, a[1] - a[2] * .25, 60, t, '#ffffff'); }); } if (t > TC.ke + .2) { const a = G3.project([SX + .52, .5, SZ + .3]); sfxS(ctx, 'KRAK!', a[0], 1080, 150, win(t, TC.ke + .2, TC.jd), '#ff5a4a', -.08); }
  tag(ctx, 'PAKAI KACAMATA', win(t, TC.bu, TC.no - .1), '#7cf0a0', 540, 290, 104); tag(ctx, 'DARI SOFA: JELAS', win(t, TC.so - .1, TC.sa), '#ffd23a', 540, 290, 100, .03); tag(ctx, 'EH...', win(t, TC.sa, TC.ke - .1), '#ffffff', 540, 290, 140); tag(ctx, 'KEDUDUKAN IBU', win(t, TC.ke + .15, TC.jd + .05), '#ff8a6a', 540, 290, 108, .04);
});
SH(TC.jd - .06, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
