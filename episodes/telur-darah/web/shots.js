// ---------- Mitos Rumahan: "Telur ada darahnya, calon anak ayam?" (VERSI 3D, ~63,4 dtk, tanpa CTA) ----------
// Bentuk cerita ke-54 "telur diadopsi": bercak darah = calon anak ayam (kata Rani); Budi menyelimuti sisa telur, dikasih lampu dan nama, tiga minggu nol yang netas.
// Jawaban: induknya tidak pernah ketemu jago, telurnya kosong; darah = pembuluh kecil pecah saat telur dibentuk. Analogi: benang sisa di baju baru. Loop: Rani yang minta dibikinin telur.
const TX0 = .12, BZ = -.36, PX = TX0 + .02;
const dapurM = t => { dapur3d(t); meja3d(TX0, { w: 1.35 }); };
const CPAN = [PX, 1.62, 1.24, PX, .68, .27, 40], CPAN2 = [PX, 1.5, 1.06, PX + .01, .7, .27, 40];
const tidurT = { eyes: 'happy', mouth: 'smile' };

// ===== 0 HOOK: Budi mecahin telur, eh di dalamnya ada darah. =====
const T0 = { me: wt(0, 'mecahin'), te: wt(0, 'telur'), eh: wt(0, 'eh'), da: wt(0, 'darah') };
const M12 = { be: wt(12, 'besoknya') - ENDT, ga: wt(12, 'gantian') - ENDT, ra: wt(12, 'rani') - ENDT, mi: wt(12, 'minta') - ENDT, di: wt(12, 'dibikinin') - ENDT, te: wt(12, 'telur') - ENDT, ja: wt(12, 'jadi') - ENDT };
const KT = [.12, .5], BK = T0.me + .42;                   // dua kali ketok di bibir wajan, lalu dibelah
function hookScene(ctx, lt) {
  const te = lt + 80, cam = goyang(kam(lt, [[-6, camS(.44, .12, .04)], [M12.di, camS(.44, .2, .05), ease], [M12.ja, camS(.3, .45, .05), ease], [-.45, camS(.12, .8, .06), ease], [0, camS(.1, .95, .05), ease], [T0.eh - .3, camS(.12, 1.0, .03), ease], [T0.eh + .1, CPAN, ease], [T0.da + .1, CPAN2, ease], [ls(1), CPAN2]]), lt, KT, .02);
  const fB = EM(lt, [[-9, 'netral', { look: [.7, .1] }], [M12.di, 'bangga'], [-.55, 'netral', { look: [-.2, .7] }], [0.06, 'ngeden', { look: [-.2, .8] }], [BK - .1, 'netral', { look: [0, .8] }], [T0.eh, 'kaget', { look: [0, .9] }]], 1), fR = lt < 0 ? bicara(EM(lt, [[-9, 'netral', { look: [-.7, 0] }], [M12.mi, 'bangga', { eyes: 'normal', look: [-.7, 0] }]], 2), lt, M12.mi - .1, M12.te + .5) : EM(lt, [[0, 'netral', { look: [-.6, .5] }], [T0.eh, 'kaget', { look: [-.6, .7] }]], 2);
  let cp;
  draw3d(ctx, cam, () => {
    dapurM(te); kompor3(PX, .24, 0, te); wajan3(PX, .24);
    // telur: diambil dari meja, diketok dua kali, dibelah
    const meja = [PX - .42, MJ.y + .1, .3], atas = [PX - .34, 1.12, .3], bibir = [PX - .25, .83, .27], buka = [PX, 1.0, .25];
    let p, q = 0; if (lt < -.75) p = meja; else if (lt < -.12) p = V3.lerp(meja, atas, easeInOut(inv(-.75, -.12, lt))); else if (lt < KT[0]) p = V3.lerp(atas, bibir, easeIn(inv(-.12, KT[0], lt))); else if (lt < KT[1]) { const u = inv(KT[0], KT[1], lt); p = V3.add(bibir, [-.03 * Math.sin(u * Math.PI), .16 * Math.sin(u * Math.PI), 0]); } else { p = V3.lerp(bibir, buka, easeInOut(inv(KT[1] + .05, BK, lt))); q = easeOut(inv(BK, BK + .28, lt)); }
    const pegangT = lt > -.8, hL = pegangT ? V3.add(p, [-.075 - .1 * q, .02 + .03 * q, -.02]) : V3.add(meja, [.05, .1, -.2]), rapat = easeInOut(inv(KT[1], BK - .02, lt));
    orang({ x: PX - .02, z: BZ, yaw: 0, t: te, tt: lt, face: fB, headPitch: .12 * inv(-.4, 0, lt) + .08 * inv(BK, T0.eh, lt), headYaw: .3 * (1 - inv(-1, -.5, lt)), hop: [], arms: { L: camp([.35, -.2], ke(hL, [.8, -.7, .1], 2.2), inv(-1.05, -.75, lt)), R: camp(ke([PX + .36, MJ.y + .06, .16], [.8, -.7, .1], 2.2), ke(V3.add(p, [.075 + .1 * q, .02 + .03 * q, -.02]), [.8, -.7, .1], 2.2), rapat) } });
    if (q <= 0) telur3(M4.chain(M4.T(p), M4.RZ(lt > -.7 && lt < KT[1] ? -.35 : 0)), .085, { retak: inv(KT[0], KT[0] + .05, lt) * .5 + inv(KT[1], KT[1] + .05, lt) * .5 }); else { belah3(M4.chain(M4.T(V3.add(p, [-.055 - .1 * q, .02 * q, 0])), M4.RZ(-Math.PI / 2 - .5 * q)), .085); belah3(M4.chain(M4.T(V3.add(p, [.055 + .1 * q, .02 * q, 0])), M4.RZ(Math.PI / 2 + .5 * q)), .085); }
    const jt = inv(BK + .08, BK + .34, lt); if (jt > 0 && jt < 1) { const y = lerp(p[1] - .02, WJ.y + .05, jt * jt); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0], y, p[2]), M4.S(.07, .085, .07)), col: TLP.kuning, line: .007, rim: .4 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0], y + .03, p[2]), M4.S(.1, .13, .1)), col: '#eaf6fb', alpha: .45, recv: false, rim: .6 }); darah3([p[0] + .03, y + .03, p[2] + .06], 1); }
    if (lt > BK + .3) cp = ceplok3(PX, .24, { k: easeOut(inv(BK + .3, BK + .55, lt)), darah: lt > BK + .34 ? 1 : 0, t: te });
    orang({ P: RANI3, x: 1.0, z: -.3, yaw: -.45, t: te, face: fR, headYaw: -.1, arms: { L: lok(.17, .84, .37, [.9, -.7, 0]), R: lok(.17, .84, .37, [.9, -.7, 0]) } }); const pr = locW(1.0, -.3, -.45, 0, .86, .4); G3.add({ mesh: G3.mesh.lathe('tl:piring', [[0, 0], [.1, 0], [.17, .025], [.165, .035], [.1, .012], [0, .012]]), M: M4.chain(M4.T(pr), M4.RY(-.45), M4.RX(.85)), col: '#ffffff', line: .009, rim: .2 });
  });
  scr(ctx, c => { for (const h of KT) { const a = G3.project([PX - .24, .78, .3]); bintangPukul(c, a[0], a[1], inv(h, h + .3, lt), 150, 9, '#fff'); } if (cp) { const a = G3.project(cp.darah), k = win(lt, T0.da - .12, ls(1) + .3); if (k > 0) { circle(c, a[0], a[1], (118 + Math.sin(lt * 9) * 8) * backOut(clamp(k))); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ff3b3b'; c.stroke(); } } });
  sfxS(ctx, 'TOK!', 220, 600, 110, win(lt, KT[0], KT[0] + .3), '#fff', -.12); sfxS(ctx, 'TOK!', 210, 560, 116, win(lt, KT[1], KT[1] + .4), '#fff', .08);
  tag(ctx, 'ADA DARAH!', win(lt, T0.da - .15, ls(1) + .2), '#ff6a5a', 540, 290, 128, .04);
  tag(ctx, 'BESOKNYA', win(lt, M12.be, M12.ra - .05), '#9fd3ff', 540, 290, 118); tag(ctx, 'RANI MINTA TELUR', win(lt, M12.mi - .1, M12.ja), '#7cf0a0', 540, 290, 94, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Ya ampun, itu calon anak ayam! Tega banget kamu!" =====
const T1 = { ya: wt(1, 'ya'), ca: wt(1, 'calon'), ay: wt(1, 'ayam'), te: wt(1, 'tega') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.46, .1, .1)], [T1.te, camS(.48, .2, .1), ease], [ls(2), camS(.48, .3, .08), ease]]);
  const fR = bicara(EM(t, [[ls(1), 'kaget', { look: [-.6, .5] }], [T1.ca, 'cemas', { sweat: 0, look: [-.8, .2] }], [T1.te, 'ngeden', { look: [-.8, 0] }]], 3), t, T1.ya - .05, ls(2)), fB = EM(t, [[ls(1), 'kaget', { look: [.1, .8] }], [T1.ay, 'cemas', { sweat: 1, look: [.6, 0] }]], 4);
  draw3d(ctx, cam, () => { dapurM(t); kompor3(PX, .24); wajan3(PX, .24); ceplok3(PX, .24, { darah: 1, t }); const tj = easeOut(inv(T1.te - .1, T1.te + .2, t));
    orang({ x: PX - .1, z: BZ, yaw: .1, t, face: fB, headPitch: .1 * (1 - tj), arms: { L: lok(.36, .98, .24, [.9, -.6, 0]), R: lok(.3, .82, .24, [.9, -.6, 0]) } });
    const R = orang({ P: RANI3, x: 1.0, z: -.3, yaw: -.5, t, face: fR, headYaw: -.1, arms: { L: camp(lok(.24, 1.0, .24, [.9, -.6, 0]), lok(.3, .96 + Math.sin(t * 10) * .02, .46), tj), R: camp(lok(.24, 1.0, .24, [.9, -.6, 0]), lok(.32, .8, .1, [1, -.2, -.6]), tj) } }); if (tj > .7) jari3(R.hand.L, [-1, .05, .1], .1); });
  const k = win(t, T1.ca - .1, ls(2) + .2), a = G3.project([PX, .9, .3]); gelembung(ctx, 545, 570, 158, k, [cxA(a[0] + 120), 960], c => anakAyam2(c, 545, 580, .95, { t, f: EXPR.netral }));
  tag(ctx, 'CALON ANAK AYAM?', win(t, T1.ca, T1.te - .05), '#ffd23a', 540, 290, 90); tag(ctx, 'TEGA BANGET!', win(t, T1.te, ls(2) + .2), '#ff7a5a', 540, 290, 112, .04);
});

// ===== 2 Budi merasa bersalah. Sisa telurnya batal digoreng, malah diselimutin. =====
const T2 = { be: wt(2, 'bersalah'), si: wt(2, 'sisa'), ba: wt(2, 'batal'), ma: wt(2, 'malah'), di: wt(2, 'diselimutin') };
SH(ls(2), T2.si - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(2), camS(.1, .55, .08)], [T2.si, camS(.1, .85, .08), ease]]), fB = EM(t, [[ls(2), 'cemas', { sweat: 0, look: [0, .7] }]], 5);
  draw3d(ctx, cam, () => { dapurM(t); orang({ x: TX0, z: BZ, yaw: 0, t, face: fB, headPitch: .16, headTilt: .1 + .03 * Math.sin(t * 2), arms: { L: ke([TX0 - .07, .84, .16], [.9, -.7, 0], 2.2), R: ke([TX0 + .07, .84, .16], [.9, -.7, 0], 2.2) } }); telur3(M4.chain(M4.T(TX0, .92, .22), M4.RZ(Math.sin(t * 3) * .06)), .09, { f: { eyes: 'normal', mouth: 'o' }, id: 7, t }); });
  tag(ctx, 'MERASA BERSALAH', win(t, ls(2) + .1, T2.si + .1), '#9fd3ff', 540, 290, 94);
});
SH(T2.si - .06, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T2.si - .06, camS(TX0, .55, .02)], [T2.ma, [TX0, 1.25, 2.65, TX0, .92, .1, 40], ease], [ls(3), [TX0, 1.22, 2.5, TX0, .92, .1, 40], ease]]), sl = easeInOut(inv(T2.di - .1, T2.di + .5, t)), fB = EM(t, [[T2.si - .1, 'cemas', { sweat: 0, look: [0, .8] }], [T2.di, 'lega']], 6);
  draw3d(ctx, cam, () => { dapurM(t); const h = lerp(.68, .84, sl); orang({ x: TX0, z: BZ, yaw: 0, t, face: fB, headPitch: .14, arms: { L: ke([TX0 - .54, h, .3], [.9, -.5, 0], 2.4), R: ke([TX0 + .54, h, .3], [.9, -.5, 0], 2.4) } }); sarang3(TX0, .24, { t, selimut: sl, f: i => sl > .6 ? tidurT : { eyes: 'normal', mouth: 'o', look: [Math.sin(t * 2 + i), 0] } }); });
  tag(ctx, 'BATAL DIGORENG', win(t, T2.ba - .1, T2.ma - .05), '#ffd23a', 540, 290, 98); tag(ctx, 'DISELIMUTIN', win(t, T2.di - .1, ls(3) + .2), '#7cf0a0', 540, 290, 112, .04);
});

// ===== 3 Dikasih lampu biar hangat, dikasih nama satu-satu. =====
const T3 = { la: wt(3, 'lampu'), ha: wt(3, 'hangat'), d2: wt(3, 'dikasih', 0, 1), na: wt(3, 'nama'), sa: wt(3, 'satusatu') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(3), camS(TX0 + .1, .5, .02)], [T3.d2 - .1, camS(TX0 + .08, .6, .02), ease], [T3.na + .1, [TX0, 1.0, 2.55, TX0, .86, .2, 40], ease], [ls(4), [TX0, 1.0, 2.45, TX0, .86, .2, 40], ease]]), lm = t > T3.la ? 1 : 0, nm = inv(T3.na - .1, T3.sa + .75, t) * 4, fB = EM(t, [[ls(3), 'netral', { look: [.4, .5] }], [T3.la + .1, 'lega'], [T3.d2, 'bangga', { eyes: 'normal', look: [0, .8] }]], 7);
  draw3d(ctx, cam, () => { dapurM(t); orang({ x: TX0, z: BZ, yaw: 0, t, face: fB, headPitch: .12, headTilt: .06 * Math.sin(t * 2), arms: { L: ke([TX0 - .54, .84, .2], [.9, -.5, 0], 2.4), R: camp(ke([TX0 + .56, 1.28, .22], [.8, -.5, 0], 2.4), ke([TX0 + .54, .84, .2], [.9, -.5, 0], 2.4), easeInOut(inv(T3.ha, T3.d2, t))) } }); sarang3(TX0, .24, { t, selimut: 1, lampu: lm, nama: nm, f: () => tidurT }); });
  malam(ctx, .3 * lm, { col: '#9a86c8', glow: [[...G3.project([TX0 + .1, .95, .25]).slice(0, 2), 620, .42, '255,205,110']] });
  tag(ctx, 'DIKASIH LAMPU', win(t, T3.la - .1, T3.d2), '#ffd23a', 540, 290, 108); tag(ctx, 'DIKASIH NAMA', win(t, T3.na - .1, ls(4) + .2), '#7cf0a0', 540, 290, 112, .04);
});

// ===== 4 Ibu mau bikin telur dadar, langsung dilarang. "Jangan, Bu! Itu Joko!" =====
const T4 = { ib: wt(4, 'ibu'), da: wt(4, 'dadar'), di: wt(4, 'dilarang'), ja: wt(4, 'jangan'), it: wt(4, 'itu'), jo: wt(4, 'joko') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const jx = telurX(TX0, 1), cam = goyang(kam(t, [[ls(4), camS(-.3, -.14, .04)], [T4.ja, camS(-.3, -.04, .04), ease], [T4.it - .12, camS(-.3, -.02, .04), ease], [T4.jo, [jx + .03, .98, 1.3, jx + .01, .78, .24, 40], ease], [ls(5), [jx + .03, .98, 1.18, jx + .01, .79, .24, 40], ease]]), t, [T4.ja], .02);
  const fI = EM(t, [[ls(4), 'netral', { look: [.5, .6] }], [T4.ja, 'kaget', { look: [.8, 0] }]], 8), fB = bicara(EM(t, [[ls(4), 'lega'], [T4.di - .1, 'cemas', { look: [-.8, 0] }]], 9), t, T4.ja - .05, ls(5)), lr = easeOut(inv(T4.di - .15, T4.di + .1, t)), ab = easeInOut(inv(T4.da - .3, T4.di - .15, t));
  draw3d(ctx, cam, () => { dapurM(t); orang({ x: TX0 + .04, z: BZ, yaw: -.1, t, face: fB, headYaw: -.35 * lr, lean: -.06 * lr, arms: { L: camp([.3, -.12], ke([TX0 - .38, 1.02, .3], [.9, .3, .2], 2.6), lr), R: camp([.3, -.12], ke([TX0 + .52, 1.0, .34], [.9, .3, .2], 2.4), lr) } });
    sarang3(TX0, .24, { t, selimut: 1, lampu: 1, nama: 4, angkat: { 1: [0, .055 * easeOut(inv(T4.it - .1, T4.it + .15, t)) + (t > T4.it ? Math.abs(Math.sin(t * 9)) * .012 : 0), 0] }, f: i => i === 1 && t > T4.ja ? { eyes: 'wide', mouth: 'o', look: [-.6, 0] } : tidurT });
    const I = orang({ P: IBU3, x: -.78, z: -.12, yaw: .55, t, face: fI, headYaw: .1, arms: { R: camp(lok(.26, .86, .34, [.9, -.6, 0]), camp(ke([TX0 - .52, 1.0, .34], [.6, -.8, 0], 2.2), lok(.34, 1.06, .2, [.9, -.6, 0]), lr), ab), L: lok(.0, .8, .34, [.9, -.6, 0]) } }); bowl3d(M4.chain(M4.T(V3.add(I.hand.L, [.03, -.02, .06])), M4.S(1.5)), { isi: 0 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(I.hand.R, V3.add(I.hand.R, [.04, .22, .05]), .012), col: '#cfd8e4', line: .006 }); });
  tag(ctx, 'MAU BIKIN DADAR', win(t, T4.ib, T4.di - .05), '#ffd23a', 540, 290, 96); tag(ctx, 'JANGAN, BU!', win(t, T4.ja - .1, T4.it - .05), '#ff7a5a', 540, 290, 124, .04);
});

// ===== 5 Seminggu, dua minggu, tiga minggu. Yang netas? Nol. =====
const T5 = { a: wt(5, 'seminggu'), b: wt(5, 'dua'), c: wt(5, 'tiga'), ya: wt(5, 'yang'), ne: wt(5, 'netas'), no: wt(5, 'nol') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const mg = 1 + (t >= T5.b) + (t >= T5.c), cam = kam(t, [[ls(5), camS(TX0 + .06, .28, .06)], [T5.ya - .1, camS(TX0 + .06, .45, .05), ease], [T5.ne, [TX0, 1.0, 2.55, TX0, .86, .2, 40], ease], [ls(6), [TX0, 1.0, 2.4, TX0, .87, .2, 40], ease]]), fB = EM(t, [[ls(5), 'bangga', { eyes: 'normal', look: [0, .7] }], [T5.b, 'netral', { look: [0, .7] }], [T5.c, 'datar', { look: [0, .5] }], [T5.no, 'datar', { look: [0, .8] }]], 10);
  draw3d(ctx, cam, () => { dapurM(t); kalender3(.72, 1.78, mg); orang({ x: TX0, z: BZ, yaw: 0, t, face: fB, headPitch: .1 + .1 * inv(T5.b, T5.c, t), headTilt: .12 * inv(T5.b, T5.c, t), y: -.04, arms: { L: ke([TX0 - .2, .96 - .03 * mg, .0], [.9, -.6, .2], 2.2), R: ke([TX0 + .2, .96 - .03 * mg, .0], [.9, -.6, .2], 2.2) } }); sarang3(TX0, .24, { t, selimut: 1, lampu: 1, nama: 4, f: i => t < T5.no ? tidurT : { eyes: 'half', mouth: 'flat', look: [0, 0] } }); });
  malam(ctx, t < T5.ya ? .75 * Math.pow(Math.abs(Math.sin((t - ls(5)) * 4.6)), 1.4) : 0, { glow: [[...G3.project([TX0 + .1, .95, .25]).slice(0, 2), 560, .4, '255,205,110']] });
  if (t < T5.ya) hitungan(ctx, 'MINGGU ' + mg, win(t, ls(5), T5.ya), '#ffd23a', inv([T5.a, T5.b, T5.c][mg - 1], [T5.a, T5.b, T5.c][mg - 1] + .25, t) < 1 ? 1 - inv([T5.a, T5.b, T5.c][mg - 1], [T5.a, T5.b, T5.c][mg - 1] + .25, t) : 0);
  tag(ctx, 'YANG NETAS?', win(t, T5.ne - .1, T5.no - .1), '#9fd3ff', 540, 290, 116); tag(ctx, 'NOL', win(t, T5.no - .06, ls(6) + .2), '#ff7a5a', 540, 215, 190, .04);
});

// ===== 6 Ibu ketawa: "Itu telur ayam negeri, Budi. Induknya nggak pernah ketemu jago." =====
const T6 = { ke: wt(6, 'ketawa'), it: wt(6, 'itu'), ne: wt(6, 'negeri'), ind: wt(6, 'induknya'), ng: wt(6, 'nggak'), kt: wt(6, 'ketemu'), ja: wt(6, 'jago') };
SH(ls(6), T6.ind - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), camS(-.32, -.12, .04)], [T6.it, camS(-.32, -.04, .04), ease], [T6.ind, camS(-.34, .04, .04), ease]]), tw = 1 - inv(T6.it - .2, T6.it, t), fI = bicara(EM(t, [[ls(6), 'bangga'], [T6.it, 'lega', { eyes: 'normal', look: [.7, .1] }]], 11), t, T6.it - .05, T6.ind), fB = EM(t, [[ls(6), 'datar', { look: [-.8, 0] }], [T6.ne, 'curiga', { look: [-.8, 0] }]], 12);
  draw3d(ctx, cam, () => { dapurM(t); const g = Math.abs(Math.sin(t * 11)) * tw; orang({ x: TX0 + .04, z: BZ, yaw: -.15, t, face: fB, headYaw: -.3, arms: { L: [.35, -.2], R: [.3, -.12] } }); sarang3(TX0, .24, { t, selimut: 1, lampu: 1, nama: 4, f: () => ({ eyes: 'half', mouth: 'flat', look: [0, 0] }) }); orang({ P: IBU3, x: -.76, z: -.12, yaw: .5, t, y: .03 * g, face: fI, headPitch: -.12 * tw, arms: { L: camp([.35, -.2], lok(.1, .72, .24, [.9, -.4, 0]), tw), R: camp(lok(.3, .92 + Math.sin(t * 7) * .03, .36, [.9, -.6, 0]), lok(.1, .72, .24, [.9, -.4, 0]), tw) } }); });
  sfxS(ctx, 'HAHAHA', 330, 480, 112, win(t, T6.ke - .1, T6.it), '#fff', -.08); tag(ctx, 'AYAM NEGERI', win(t, T6.ne - .25, T6.ind + .1), '#ffd23a', 540, 290, 116);
});
SH(T6.ind - .08, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T6.ind - .08, [-.35, .62, 1.7, -.42, .4, -.1, 40]], [T6.ng, [-.3, .65, 1.9, -.36, .42, -.1, 40], ease], [T6.kt, [.75, 1.0, 3.5, .18, .56, -.1, 40], ease], [ls(7), [.72, .98, 3.3, .18, .56, -.1, 40], ease]]);
  draw3d(ctx, cam, () => { kandang3(.2); ayam3d(M4.chain(M4.T(-.38, 0, .05), M4.RY(-.35), M4.S(1.15)), { t, kepala: [-.35 + Math.sin(t * 2) * .2, .15 * Math.max(0, Math.sin(t * 4))], kedip: (t % 1.7) < .1 }); ayam3d(M4.chain(M4.T(.74, 0, .05), M4.RY(Math.PI + .35), M4.S(1.3)), { t: t + 1, jago: true, col: '#d9702c', kepala: [.3, -.25], kepak: win(t, T6.ja - .15, T6.ja + .5) * .7 }); });
  const a = G3.project([.2, .98, .3]), k = win(t, T6.kt, ls(7) + .2); if (k > 0) scr(ctx, c => { c.save(); c.translate(a[0], a[1] - 60); c.scale(backOut(clamp(k)), backOut(clamp(k))); c.beginPath(); c.moveTo(0, 60); c.bezierCurveTo(-110, -20, -60, -100, 0, -46); c.bezierCurveTo(60, -100, 110, -20, 0, 60); fillStroke(c, '#ff5a78', 13); c.restore(); }); silangS(ctx, a[0], a[1] - 70, 92, win(t, T6.ja - .1, ls(7) + .2));
  tag(ctx, 'INDUKNYA', win(t, T6.ind, T6.ng), '#ffd23a', 540, 290, 124); tag(ctx, 'NGGAK KETEMU JAGO', win(t, T6.kt - .1, ls(7) + .2), '#ff9a6a', 540, 290, 88, .04);
});

// ===== 7 Jadi begini. Ayam betina tetap bertelur walaupun nggak ada jagonya. Telurnya kosong, nggak bakal jadi anak ayam. =====
const T7 = { ay: wt(7, 'ayam'), be: wt(7, 'bertelur'), ng: wt(7, 'nggak'), jg: wt(7, 'jagonya'), te: wt(7, 'telurnya'), ko: wt(7, 'kosong'), nb: wt(7, 'nggak', 0, 1), an: wt(7, 'anak') };
SH(ls(7), T7.te - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const H = [T7.be, T7.be + .75, T7.jg + .15], cam = goyang(kam(t, [[ls(7), [.1, .8, 2.9, .06, .45, 0, 40]], [T7.be, [-.02, .78, 3.05, -.06, .44, 0, 40], ease], [T7.te, [-.04, .78, 2.95, -.08, .43, 0, 40], ease]]), t, H, .012), n = nHit(t, H);
  draw3d(ctx, cam, () => { kandang3(null); let d = 0; H.forEach(h => { d = Math.max(d, Math.sin(clamp((t - h + .35) / .45) * Math.PI)); }); ayam3d(M4.chain(M4.T(.14, .1 * 0 + .02, 0), M4.RY(-.2), M4.S(1.55 * (1 + .06 * d), 1.55 * (1 - .12 * d), 1.55)), { t, duduk: true, kepak: d * .5, kepala: [-.25 + Math.sin(t * 1.7) * .15, .1], kedip: d > .5 }); G3.add({ mesh: G3.mesh.lathe('tl:jerami', [[0, 0], [.34, 0], [.42, .07], [.36, .1], [.2, .05], [0, .05]]), M: M4.T(.12, 0, .02), col: '#f0d27a', line: .01 });
    H.forEach((h, i) => { if (t < h) return; const u = clamp((t - h) / .5), x = lerp(-.12, -.3 - (n - 1 - i) * .17, easeOut(u)); telur3(M4.chain(M4.T(x, .1 + .16 * Math.sin(u * Math.PI) * (1 - u), .22), M4.RZ((1 - u) * 4)), .082, { f: u > .9 ? { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 2 + i) * .5, 0] } : null, id: 10 + i, t }); }); });
  const a = G3.project([-.22, .5, .2]); H.forEach((h, i) => sfxS(ctx, 'PLOP!', clamp(a[0], 250, 400), a[1] - 40 - i * 20, 104, win(t, h, h + .5), '#fff', -.1)); tag(ctx, 'TETAP BERTELUR', win(t, T7.be - .1, T7.ng - .05), '#7cf0a0', 540, 290, 100); tag(ctx, 'TANPA JAGO', win(t, T7.ng, T7.te + .1), '#ffd23a', 540, 290, 122, .04);
});
SH(T7.te - .08, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T7.te - .08, { x: 540, y: 940, z: .95 }], [T7.ko, { x: 540, y: 940, z: 1.05 }, ease], [ls(8), { x: 540, y: 940, z: 1.12 }, ease]], 1.5); applyCam(ctx, cam, 1); bgSinar(ctx, '#ffe7a8', '#e59a3c', t);
  const f = EM(t, [[T7.te - .1, 'netral'], [T7.ko, 'datar', { look: [0, 0] }], [T7.an + .2, 'lega']], 13); isiTelur2(ctx, 540, 860, 330, { t, f: t > T7.nb - .1 && t < T7.an + .3 ? null : f, anak: win(t, T7.nb, T7.an + .5, .3) });
  silangS(ctx, 730, 1080, 105, win(t, T7.an - .1, ls(8) + .2)); tag(ctx, 'KOSONG', win(t, T7.ko - .1, T7.nb), '#ffffff', 540, 290, 150); tag(ctx, 'BUKAN ANAK AYAM', win(t, T7.nb, ls(8) + .2), '#ff7a5a', 540, 290, 96, .04);
});

// ===== 8 Terus darahnya dari mana? Waktu telurnya dibentuk di badan induknya, ada pembuluh darah kecil yang pecah. =====
const T8 = { da: wt(8, 'darahnya'), ma: wt(8, 'mana'), wa: wt(8, 'waktu'), de: wt(8, 'dibentuk'), ba: wt(8, 'badan'), ind: wt(8, 'induknya'), pe: wt(8, 'pembuluh'), ke: wt(8, 'kecil'), pc: wt(8, 'pecah') };
SH(ls(8), T8.wa - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(8), camS(.1, .6, .05)], [T8.wa, camS(.1, .85, .05), ease]]), fB = EM(t, [[ls(8), 'curiga', { look: [0, .7] }], [T8.ma, 'curiga', { look: [.5, -.4] }]], 14); let h;
  draw3d(ctx, cam, () => { dapurM(t); kompor3(PX, .24); wajan3(PX, .24); ceplok3(PX, .24, { darah: 1, t }); h = orang({ x: TX0, z: BZ, yaw: 0, t, face: fB, headTilt: .14, arms: { L: lok(.16, .94, .33, [.9, -.6, 0]), R: ke([TX0 + .42, MJ.y + .06, .1], [.8, -.7, .1], 2.2) } }).head; });
  const a = kepalaScr(h); scr(ctx, c => { const k = win(t, T8.ma - .1, T8.wa + .1); if (k > 0) qmark(c, a[0] + a[2] * 1.5, a[1] - a[2] * .7, 170 * backOut(k), .2); }); tag(ctx, 'TERUS DARAHNYA?', win(t, T8.da - .1, T8.wa), '#ff6a5a', 540, 290, 98);
});
SH(T8.wa - .06, ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const pc = inv(T8.pc - .02, T8.pc + .06, t), cam = shCam(CKS(t, [[T8.wa - .06, { x: 540, y: 900, z: .82 }], [T8.ind, { x: 540, y: 890, z: .95 }, ease], [T8.pe, { x: 640, y: 740, z: 1.3 }, ease], [T8.pc, { x: 660, y: 720, z: 1.5 }, ease], [ls(9), { x: 640, y: 740, z: 1.45 }, ease]], 1.5), hitShake(t, [T8.pc], 22)); applyCam(ctx, cam, 1);
  const f = EM(t, [[T8.wa - .1, 'lega'], [T8.pe, 'netral', { look: [.6, -.7] }], [T8.pc, 'kaget', { look: [.6, -.8] }]], 15); dalamInduk(ctx, t, { pecah: pc, f });
  const td = t - T8.pc; if (td > 0) { const y = lerp(628, 716, clamp(td / .3)), b = td < .3 ? 1 : 0; if (b) { circle(ctx, 716, y, 26); fillStroke(ctx, TLP.darah, 9); } else for (const [dx, dy, r] of [[0, 0, 46], [44, 22, 24], [-34, -30, 18]]) { circle(ctx, 700 + dx, 740 + dy, r * backOut(clamp((td - .3) / .2))); fillStroke(ctx, TLP.darah, 10); } const r = rng(3); if (td < .6) for (let i = 0; i < 10; i++) { const a = -Math.PI * r(), v = 240 + r() * 260; circle(ctx, 760 + Math.cos(a) * v * td, 610 + Math.sin(a) * v * td + 700 * td * td, 11 * (1 - td / .6)); c0(ctx); } }
  tag(ctx, 'DI BADAN INDUK', win(t, T8.de, T8.pe - .1), '#ffffff', 540, 290, 104); tag(ctx, 'PEMBULUH KECIL', win(t, T8.pe, T8.pc - .05), '#ffd23a', 540, 290, 104, .04); sfxS(ctx, 'TES!', 800, 480, 140, win(t, T8.pc, ls(9)), '#fff', .1); tag(ctx, 'PECAH', win(t, T8.pc + .05, ls(9) + .2), '#ff5a4a', 540, 290, 140);
});
function c0(ctx) { ctx.fillStyle = TLP.darah; ctx.fill(); }

// ===== 9 Darahnya nempel, terus ikut kebungkus cangkang. =====
const T9 = { ne: wt(9, 'nempel'), te: wt(9, 'terus'), ke: wt(9, 'kebungkus'), ca: wt(9, 'cangkang') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 560, y: 860, z: 1.35 }], [T9.te, { x: 540, y: 910, z: 1.05 }, ease], [ls(10), { x: 540, y: 930, z: 1.0 }, ease]], 1.5); applyCam(ctx, cam, 1); const g = ctx.createRadialGradient(540, 860, 200, 540, 860, 1200); g.addColorStop(0, '#ffc9c4'); g.addColorStop(.55, '#f29a98'); g.addColorStop(1, '#b85a66'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  for (const s of [-1, 1]) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const y = -300 + i * 65, x = 540 + s * (430 + 26 * Math.sin(y * .012 - t * 4 * s)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineTo(540 + s * 1400, 2300); ctx.lineTo(540 + s * 1400, -300); ctx.closePath(); fillStroke(ctx, '#d9727a', 14); }
  const f = EM(t, [[ls(9), 'netral', { look: [.6, -.6] }], [T9.te, 'lega']], 16); isiTelur2(ctx, 540, 860 + Math.sin(t * 4) * 10, 300, { t, f, darah: 1, putih: easeInOut(inv(T9.ne + .2, T9.ke - .1, t)), bungkus: easeInOut(inv(T9.ke - .1, T9.ca + .15, t)), kulit: inv(T9.ca + .35, T9.ca + .6, t) * .0 });
  tag(ctx, 'NEMPEL', win(t, T9.ne - .1, T9.te + .05), '#ff5a4a', 540, 290, 136); tag(ctx, 'IKUT KEBUNGKUS', win(t, T9.ke - .15, ls(10) + .2), '#ffd23a', 540, 290, 100, .04);
});

// ===== 10 Kayak baju baru yang masih ada sisa benangnya. Bukan rusak, cuma kebawa dari pabrik. =====
const TA = { ba: wt(10, 'baju'), si: wt(10, 'sisa'), be: wt(10, 'benangnya'), bu: wt(10, 'bukan'), cu: wt(10, 'cuma'), pa: wt(10, 'pabrik') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const kx = -.2, ky = .82, cam = kam(t, [[ls(10), camS(.06, .1, .04)], [TA.si, [.04, .75, 2.15, -.02, .43, .45, 40], ease], [TA.bu - .1, [.04, .75, 2.05, -.02, .43, .45, 40], ease], [TA.bu + .3, camS(.06, .22, .04), ease], [ls(11), camS(.06, .32, .05), ease]]), tr = easeInOut(inv(TA.be - .1, TA.be + .4, t)), fB = EM(t, [[ls(10), 'bangga'], [TA.si, 'curiga', { look: [-.4, .8] }], [TA.bu, 'netral', { look: [-.2, .5] }], [TA.pa, 'lega']], 17);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, malam: 0, karpetX: .3 }); const M = M4.chain(M4.T(kx, ky, .5), M4.RY(.08), M4.RZ(Math.sin(t * 2) * .02)); kaos3(M, { t }); const aj = M4.pt(M, [-.02, -.33, .02]), tarik = V3.lerp(V3.add(aj, [.02, -.12, .05]), [.18, .42, .62], tr);
    orang({ x: .3, z: .1, yaw: -.12, t, face: fB, headYaw: -.12, headPitch: .1, arms: { L: ke(M4.pt(M, [-.2, .3, .03]), [.5, -.6, -.4], 2.4), R: camp(ke([.62, .8, .3], [.9, -.6, 0]), ke(V3.add(tarik, [.0, .02, .0]), [.9, -.7, 0], 2.2), tr) } }); benang3(aj, tarik, t); });
  tag(ctx, 'BAJU BARU', win(t, TA.ba - .1, TA.si - .05), '#ffd23a', 540, 290, 124); tag(ctx, 'SISA BENANG', win(t, TA.si, TA.bu - .05), '#ff7a5a', 540, 290, 118, .04); tag(ctx, 'BUKAN RUSAK', win(t, TA.bu, TA.cu + .1), '#7cf0a0', 540, 290, 116); tag(ctx, 'KEBAWA DARI PABRIK', win(t, TA.cu + .15, ls(11) + .2), '#9fd3ff', 540, 290, 86, .04);
});

// ===== 11 Jadi bercaknya tinggal disingkirin, sisanya dimasak sampai matang. =====
const TB = { be: wt(11, 'bercaknya'), di: wt(11, 'disingkirin'), si: wt(11, 'sisanya'), dm: wt(11, 'dimasak'), ma: wt(11, 'matang') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(11), CPAN], [TB.di, CPAN2, ease], [TB.si, CPAN2], [TB.ma, [PX, 1.5, 2.45, PX, .97, .1, 40], ease], [ls(12), [PX, 1.5, 2.35, PX, .97, .1, 40], ease]]), an = easeInOut(inv(TB.be, TB.di, t)), up = easeInOut(inv(TB.di + .12, TB.di + .7, t)), mt = easeInOut(inv(TB.si, TB.ma, t)), fB = EM(t, [[ls(11), 'netral', { look: [0, .9] }], [TB.ma, 'bangga']], 18);
  draw3d(ctx, cam, () => { dapurM(t); kompor3(PX, .24, inv(TB.si, TB.dm, t), t); wajan3(PX, .24); const cp = ceplok3(PX, .24, { darah: up > 0 ? 0 : 1, matang: mt, t }), p0 = [cp.darah[0] + .22, 1.02, .4], p1 = V3.add(cp.darah, [.002, .012, .004]), p = up > 0 ? V3.lerp(p1, [PX + .55, 1.1, .45], up) : V3.lerp(p0, p1, an), q = V3.add(p, [.2, .13, .04]); const S = t < TB.si + .5; if (S) { sendokT3(p, q); if (up > 0) darah3(V3.add(p, [0, .014, 0]), 1); }
    orang({ x: PX - .02, z: BZ, yaw: 0, t, face: fB, headPitch: .12 * (1 - mt), arms: { L: ke([PX - .46, MJ.y + .06, .1], [.8, -.7, .1], 2.2), R: S ? ke(q, [.9, -.5, .1], 2.4) : lok(.34, .98, .24, [.9, -.6, 0]) } }); });
  const a = G3.project([PX, .8, .24]); if (mt > .15) scr(ctx, c => { for (let i = 0; i < 7; i++) { const p = (t * .55 + i / 7) % 1; uap(c, a[0] - 130 + i * 44 + Math.sin(t * 2 + i) * 26, a[1] - 40 - p * 460, 60 + p * 90, .42 * Math.sin(p * Math.PI) * mt); } });
  tag(ctx, 'SINGKIRIN BERCAKNYA', win(t, TB.be, TB.si - .05), '#ffd23a', 540, 290, 82); tag(ctx, 'MASAK MATANG', win(t, TB.dm - .1, ls(12) + .2), '#7cf0a0', 540, 290, 110, .04); centangS(ctx, 860, 470, 86, win(t, TB.ma, ls(12) + .2));
});

// ===== 12 Besoknya, gantian Rani yang minta dibikinin telur. Jadi, -> loop =====
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
