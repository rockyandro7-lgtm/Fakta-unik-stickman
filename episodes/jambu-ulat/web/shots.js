// ---------- Mitos Rumahan: "Jambunya mulus, kok isinya ulat?" (VERSI 3D, ~58,6 dtk, tanpa CTA) ----------
// Bentuk cerita ke-56 "inspeksi makin ketat": digigit -> dicuci, disenter, dicek muter -> tetap 5 ulat; jambu Ibu dari pohon yang sama bersih karena dibungkus dari kecil.
// Jawaban: ulat = anak lalat buah, telurnya disuntik ke dalam waktu masih di pohon; loncat = cari tanah. Analogi: penumpang gelap di bak truk. Loop: satu jambu di pucuk kelewat dibungkus.
const JX = .12, JZ = -.36, PHN = [-1.0, -1.05];
const kebunJ = (t, o = {}) => { kebun3d(t, Object.assign({ matahari: [.8, .3] }, o)); if (o.pohon !== false) { pohon3d(PHN[0], PHN[1], { t }); gantung(t, o.bungkus); } };
const GTG = [[-1.32, 1.62, -.6], [-.92, 1.55, -.5], [-.5, 1.66, -.62], [-1.12, 1.9, -.5], [-.66, 1.98, -.48]];
function gantung(t, bungkus) { GTG.forEach((p, i) => { if (bungkus && bungkus.skip === i) return; jambu3(M4.chain(M4.T(p), M4.RZ(Math.sin(t * 1.3 + i) * .06)), .085, { plastik: bungkus ? 1 : 0, daun: true, t }); }); }
const mukaUlat = { eyes: 'normal', mouth: 'smile' }, mukaUlatK = { eyes: 'happy', mouth: 'grin' };

// ===== 0 HOOK: Budi ngegigit jambu yang mulus banget, isinya ulat. =====
const T0 = { ng: wt(0, 'ngegigit'), ja: wt(0, 'jambu'), mu: wt(0, 'mulus'), is: wt(0, 'isinya'), ul: wt(0, 'ulat') };
const M12 = { jd: wt(12, 'jadi') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, gg = T0.ng + .12, cx = JX;
  const cam = goyang(kam(lt, [[-3, camS(cx, .55, .02)], [-.5, camS(cx, .95, .06, .2), ease], [0, camS(cx, 1.12, .08, .22), ease], [gg, camS(cx, 1.2, .08, .22), ease], [T0.is - .1, camS(cx, 1.05, .05, .2), ease], [T0.ul - .1, [cx + .2, 1.14, 1.42, cx + .12, .98, .3, 40], ease], [ls(1), [cx + .2, 1.12, 1.24, cx + .12, .99, .3, 40], ease]]), lt, [gg, T0.ul], .02);
  const makan = lt > gg + .2 && lt < T0.is - .05, f = EM(lt, [[-3, 'lega'], [-.6, 'netral', { eyes: 'normal', mouth: 'o', look: [.1, .7] }], [gg + .18, 'bangga'], [T0.is + .02, 'kaget', { look: [.25, .9] }], [T0.ul + .5, 'meringis']], 1);
  const fc = lt < gg && lt > -.45 ? Object.assign({}, f, { talk: lt > gg - .1 ? 0 : 1, mouth: 'teeth', eyes: 'normal', browAng: -.2, look: [.25, .8] }) : makan ? Object.assign({}, f, { talk: .5 + .5 * Math.sin(lt * 17) }) : f;
  draw3d(ctx, cam, () => {
    kebunJ(te); const tr = easeInOut(inv(T0.is - .25, T0.is + .15, lt)), ang = easeInOut(inv(-1.0, -.3, lt)), dkt = inv(-.3, gg, lt);
    const jauh = [cx + .3, .86, .36], mulut = [cx + .15 - .06 * dkt, .925 + .05 * dkt, .44 - .05 * dkt], turun = [cx + .13, .98, .42], p = lt < T0.is - .25 ? V3.lerp(jauh, mulut, ang) : V3.lerp(mulut, turun, tr);
    if (lt > gg + .1 && lt < T0.is - .25) { p[0] += .11 * easeOut(inv(gg + .1, gg + .35, lt)); p[1] -= .07 * easeOut(inv(gg + .1, gg + .35, lt)); }
    const J = M4.chain(M4.T(p), M4.RY(lerp(-1.75, -.12, tr)), M4.RZ(.1)); jambu3(J, .115, { gigit: lt > gg ? 1 : 0, t: te });
    orang({ x: cx, z: JZ + .3, yaw: .1, t: te, tt: lt, face: fc, headPitch: .06 + .12 * tr, headYaw: .05, arms: { R: ke(V3.add(p, [.09, -.075, -.03]), [.9, -.7, 0], 2.2), L: camp([.35, -.2], lok(.32, .98, .28, [.9, -.6, 0]), tr) } });
    ulatKeluar3(M4.pt(J, [0, 0, .118]), inv(T0.ul - .32, T0.ul + .05, lt), { t: te, id: 1, f: mukaUlatK, L: .17, r: .023, muka: M4.RY(.1) });
  });
  if (cam) { const a = G3.project([cx + .06, 1.0, .5]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(gg, gg + .35, lt), 170, 11, '#fffbe0')); }
  sfxS(ctx, 'KRES!', 850, 1010, 124, win(lt, gg, gg + .55), '#fff', .1);
  const q = win(lt, T0.mu - .1, T0.is - .05); if (q > 0) { const a = G3.project([cx + .2, .95, .5]); scr(ctx, c => { glint(c, a[0] - 30, a[1] - 60, 70, lt, T0.mu, .5); }); }
  tag(ctx, 'MULUS BANGET', win(lt, T0.mu - .1, T0.is - .05), '#7cf0a0', 540, 290, 112); tag(ctx, 'ISINYA ULAT!', win(lt, T0.ul - .22, ls(1) + .2), '#ff6a5a', 540, 290, 126, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Kurang teliti, sih. Cari yang nggak ada lubangnya!" =====
const T1 = { ku: wt(1, 'kurang'), ca: wt(1, 'cari'), ng: wt(1, 'nggak'), lu: wt(1, 'lubangnya') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.4, -.02, .08)], [T1.ca, camS(.42, .08, .08), ease], [ls(2), camS(.42, .16, .08), ease]]), tj = easeOut(inv(T1.ca - .1, T1.ca + .15, t));
  const fR = bicara(EM(t, [[ls(1), 'sombong', { look: [-.7, .1] }], [T1.ca, 'ngeden', { eyes: 'normal', look: [-.8, .2] }]], 3), t, T1.ku - .05, ls(2)), fB = EM(t, [[ls(1), 'meringis'], [T1.ku + .4, 'cemas', { sweat: 1, look: [.7, 0] }], [T1.ng, 'netral', { look: [.7, .1] }]], 4);
  draw3d(ctx, cam, () => { kebunJ(t); const B = orang({ x: 0, z: -.1, yaw: .2, t, face: fB, headYaw: .15, arms: { R: lok(.12, .82, .34, [.9, -.7, 0]), L: [.35, -.2] } }), J = M4.chain(M4.T(V3.add(B.hand.R, [-.02, .1, .06])), M4.RY(-.15)); jambu3(J, .1, { gigit: 1, t }); ulatKeluar3(M4.pt(J, [0, 0, .1]), 1, { t, id: 1, f: mukaUlat, L: .15, r: .021 });
    const R = orang({ P: RANI3, x: .86, z: -.12, yaw: -.4, t, face: fR, headYaw: -.1, arms: { L: camp(lok(.0, .76, .26, [.9, -.5, 0]), lok(.28, .98 + Math.sin(t * 9) * .02, .42, [.9, -.6, 0]), tj), R: lok(.0, .72, .24, [.9, -.5, 0]) } }); if (tj > .7) jari3(R.hand.L, [-.8, .5, .1], .1); });
  tag(ctx, 'KURANG TELITI', win(t, T1.ku - .05, T1.ca - .05), '#ffd23a', 540, 290, 110); tag(ctx, 'NGGAK ADA LUBANG', win(t, T1.ng - .1, ls(2) + .2), '#7cf0a0', 540, 290, 92, .04);
});

// ===== 2 Jambu kedua dicuci, disenter, dicek muter. Mulus, nggak ada lubangnya. =====
const T2 = { cu: wt(2, 'dicuci'), se: wt(2, 'disenter'), ce: wt(2, 'dicek'), mt: wt(2, 'muter'), mu: wt(2, 'mulus'), ng: wt(2, 'nggak') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cx = .1, p = [cx - .02, .9, .32], cam = kam(t, [[ls(2), camS(cx, .7, .04)], [T2.se - .05, camS(cx, .85, .05), ease], [T2.ce, camS(cx, .95, .05), ease], [T2.mu, camS(cx, 1.12, .06), ease], [ls(3), camS(cx, 1.2, .06), ease]]);
  const a = t < T2.se - .08 ? 0 : t < T2.ce - .08 ? 1 : 2, f = EM(t, [[ls(2), 'netral', { look: [0, .7] }], [T2.se, 'curiga', { look: [0, .7] }], [T2.ce, 'ngeden', { look: [0, .7] }], [T2.mu, 'bangga']], 5); const rot = a === 2 ? easeInOut(inv(T2.ce, T2.mu, t)) * TAU * 1.5 : 0;
  draw3d(ctx, cam, () => {
    kebunJ(t); jambu3(M4.chain(M4.T(p), M4.RY(rot), M4.RZ(.08)), .13, { t }); let R;
    if (a === 0) { const u = [cx + .42, 1.14, .24]; airSelang3(V3.add(u, [-.1, .02, .02]), V3.add(p, [.05, .08, .06]), t); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(V3.add(u, [-.1, .02, .02]), V3.add(u, [.03, -.02, 0]), .028), col: '#2fa39b', line: .009 }); kabel3(V3.add(u, [.03, -.02, 0]), [cx + .75, .1, -.1], .12, .02, '#4fae5a', { line: .008 }); R = ke(u, [.9, -.6, 0], 2.3); }
    else if (a === 1) { const u = [cx + .4, 1.2, .42]; senter3(V3.add(u, [-.03, 0, 0]), V3.add(p, [.09, .04, .08]), 1); R = ke(V3.add(u, [.06, .015, 0]), [.9, -.6, 0], 2.3); }
    else { const u = [cx + .06 * Math.sin(t * 6), 1.0, .52], g = t < T2.mu - .05 ? kaca3(u, .165, [.75, -.8]) : null; R = g ? ke(g, [.9, -.6, 0], 2.3) : ke([cx + .33, 1.12, .2], [.9, -.6, 0], 2.3); }
    const B = orang({ x: cx, z: JZ + .16, yaw: 0, t, face: f, headPitch: .1, arms: { L: ke(V3.add(p, [-.1, -.08, -.02]), [.9, -.7, 0], 2.2), R } }); if (a === 2 && t > T2.mu - .05) jari3(B.hand.R, [0, 1, .1], .09, .022);
  });
  if (a === 1) malam(ctx, .35, { col: '#8f96d8', glow: [[...G3.project(p).slice(0, 2), 300, .5, '255,240,150']] });
  const q = G3.project(p); scr(ctx, c => { glint(c, q[0] - 50, q[1] - 60, 90, t, T2.mu, .6); glint(c, q[0] + 60, q[1] + 20, 60, t, T2.ng, .5); });
  tag(ctx, '1. DICUCI', win(t, T2.cu - .1, T2.se - .05), '#9fd3ff', 540, 290, 124); tag(ctx, '2. DISENTER', win(t, T2.se - .05, T2.ce - .05), '#ffd23a', 540, 290, 118); tag(ctx, '3. DICEK MUTER', win(t, T2.ce - .05, T2.mu - .05), '#ff9a6a', 540, 290, 108); tag(ctx, 'NGGAK ADA LUBANG', win(t, T2.mu, ls(3) + .2), '#7cf0a0', 540, 290, 92, .04); centangS(ctx, 850, 500, 90, win(t, T2.ng, ls(3) + .2));
});

// ===== 3 Dibelah. Ulatnya malah 5. =====  (meja di kebun, dari dekat)
const T3 = { be: wt(3, 'dibelah'), ul: wt(3, 'ulatnya'), li: wt(3, '5') };
const MB = { y: MJ.y, z: .26, r: .175 }, CB = [.0, 1.25, 2.2, 0, .93, .1, 40];
const LUB = [[-.24, .06, .4], [-.16, -.07, -.2], [.17, .08, -.35], [.26, -.02, .3], [.2, -.11, 0]];
const talenan3 = () => { G3.add({ mesh: G3.mesh.rbox(.86, .035, .44, .02), M: M4.T(0, MB.y + .018, MB.z), col: '#d79a5c', line: .009, rim: .2 }); };
function belahan(k, lub, o = {}) { const y = MB.y + .035 + MB.r * 1.02; for (const s of [-1, 1]) belahJambu3(M4.chain(M4.T(s * lerp(.02, .21, k), y - .02 * k, MB.z), M4.RY(s * lerp(1.5, .06, k)), M4.RX(-.12 * k)), MB.r, { lubang: lub, key: s }); return y; }
const lubP = i => { const [x, dy] = LUB[i]; return [x, MB.y + .2 + dy, MB.z + .02]; };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cut = T3.be + .2, bk = easeOut(inv(cut + .08, cut + .4, t)), cam = goyang(kam(t, [[ls(3), [.05, 1.3, 2.45, 0, .95, .1, 40]], [T3.ul, CB, ease], [ls(4), [0, 1.22, 2.0, 0, .92, .1, 40], ease]]), t, [cut, T3.li], .02), n0 = T3.ul - .02, f = EM(t, [[ls(3), 'netral', { look: [0, .8] }], [T3.ul, 'kaget', { look: [0, .9] }]], 6);
  draw3d(ctx, cam, () => {
    kebunJ(t); meja3d(0, { w: 1.4 }); talenan3(); const y = MB.y + .035 + MB.r;
    if (bk <= 0) jambu3(M4.T(0, y, MB.z), MB.r, { t }); else { belahan(bk, 1); LUB.forEach((q, i) => ulatKeluar3(lubP(i), inv(n0 + i * .17, n0 + i * .17 + .22, t), { t, id: i + 2, f: i % 2 ? mukaUlat : mukaUlatK, miring: q[2], L: .15, r: .02 })); }
    const kn = t < cut ? lerp(1.2, .72, easeIn(inv(ls(3), cut, t))) : lerp(.72, 1.35, easeOut(inv(cut + .1, cut + .45, t))), kM = M4.chain(M4.T(.1 + .3 * inv(cut + .1, cut + .5, t), kn, MB.z + .06), M4.RZ(-.12)); if (t < cut + .5) pisau3(kM);
    orang({ x: 0, z: JZ - .02, yaw: 0, t, face: f, headPitch: .16, arms: { R: t < cut + .4 ? ke(M4.pt(kM, [.12, .03, 0]), [.9, -.5, 0], 2.4) : lok(.33, 1.0, .22, [.9, -.6, 0]), L: camp(ke([-.2, MB.y + .2, .1], [.9, -.6, 0], 2.2), lok(.33, 1.0, .22, [.9, -.6, 0]), inv(T3.ul, T3.ul + .2, t)) } });
  });
  sfxS(ctx, 'TAK!', 260, 620, 130, win(t, cut, cut + .45), '#fff', -.1); const n = clamp(Math.floor((t - n0) / .17) + 1, 0, 5); if (t > n0) hitungan(ctx, n + (n < 5 ? '' : ' ULAT!'), win(t, n0, ls(4) + .2), n < 5 ? '#ffd23a' : '#ff6a5a', 1 - inv(n0 + (n - 1) * .17, n0 + (n - 1) * .17 + .15, t), { y: 235 });
});

// ===== 4 Terus yang satu ini loncat. Budi ikut loncat. =====
const T4 = { sa: wt(4, 'satu'), lo: wt(4, 'loncat'), bu: wt(4, 'budi'), l2: wt(4, 'loncat', 0, 1) };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const pj = [.08, MB.y + .06, .5], cam = goyang(kam(t, [[ls(4), [pj[0] + .02, .98, 1.72, pj[0], .8, .3, 40]], [T4.lo - .05, [pj[0], .96, 1.55, pj[0], .79, .3, 40], ease], [T4.lo + .28, [.05, 1.3, 2.6, .03, 1.0, 0, 40], ease], [ls(5), camS(.04, .35, .1), ease]]), t, [T4.l2 + .36], .02);
  const bd = easeInOut(inv(ls(4) + .05, T4.lo - .12, t)), up = inv(T4.lo, T4.lo + .75, t), f = EM(t, [[ls(4), 'kaget', { look: [0, .9] }], [T4.lo, 'takjub', { look: [0, -.2] }], [T4.bu + .1, 'meringis']], 7);
  draw3d(ctx, cam, () => {
    kebunJ(t); meja3d(0, { w: 1.4 }); talenan3(); belahan(1, 1); [0, 1, 2, 3].forEach(i => ulatKeluar3(lubP(i), 1, { t, id: i + 2, f: mukaUlat, miring: LUB[i][2], L: .15, r: .02 }));
    const p = up > 0 ? [pj[0] + .1 * up, pj[1] + 1.15 * Math.sin(up * Math.PI) + .0, pj[2] - .0] : pj, tk = up > 0 ? 0 : bd; ulat3(M4.chain(M4.T(p), M4.RZ(up > 0 ? up * 9 : 0), M4.T(-.07, 0, 0)), { L: .2, r: .026, a0: tk * -.5, bend: up > 0 ? .5 : lerp(.3, 5.2, tk), id: 9, f: t < T4.lo ? { eyes: 'normal', mouth: 'teeth', browAng: -.3 } : mukaUlatK, t, muka: M4.I() });
    orang({ x: 0, z: JZ - .06, yaw: 0, t, tt: t, hop: [T4.l2 - .04], hopH: .3, hopW: .5, face: f, headPitch: .08, arms: { R: lok(.33, 1.0, .22, [.9, -.6, 0]), L: lok(.33, 1.0, .22, [.9, -.6, 0]) } });
  });
  sfxS(ctx, 'TWING!', 300, 640, 132, win(t, T4.lo, T4.lo + .6), '#ffe45a', -.12); tag(ctx, 'YANG SATU INI...', win(t, T4.sa - .1, T4.lo - .02), '#ffd23a', 540, 290, 104); tag(ctx, 'LONCAT!', win(t, T4.lo + .02, T4.bu), '#ff9a6a', 540, 290, 140); tag(ctx, 'IKUT LONCAT!', win(t, T4.l2 - .1, ls(5) + .2), '#ff6a5a', 540, 290, 120, .04);
});

// ===== 5 Rani ketawa, sampai ulatnya loncat ke arah dia. =====
const T5 = { ke: wt(5, 'ketawa'), sa: wt(5, 'sampai'), lo: wt(5, 'loncat'), ar: wt(5, 'arah') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const fl = inv(T5.lo, T5.lo + .42, t), kn = t > T5.lo + .4, cam = goyang(kam(t, [[ls(5), camS(.3, -.02, .06)], [T5.lo - .1, camS(.36, .1, .06), ease], [T5.lo + .42, camS(.66, .55, .08), ease], [ls(6), camS(.7, .9, .08), ease]]), t, [T5.lo + .42], .025), k = Math.abs(Math.sin(t * 11)) * (t < T5.lo ? 1 : 0);
  const fR = EM(t, [[ls(5), 'bangga'], [T5.lo + .08, 'kaget', { look: [-.6, 0] }], [T5.lo + .66, 'meringis']], 8), fB = EM(t, [[ls(5), 'datar', { look: [.8, 0] }], [T5.lo, 'kaget', { look: [.8, -.1] }]], 9);
  draw3d(ctx, cam, () => {
    kebunJ(t); meja3d(-.05, { w: 1.2 }); belahJambu3(M4.chain(M4.T(-.2, MB.y + .17, .26), M4.RX(-.12)), .15, { lubang: 1, key: 1 }); belahJambu3(M4.chain(M4.T(.12, MB.y + .17, .26), M4.RX(-.12)), .15, { lubang: 1, key: 2 });
    orang({ x: -.22, z: JZ, yaw: .15, t, face: fB, headYaw: .35, arms: { L: [.35, -.2], R: [.3, -.12] } });
    const R = orang({ P: RANI3, x: .78, z: -.18, yaw: -.25, t, y: .035 * k, face: fR, headPitch: t < T5.lo ? -.14 : 0, lean: .16 * easeOut(inv(T5.lo + .35, T5.lo + .55, t)), arms: { L: camp(lok(.1, .72, .26, [.9, -.4, 0]), lok(.42, 1.12, .2, [.9, -.6, 0]), inv(T5.lo + .3, T5.lo + .5, t)), R: camp(lok(.26, .9 + .03 * k, .36, [.9, -.6, 0]), lok(.42, 1.12, .2, [.9, -.6, 0]), inv(T5.lo + .3, T5.lo + .5, t)) } });
    const a = [.12, MB.y + .06, .5], b = M4.pt(R.HM, [0, -.03, .3]); if (!kn) { const bd = inv(T5.sa, T5.lo - .1, t), p = V3.lerp(a, b, fl); p[1] += Math.sin(fl * Math.PI) * .5; ulat3(M4.chain(M4.T(p), M4.RZ(-fl * 8), M4.T(-.06, 0, 0)), { L: .18, r: .026, a0: fl > 0 ? 0 : -.5 * bd, bend: fl > 0 ? .6 : lerp(.3, 5.2, bd), id: 9, f: mukaUlatK, t }); } else ulat3(M4.chain(M4.T(b), M4.RZ(Math.sin(t * 9) * .15), M4.T(-.085, 0, 0)), { L: .17, r: .028, a0: .35, bend: -.9, id: 9, f: mukaUlatK, t });
  });
  if (t < T5.lo) sfxS(ctx, 'HAHAHA', 760, 500, 104, win(t, T5.ke - .1, T5.sa), '#fff', .08); tag(ctx, 'RANI KETAWA', win(t, ls(5), T5.sa), '#ffd23a', 540, 290, 116); sfxS(ctx, 'TWING!', 300, 600, 120, win(t, T5.lo, T5.lo + .45), '#ffe45a', -.12); tag(ctx, 'KE ARAH DIA!', win(t, T5.ar - .1, ls(6) + .2), '#ff6a5a', 540, 290, 124, .04);
});

// ===== 6 Ibu malah metik jambu dari pohon yang sama. Dibelah, bersih. =====
const T6 = { me: wt(6, 'metik'), po: wt(6, 'pohon'), sa: wt(6, 'sama'), be: wt(6, 'dibelah'), br: wt(6, 'bersih') };
SH(ls(6), T6.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const g0 = [-.3, 1.62, -.2], pt = easeInOut(inv(T6.me + .25, T6.po + .2, t)), g = V3.lerp(g0, [.0, .9, .22], pt), cam = kam(t, [[ls(6), [.1, 1.45, 3.5, -.1, 1.22, -.4, 40]], [T6.po, [.1, 1.42, 3.1, -.08, 1.2, -.4, 40], ease], [T6.be, [.08, 1.4, 2.9, -.05, 1.18, -.4, 40], ease]]), f = EM(t, [[ls(6), 'netral', { look: [-.3, -.8] }], [T6.po + .1, 'lega']], 10);
  draw3d(ctx, cam, () => { kebunJ(t); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([-.52, 1.7, -.84], [-.26, 1.82 + .05 * (pt > 0 ? Math.exp(-pt * 3) * Math.sin(t * 20) : 0), -.2], .025), col: KBN.batang, line: .008 }); jambu3(M4.T(g), .12, { plastik: 1, t });
    orang({ P: IBU3, x: .2, z: -.1, yaw: -.15, t, face: f, headPitch: -.16 * (1 - pt), arms: { L: ke(V3.add(g, [-.02, -.15, .02]), [.9, .1, .3], 2.6), R: camp([.35, -.2], ke(V3.add(g, [.14, -.1, .02]), [.9, -.6, 0], 2.2), pt) } }); });
  tag(ctx, 'IBU METIK JUGA', win(t, T6.me - .15, T6.po - .05), '#ffd23a', 540, 290, 106); tag(ctx, 'POHON YANG SAMA', win(t, T6.po, T6.be), '#9fd3ff', 540, 290, 94, .04);
});
SH(T6.be - .06, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cut = T6.be + .16, bk = easeOut(inv(cut + .06, cut + .36, t)), cam = goyang(kam(t, [[T6.be - .06, [.05, 1.35, 2.7, 0, 1.03, .1, 40]], [T6.br, [0, 1.32, 2.5, 0, 1.02, .1, 40], ease], [ls(7), [0, 1.3, 2.35, 0, 1.01, .1, 40], ease]]), t, [cut], .02), f = EM(t, [[T6.be - .1, 'netral', { look: [0, .8] }], [T6.br - .1, 'bangga']], 11);
  draw3d(ctx, cam, () => { kebunJ(t); meja3d(0, { w: 1.4 }); talenan3(); if (bk <= 0) jambu3(M4.T(0, MB.y + .035 + MB.r, MB.z), MB.r, { t }); else belahan(bk, 0); const kM = M4.chain(M4.T(.1 + .3 * inv(cut + .1, cut + .5, t), t < cut ? lerp(1.1, .72, easeIn(inv(T6.be - .06, cut, t))) : lerp(.72, 1.3, easeOut(inv(cut + .1, cut + .45, t))), MB.z + .06), M4.RZ(-.12)); if (t < cut + .5) pisau3(kM); orang({ P: IBU3, x: 0, z: JZ - .02, yaw: 0, t, face: f, headPitch: .1, arms: { R: t < cut + .4 ? ke(M4.pt(kM, [.12, .03, 0]), [.9, -.5, 0], 2.4) : ke([.42, MB.y + .06, .1], [.9, -.6, 0], 2.2), L: ke([-.42, MB.y + .06, .1], [.9, -.6, 0], 2.2) } }); });
  sfxS(ctx, 'TAK!', 260, 620, 120, win(t, cut, cut + .4), '#fff', -.1); for (const [x, y, d] of [[-.24, .9, 0], [.2, .86, .14], [.28, .72, .26]]) { const a = G3.project([x, y, .3]); scr(ctx, c => glint(c, a[0], a[1], 80, t, T6.br + d, .6)); } tag(ctx, 'BERSIH!', win(t, T6.br - .08, ls(7) + .2), '#7cf0a0', 540, 290, 150, .04);
});

// ===== 7 Bedanya cuma satu: jambu Ibu udah dibungkus plastik dari kecil. =====
const T7 = { be: wt(7, 'bedanya'), ja: wt(7, 'jambu'), ud: wt(7, 'udah'), du: wt(7, 'dibungkus'), pl: wt(7, 'plastik'), ke: wt(7, 'kecil') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const g = easeInOut(inv(T7.du + .3, T7.ke + .25, t)), r = lerp(.06, .135, g), kp = inv(T7.du - .1, T7.du + .2, t), Y = 1.62, cam = kam(t, [[ls(7), [.02, 1.36, 1.95, 0, 1.38, -.2, 40]], [T7.ja, [.02, 1.35, 1.85, 0, 1.36, -.2, 40], ease], [ls(8), [0, 1.34, 1.78, 0, 1.34, -.2, 40], ease]]);
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: null }); const SP = G3.mesh.sphere(); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([-1, Y + .1, -.25], [1, Y + .14, -.25], .04), col: KBN.batang, line: .01 }); for (let i = 0; i < 9; i++) G3.add({ mesh: SP, M: M4.chain(M4.T(-.85 + i * .21, Y + .15 + (i % 2) * .08, -.28 + (i % 3) * .05), M4.RZ(i * 1.3), M4.S(.16, .06, .03)), col: KBN.daun[i % 4], line: .008 });
    for (const s of [-1, 1]) { const y = Y - .02 - r * 1.45; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([s * .2, Y + .12, -.24], [s * .2, y + r * 1.3, -.22], .009), col: '#7a5a34', line: .005 }); jambu3(M4.chain(M4.T(s * .2, y, -.2), M4.RZ(Math.sin(t * 2 + s) * .05)), r, { t, col: mixC('#7fae3a', '#b5d94c', g), plastik: s > 0 ? kp : 0, f: s > 0 && t > T7.ke ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'normal', mouth: s > 0 ? 'smile' : 'flat', look: [s > 0 ? 0 : .6, 0] }, id: s }); } });
  const L = G3.project([-.2, 1.08, -.2]), R = G3.project([.2, 1.08, -.2]); for (const [p, s, c] of [[L, 'BUDI', '#7cf0a0'], [R, 'IBU', '#ff9ac0']]) tag(ctx, s, win(t, T7.ja - .1, ls(8) + .2), c, p[0], 1190, 80, 0);
  tag(ctx, 'BEDANYA CUMA 1', win(t, T7.be, T7.ja - .05), '#ffd23a', 540, 290, 106); tag(ctx, 'DIBUNGKUS DARI KECIL', win(t, T7.du - .1, ls(8) + .2), '#9fe0ff', 540, 290, 80, .04);
});

// ===== 8 Jadi begini. Ulatnya nggak masuk dari luar. Itu anak lalat buah. =====
const T8 = { ul: wt(8, 'ulatnya'), ng: wt(8, 'nggak'), lu: wt(8, 'luar'), it: wt(8, 'itu'), an: wt(8, 'anak'), la: wt(8, 'lalat') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const jl = easeInOut(inv(ls(8) + .2, T8.lu, t)), mas = easeOut(inv(T8.an - .25, T8.la + .15, t)), ux = lerp(-.42, -.2, jl), cam = kam(t, [[ls(8), [0, .9, 2.6, .0, .5, 0, 40]], [T8.it - .1, [0, .88, 2.4, .0, .51, 0, 40], ease], [T8.la, [-.02, .9, 2.35, -.01, .58, 0, 40], ease], [ls(9), [-.02, .9, 2.25, -.01, .58, 0, 40], ease]]);
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: null }); G3.add({ mesh: G3.mesh.lathe('jb:tunggul', [[.62, 0], [.56, .3], [0, .31]]), M: M4.T(0, 0, -.05), col: '#b97b42', line: .012 }); G3.add({ mesh: G3.mesh.lathe('jb:tunggul2', [[.5, 0], [.5, .01], [0, .012]]), M: M4.T(0, .305, -.05), col: '#e8b878', line: .006 });
    jambu3(M4.T(.17, .53, -.05), .2, { t, f: t < T8.it ? { eyes: 'normal', mouth: 'flat', look: [-.8, .2] } : { eyes: 'wide', mouth: 'o', look: [-.6, -.7] }, id: 5 }); const wv = Math.sin(t * 9) * .5 * (jl < 1 && jl > 0 ? 1 : .2); ulat3(M4.chain(M4.T(ux - .1, .35, .12), M4.RZ(0)), { L: .24, r: .034, a0: .7 + wv * .3, bend: -1.2 - wv * .5, id: 9, f: mas > .3 ? { eyes: 'happy', mouth: 'grin' } : mukaUlat, t });
    if (mas > 0) lalatBuah3(M4.chain(M4.T(lerp(1.0, -.1, mas), .93 + .1 * (1 - mas) + Math.sin(t * 6) * .02, .1), M4.RY(Math.PI - .5), M4.RZ(-.1)), 1.05, { t, terbang: 1 }); });
  silangS(ctx, G3.project([-.2, .45, .1])[0], G3.project([-.2, .74, .1])[1], 110, win(t, T8.lu - .05, T8.it)); if (t < T8.lu) { const a = G3.project([ux + .1, .62, .1]); scr(ctx, c => panahTebal(c, a[0] - 60, a[1] - 40, 0, 170 * win(t, T8.ul, T8.lu + .1), '#ff5a3c')); }
  tag(ctx, 'BUKAN DARI LUAR', win(t, T8.ng - .05, T8.it), '#ff7a5a', 540, 290, 98); tag(ctx, 'ANAK LALAT BUAH', win(t, T8.an - .1, ls(9) + .2), '#ffd23a', 540, 290, 98, .04);
});

// ===== 9 Waktu jambunya masih di pohon, induknya nusuk kulitnya, terus naruh telur di dalam. Bekasnya cuma setitik. =====
const T9 = { wa: wt(9, 'waktu'), po: wt(9, 'pohon'), ind: wt(9, 'induknya'), nu: wt(9, 'nusuk'), na: wt(9, 'naruh'), te: wt(9, 'telur'), be: wt(9, 'bekasnya'), se: wt(9, 'setitik') };
const cabang = (t, y) => { const SP = G3.mesh.sphere(); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([-1.2, y, -.4], [1.2, y + .06, -.4], .05), col: KBN.batang, line: .011 }); for (let i = 0; i < 10; i++) G3.add({ mesh: SP, M: M4.chain(M4.T(-1.0 + i * .23, y + .06 + (i % 2) * .1, -.45 + (i % 3) * .06), M4.RZ(i * 1.3), M4.S(.19, .07, .035)), col: KBN.daun[i % 4], line: .009 }); };
SH(ls(9), T9.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const R = .34, C0 = [-.1, .98, -.1], tibaT = easeOut(inv(T9.po - .2, T9.ind + .1, t)), ts = easeInOut(inv(T9.nu - .05, T9.nu + .3, t)), bl = easeOut(inv(T9.ind - .15, T9.nu, t)), cam = goyang(kam(t, [[ls(9), [0, 1.2, 2.8, 0, 1.2, 0, 40]], [T9.ind, [.02, 1.2, 2.45, .02, 1.18, 0, 40], ease], [T9.na, [.06, 1.22, 1.85, .07, 1.2, 0, 40], ease], [T9.be, [.05, 1.2, 1.7, .06, 1.18, 0, 40], ease]]), t, [T9.nu + .2], .015);
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: null }); cabang(t, 1.68); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([C0[0], 1.7, -.38], [C0[0], C0[1] + R * 1.05, C0[2]], .02), col: '#7a5a34', line: .007 });
    if (bl <= 0) jambu3(M4.T(C0), R, { t, daun: false }); else belahJambu3(M4.T(C0), R, { key: 'C' });
    const an = .8, kl = [C0[0] + Math.cos(an) * R * .98, C0[1] + Math.sin(an) * R * 1.08, C0[2] + .0], tk = [Math.cos(an), Math.sin(an), 0], fy = V3.add(kl, V3.mul(tk, .07)), p = V3.lerp([1.0, 1.75, .3], V3.add(fy, [.1, .06, .06]), tibaT); lalatBuah3(M4.chain(M4.T(p), M4.RZ(-.5 * tibaT), M4.RY(-.25)), .78, { t, terbang: tibaT < 1 ? 1 : 0 });
    if (ts > 0) { const a = V3.add(p, [-.14, .05, .0]), b = V3.lerp(a, V3.add(kl, V3.mul(tk, -.12)), ts); b[2] = .03; a[2] = .03; G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, .0075), col: '#5a3418', line: .004 });
      for (let i = 0; i < 5; i++) { const k = backOut(inv(T9.na + .1 + i * .15, T9.na + .3 + i * .15, t)); if (k <= 0) continue; const q = [kl[0] - .1 - (i % 3) * .062, kl[1] - .15 - Math.floor(i / 3) * .055 - (i % 3) * .035, .0]; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(q), M4.RZ(.5 + i), M4.S(.036 * k, .018 * k, .018 * k)), col: '#ffffff', line: .007, recv: false, rim: .4 }); } } });
  tag(ctx, 'MASIH DI POHON', win(t, T9.wa, T9.ind - .1), '#7cf0a0', 540, 290, 106); sfxS(ctx, 'JLEB!', 800, 560, 122, win(t, T9.nu + .15, T9.nu + .7), '#fff', .1); tag(ctx, 'NUSUK KULITNYA', win(t, T9.nu - .1, T9.na - .02), '#ffd23a', 540, 290, 104); tag(ctx, 'NARUH TELUR', win(t, T9.na, T9.be), '#ff9a6a', 540, 290, 124, .04);
});
SH(T9.be - .06, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const R = .42, C0 = [0, 1.0, -.1], cam = kam(t, [[T9.be - .06, [.05, 1.12, 2.4, 0, 1.05, 0, 40]], [T9.se, [.1, 1.12, 1.75, .06, 1.08, 0, 40], ease], [ls(10), [.1, 1.12, 1.6, .07, 1.09, 0, 40], ease]]);
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: null }); cabang(t, 1.68); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([0, 1.7, -.38], [0, C0[1] + R * 1.05, C0[2]], .02), col: '#7a5a34', line: .007 }); jambu3(M4.T(C0), R, { t, titik: 1, daun: false }); });
  const a = G3.project([C0[0] + R * .3, C0[1] + R * .34, C0[2] + R * .95]), k = win(t, T9.be + .15, ls(10) + .2); if (k > 0) scr(ctx, c => { circle(c, a[0], a[1], 110 * backOut(clamp(k)) + Math.sin(t * 9) * 6); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ff3b3b'; c.stroke(); });
  tag(ctx, 'CUMA SETITIK', win(t, T9.se - .15, ls(10) + .2), '#ffd23a', 540, 290, 124, .04);
});

// ===== 10 Begitu gede, dia harus pindah ke tanah buat jadi lalat. Makanya badannya ditekuk, terus loncat. =====
const TA = { ge: wt(10, 'gede'), pi: wt(10, 'pindah'), ta: wt(10, 'tanah'), la: wt(10, 'lalat'), ma: wt(10, 'makanya'), di: wt(10, 'ditekuk'), lo: wt(10, 'loncat') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const gd = easeInOut(inv(ls(10), TA.ge + .15, t)), tk = easeInOut(inv(TA.di - .15, TA.di + .5, t)), up = inv(TA.lo, TA.lo + .62, t), pY = .74, cam = goyang(kam(t, [[ls(10), [.05, .85, 1.9, 0, .4, 0, 40]], [TA.pi, [.12, .85, 2.7, .1, .38, 0, 40], ease], [TA.ma - .1, [.12, .85, 2.6, .1, .37, 0, 40], ease], [TA.di + .1, [.02, .8, 1.85, .02, .36, 0, 40], ease], [TA.lo, [.02, .8, 1.75, .02, .36, 0, 40]], [TA.lo + .5, [.12, .85, 2.6, .12, .4, 0, 40], ease], [ls(11), [.12, .85, 2.5, .12, .39, 0, 40], ease]]), t, [TA.lo], .015);
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: null }); G3.add({ mesh: G3.mesh.lathe('jb:tanah', [[.62, 0], [.5, .05], [.2, .085], [0, .09]]), M: M4.T(.42, 0, .12), col: '#9a6a3c', line: .01 });
    G3.add({ mesh: G3.mesh.lathe('jb:tunggulT', [[.44, 0], [.38, .26], [0, .27]]), M: M4.T(-.12, 0, -.05), col: '#b97b42', line: .012 }); belahJambu3(M4.chain(M4.T(-.22, .47, -.12), M4.RY(.2), M4.RX(-.1)), .2, { lubang: 1, key: 'D' });
    const p0 = [.04, .315, .18], q = up > 0 ? [lerp(p0[0], .47, up), lerp(p0[1], .12, up) + Math.sin(up * Math.PI) * .62, .2] : p0, r = lerp(.018, .042, gd), L = lerp(.12, .32, gd), wv = Math.sin(t * 7) * .3 * (1 - tk); ulat3(M4.chain(M4.T(q), M4.RZ(up > 0 && up < 1 ? -up * 10 : 0), M4.T(-L * .4, 0, 0)), { L, r, a0: up > 0 ? .3 : lerp(.5 + wv, -.55, tk), bend: up > 0 ? -.6 : lerp(-.9 - wv, 5.3, tk), id: 9, t, f: tk > .2 && up <= 0 ? { eyes: 'normal', mouth: 'teeth', browAng: -.35 } : up >= 1 ? mukaUlatK : { eyes: 'normal', mouth: 'smile', look: [.6, .5] } }); });
  const a = G3.project([.46, .3, .15]), g = win(t, TA.ta - .12, TA.di); if (g > 0) scr(ctx, c => panahTebal(c, a[0], a[1] - 250 + Math.sin(t * 8) * 12, Math.PI / 2, 210 * clamp(g), '#ff5a3c', 40)); const kb = win(t, TA.la - .2, TA.di); gelembung(ctx, 790, 590, 150, kb, [a[0] - 40, a[1] - 270], c => lalat2(c, 790, 590, 1.0, t));
  tag(ctx, 'UDAH GEDE', win(t, TA.ge - .15, TA.pi - .05), '#7cf0a0', 540, 290, 128); tag(ctx, 'PINDAH KE TANAH', win(t, TA.pi, TA.ma), '#ffd23a', 540, 290, 98); tag(ctx, 'DITEKUK...', win(t, TA.di - .1, TA.lo - .02), '#ff9a6a', 540, 290, 130); tag(ctx, 'LONCAT!', win(t, TA.lo, ls(11) + .2), '#ff6a5a', 540, 290, 150, .04);
});

// ===== 11 Kayak penumpang gelap di bak truk: naiknya nggak ada yang lihat, begitu sampai, loncat turun. =====
const TB = { pe: wt(11, 'penumpang'), tr: wt(11, 'truk'), na: wt(11, 'naiknya'), li: wt(11, 'lihat'), be: wt(11, 'begitu'), sa: wt(11, 'sampai'), lo: wt(11, 'loncat') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const st = TB.sa + .1, d = t < st ? (t - ls(11)) * 1.5 : (st - ls(11)) * 1.5, jalan = t < st, up = inv(TB.lo - .02, TB.lo + .5, t), cam = kam(t, [[ls(11), [.2, 1.0, 3.6, .0, .55, 0, 40]], [TB.tr, [.1, 1.0, 3.4, 0, .52, 0, 40], ease], [TB.na, [-.2, .9, 1.95, -.2, .5, 0, 40], ease], [TB.be, [-.2, .9, 1.85, -.2, .5, 0, 40], ease], [TB.lo, [-.1, .8, 2.9, -.14, .32, 0, 40], ease], [ls(12), [-.14, .75, 2.6, -.2, .24, 0, 40], ease]]);
  draw3d(ctx, cam, () => { const px = -d % 2.2; jalanSiang3d(); for (let i = -2; i < 4; i++) { const x = i * 2.2 + px; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x, 0, -1.5], [x, 1.1, -1.5], .06), col: KBN.batang, line: .01 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x, 1.5, -1.5), M4.S(.5, .46, .4)), col: KBN.daun[(i + 2) % 4], line: .012 }); }
    const T = truk3(.02, 0, { s: .62, putar: -d / .12, gonc: jalan ? t : 0 }); karungBak3(T.F, -.05, .1); karungBak3(T.F, -.62, .12, '#c9a86a'); karungBak3(T.F, .16, -.16, '#cfb27a');
    const ng = win(t, TB.na, TB.sa) * .1, b = M4.pt(T.F, [-.36, .42 + .16 * easeOut(inv(TB.pe - .1, TB.pe + .25, t)) - ng, .1]), q = up > 0 ? [lerp(b[0], -.26, up), lerp(b[1], .08, up) + Math.sin(up * Math.PI) * .45, lerp(.1, .6, up)] : b; ulat3(M4.chain(M4.T(q), M4.RZ(up > 0 && up < 1 ? up * 7 : Math.sin(t * 3) * .08)), { L: .24, r: .043, a0: up >= 1 ? 2.6 : Math.PI / 2 + .1, bend: up >= 1 ? -1.4 : -.2, id: 9, t, f: up > 0 ? mukaUlatK : t > TB.na && t < TB.be ? { eyes: 'normal', mouth: 'smirk', look: [Math.sin(t * 5) * .9, 0] } : mukaUlat }); });
  tag(ctx, 'PENUMPANG GELAP', win(t, TB.pe - .1, TB.na - .05), '#ffd23a', 540, 290, 94); tag(ctx, 'NGGAK ADA YANG LIHAT', win(t, TB.na, TB.be), '#9fd3ff', 540, 290, 80); tag(ctx, 'SAMPAI!', win(t, TB.sa - .1, TB.lo - .03), '#7cf0a0', 540, 290, 140); tag(ctx, 'LONCAT TURUN', win(t, TB.lo - .02, ls(12) + .2), '#ff6a5a', 540, 290, 114, .04);
});

// ===== 12 Sekarang jambu Budi dibungkusin semua. Tapi di pohon paling atas ada satu yang kelewat. Jadi, -> loop =====
const TC = { du: wt(12, 'dibungkusin'), ta: wt(12, 'tapi'), at: wt(12, 'atas'), sa: wt(12, 'satu'), ke: wt(12, 'kelewat'), jd: wt(12, 'jadi') };
SH(ls(12), TC.jd - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const X = PHN[0], cam = kam(t, [[ls(12), [-.6, 1.4, 3.3, -.66, 1.2, -.5, 40]], [TC.ta, [-.62, 1.45, 3.1, -.68, 1.28, -.5, 40], ease], [TC.sa, [X + .2, 2.35, 2.1, X + .12, 2.42, -.5, 40], ease], [TC.jd, [X + .18, 2.4, 1.6, X + .12, 2.46, -.5, 40], ease]]), f = EM(t, [[ls(12), 'bangga'], [TC.ta + .1, 'netral', { look: [-.6, -.7] }], [TC.at + .1, 'licik', { look: [-.6, -.8] }]], 20);
  draw3d(ctx, cam, () => { kebunJ(t, { bungkus: {} }); jambu3(M4.chain(M4.T(X + .12, 2.42, -.28), M4.RZ(Math.sin(t * 2) * .06)), .13, { t }); const B = orang({ x: -.36, z: -.15, yaw: -.3, t, face: f, headPitch: -.2 * inv(TC.ta, TC.at, t), arms: { L: lok(.34, 1.0, .24, [.9, -.6, 0]), R: lok(.05, .7, .22, [.9, -.4, 0]) } }); });
  const a = G3.project([X + .06, 2.48, -.15]); scr(ctx, c => { glint(c, a[0], a[1], 110, t, TC.sa, .5); glint(c, a[0] + 70, a[1] + 60, 80, t, TC.ke, .5); }); tag(ctx, 'DIBUNGKUSIN SEMUA', win(t, TC.du - .15, TC.ta), '#7cf0a0', 540, 290, 90); tag(ctx, 'ADA 1 YANG KELEWAT', win(t, TC.sa - .15, TC.jd), '#ffd23a', 540, 290, 86, .04);
});
SH(TC.jd - .1, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
