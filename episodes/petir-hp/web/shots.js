// ---------- Mitos Rumahan: "Ada petir, HP harus dimatiin?" (VERSI 3D, ~63,5 dtk, tanpa CTA) ----------
// Bentuk cerita ke-51 "yang ditakuti aman, yang dicuekin bahaya": Budi takut HP-nya disamber (dilempar, dibungkus handuk, dimasukin kaleng),
// Rani main HP di sofa aman-aman aja; Budi malah nyolokin HP yang mati sambil dipegang di dekat colokan pas petir.
// Jawaban: petir nggak nyari HP; yang dilewatin itu kabel. Analogi: banjir masuk lewat got, bukan gara-gara megang gelas.
// Loop: besoknya HP sudah tidak dicas, tapi begitu kilat nyala Budi refleks melempar lagi (hookScene waktu negatif).
const BP = [.34, .05], ZR = RG3.wall;
const RHD = [1.27, 1.0, SF3.z];                                   // kira-kira kepala Rani di sofa
SF3.kaki = RG3.sofa.x0 + 1.3;
const ruangB = (t, k = {}) => ruang3d(t, Object.assign({ hujan: 1 }, k));
// Rani rebahan main HP. o: { t, face, kakiAyun }
function raniSofa(t, face, o = {}) {
  const ay = Math.sin(t * 4.2) * .22, B0 = { L: [.1, -.04], R: [.25 + ay * .5, -.5 - ay] };
  const hp = V3.add(RHD, [.3 + (o.dx || 0), .3 + Math.sin(t * 1.3) * .008, .34]), M = hpHadap(hp, V3.lerp(RHD, o.cam || [1.3, 1.5, 3], .42), { roll: -.12 });
  const H = hp3d(M, { key: 'rani', col: APP.caseR, h: .34, t, isi: c => isiGim(c, t), pct: 62, jam: '16.20', terang: o.terang == null ? .35 : o.terang, glowR: 420 }), pg = pegangHP(H);
  const R = rebahSofa({ t, face, headYaw: -.72, headPitch: .1, arms: { L: ke(pg.L, [-.6, -.6, .3]), R: ke(pg.R, [.6, -.6, .3]) }, legs: B0 });
  jempol3(H, R.hand.R, 30 + Math.sin(t * 7) * 40, 150);
  return { R, H, hp };
}

// ===== 0 HOOK: Budi ngelempar HP-nya jauh-jauh, soalnya di luar ada petir. =====
const H0 = { ng: wt(0, 'ngelempar'), ja: wt(0, 'jauhjauh'), so: wt(0, 'soalnya'), lu: wt(0, 'luar'), pe: wt(0, 'petir') };
const L12 = { be: wt(12, 'besoknya') - ENDT, hu: wt(12, 'hujan') - ENDT, hp: wt(12, 'hpnya') - ENDT, di: wt(12, 'dicas') - ENDT, ta: wt(12, 'tapi') - ENDT, ki: wt(12, 'kilatnya') - ENDT, ny: wt(12, 'nyala') - ENDT };
const KLT = [L12.ki, H0.pe - .04, H0.pe + .75];                   // waktu kilat (termasuk kilat pemicu di waktu negatif)
function hookScene(ctx, lt) {
  const te = lt + 80, kl = kilatK(lt, KLT), [bx, bz] = BP;
  const cam = goyang(kam(lt, [[-6, camS(.3, .82, .02)], [L12.ta, camS(.22, .9, .04), ease], [L12.ny, camS(.12, .55, .06), ease], [0, camS(.12, .5, .06), ease], [H0.ja, camS(.05, .45, .08), ease], [H0.lu, camS(.02, .5, .14), ease], [ls(1), camS(.05, .55, .16), ease]]), lt, [1.16, H0.pe, L12.ki], .012);
  const wind = easeInOut(inv(-.62, -.2, lt)), rel = easeOut(inv(-.17, .02, lt)), turun = easeInOut(inv(.35, .85, lt)), lihat = easeInOut(inv(H0.so - .15, H0.lu, lt));
  const hpDi = [bx - .02, .86, bz + .4], yaw = lt < 0 ? lerp(lerp(0, .5, wind), -.42, rel) : lerp(-.42, .1, turun);
  const L = (x, y, z) => locW(bx, bz, yaw, x, y, z);
  const pWind = L(-.6, 1.36, -.12), pRel = L(-.4, 1.2, .6), tL = V3.add(V3.lerp(V3.lerp(V3.add(hpDi, [-.1, -.03, 0]), pWind, wind), pRel, rel), [-.16 * Math.sin(wind * Math.PI), 0, .1 * Math.sin(wind * Math.PI)]);
  const fB = EM(lt, [[-9, 'bangga', { look: [0, .5] }], [L12.ki + .06, 'kaget', { look: [-.7, -.2] }], [-.5, 'ngeden', { look: [-.4, -.1] }], [H0.ng + .35, 'cemas', { look: [-.6, 0] }], [H0.so + .1, 'cemas', { look: [-.8, -.3] }], [H0.pe - .02, 'meringis', { eyes: 'flinch' }]], 1);
  const hd = easeOut(inv(H0.pe - .1, H0.pe + .2, lt));            // bantal di atas kepala
  const pakai = lt < -.62 ? 1 : 0; let B;
  draw3d(ctx, cam, () => {
    ruangB(te, { kilat: kl, bolt: lt < 0 ? 5 : 2, sofa: true, colok: true });
    const kep = (dx) => ke([bx + dx, 1.5, bz + .05], [.8, -.4, .2]), tunjuk = lihat * (1 - hd);
    const aL0 = lt < .35 ? ke(tL) : camp(ke(pRel), [.35, -.2], turun), aL = hd > 0 ? camp(ke([bx - .5, 1.25, bz - .2]), kep(-.2), hd) : camp(aL0, ke([bx - .55, 1.25, bz - .3]), tunjuk);
    const aR0 = lt < -.62 ? ke(V3.add(hpDi, [.1, -.06, 0])) : lt < .2 ? lok(.42, .7, .2) : [.35, -.2], aR = hd > 0 ? camp(aR0, kep(.2), hd) : aR0;
    B = orang({ x: bx, z: bz, yaw, t: te, tt: lt, face: fB, hop: [L12.ki + .04, H0.pe], hopH: .14, hopArm: 0, headYaw: lihat * (1 - hd * .6) * -.7 + (lt < 0 ? (lt > L12.ki ? -.6 * (1 - wind) : 0) : 0), headPitch: lt < L12.ki ? .16 : hd * .18, arms: { L: aL, R: aR }, lean: lt < 0 ? lerp(0, .1, wind) * (1 - rel) - .12 * rel : -.12 * (1 - turun) });
    if (tunjuk > .5 && hd < .3) jari3(B.hand.L, [-1, .25, -.5]);
    if (hd > 0) bantal3d(M4.chain(M4.T(V3.add(B.head, [0, .36, .02])), M4.RX(Math.PI / 2 - .1), M4.S(hd, hd, hd)), '#ffd23a');
    // HP: di tangan sampai 0, lalu terbang berputar melewati kamera
    if (lt <= 0) {
      const p = lt < -.62 ? hpDi : V3.add(B.hand.L, [.02, .1, .04]), M = lt < -.62 ? hpHadap(p, V3.lerp(B.head, cam.eye, .55)) : M4.chain(M4.T(p), M4.RY(lerp(.3, .25, rel)), M4.RZ(lerp(.35, .2, rel)));
      hp3d(M, { key: 'budi', col: APP.caseB, h: .34, t: te, isi: c => isiObrol(c, te), pct: 80, jam: '16.05' });
    } else if (lt < 1.95) {   // terbang berputar, nempel di "kaca" kamera, lalu melorot
      const q = clamp(lt / 1.16), a = V3.add(L(-.4, 1.2, .6), [.02, .1, .04]), tg = V3.add(cam.eye, [-.08, -.05, -.66]), jt = Math.max(0, lt - 1.3), p = [lerp(a[0], tg[0], q), lerp(a[1], tg[1], q) + .5 * q * (1 - q), lerp(a[2], tg[2], Math.pow(q, 1.25))]; p[1] -= .12 * jt + 2.2 * jt * jt;
      const gt = lt > 1.16 ? Math.exp(-(lt - 1.16) * 14) * Math.sin(lt * 90) * .05 : 0;
      hp3d(M4.chain(M4.T(p), M4.RY(.25 * (1 - q)), M4.RZ(.2 + q * (TAU - .35) + gt), M4.RX(q * TAU)), { key: 'budi', col: APP.caseB, h: .34, t: te, isi: c => isiObrol(c, te), pct: 80, jam: '16.05' });
    }
  });
  cuacaLayar(ctx, kl, .3);
  tag(ctx, 'HP DILEMPAR', win(lt, -.05, H0.so - .15), '#ffd23a', 540, 300, 112);
  sfxS(ctx, 'JEDAR!', 400, 470, 150, win(lt, H0.pe - .02, ls(1) + .2), '#fff', -.1);
  // waktu negatif: HP tidak lagi tersambung kabel
  const kk = win(lt, L12.hp, L12.ta); if (kk > 0) { tag(ctx, 'NGGAK DICAS', kk, '#7cf0a0', 540, 300, 104); }
  tag(ctx, 'HUJAN LAGI', win(lt, L12.be, L12.hp - .1), '#9fd3ff', 540, 300, 112);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Budi: "Matiin HP-mu! Nanti petirnya nyamber ke sini!" =====
const T1 = { ma: wt(1, 'matiin'), hp: wt(1, 'hpmu'), na: wt(1, 'nanti'), pe: wt(1, 'petirnya'), ny: wt(1, 'nyamber'), si: wt(1, 'sini') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const c1 = q => [.95, lerp(1.6, 1.5, q), lerp(4.1, 3.6, q), .9, lerp(1.0, 1.0, q), -.4, 40], cam = kam(t, [[ls(1), c1(0)], [T1.hp, c1(.5), ease], [ls(2), c1(1), ease]]);
  const kl = kilatK(t, [T1.ny]), pt = easeOut(inv(ls(1) + .2, T1.ma, t)), px = .5;
  const fB = bicara(EM(t, [[ls(1), 'cemas', { look: [.7, -.1] }], [T1.ma - .05, 'ngeden', { look: [.8, -.2] }], [T1.na, 'kaget', { look: [.6, -.5] }]], 2), t, T1.ma - .05, ls(2));
  const fR = EM(t, [[ls(1), 'netral', { look: [.3, -.5] }], [T1.hp + .2, 'datar', { look: [-.7, 0] }]], 3); let B, R;
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl, bolt: 3 });
    R = raniSofa(t, fR, { cam: cam.eye });
    const g = Math.sin(t * 11) * .02 * (t > T1.ma ? 1 : 0);
    B = orang({ x: px, z: .02, yaw: .55, t, face: fB, headYaw: .3, headPitch: .06, arms: { R: camp([.4, -.2], ke([.9, 1.02 + g, .12]), pt), L: camp([.3, -.12], lok(.42, 1.15 + g * 2, .2, [.8, -.6, 0]), easeOut(inv(T1.na - .1, T1.pe, t))) } });
    if (pt > .6) jari3(B.hand.R, [1, -.12, -.35], .1); });
  cuacaLayar(ctx, kl, .3);
  tag(ctx, 'MATIIN HP-MU!', win(t, T1.ma - .05, T1.na - .05), '#ff9a6a', 540, 300, 108);
  const kb = win(t, T1.pe - .1, ls(2) + .2); if (kb > 0) scr(ctx, c => gelembung(c, 560, 380, 215, kb, [330, 620], d => { d.fillStyle = '#46527f'; d.fillRect(300, 120, 520, 520); drawHPL(d, 575, 480, .33, { col: APP.caseR, rot: .1, isi: q => isiGim(q, t), t }); if (t > T1.ny - .05) { petir2(d, 520, 150, 575, 392, { w: 15, seed: 4, cabang: 2 }); burst(d, 575, 398, 52 + Math.sin(t * 30) * 5, 9, '#fff3a0', 3); } else awanPetir(d, 540, 230, .42, null, t); }));
});

// ===== 2 Rani santai aja, masih main HP sambil rebahan di sofa. =====
const T2 = { sa: wt(2, 'santai'), ma: wt(2, 'masih'), hp: wt(2, 'hp'), re: wt(2, 'rebahan'), so: wt(2, 'sofa') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(2), [1.75, 1.55, 1.9, 1.5, .95, -.7, 40]], [T2.ma, [1.85, 1.6, 2.1, 1.6, .9, -.7, 40], ease], [T2.re, [1.8, 1.72, 2.7, 1.75, .8, -.7, 40], ease], [ls(3), [1.76, 1.74, 2.9, 1.78, .78, -.7, 40], ease]]);
  const fR = EM(t, [[ls(2), 'netral', { look: [.3, -.4] }], [T2.sa + .1, 'lega'], [T2.hp, 'bangga', { eyes: 'normal', look: [.3, -.4] }]], 4), kl = kilatK(t, [T2.sa + .15]);
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl }); raniSofa(t, fR, { cam: cam.eye, terang: .5 }); });
  cuacaLayar(ctx, kl * .8, .3);
  tag(ctx, 'SANTAI', win(t, T2.sa - .05, T2.ma - .1), '#7cf0a0', 540, 300, 130);
  tag(ctx, 'HP TETAP NYALA', win(t, T2.ma, ls(3) + .2), '#ffd23a', 540, 300, 100, .04);
});

// ===== 3 Budi makin panik. HP-nya dimatiin, dibungkus handuk, dimasukin kaleng biskuit. =====
const T3 = { pa: wt(3, 'panik'), hp: wt(3, 'hpnya'), di: wt(3, 'dimatiin'), bu: wt(3, 'dibungkus'), ha: wt(3, 'handuk'), ma: wt(3, 'dimasukin'), ka: wt(3, 'kaleng'), bi: wt(3, 'biskuit') };
const MB = .36, TK = [.72, .24], TBK = [MB - .06, MJ.y + .001, .32];   // meja, kaleng, titik bungkus
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(3), camS(MB, .72, .02)], [T3.di, camS(MB - .05, 1.12, .06), ease], [T3.bu, camS(MB, 1.05, .06), ease], [T3.ka, camS(MB + .1, 1.0, .05), ease], [ls(4), camS(MB + .1, 1.05, .05), ease]]);
  const mati = t > T3.di + .18, kb = easeInOut(inv(T3.bu - .05, T3.ha + .1, t)), taruh = easeInOut(inv(T3.di + .45, T3.bu - .05, t)), an = easeInOut(inv(T3.ma - .05, T3.ka + .1, t)), tt = easeInOut(inv(T3.ka + .12, T3.bi + .05, t));
  const fB = EM(t, [[ls(3), 'kaget', { sweat: 1, look: [0, .3] }], [T3.di - .1, 'ngeden', { sweat: 1, look: [0, .6] }], [T3.bu, 'cemas', { look: [0, .7] }], [T3.ma, 'cemas', { look: [.6, .5] }], [T3.bi + .12, 'lega', { sweat: 1 }]], 5), kl = kilatK(t, [T3.pa]);
  const hpT = [MB - .02, .9, .32], pB = V3.lerp(hpT, V3.add(TBK, [0, .03, 0]), taruh), bz = V3.add(V3.lerp(TBK, [TK[0], MJ.y + .1, TK[1]], an), [0, Math.sin(an * Math.PI) * .42, 0]); let B, K;
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl, sofa: true }); meja3d(MB, { w: 1.3 });
    const lepas = M4.chain(M4.T(V3.lerp([MB + .18, 1.25, .2], [TK[0], MJ.y + .24, TK[1]], tt)), M4.RZ((1 - tt) * .5));
    K = kaleng3(M4.chain(M4.T(TK[0], MJ.y, TK[1]), M4.RY(-.1)), { tutup: true, tutupM: tt > 0 ? lepas : M4.chain(M4.T(TK[0] + .02, MJ.y, TK[1] + .26), M4.T(0, .003, 0), M4.S(.001)) });
    // handuk dan HP
    if (t > T3.di + .3 && an < .97) buntalan3(M4.chain(M4.T(bz), M4.RY(.15 + an * .6)), kb);
    let H = null; if (kb < .7) H = hp3d(taruh > 0 ? M4.chain(M4.T(V3.add(pB, [0, 0, 0])), M4.RY(.1), M4.RX(-Math.PI / 2 * taruh - .1 * (1 - taruh)), M4.S(1 - kb * .5)) : hpHadap(hpT, cam.eye), { key: 'budi', col: APP.caseB, h: .32, t, isi: c => isiObrol(c, t), pct: 79, jam: '16.21', mati });
    const pg = H && taruh < .95 ? pegangHP(H) : null, hL = pg ? V3.lerp(pg.L, V3.add(TBK, [-.2, .1, .02]), taruh) : V3.add(bz, [-.17, .08, .05]), hR0 = pg ? V3.lerp(pg.R, V3.add(TBK, [.2, .1, .02]), taruh) : V3.add(bz, [.17, .08, .05]);
    const gerak = kb > 0 && kb < 1 ? Math.sin(t * 16) * .05 : 0, hR = tt > 0 ? M4.pt(lepas, [.02, .06, .02]) : V3.add(hR0, [-gerak, gerak * .5, 0]), hLL = an > .9 ? V3.lerp(V3.add([TK[0], MJ.y + .2, TK[1]], [-.2, .02, .05]), [TK[0] - .2, MJ.y + .16, TK[1] + .03], tt) : V3.add(hL, [gerak, gerak * .5, 0]);
    B = orang({ x: MB, z: -.36, yaw: .02, t, face: fB, headPitch: .14, headYaw: an * .35, arms: { L: ke(hLL, [.8, -.7, .1], 2.2), R: ke(hR, [.8, -.7, .1], 2.2) } });
    if (H && t > T3.hp && t < T3.di + .5) jempol3(H, B.hand.R, 60, 40 - 10 * inv(T3.di, T3.di + .15, t)); });
  cuacaLayar(ctx, kl, .3);
  tag(ctx, '1. DIMATIIN', win(t, T3.di - .1, T3.bu - .1), '#ff9a6a', 540, 300, 108);
  tag(ctx, '2. DIBUNGKUS', win(t, T3.bu, T3.ma - .1), '#9fd3ff', 540, 300, 104, .04);
  tag(ctx, '3. MASUK KALENG', win(t, T3.ma, ls(4) + .2), '#ffd23a', 540, 300, 96);
});

// ===== 4 Setengah jam, Rani nggak disamber juga. Budi penasaran, kalengnya dibuka lagi. =====
const T4 = { ja: wt(4, 'jam'), ra: wt(4, 'rani'), di: wt(4, 'disamber'), bu: wt(4, 'budi'), pe: wt(4, 'penasaran'), ka: wt(4, 'kalengnya'), dk: wt(4, 'dibuka') };
SH(ls(4), T4.bu - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), [1.75, 1.7, 2.7, 1.62, .86, -.7, 40]], [T4.bu, [1.7, 1.62, 2.3, 1.55, .9, -.7, 40], ease]]), kl = kilatK(t, [T4.ra - .1]);
  const fR = EM(t, [[ls(4), 'lega'], [T4.ra, 'netral', { look: [.3, -.4] }]], 6);
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl, bolt: 6 }); raniSofa(t, fR, { cam: cam.eye, terang: .5 }); });
  cuacaLayar(ctx, kl * .8, .3);
  const kj = win(t, ls(4), T4.ra); if (kj > 0) scr(ctx, c => { c.translate(540, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, 1.15, inv(ls(4), T4.ra - .15, t) * .5, { jam0: 4 }); });
  tag(ctx, 'NGGAK DISAMBER', win(t, T4.ra, T4.bu + .2), '#7cf0a0', 540, 300, 100);
});
SH(T4.bu - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T4.bu - .06, camS(MB + .1, .95, .04)], [T4.ka, camS(MB + .14, 1.05, .04), ease], [ls(5), camS(MB + .1, 1.15, .06), ease]]);
  const bk = easeOut(inv(T4.dk - .05, T4.dk + .3, t)), fB = EM(t, [[T4.bu - .1, 'curiga', { look: [.8, -.1] }], [T4.ka, 'curiga', { look: [.2, .7] }], [T4.dk + .15, 'sadar', { look: [.1, .8] }]], 7);
  draw3d(ctx, cam, () => { ruangB(t); meja3d(MB, { w: 1.3 });
    const Kx = MB + .12, M = M4.chain(M4.T(Kx, MJ.y, .22), M4.RY(-.1)), Mt = M4.chain(M4.T(Kx + .3 * bk, MJ.y + .24 + .3 * bk, .22), M4.RZ(-.7 * bk));
    if (bk > .2) buntalan3(M4.chain(M4.T(Kx, MJ.y + .16 * easeOut(inv(.2, 1, bk)), .22), M4.RY(.5), M4.S(.92)), 1);
    kaleng3(M, { tutupM: Mt });
    orang({ x: MB, z: -.34, yaw: .05, t, face: fB, headPitch: t > T4.ka ? .2 : 0, headYaw: t < T4.ka ? .5 : .1, arms: { L: ke([Kx - .2, MJ.y + .16, .26], [.8, -.7, .1], 2.2), R: ke(M4.pt(Mt, [.1, .05, .1]), [.8, -.6, .1], 2.2) } }); });
  cuacaLayar(ctx, 0, .3);
  scr(ctx, c => { const k = win(t, T4.pe, T4.ka + .1); if (k > 0) { qmark(c, 760, 420, 170 * backOut(k), .15); } });
  tag(ctx, 'DIBUKA LAGI', win(t, T4.dk - .05, ls(5) + .2), '#ffd23a', 540, 300, 112);
});

// ===== 5 HP-nya tetap mati, tapi sekalian dicas, sambil dipegangin di dekat colokan. =====
const T5 = { hp: wt(5, 'hpnya'), ma: wt(5, 'mati'), ta: wt(5, 'tapi'), se: wt(5, 'sekalian'), di: wt(5, 'dicas'), sa: wt(5, 'sambil'), dp: wt(5, 'dipegangin'), de: wt(5, 'dekat'), co: wt(5, 'colokan') };
const CP = [RG3.colok[0], RG3.colok[1], ZR + .14], BC = [.02, -.62];     // casan menancap; posisi Budi di dekat colokan
// Budi memegang HP mati yang tersambung kabel. o: { t, face, isiM, hx, nyambung 0..1 }
function budiCas(t, face, o = {}) {
  const p = o.p || [BC[0] + .1, .82, BC[1] + .4], nb = o.nyambung == null ? 1 : o.nyambung, M = hpHadap(p, o.cam || [.3, 1.3, 3], { roll: .06 });
  const H = hp3d(M, { key: 'budi', col: APP.caseB, h: .34, t, mati: !o.nyala, isi: c => isiObrol(c, t) }), pg = pegangHP(H), bwh = H.pt(0, 318, 0);
  const uj = V3.lerp([.24, .5, BC[1] + .25], bwh, nb), K = kabel3(CP, uj, .3, .011, '#ffffff', { dz: .1 });
  G3.add({ mesh: G3.mesh.rbox(.035, .06, .02, .008), M: M4.mul(M, M4.T(M4.pt(M4.I(), [0, 0, 0]))), col: '#dfe4ee', alpha: .001 });
  const B = orang(Object.assign({ x: BC[0], z: BC[1], yaw: .12, t, face, headPitch: .1, arms: { L: ke(pg.L, [.8, -.7, .1]), R: ke(pg.R, [.8, -.7, .1]) } }, o.org || {}));
  return { B, H, K };
}
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const c5 = q => [lerp(.2, .3, q), lerp(1.35, 1.25, q), lerp(2.7, 1.55, q), lerp(.18, .3, q), lerp(1.0, .93, q), -.8, 40];
  const cam = kam(t, [[ls(5), c5(0)], [T5.di, c5(.45), ease], [T5.dp, c5(.55), ease], [ls(6), c5(1), ease]]), nb = easeOut(inv(T5.se, T5.di + .1, t));
  const fB = EM(t, [[ls(5), 'datar', { look: [0, .6] }], [T5.se, 'netral', { look: [.4, .5] }], [T5.sa + .1, 'lega']], 8), kl = kilatK(t, [T5.ta]);
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl, cas: true, karpetX: .9 }); budiCas(t, fB, { cam: cam.eye, nyambung: nb }); });
  cuacaLayar(ctx, kl * .7, .3);
  tag(ctx, 'HP: MATI', win(t, T5.ma - .3, T5.se - .1), '#9fd3ff', 540, 300, 120);
  tag(ctx, 'SEKALIAN DICAS', win(t, T5.se, T5.dp), '#ffd23a', 540, 300, 104, .04);
  const kr = win(t, T5.de - .1, ls(6) + .2), a = G3.project(CP); if (kr > 0) scr(ctx, c => { const r = 130 + Math.sin(t * 9) * 12; circle(c, a[0], a[1], r * backOut(clamp(kr))); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 16; c.strokeStyle = '#ff4a3a'; c.stroke(); });
  tag(ctx, 'DEKAT COLOKAN', win(t, T5.de - .1, ls(6) + .2), '#ff9a6a', 540, 300, 104);
});

// ===== 6 Jedar! Ibu langsung teriak: "Budi, jauh-jauh dari situ!" =====
const T6 = { je: ls(6), ib: wt(6, 'ibu'), la: wt(6, 'langsung'), te: wt(6, 'teriak'), bu: wt(6, 'budi'), ja: wt(6, 'jauhjauh'), si: wt(6, 'situ') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const c6 = (x, q) => [x + .1, lerp(1.45, 1.35, q), lerp(3.5, 2.7, q), x, lerp(1.0, .98, q), -.5, 40];
  const cam = goyang(kam(t, [[ls(6), c6(.12, .8)], [T6.ib - .1, c6(.15, .7), ease], [T6.te, c6(.36, -.45), ease], [T6.ja, c6(.33, -.6), ease], [ls(7), c6(.31, -.7), ease]]), t, [T6.je], .03), kl = kilatK(t, [T6.je - .02, T6.je + .55]);
  const lari = easeInOut(inv(T6.ib - .25, T6.te, t)), ix = lerp(2.3, .92, lari), mun = easeInOut(inv(T6.ja - .1, T6.si + .1, t)), bx = lerp(BC[0], -.3, mun);
  const fB = EM(t, [[ls(6), 'kaget', { look: [.4, .2] }], [T6.te, 'cemas', { look: [.8, 0] }], [T6.ja + .1, 'kaget', { look: [.6, .4] }]], 9);
  const fI = bicara(EM(t, [[ls(6), 'kaget', { look: [-.7, 0] }], [T6.bu - .1, 'ngeden', { mouth: 'o', look: [-.8, .1] }]], 10), t, T6.bu - .05, ls(7)); let B, I;
  draw3d(ctx, cam, () => { ruangB(t, { kilat: kl, bolt: 2, cas: true, karpetX: .9 });
    const lepas = t > T6.je + .12;
    if (!lepas) B = budiCas(t, fB, { cam: cam.eye, org: { hop: [T6.je], tt: t, hopArm: 0 } }).B;
    else {
      // HP jatuh menggantung di ujung kabel
      const q = easeIn(inv(T6.je + .12, T6.je + .45, t)), ay = Math.sin((t - T6.je) * 7) * .12 * Math.exp(-(t - T6.je) * .9), p = V3.lerp([BC[0] + .1, .82, BC[1] + .4], [CP[0] - .02 + ay, .36, CP[2] + .12], q), H = hp3d(M4.chain(M4.T(p), M4.RY(.2), M4.RZ(Math.PI + ay * 1.5)), { key: 'budi', col: APP.caseB, h: .34, t, mati: true });
      kabel3(CP, H.pt(0, 318, 0), .04, .011, '#ffffff', { dz: .06 });
      B = orang({ x: bx, z: BC[1] + .1 * mun, yaw: .25, t, face: fB, hop: [T6.je, T6.ja + .05], hopH: .2, headYaw: .35, hopArm: 0, arms: { L: lok(.13, 1.0, .36), R: lok(.13, .97, .36) }, walk: { dist: bx, w: win(t, T6.ja - .1, T6.si + .1) * .6, amp: .3 } });
    }
    const pj = easeOut(inv(T6.te, T6.bu, t));
    I = orang({ P: IBU3, x: ix, z: -.2, yaw: lerp(-1.1, -.62, inv(T6.te - .2, T6.bu, t)), t, face: fI, headYaw: -.15, walk: { dist: 2.3 - ix, w: 1 - inv(T6.te - .15, T6.te + .05, t), amp: .4 }, arms: { L: camp([.5, -.3], ke([.55, 1.12 + Math.sin(t * 12) * .02, -.25]), pj), R: camp([.5, -.3], lok(.42, 1.12, .2, [.8, -.5, 0]), pj) } });
    if (pj > .7) jari3(I.hand.L, [-1, -.15, -.5], .1); });
  cuacaLayar(ctx, kl * 1.15, .3);
  // percikan kecil di casan
  const a = G3.project(CP), ks = kilatK(t, [T6.je]); if (ks > 0) scr(ctx, c => { burst(c, a[0], a[1], 95 * ks + 10, 9, '#fff3a0', 5); });
  sfxS(ctx, 'JEDAR!', 470, 420, 190, win(t, T6.je, T6.ib + .1), '#fff', -.1);
  tag(ctx, 'JAUH-JAUH!', win(t, T6.ja - .05, ls(7) + .2), '#ff9a6a', 540, 300, 124);
});

// ===== 7 Budi bingung. HP-nya kan mati. Yang nyala malah punya Rani. =====
const T7 = { bi: wt(7, 'bingung'), hp: wt(7, 'hpnya'), ma: wt(7, 'mati'), ya: wt(7, 'yang'), ny: wt(7, 'nyala'), ra: wt(7, 'rani') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const c7 = (x, q) => [x + .1, lerp(1.42, 1.35, q), lerp(3.4, 2.5, q), x, .96, -.55, 40], cam = kam(t, [[ls(7), c7(-.05, .55)], [T7.ma, c7(.05, .8), ease], [T7.ya, c7(.12, .75), ease], [T7.ny + .35, c7(1.3, .55), ease], [ls(8), c7(1.42, .75), ease]]);
  const fB = EM(t, [[ls(7), 'curiga', { look: [.4, .4] }], [T7.hp, 'cemas', { sweat: 0, look: [.6, .6] }], [T7.ya, 'sadar', { look: [.9, 0] }]], 11), fR = EM(t, [[ls(7), 'lega'], [T7.ny, 'netral', { look: [.3, -.4] }]], 12); let B, H;
  draw3d(ctx, cam, () => { ruangB(t, { cas: true, karpetX: .9 });
    const ay = Math.sin(t * 2.2) * .02; H = hp3d(M4.chain(M4.T(CP[0] - .02 + ay, .36, CP[2] + .12), M4.RY(.2), M4.RZ(Math.PI + ay)), { key: 'budi', col: APP.caseB, h: .34, t, mati: true }); kabel3(CP, H.pt(0, 318, 0), .04, .011, '#ffffff', { dz: .06 });
    const gr = win(t, T7.bi - .1, T7.hp), tj = easeInOut(inv(T7.hp, T7.ma, t)) * (1 - inv(T7.ya, T7.ny, t));
    B = orang({ x: -.36, z: -.5, yaw: .3, t, face: fB, headYaw: .3, headTilt: .14 * gr, arms: { L: camp([.3, -.12], lok(.27, 1.34, .1, [1, -.3, .1]), gr), R: camp([.3, -.12], ke([.08, .82, -.5]), tj) } });
    if (tj > .6) jari3(B.hand.R, [1, -.5, -.5], .09);
    raniSofa(t, fR, { cam: cam.eye, terang: .55 }); });
  cuacaLayar(ctx, 0, .3);
  const h = kepalaScr(B.head); scr(ctx, c => { const k = win(t, T7.bi - .1, T7.hp + .1); if (k > 0) for (const [dx, s, r] of [[-150, 110, -.25], [0, 150, .05], [150, 110, .25]]) qmark(c, h[0] + dx, h[1] - h[2] - 90 - Math.abs(Math.sin(t * 4 + dx)) * 20, s * backOut(k), r); });
  tag(ctx, 'HP BUDI: MATI', win(t, T7.hp, T7.ya), '#9fd3ff', 540, 300, 104);
  tag(ctx, 'HP RANI: NYALA', win(t, T7.ny - .05, ls(8) + .2), '#ffd23a', 540, 300, 104, .04);
});

// ===== 8 Jadi begini. Petir nggak nyari HP, mau nyala atau mati sama aja. =====
const T8 = { be: wt(8, 'begini'), pe: wt(8, 'petir'), ng: wt(8, 'nggak'), hp: wt(8, 'hp'), ma: wt(8, 'mau'), ny: wt(8, 'nyala'), mt: wt(8, 'mati'), sa: wt(8, 'sama') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 900, z: .98 }], [T8.ma, { x: 540, y: 930, z: 1.02 }, ease], [ls(9), { x: 540, y: 930, z: 1.07 }, ease]], 1.5); applyCam(ctx, cam, 1);
  bgSinar(ctx, '#8f9cd0', '#4b578c', t);
  const cari = t < T8.ma ? Math.sin((t - ls(8)) * 2.6) : 0, kN = win(t, T8.ny - .05, T8.mt - .02, .1), kM = win(t, T8.mt - .02, T8.sa, .1), ks = clamp(inv(T8.sa - .05, T8.sa + .2, t));
  const fA = EM(t, [[ls(8), 'netral'], [T8.pe, 'curiga', { look: [0, .6] }], [T8.ma, 'datar', { look: [0, .4] }], [T8.sa, 'datar', { look: [0, 0] }]], 13); fA.look = [cari * .9 + (kN ? .8 : 0) - (kM ? .8 : 0), .5];
  awanPetir(ctx, 540 + cari * 40, 540, 1.05, null, t); mukaAwan(ctx, 540 + cari * 60, 570, 310, fA, t);
  const p1 = backOut(clamp(inv(T8.hp - .15, T8.hp + .2, t))), p2 = backOut(clamp(inv(T8.hp, T8.hp + .35, t)));
  if (p1 > 0) { drawHPL(ctx, 300, 980 + Math.sin(t * 2) * 6, .74 * p1 * (1 + .08 * kM), { col: APP.caseB, mati: true, rot: -.06, t }); }
  if (p2 > 0) { drawHPL(ctx, 780, 980 + Math.sin(t * 2 + 1) * 6, .74 * p2 * (1 + .08 * kN), { col: APP.caseR, isi: c => isiGim(c, t), rot: .06, t, terang: .3 + .5 * kN, glowR: 420 }); }
  if (t > T8.ng) silangS(ctx, 540, 960, 74, win(t, T8.hp + .15, T8.ma + .1));
  tag(ctx, 'NGGAK NYARI HP', win(t, T8.ng - .05, T8.ma - .05), '#ffd23a', 540, 250, 100);
  tag(ctx, 'NYALA', kN, '#7cf0a0', 780, 715, 88); tag(ctx, 'MATI', kM, '#9fd3ff', 300, 715, 88);
  tag(ctx, 'SAMA AJA', win(t, T8.sa - .05, ls(9) + .2), '#ffd23a', 540, 250, 130);
});

// ===== 9 Yang dilewatin petir itu kabel. Nyamber di dekat rumah, listriknya bisa masuk sampai ke colokan. =====
const T9 = { ka: wt(9, 'kabel'), ny: wt(9, 'nyamber'), de: wt(9, 'dekat'), li: wt(9, 'listriknya'), ma: wt(9, 'masuk'), sm: wt(9, 'sampai'), co: wt(9, 'colokan') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const kl = kilatK(t, [T9.ny + .1]), cam = shCam(CKS(t, [[ls(9), { x: 60, y: 800, z: .82 }], [T9.ka, { x: 40, y: 760, z: .86 }, ease], [T9.ny, { x: -150, y: 700, z: .9 }, ease], [T9.li, { x: -40, y: 720, z: .95 }, ease], [T9.sm, { x: 430, y: 900, z: 1.0 }, ease], [ls(10), { x: 640, y: 960, z: 1.2 }, ease]], 1.5), hitShake(t, [T9.ny + .1], 20));
  applyCam(ctx, cam, 1); rumahPotong(ctx, t, { kilat: kl, sorot: win(t, T9.ka - .2, T9.ny + .2) * (.6 + .4 * Math.sin(t * 9)) });
  awanPetir(ctx, -330, 90, 1.05, null, t); mukaAwan(ctx, -330, 115, 300, EM(t, [[ls(9), 'datar', { look: [.2, .6] }], [T9.ny, 'ngeden', { look: [0, .8] }], [T9.li, 'netral', { look: [.8, .5] }]], 14), t);
  if (t > T9.ny + .08) petir2(ctx, -330, 215, KB2[0][0], KB2[0][1] - 80, { k: 1 - inv(T9.ny + .5, T9.li + .1, t), w: 24, seed: 11, cabang: 3 });
  const [ox, oy] = KB2[KB2.length - 1]; drawOutlet(ctx, ox + 70, oy, .82);
  const q = inv(T9.ny + .25, T9.co + .05, t), e = garisNyala(ctx, KB2, q, t, { ujung: true });
  drawCharger(ctx, ox + 70, oy, .62, { t, cableEnd: [ox + 20, oy + 235], face: t > T9.co ? EXPR.kaget : EXPR.netral });
  if (q >= 1) burst(ctx, ox + 70, oy - 130, 70 + Math.sin(t * 30) * 8, 10, '#fff3a0', 6);
  tag(ctx, 'LEWAT KABEL', win(t, T9.ka - .1, T9.ny - .05), '#ffd23a', 540, 290, 118);
  sfxS(ctx, 'JEDAR!', 745, 640, 150, win(t, T9.ny + .08, T9.li), '#fff', .08);
  tag(ctx, 'SAMPAI KE COLOKAN', win(t, T9.sm - .05, ls(10) + .2), '#ff9a6a', 540, 290, 88);
});

// ===== 10 HP Budi mati, tapi nyambung ke colokan. HP Rani nyala, tapi nggak nyambung ke mana-mana. =====
const T10 = { bu: wt(10, 'budi'), ma: wt(10, 'mati'), ny: wt(10, 'nyambung'), co: wt(10, 'colokan'), ra: wt(10, 'rani'), nl: wt(10, 'nyala'), ng: wt(10, 'nggak'), mn: wt(10, 'manamana'), h2: wt(10, 'hp', 0, 1) };
SH(ls(10), T10.h2 - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const c5 = q => [lerp(.25, .34, q), lerp(1.35, 1.28, q), lerp(2.3, 1.6, q), lerp(.2, .26, q), lerp(1.0, .95, q), -.8, 40], cam = kam(t, [[ls(10), c5(.2)], [T10.ny, c5(.45), ease], [T10.h2, c5(.8), ease]]);
  const q = inv(T10.ny - .1, T10.co + .3, t), fB = EM(t, [[ls(10), 'netral', { look: [0, .5] }], [T10.ny + .2, 'kaget', { look: [.6, .3] }]], 15); let R;
  draw3d(ctx, cam, () => { ruangB(t, { cas: true, karpetX: .9 }); R = budiCas(t, fB, { cam: cam.eye }); });
  cuacaLayar(ctx, 0, .3);
  const P = R.K.map(p => G3.project(p)).map(a => [a[0], a[1]]); scr(ctx, c => garisNyala(c, P, q, t, {}));
  tag(ctx, 'MATI', win(t, T10.ma - .15, T10.ny - .1), '#9fd3ff', 540, 300, 130);
  tag(ctx, 'TAPI NYAMBUNG', win(t, T10.ny - .05, T10.h2), '#ff9a6a', 540, 300, 108, .04);
  silangS(ctx, 850, 520, 82, win(t, T10.co - .1, T10.h2 + .2));
});
SH(T10.h2 - .06, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T10.h2 - .06, [1.7, 1.55, 2.0, 1.45, .95, -.7, 40]], [T10.ng, [1.75, 1.6, 2.3, 1.5, .92, -.7, 40], ease], [ls(11), [1.8, 1.64, 2.5, 1.52, .9, -.7, 40], ease]]);
  const fR = EM(t, [[T10.h2 - .1, 'netral', { look: [.3, -.4] }], [T10.ng, 'lega']], 16); let R;
  draw3d(ctx, cam, () => { ruangB(t); R = raniSofa(t, fR, { cam: cam.eye, terang: .6 }); });
  cuacaLayar(ctx, 0, .3);
  tag(ctx, 'NYALA', win(t, T10.nl - .1, T10.ng - .1), '#ffd23a', 540, 300, 130);
  tag(ctx, 'NGGAK NYAMBUNG', win(t, T10.ng, ls(11) + .2), '#7cf0a0', 540, 300, 100, .04);
  centangS(ctx, 860, 500, 82, win(t, T10.mn - .15, ls(11) + .3));
});

// ===== 11 Kayak banjir: airnya masuk lewat got, bukan gara-gara kamu megang gelas. =====
const T11 = { ba: wt(11, 'banjir'), ai: wt(11, 'airnya'), ma: wt(11, 'masuk'), go: wt(11, 'got'), bu: wt(11, 'bukan'), me: wt(11, 'megang'), ge: wt(11, 'gelas') };
const GT = [-.42, .38];
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const c11 = (x, q, dy = 0) => [x + .1, lerp(1.6, 1.4, q) + dy, lerp(3.9, 2.7, q), x, lerp(.82, .9, q) + dy, -.2, 40], cam = kam(t, [[ls(11), c11(.08, .1)], [T11.ma, c11(.04, .3, -.02), ease], [T11.bu, c11(.12, .3), ease], [T11.me, c11(.3, .55, .06), ease], [ls(12), c11(.36, .7, .08), ease]]);
  const y = lerp(.0, .24, easeOut(inv(ls(11) + .1, T11.bu + .4, t))), fB = EM(t, [[ls(11), 'kaget', { look: [-.5, .6] }], [T11.ai, 'cemas', { look: [-.6, .6] }], [T11.bu + .1, 'curiga', { look: [.7, .1] }], [T11.me + .1, 'cemas', { sweat: 1, look: [.7, 0] }]], 17); let G, S;
  draw3d(ctx, cam, () => { ruangB(t, { karpet: false }); got3(GT[0], GT[1]);
    const g = [.7, 1.08 + Math.sin(t * 3) * .01, .26]; G = gelas3d(M4.chain(M4.T(g), M4.S(1.25), M4.RZ(Math.sin(t * 9) * .04)), { isi: .7 });
    orang({ x: .26, z: -.02, yaw: .05, t, face: fB, headYaw: t > T11.bu ? .4 : -.35, headPitch: t > T11.bu ? 0 : .12, arms: { R: ke(V3.add(g, [-.03, .1, .02]), [.8, -.8, .1]), L: t > T11.bu ? lok(.4, 1.08, .2, [.8, -.6, 0]) : ke([-.12, .85, .18]) } });
    banjir3(t, y, GT[0], GT[1]);
    semburGot(t, GT[0], y, GT[1], 1 - inv(T11.bu + .3, T11.me, t) * .55); });
  cuacaLayar(ctx, 0, .22);
  S = G3.project([GT[0], y + .1, GT[1]]); const gs = G3.project(G.bibir);
  tag(ctx, 'BANJIR!', win(t, T11.ba - .1, T11.ma), '#9fd3ff', 540, 300, 130);
  tag(ctx, 'LEWAT GOT', win(t, T11.ma, T11.bu), '#ffd23a', 540, 300, 118, .04);
  const kp = win(t, T11.ma, T11.bu + .1); if (kp > 0) scr(ctx, c => panahTebal(c, S[0], S[1] - 430 + Math.sin(t * 8) * 14, Math.PI / 2, 150 * kp, '#ff5a3c', 46));
  tag(ctx, 'BUKAN GELAS', win(t, T11.bu, ls(12) + .2), '#ff9a6a', 540, 300, 112);
  silangS(ctx, gs[0] + 10, gs[1] + 40, 92, win(t, T11.ge - .1, ls(12) + .3));
});

// ===== 12 Besoknya hujan lagi. HP-nya udah nggak dicas. Tapi begitu kilatnya nyala, -> loop ke hook =====
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
