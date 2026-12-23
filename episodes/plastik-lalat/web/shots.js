// ---------- Mitos Rumahan: "Plastik isi air digantung, lalatnya kabur?" (3D, ~60 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-69 "makin digantungin makin ramai": 1 plastik -> 5 plastik -> pakai koin -> meja makan jadi toko ikan hias, ikan gorengnya tetap dikerubutin.
// Rani: tudung saji + kantong sampah diikat. Jawaban: lalat datang karena nyium bau. Analogi: warung dipasangin lampu hias. Loop: tudung sajinya hilang.
const MJY = MJ.y, PIR = [-.02, MJY, .24];
const ruangL = (t, o = {}) => { ruang3d(t, Object.assign({ hujan: 0, sofa: false, colok: false, karpet: false }, o)); if (o.meja !== false) meja3d(0, { w: 1.35 }); };
const budiM = o => orang(Object.assign({ x: -.1, z: -.4, yaw: 0 }, o)), mjL = { L: lok(.2, .72, .3, [.9, -.4, 0]), R: lok(.2, .72, .3, [.9, -.4, 0]) };
const L5 = [[.02, 1.86, .12], [-.42, 1.98, .06], [.46, 1.95, .04], [-.8, 1.8, .16], [.84, 1.82, .14]];
const ayL = (t, i) => Math.sin(t * 1.9 + i * 1.7) * .05;

// ===== 0 HOOK: Budi ngegantung plastik isi air, lalatnya malah ngumpul di situ. =====
const T0 = { ng: wt(0, 'ngegantung'), pl: wt(0, 'plastik'), ai: wt(0, 'air'), la: wt(0, 'lalatnya'), ma: wt(0, 'malah'), nu: wt(0, 'ngumpul'), si: wt(0, 'situ') };
const PG = [.34, 1.46, .1];
function hookScene(ctx, lt) {
  const te = lt + 80, k = easeInOut(inv(-1.0, .34, lt)), lep = inv(.5, .75, lt), rm = inv(T0.la - .3, T0.si, lt);
  const cam = potong(lt, [[-9, lht(.06, 1.04, -.05, 3.2, .3, .06), lht(.07, 1.1, -.05, 2.72, .1, .04)], [T0.pl + .28, lht(PG[0], 1.24, .1, 1.35, .35, .02), lht(PG[0], 1.24, .1, 1.05, .15, .02), { hentak: [T0.ai] }], [T0.la - .1, lht(.08, 1.08, -.05, 3.1, -.12, .05), lht(.09, 1.14, -.05, 2.62, .06, .03), { hentak: [T0.nu] }]], ls(1)), P = [PG[0], lerp(1.22, PG[1], k), PG[2]], ay = .16 * Math.sin((lt - .5) * 6.5) * Math.exp(-Math.max(0, lt - .5) * 1.1) * inv(.3, .6, lt); let B;
  draw3d(ctx, cam, () => {
    ruangL(te); piringIkan3([-.34, MJY, .24], 2); B = plastikAir3(P, { t: te, ayun: ay, tali: .95 });
    budiM({ x: -.16, t: te, tt: lt, yaw: .28, face: EM(lt, [[-3, 'lega', { look: [.6, .2] }], [.62, 'bangga', { look: [.5, 0] }], [T0.la - .2, 'curiga', { look: [.8, .1] }], [T0.nu - .1, 'kaget', { look: [.8, .1] }]], 1), arms: lep < .5 ? { R: ke(V3.add(P, [.01, .05, .02]), [.9, -.5, 0], 2.4), L: lok(.24, .8, .26, [.9, -.4, 0]) } : { L: lok(.2, .72, .3, [.9, -.4, 0]), R: lt > T0.nu ? lok(.34, .98, .3, [.9, -.5, 0]) : lok(.2, .72, .3, [.9, -.4, 0]) } });
    if (rm > 0) kerumun3(V3.add(B.pusat, [0, .02, .04]), 13, te, { r: .3, k: rm, s: .1 }); if (lt > T0.ma) { lalat3(V3.add(B.pusat, [-.1, .06, .1]), { s: .1, t: te, hinggap: 1, yaw: -.4, pitch: -.2 }); lalat3(V3.add(B.pusat, [.07, -.05, .12]), { s: .1, t: te, id: 2, hinggap: 1, yaw: .4 }); }
  });
  kilauS(ctx, B.pusat, .12, te, win(lt, T0.pl + .2, T0.la - .1)); tag(ctx, 'PLASTIK ISI AIR', win(lt, T0.pl - .1, T0.la - .12), '#8fe0ff', 540, 290, 106); tag(ctx, 'MALAH NGUMPUL!', win(lt, T0.nu - .1, ls(1) + .2), '#ff7a5a', 540, 290, 110, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Padahal katanya, lalat takut lihat kilaunya. =====
const T1 = { ka: wt(1, 'katanya'), la: wt(1, 'lalat'), ta: wt(1, 'takut'), li: wt(1, 'lihat'), ki: wt(1, 'kilaunya') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const c2 = t > T1.la - .06, cam = potong(t, [[ls(1), lht(.05, 1.12, -.15, 2.4, -.25, .03), lht(.06, 1.16, -.15, 1.95, -.08, .02), { hentak: [T1.ka] }], [T1.la - .06, lht(-.02, 1.1, 0, 2.6, -.15, .02), lht(-.04, 1.1, 0, 2.3, .1, .02), { hentak: [T1.ta], goyang: deret(T1.ki, 3, .2), amp: .006 }]], ls(2)); let B;
  draw3d(ctx, cam, () => {
    if (!c2) { ruangL(t); plastikAir3([.5, 1.6, .05], { t, ayun: ayL(t, 1), tali: .9 }); kerumun3([.5, 1.4, .1], 6, t, { r: .26, s: .1 }); budiM({ x: 0, t, face: bicara(EM(t, [[ls(1), 'curiga', { look: [.8, .2] }]], 2), t, ls(1), T1.la - .1), arms: { L: lok(.2, .72, .3, [.9, -.4, 0]), R: lok(.36, 1.14, .22, [.9, -.5, 0]) } }); }
    else { latar3d('#ff9ac8', '#ffe3f0'); B = plastikAir3([.24, 1.5, 0], { t, ayun: ayL(t, 2), tali: 1.2, r: .17 }); const u = easeIn(inv(T1.li, ls(2), t)), g = inv(T1.ta, T1.li, t); lalat3([-.22 - u * .5, 1.06 + Math.sin(t * 5) * .02 + u * .2, .25], { s: .34, t, yaw: lerp(.65, -.5, u) + Math.sin(t * 60) * .04 * g, mata: 'kaget', mulut: 'o', look: [.8, .2] }); }
  });
  if (c2) kilauS(ctx, B.pusat, .17, t, 1.2); tag(ctx, 'KATANYA...', win(t, T1.ka - .1, T1.la - .06), '#ffffff', 540, 290, 130); tag(ctx, 'TAKUT KILAUNYA', win(t, T1.ta - .08, ls(2) + .1), '#ffe45a', 540, 290, 108, .03);
});

// ===== 2 Mungkin kurang banyak. Satu ditambah jadi lima. Lalatnya juga nambah. =====
const T2 = { ku: wt(2, 'kurang'), ba: wt(2, 'banyak'), sa: wt(2, 'satu'), di: wt(2, 'ditambah'), li: wt(2, 'lima'), la: wt(2, 'lalatnya'), na: wt(2, 'nambah') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const W5 = [T2.sa - .1, T2.di, T2.di + .28, T2.li - .22, T2.li + .02], n = nHit(t, W5), jl = 5 + Math.round(18 * easeOut(inv(T2.la, T2.na + .3, t))), cam = potong(t, [[ls(2), lht(0, 1.1, -.2, 2.75, .22, .03), lht(0, 1.12, -.2, 2.35, .05, .02), { hentak: [T2.ba] }], [T2.sa - .1, lht(0, 1.24, 0, 4.4, 0, .02), lht(0, 1.24, 0, 3.9, 0, .02), { hentak: [T2.li] }], [T2.la - .06, lht(0, 1.5, 0, 2.9, -.4, -.02), lht(.05, 1.48, 0, 2.5, -.2, -.04), { hentak: [T2.na] }]], ls(3));
  draw3d(ctx, cam, () => { ruangL(t); const f1 = t < T2.sa - .1; if (f1) for (const s of [-1, 1]) plastikAir3([s * .36, 1.1 + .02 * Math.sin(t * 6 + s), .12], { t, tali: 0, ayun: s * .08 }); else L5.forEach((p, i) => { const k = backOut(inv(W5[i], W5[i] + .2, t)); if (t > W5[i]) plastikAir3([p[0], p[1] + (1 - k) * .4, p[2]], { t, ayun: ayL(t, i) + (1 - inv(W5[i], W5[i] + .8, t)) * .2 * Math.sin(t * 9), tali: 1.1 }); });
    budiM({ x: 0, t, face: EM(t, [[ls(2), 'curiga', { look: [-.3, .5] }], [T2.ba - .1, 'licik'], [T2.sa, 'bangga'], [T2.la, 'kaget', { look: [.2, .8] }]], 3), arms: f1 ? { L: lok(.36, 1.08, .28, [.9, -.6, 0]), R: lok(.36, 1.08, .28, [.9, -.6, 0]) } : mjL });
    if (!f1) { piringIkan3(PIR, 2); kerumun3([0, 1.62, .2], jl, t, { r: .62, s: .095, seed: 12, pipih: .4 }); } });
  tag(ctx, 'KURANG BANYAK?', win(t, T2.ku - .1, T2.sa - .12), '#ffd23a', 540, 290, 108); hitungan(ctx, String(n), win(t, T2.sa - .1, T2.la - .08), '#8fe0ff', 1 - inv(W5[Math.max(0, n - 1)], W5[Math.max(0, n - 1)] + .25, t), { y: 280 }); hitungan(ctx, 'LALAT: ' + jl, win(t, T2.la, ls(3) + .1), '#ff7a5a', 0, { y: 280, s: .9 });
});

// ===== 3 Mungkin kurang kinclong. Dimasukin uang koin. Lalatnya malah ngaca. =====
const T3 = { ku: wt(3, 'kurang'), ki: wt(3, 'kinclong'), di: wt(3, 'dimasukin'), ko: wt(3, 'koin'), la: wt(3, 'lalatnya'), ng: wt(3, 'ngaca') };
SH(ls(3), ls(4), {}, (ctx, lt, t) => {
  const c2 = t > T3.di - .06 && t < T3.la - .06, c3 = t >= T3.la - .06, cam = potong(t, [[ls(3), lht(.2, 1.16, -.05, 2.1, -.3, .02), lht(.2, 1.18, -.05, 1.7, -.12, .02), { hentak: [T3.ki] }], [T3.di - .06, lht(0, 1.2, .1, 1.5, .25, .04), lht(0, 1.14, .1, 1.1, .08, .02), { hentak: [T3.ko] }], [T3.la - .06, lht(.02, 1.16, .1, 1.35, -.5, .02), lht(.02, 1.16, .1, .98, -.3, .02), { hentak: [T3.ng] }]], ls(4)); let B;
  draw3d(ctx, cam, () => { ruangL(t, { meja: !c3 }); if (c3) { B = plastikAir3([.16, 1.36, 0], { t, tali: 1, r: .17, koin: 3, ayun: ayL(t, 1) * .5 }); lalat3([-.12, 1.13 + Math.sin(t * 4) * .008, .16], { s: .25, t, yaw: 1.05, roll: Math.sin(t * 5) * .1, hinggap: 0, mulut: 'senyum', mata: 'biasa', look: [.6, .1], gosok: 1 }); const R = lalat3([.18, 1.07, .155], { s: .13, t, yaw: -1.0, hinggap: 1, mulut: 'senyum', gosok: 1, alpha: .6 }); }
    else { const P = c2 ? [0, 1.4, .1] : [.42, 1.42, .08]; B = plastikAir3(P, { t, tali: 1, r: c2 ? .17 : .13, ayun: c2 ? .03 * Math.sin(t * 8) : ayL(t, 3), koin: c2 ? 3 * inv(T3.di + .2, T3.ko + .35, t) : 0 }); const kd = [.36 + Math.sin(t * 13) * .06, 1.2 + Math.cos(t * 13) * .045, .3]; if (!c2) G3.add({ mesh: G3.mesh.rbox(.13, .11, .03, .014), M: M4.chain(M4.T(V3.add(kd, [0, .01, -.02])), M4.RZ(Math.sin(t * 13) * .3)), col: '#ffe45a', line: .007 }); budiM({ x: c2 ? -.5 : -.08, t, yaw: .4, face: EM(t, [[ls(3), 'ngeden', { look: [.8, 0] }], [T3.di, 'licik', { look: [.8, .1] }]], 4), arms: c2 ? { R: ke([-.03, 1.5 + .02 * Math.sin(t * 14), .16], [.7, .5, .3], 2.6), L: lok(.2, .72, .3, [.9, -.4, 0]) } : { R: ke(kd, [.8, -.6, .2], 2.4), L: lok(.2, .72, .3, [.9, -.4, 0]) } }); if (c2 && t < T3.ko + .1) { const u = (t * 3) % 1; G3.add({ mesh: G3.mesh.lathe('ll:koin', [[0, -1], [1, -1], [1, 1], [0, 1]], 28), M: M4.chain(M4.T(0, lerp(1.52, 1.34, u), .16), M4.RX(t * 12), M4.S(.05, .009, .05)), col: LL.koin, line: .006, rim: .9 }); } }
  });
  kilauS(ctx, B.pusat, c3 || c2 ? .17 : .13, t, c3 ? .7 : c2 ? inv(T3.ko, T3.ko + .3, t) : .8); if (c3) scr(ctx, c => { const a = G3.project([-.02, 1.32, .2]); for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); c.translate(a[0] - 40 + i * 60, a[1] - q * 170); c.scale(1.6, 1.6); c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-34, -10, -18, -36, 0, -16); c.bezierCurveTo(18, -36, 34, -10, 0, 14); fillStroke(c, '#ff5a7a', 5); c.restore(); } });
  tag(ctx, 'KURANG KINCLONG?', win(t, T3.ku - .1, T3.di - .08), '#ffd23a', 540, 290, 98); tag(ctx, '+ UANG KOIN', win(t, T3.di, T3.la - .08), '#ffe45a', 540, 290, 124, .03); tag(ctx, 'MALAH NGACA', win(t, T3.la, ls(4) + .1), '#ff9ac0', 540, 290, 124);
});

// ===== 4 Sekarang meja makannya kayak toko ikan hias, dan ikan gorengnya dikerubutin. =====
const T4 = { me: wt(4, 'meja'), to: wt(4, 'toko'), ik: wt(4, 'ikan'), hi: wt(4, 'hias'), da: wt(4, 'dan'), go: wt(4, 'gorengnya'), di: wt(4, 'dikerubutin') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const ik = inv(T4.to - .05, T4.hi, t), c2 = t > T4.da - .06, cam = potong(t, [[ls(4), lht(0, 1.2, 0, 4.4, -.22, .02), lht(0, 1.28, 0, 3.9, -.06, .02), { hentak: [T4.to] }], [T4.ik - .02, lht(.02, 1.6, .1, 2.2, .3, -.02), lht(.02, 1.62, .1, 1.85, .12, -.03)], [T4.da - .06, lht(PIR[0], .72, .24, 1.7, .35, .5), lht(PIR[0], .7, .24, 1.25, .12, .42), { hentak: [T4.di] }]], ls(5));
  draw3d(ctx, cam, () => { ruangL(t); L5.forEach((p, i) => plastikAir3(p, { t, ayun: ayL(t, i), tali: 1.1, koin: 3, ikan: backOut(clamp(ik * 5 - i * .6)) })); budiM({ x: 0, t, face: EM(t, [[ls(4), 'datar', { look: [0, .3] }], [T4.da, 'cemas', { look: [0, .8] }]], 5), headPitch: c2 ? .15 : 0, arms: mjL }); piringIkan3(PIR, 3);
    if (c2) { kerumun3([PIR[0], .86, .24], 14, t, { r: .3, s: .085, seed: 31 }); [[-.1, .05, .1, .4], [.12, .06, .06, -.6], [0, .17, -.02, 1.6], [.03, .08, .16, 2.6], [-.15, .1, -.03, .9]].forEach(([x, y, z, a], i) => lalat3([PIR[0] + x, MJY + y + .06, .24 + z], { s: .085, t, id: i, hinggap: 1, yaw: a + Math.sin(t * 2 + i) * .2, gosok: i % 2 })); } else kerumun3([0, 1.5, .25], 10, t, { r: .7, s: .09, seed: 14, pipih: .4 }); });
  tag(ctx, 'TOKO IKAN HIAS', win(t, T4.to - .05, T4.da - .08), '#8fe0ff', 540, 290, 112); tag(ctx, 'IKANNYA DIKERUBUTIN', win(t, T4.go, ls(5) + .1), '#ff7a5a', 540, 290, 88, .03);
});

// ===== 5 Rani geleng-geleng. Dia nggak ngegantung apa-apa. =====
const T5 = { ge: wt(5, 'gelenggeleng'), di: wt(5, 'dia'), ng: wt(5, 'nggak'), ap: wt(5, 'apaapa') };
SH(ls(5), ls(6), {}, (ctx, lt, t) => {
  const c2 = t > T5.di - .06, cam = potong(t, [[ls(5), lht(.1, 1.12, -.2, 2.3, .3, .02), lht(.1, 1.16, -.2, 1.8, .1, .01)], [T5.di - .06, lht(0, 1.0, -.1, 4.0, -.2, .05), lht(0, 1.02, -.1, 3.5, -.04, .04), { hentak: [T5.ap] }]], ls(6));
  draw3d(ctx, cam, () => { ruangL(t); if (!c2) { orang({ P: RANI3, x: .1, z: -.38, t, headYaw: Math.sin((t - T5.ge) * 10) * .42 * inv(T5.ge - .15, T5.ge + .1, t), face: EM(t, [[ls(5), 'datar', { look: [0, 0] }]], 6), arms: { L: lok(.22, .74, .26, [.9, -.4, 0]), R: lok(.22, .74, .26, [.9, -.4, 0]) } }); plastikAir3([-.42, 1.6, .02], { t, ayun: ayL(t, 1), tali: 1.1, koin: 3 }); }
    else { piringIkan3([-.02, MJY, .26], 2); kerumun3([-.05, 1.0, .3], 9, t, { r: .34, s: .09, seed: 8 }); orang({ x: -.44, z: -.4, yaw: .25, t, face: EM(t, [[ls(5), 'cemas', { look: [.8, 0] }], [T5.ng, 'curiga', { look: [.8, 0] }]], 7), arms: { L: lok(.3, .92, .26, [.9, -.5, 0]), R: lok(.2, .72, .26, [.9, -.4, 0]) } }); plastikAir3([-.73, .98, -.1], { t, tali: 0, ayun: .06 * Math.sin(t * 5) }); orang({ P: RANI3, x: .44, z: -.4, yaw: -.15, t, face: EM(t, [[ls(5), 'datar'], [T5.di + .1, 'smirk' in EXPR ? 'smirk' : 'sombong', { look: [-.4, 0] }]], 8), headTilt: .08, arms: { L: lok(.3, .8, .32, [.8, -.6, 0]), R: lok(.4, .84, .3, [.8, -.6, 0]) } }); } });
  tag(ctx, 'NGGAK GANTUNG APA-APA', win(t, T5.di, ls(6) + .1), '#ffffff', 540, 290, 72);
});

// ===== 6 Cuma nutup ikannya pakai tudung saji, terus ngiket kantong sampah. =====
const T6 = { nu: wt(6, 'nutup'), tu: wt(6, 'tudung'), te: wt(6, 'terus'), ng: wt(6, 'ngiket'), ka: wt(6, 'kantong'), sa: wt(6, 'sampah') };
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const c2 = t > T6.te - .05, dn = easeIn(inv(T6.tu - .35, T6.tu + .02, t)), ik = inv(T6.ng, T6.ka + .1, t), cam = potong(t, [[ls(6), lht(.06, .92, .1, 2.6, .25, .12), lht(.02, .82, .2, 1.95, .1, .16), { goyang: [T6.tu + .02], amp: .016 }], [T6.te - .05, lht(.36, .66, .1, 3.0, -.3, .14), lht(.4, .66, .1, 2.6, -.12, .12), { hentak: [T6.ka] }]], ls(7)), TD = [-.02, lerp(1.02, MJY + .012, dn), .24]; let K, U;
  draw3d(ctx, cam, () => { ruangL(t, { meja: !c2 }); if (!c2) { piringIkan3(PIR, 2); U = tudung3(M4.T(TD)); orang({ P: RANI3, x: .02, z: -.4, t, face: EM(t, [[ls(6), 'netral', { look: [0, .8] }], [T6.tu, 'bangga']], 9), headPitch: .1, arms: { L: lok(.2, .74, .26, [.9, -.4, 0]), R: ke(U.atas, [.8, -.4, .2], 2.4) } }); const u = inv(T6.tu - .1, T6.te, t); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = .24 + u * .6; lalat3([PIR[0] + Math.cos(a) * d, .82 + Math.sin(i * 2.3) * .1 + u * (.3 + (i % 3) * .12), .26 + Math.sin(a) * d * .5], { s: .09, t, id: i, yaw: -a, mata: u > 0 ? 'kaget' : 'biasa' }); } }
    else { K = kantong3(.42, 0, .16, { ikat: ik > .55 ? 1 : 0, t, gerak: ik > 0 && ik < 1 ? 1 : 0 }); const m = K.mulut, s = Math.sin(t * 16) * .05 * (ik < 1 ? 1 : 0); orang({ P: RANI3, x: .4, z: -.22, sit: .3, t, face: EM(t, [[ls(6), 'ngeden', { look: [0, .9] }], [T6.sa - .1, 'lega']], 10), headPitch: .1, arms: { L: ke([m[0] - .09 - s, m[1] + .06, m[2]], [.9, -.3, .2], 2.4), R: ke([m[0] + .09 + s, m[1] + .06, m[2]], [.9, -.3, .2], 2.4) } }); if (ik < .55) kerumun3([m[0], m[1] + .1, m[2] + .1], 5, t, { r: .24, s: .085, seed: 5 }); } });
  if (!c2) { debu(ctx, [PIR[0], MJY + .02, .5], inv(T6.tu + .02, T6.tu + .5, t), { n: 9, s: .6 }); } else aromaS(ctx, K.mulut, t, 1 - inv(.4, .6, ik), { col: '#b8d85a', n: 3, s: .8 });
  tag(ctx, 'TUDUNG SAJI', win(t, T6.tu - .1, T6.te - .06), '#7cf0a0', 540, 290, 128); tag(ctx, 'SAMPAH DIIKET', win(t, T6.ng, ls(7) + .1), '#7cf0a0', 540, 290, 116, .03);
});

// ===== 7 5 menit kemudian, lalatnya bubar satu-satu. =====
const T7 = { me: wt(7, 'menit'), la: wt(7, 'lalatnya'), bu: wt(7, 'bubar'), sa: wt(7, 'satusatu') };
SH(ls(7), ls(8), { tr: 'dissolve' }, (ctx, lt, t) => {
  const c2 = t > T7.la - .06, cam = potong(t, [[ls(7), lht(0, .95, .2, 2.4, -.3, .14), lht(0, .92, .2, 2.0, -.14, .12)], [T7.la - .06, lht(0, 1.02, 0, 3.4, .22, .04), lht(0, 1.06, 0, 3.0, .06, .03)], [T7.sa - .1, lht(.1, 1.18, .2, 1.7, -.2, .02), lht(.16, 1.22, .2, 1.35, -.08, .01), { hentak: [T7.sa] }]], ls(8));
  draw3d(ctx, cam, () => { ruangL(t); piringIkan3(PIR, 2); tudung3(M4.T(PIR[0], MJY + .012, .24)); const N = 8; for (let i = 0; i < N; i++) { const s = T7.la + .05 + i * .22, u = easeIn(inv(s, s + .9, t)), a = i / N * TAU + t * .7; if (u >= 1) continue; const p = V3.lerp([PIR[0] + Math.cos(a) * .42, 1.02 + Math.sin(i * 1.9 + t * 2) * .09, .24 + Math.sin(a) * .26], [-1.6 + (i % 3) * .3, 2.3 + (i % 2) * .3, -.9], u); lalat3(p, { s: .1, t, id: i, yaw: u > 0 ? -2.2 : -a, mata: 'biasa', mulut: 'sedih' }); }
    if (t > T7.sa - .12) { const u = inv(T7.sa - .12, ls(8), t), M = lalat3([.02 + u * .26, 1.18 + u * .1 + Math.sin(t * 6) * .012, .34], { s: .26, t, yaw: .55, pitch: .12, mulut: 'sedih', look: [-.5, -.4] }); buntelan3(M); } else orang({ P: RANI3, x: .5, z: -.42, yaw: -.2, t, face: EM(t, [[ls(7), 'netral', { look: [-.4, .2] }], [T7.bu, 'bangga']], 11), arms: { L: lok(.2, .74, .26, [.9, -.4, 0]), R: lok(.2, .74, .26, [.9, -.4, 0]) } }); });
  scr(ctx, c => { const k = win(t, ls(7), T7.la - .06); if (k > 0) { c.globalAlpha = k; jamCepat(c, 270, 520, 1.0 * (.7 + .3 * backOut(k)), .083 + inv(ls(7), T7.la, t) * .083 * 4, {}); } }); tag(ctx, 'BUBAR...', win(t, T7.la, T7.sa - .12), '#7cf0a0', 540, 290, 146); tag(ctx, 'SATU-SATU', win(t, T7.sa - .08, ls(8) + .1), '#7cf0a0', 540, 290, 136, .03);
});

// ===== 8 Jadi begini. Lalat itu datang karena nyium bau, bukan karena lihat-lihat. =====
const T8 = { la: wt(8, 'lalat'), da: wt(8, 'datang'), ny: wt(8, 'nyium'), ba: wt(8, 'bau'), bu: wt(8, 'bukan'), li: wt(8, 'lihatlihat') };
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const c2 = t > T8.da && t < T8.bu - .06, c3 = t >= T8.bu - .06, J = [[.55, .74, .1], [.35, 1.0, .12], [.05, .98, .15], [-.2, 1.12, .15], [-.5, 1.1, .1]], cam = potong(t, [[ls(8), lht(0, 1.08, 0, 1.5, .4, .03), lht(0, 1.08, 0, 1.05, .15, .03), { e: easeInOut }], [T8.da, lht(.1, .96, .1, 2.9, -.2, .08), lht(.12, .95, .1, 2.55, -.04, .06), { hentak: [T8.ba] }], [T8.bu - .06, lht(0, 1.08, 0, 2.0, -.35, .03), lht(0, 1.08, 0, 1.65, -.1, .03), { hentak: [T8.li] }]], ls(9)), u = easeInOut(inv(T8.da - .1, T8.bu, t)); let q;
  draw3d(ctx, cam, () => { if (c2) { ruangL(t); piringIkan3([.42, MJY, .16], 3); q = titikL(J, 1 - u * .82); lalat3(V3.add(q, [0, .02 + Math.sin(t * 5) * .02, .08]), { s: .24, t, yaw: 1.15, pitch: -.15, mata: 'merem', mulut: 'senyum' }); } else { latar3d(c3 ? '#8ad0ff' : '#ffd36a', c3 ? '#e2f5ff' : '#fff4cf'); const M = lalat3([0, 1.08 + Math.sin(t * 4) * .012, 0], { s: .5, t, yaw: c3 ? Math.sin(t * 2.4) * .3 : .1, mulut: 'senyum', mata: 'biasa', look: [Math.sin(t * 3) * .6, .1], gosok: !c3 }); if (c3) turis3(M); } });
  if (c2) { jalurBau(ctx, J, t, inv(T8.da, T8.ny + .2, t) * 1); aromaS(ctx, [.42, .82, .16], t, .8, { n: 2, s: .7 }); } if (c3) { silangS(ctx, 540, 1520, 120, win(t, T8.li - .05, ls(9) + .1)); const fl = win(t, T8.li + .25, T8.li + .45); if (fl > 0) scr(ctx, c => { c.fillStyle = `rgba(255,255,255,${.35 * fl})`; c.fillRect(0, 0, W, H); }); }
  tag(ctx, 'NYIUM BAU', win(t, T8.ny - .05, T8.bu - .08), '#ffc65a', 540, 290, 140); tag(ctx, 'BUKAN LIHAT-LIHAT', win(t, T8.bu, ls(9) + .1), '#ff7a5a', 540, 290, 96, .03);
});

// ===== 9 Selama baunya masih ada, mau digantungin apa pun, dia tetap datang. =====
const T9 = { ba: wt(9, 'baunya'), ma: wt(9, 'masih'), mu: wt(9, 'mau'), di: wt(9, 'digantungin'), ap: wt(9, 'apa'), dia: wt(9, 'dia'), te: wt(9, 'tetap'), da: wt(9, 'datang') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const G = [['cd', -.42, T9.di - .1], ['sandal', .0, T9.di + .22], ['panci', .42, T9.ap], ['balon', .8, T9.ap + .24]], c1 = t < T9.mu - .06, c3 = t > T9.dia - .08, cam = potong(t, [[ls(9), lht(PIR[0], .84, .24, 2.0, .3, .2), lht(PIR[0], .84, .24, 1.55, .1, .16)], [T9.mu - .06, lht(0, 1.32, 0, 4.2, -.18, .0), lht(0, 1.3, 0, 3.7, -.03, .0), { hentak: [T9.di, T9.ap] }], [T9.dia - .08, lht(.0, 1.0, .1, 2.7, .3, .08), lht(-.02, .92, .15, 2.1, .1, .1), { hentak: [T9.da] }]], ls(10));
  draw3d(ctx, cam, () => { ruangL(t); piringIkan3(PIR, 3); if (!c1) { plastikAir3([-.84, 1.72, .14], { t, ayun: ayL(t, 1), tali: 1.2 }); G.forEach(([j, x, s]) => gantung3(j, [x, j === 'sandal' ? 2.02 : 1.72, .1], t, inv(s, s + .2, t))); budiM({ x: 0, t, face: EM(t, [[ls(9), 'ngeden', { look: [0, -.4] }], [T9.dia, 'cemas', { look: [0, .8] }]], 12), headPitch: c3 ? .12 : 0, arms: c3 ? mjL : { L: lok(.36, 1.3, .16, [1, -.2, 0]), R: lok(.36, 1.3, .16, [1, -.2, 0]) } }); } if (c3) kerumun3([PIR[0], .95, .28], 16, t, { r: .36, s: .095, k: inv(T9.dia - .5, T9.da + .1, t), seed: 41 }); });
  if (c1 || c3) aromaS(ctx, [PIR[0], .8, .24], t, 1, { n: 4, s: c1 ? 1 : .7 }); tag(ctx, 'BAUNYA MASIH ADA', win(t, T9.ba - .1, T9.mu - .08), '#ffc65a', 540, 290, 98); tag(ctx, 'GANTUNG APA PUN', win(t, T9.di - .1, T9.dia - .1), '#ffffff', 540, 290, 98); tag(ctx, 'TETAP DATANG', win(t, T9.te - .05, ls(10) + .1), '#ff7a5a', 540, 290, 124, .03);
});

// ===== 10 Kayak warung dipasangin lampu hias. Orang lapar nggak bakal takut, malah betah. =====
const TA = { wa: wt(10, 'warung'), la: wt(10, 'lampu'), or: wt(10, 'orang'), lp: wt(10, 'lapar'), ng: wt(10, 'nggak'), ma: wt(10, 'malah'), be: wt(10, 'betah') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const nl = inv(TA.la - .08, TA.la + .12, t), c3 = t > TA.ma - .08, cam = potong(t, [[ls(10), lht(0, 1.1, -.5, 4.8, -.3, .04), lht(0, 1.15, -.5, 4.1, -.1, .03), { hentak: [TA.la] }], [TA.or - .06, lht(.05, 1.02, .1, 2.9, .3, .03), lht(.05, 1.04, .1, 2.45, .1, .02), { hentak: [TA.lp] }], [TA.ma - .08, lht(0, 1.02, .0, 3.7, -.18, .05), lht(0, 1.02, .0, 3.2, -.04, .04), { hentak: [TA.be] }]], ls(11)); let W1;
  draw3d(ctx, cam, () => { W1 = warungL(t, { lampu: nl }); if (t > TA.or - .06 && !c3) orang({ x: .05, z: .1, t, yaw: 0, face: EM(t, [[ls(10), 'takjub', { look: [.2, -.7] }], [TA.lp, 'meringis'], [TA.ng + .25, 'takjub', { look: [0, -.6] }]], 13), arms: { L: lok(.1, .52, .24, [.9, -.3, 0]), R: lok(.1, .5, .24, [.9, -.3, 0]) }, bob: .01 }); if (c3) { [[-.34, BUDI3, 14], [.34, RANI3, 15]].forEach(([x, P, s]) => { bangku3d(x, -.05); const cy = .5 + .5 * Math.sin(t * 9 + s); orang({ P, x, z: -.05, sit: .44, t: t + s, face: cy > .5 ? { eyes: 'happy', mouth: 'o' } : { eyes: 'happy', mouth: 'grin' }, arms: { L: lok(.16, .72, .3, [.9, -.4, 0]), R: lok(.12, .74 + .24 * cy, .34, [.9, -.4, 0]) } }); G3.add({ mesh: G3.mesh.lathe('ll:mangkokm', [[0, 0], [.05, 0], [.1, .07], [.094, .07], [.045, .012], [0, .012]], 24), M: M4.T(x - .16, .73, .29), col: '#ffffff', line: .007 }); }); } });
  sinarLampu(ctx, W1, t, nl); if (t > TA.lp - .1 && t < TA.ma - .1) sfxS(ctx, 'krucuk~', 780, 1180, 96, win(t, TA.lp, TA.ma - .1), '#ffd23a', .08);
  tag(ctx, 'LAMPU HIAS', win(t, TA.la - .08, TA.or - .08), '#ffe45a', 540, 290, 132); tag(ctx, 'ORANG LAPAR', win(t, TA.or, TA.ng - .02), '#ffffff', 540, 290, 124); tag(ctx, 'TAKUT? NGGAK', win(t, TA.ng, TA.ma - .1), '#ffffff', 540, 290, 116); tag(ctx, 'MALAH BETAH', win(t, TA.ma, ls(11) + .1), '#7cf0a0', 540, 290, 128, .03);
});

// ===== 11 Jadi yang diurus baunya, bukan lalatnya. Makanan ditutup, sampah dibuang. =====
const TB = { di: wt(11, 'diurus'), ba: wt(11, 'baunya'), bu: wt(11, 'bukan'), la: wt(11, 'lalatnya'), ma: wt(11, 'makanan'), dt: wt(11, 'ditutup'), sa: wt(11, 'sampah'), db: wt(11, 'dibuang') };
SH(ls(11), ls(12), {}, (ctx, lt, t) => {
  const c2 = t > TB.ma - .06 && t < TB.sa - .06, c3 = t >= TB.sa - .06, cam = potong(t, [[ls(11), lht(.02, 1.0, -.05, 3.2, .25, .04), lht(.02, 1.02, -.05, 2.8, .1, .03), { hentak: [TB.ba] }], [TB.bu - .06, lht(-.44, 1.16, .15, 1.5, -.2, .02), lht(-.44, 1.16, .15, 1.2, -.05, .02)], [TB.ma - .06, lht(PIR[0], .8, .24, 1.9, -.35, .24), lht(PIR[0], .8, .24, 1.7, -.15, .2), { goyang: [TB.dt], amp: .014 }], [TB.sa - .06, lht(.04, .78, .0, 3.5, .25, .08), lht(.04, .78, .0, 3.1, .1, .08), { goyang: [TB.db + .16], amp: .016 }]], ls(12)); let KT;
  draw3d(ctx, cam, () => { ruangL(t, { meja: !c3 }); if (c3) { const u = easeInOut(inv(TB.sa, TB.db + .12, t)), tb = easeOut(inv(TB.sa - .05, TB.sa + .2, t)) * (1 - easeIn(inv(TB.db + .14, TB.db + .34, t))); tong3d(.34, 0, .1, tb); const p = [lerp(-.12, .34, u), .36 + Math.sin(u * Math.PI) * .52 - u * .2, lerp(.2, .1, u)]; if (u < 1) KT = kantong3(p[0], p[1], p[2], { ikat: 1, s: .62, t }); orang({ x: -.32, z: -.12, yaw: .5, t, face: EM(t, [[ls(11), 'ngeden', { look: [.7, .5] }], [TB.db + .1, 'bangga']], 16), arms: { L: ke(u < .6 ? V3.add(p, [-.06, .32, .06]) : [-.5, .78, .12], [-.8, -.6, .1], 2.4), R: ke(u < .6 ? V3.add(p, [.05, .32, .0]) : [.1, .86, .12], [.7, -.8, 0], 2.4) } }); }
    else { piringIkan3(PIR, 2); if (c2) { const d = easeIn(inv(TB.dt - .3, TB.dt, t)); const U = tudung3(M4.T(PIR[0], lerp(1.05, MJY + .012, d), .24)); orang({ P: RANI3, x: .1, z: -.4, t, face: EM(t, [[ls(11), 'netral', { look: [0, .8] }], [TB.dt, 'lega']], 17), arms: { L: lok(.2, .74, .26, [.9, -.4, 0]), R: ke(U.atas, [.8, -.4, .2], 2.4) } }); } else { orang({ P: RANI3, x: .2, z: -.4, yaw: -.1, t, face: bicara(EM(t, [[ls(11), 'sombong', { look: [0, 0] }]], 18), t, ls(11), TB.ma - .2), arms: { L: ke([.06, .98, .22], [.6, -.8, .2], 2.4), R: lok(.2, .74, .26, [.9, -.4, 0]) } }); const M = lalat3([-.44, 1.16 + Math.sin(t * 5) * .015, .2], { s: .26, t, yaw: .4, mulut: t > TB.bu ? 'o' : 'senyum', mata: 'biasa', look: [.5, 0] }); } } });
  if (!c2 && !c3) { aromaS(ctx, [PIR[0], .8, .24], t, 1, { n: 3, s: .8 }); const a = G3.project([PIR[0], .7, .3]); if (t < TB.bu - .06) centangS(ctx, a[0] + 200, a[1] - 20, 66, win(t, TB.ba, TB.bu - .06)); else silangS(ctx, 540, 1500, 110, win(t, TB.la - .05, TB.ma - .06)); }
  tag(ctx, 'URUS BAUNYA', win(t, TB.di - .1, TB.bu - .08), '#7cf0a0', 540, 290, 128); tag(ctx, 'BUKAN LALATNYA', win(t, TB.bu, TB.ma - .08), '#ff7a5a', 540, 290, 110, .03); tag(ctx, 'MAKANAN DITUTUP', win(t, TB.ma, TB.sa - .08), '#ffffff', 540, 1610, 104); tag(ctx, 'SAMPAH DIBUANG', win(t, TB.sa, ls(12) + .1), '#ffffff', 540, 290, 106, .03);
});

// ===== 12 Besoknya mejanya sepi. Terus Ibu goreng ikan lagi, tudung sajinya entah ke mana. Jadi, -> loop =====
const TC = { se: wt(12, 'sepi'), te: wt(12, 'terus'), ib: wt(12, 'ibu'), go: wt(12, 'goreng'), la: wt(12, 'lagi'), tu: wt(12, 'tudung'), en: wt(12, 'entah'), ma: wt(12, 'mana'), ja: wt(12, 'jadi') };
SH(ls(12), TC.ja - .05, { tr: 'dissolve' }, (ctx, lt, t) => {
  const c2 = t > TC.te - .06 && t < TC.tu - .06, c3 = t >= TC.tu - .06, cam = potong(t, [[ls(12), lht(0, .9, 0, 3.4, -.25, .1), lht(0, .94, 0, 2.9, -.08, .07), { hentak: [TC.se] }], [TC.te - .06, lht(.1, 1.0, -.1, 2.9, .3, .05), lht(.06, 1.0, -.1, 2.4, .1, .05), { hentak: [TC.la] }], [TC.tu - .06, lht(0, 1.04, -.1, 3.0, -.2, .04), lht(0, 1.1, -.1, 2.4, -.04, .03), { hentak: [TC.en] }]], TC.ja), u = easeInOut(inv(TC.te - .1, TC.go + .1, t));
  draw3d(ctx, cam, () => { ruangL(t); if (!c2 && !c3) { tudung3(M4.T(PIR[0], MJY + .012, .24)); budiM({ x: 0, t, face: EM(t, [[ls(12), 'lega'], [TC.se, 'bangga']], 19), arms: { L: lok(.24, .82, .3, [.9, -.4, 0]), R: lok(.24, .82, .3, [.9, -.4, 0]) } }); }
    else if (c2) { const p = V3.lerp([.12, 1.0, .1], PIR, easeInOut(inv(TC.go, TC.la + .2, t))); piringIkan3(p, 3); orang({ P: IBU3, x: lerp(.5, .12, u), z: -.4, yaw: lerp(-.5, 0, u), t, walk: { dist: lerp(.4, 0, u), w: 1 - inv(.8, 1, u) }, face: EM(t, [[TC.te - .1, 'lega'], [TC.la, 'bangga']], 20), arms: { L: ke(V3.add(p, [-.2, .03, 0]), [.8, -.6, .2], 2.4), R: ke(V3.add(p, [.2, .03, 0]), [.8, -.6, .2], 2.4) } }); }
    else { piringIkan3(PIR, 3); const h = Math.sin((t - TC.tu) * 5.5); const B = budiM({ x: 0, t, hat: null, headYaw: h * .5, face: EM(t, [[TC.tu - .1, 'curiga', { look: [h * .8, .3] }]], 21), arms: { L: lok(.38, .84, .28, [.8, -.6, 0]), R: lok(.38, .84, .28, [.8, -.6, 0]) } }); tudung3(M4.mul(B.HM, M4.T(0, .13, 0)), { R: .3 }); lalat3([.46, 1.0 + Math.sin(t * 6) * .03, .3], { s: .11, t, yaw: -.8 }); lalat3([-.5, 1.1 + Math.sin(t * 5 + 1) * .03, .25], { s: .11, t, id: 3, yaw: .8 }); } });
  if (c2 || c3) aromaS(ctx, [PIR[0], .84, .24], t, c2 ? inv(TC.la, TC.la + .3, t) : 1, { n: 3, s: .7 }); tag(ctx, 'SEPI~', win(t, TC.se - .1, TC.te - .06), '#7cf0a0', 540, 290, 150); tag(ctx, 'IKAN GORENG LAGI', win(t, TC.go, TC.tu - .08), '#ffc65a', 540, 290, 98); tag(ctx, 'TUDUNGNYA MANA?', win(t, TC.tu, TC.ja), '#ffffff', 540, 290, 92, .03);
});
SH(TC.ja - .05, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
