// ---------- Mitos Rumahan: "Jari dikretekin terus, nanti rematik?" (VERSI 3D, ~62,3 dtk, tanpa CTA) ----------
// Bentuk cerita ke-55 "tangan kiri lawan tangan kanan" (uji 50 tahun): yang dikretekin cuma kiri; 50 tahun kemudian dua-duanya tidak rematik; ada orang yang benar-benar mencobanya.
// Jawaban: krek = rongga gas yang muncul mendadak di cairan pelicin sendi, bukan tulang patah. Analogi: tutup termos. Loop: habis bunyi harus nunggu 20 menit, terus dikretekin lagi.
const JX = .02, JZ = .05;
const BUDI_T = Object.assign({}, BUDI3, { key: 'budiT', tuftCol: '#f4f4f0' }), RANI_T = Object.assign({}, RANI3, { key: 'raniT', hair: '#e9e9ee' }), KAKEK = { key: 'kakek', cols: ['#f2f5fb'], hat: 'tuft', tuftCol: '#f4f4f0' };
const kamarJ = (t, k = {}) => ruang3d(t, Object.assign({ hujan: 0, malam: 0, karpetX: .2 }, k));
const teksSendi = (ctx, K, t, H, sz = 108) => { if (!K.sendi) return; const p = G3.project(K.sendi), h = H[K.n - 1]; scr(ctx, c => bintangPukul(c, p[0], p[1], inv(h, h + .17, t), 130, 9, '#fff')); };

// ===== 0 HOOK: Jari Budi bunyi krek 10 kali, Ibu langsung teriak. =====
const T0 = { kr: wt(0, 'krek'), ib: wt(0, 'ibu'), te: wt(0, 'teriak') };
const H0 = deret(-.02, 10, .215);
const M12 = { na: wt(12, 'nah') - ENDT, me: wt(12, 'menit') - ENDT, ke: wt(12, 'kemudian') - ENDT };
const tgH = (te, y = .755, dx = .19) => ({ pL: [JX - dx, y + Math.sin(te * 3) * .006, .42], pR: [JX + dx, y + Math.sin(te * 3 + 1) * .006, .42] });
function hookScene(ctx, lt) {
  const te = lt + 80, cam = goyang(kam(lt, [[-4, camS(JX, .6, .04)], [M12.ke, camS(JX, .8, .02), ease], [0, camS(JX, .98, .0), ease], [H0[9], camS(JX, 1.06, .0), ease], [T0.ib + .02, camS(JX + .02, 1.0, .0), ease], [T0.te - .02, camS(.4, -.1, .04), ease], [ls(1), camS(.42, .0, .04), ease]]), lt, H0.concat([T0.te]), .014);
  const n = nHit(lt, H0), fB = EM(lt, [[-9, 'datar', { look: [.0, .6] }], [M12.ke, 'licik', { look: [0, .7] }], [-.08, 'ngeden', { eyes: 'normal', look: [-.4, .9] }], [H0[5], 'ngeden', { eyes: 'normal', look: [.4, .9] }], [T0.ib - .15, 'lega'], [T0.te, 'kaget', { look: [.8, -.1] }]], 1), fI = bicara(EM(lt, [[0, 'ngeden', { look: [-.8, .1] }]], 2), lt, T0.te - .1, ls(1));
  const K = kretek3(lt, H0, Object.assign({ sisi: i => i < 5 ? 'L' : 'R', jari: i => [0, 1, 2, 3, 4][i % 5], s: 1.12, awal: .3 }, tgH(te))), ix = lerp(2.1, .88, easeOut(inv(T0.ib - .2, T0.te, lt)));
  draw3d(ctx, cam, () => { kamarJ(te); orang({ x: JX, z: JZ, yaw: 0, t: te, tt: lt, face: fB, headPitch: lt < T0.te - .1 ? .1 : -.05, headTilt: K.tk * .07 * (n > 5 ? -1 : 1), hop: [T0.te], hopH: .12, hopArm: 0, keep: true, arms: K.arms }); K.gambar();
    if (lt > T0.ib - .25) orang({ P: IBU3, x: ix, z: -.12, yaw: -.6, t: te, face: fI, headYaw: -.1, walk: { dist: 2.1 - ix, w: 1 - inv(T0.te - .15, T0.te, lt), amp: .4 }, arms: { L: camp([.4, -.3], lok(.2, 1.36 + Math.sin(te * 16) * .015, .3, [.9, .1, .2]), inv(T0.te - .15, T0.te + .1, lt)), R: camp([.4, -.3], lok(.3, .74, .12, [1, -.2, -.6]), inv(T0.te - .15, T0.te + .1, lt)) } }); });
  teksSendi(ctx, K, lt, H0); const kc = win(lt, -.1, T0.te - .25, .05); if (lt >= 0) hitungan(ctx, 'KREK ' + n + 'X', kc, '#ffd23a', n ? 1 - inv(H0[n - 1], H0[n - 1] + .14, lt) : 0, { y: 285 });
  tag(ctx, 'BUDI!!', win(lt, T0.te - .08, ls(1) + .2), '#ff7a5a', 560, 290, 150, .04); tag(ctx, '20 MENIT KEMUDIAN', win(lt, M12.na + .1, -.25), '#9fd3ff', 540, 290, 88);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Ibu: "Berhenti! Nanti tuanya rematik!" =====
const T1 = { be: wt(1, 'berhenti'), tu: wt(1, 'tuanya'), re: wt(1, 'rematik') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.42, -.16, .12)], [T1.tu, camS(.43, -.06, .12), ease], [ls(2), camS(.43, .0, .12), ease]]), fI = bicara(EM(t, [[ls(1), 'ngeden', { look: [-.8, .1] }], [T1.tu, 'cemas', { sweat: 0, look: [-.8, .1] }]], 3), t, T1.be - .05, ls(2)), fB = EM(t, [[ls(1), 'kaget', { look: [.8, 0] }], [T1.tu, 'cemas', { look: [.2, -.7] }]], 4), sg = win(t, T1.be - .1, T1.tu);
  draw3d(ctx, cam, () => { kamarJ(t); const pL = [JX - .16, .8, .36], pR = [JX + .16, .8, .36]; orang({ x: JX, z: JZ, yaw: .15, t, face: fB, headYaw: .1, arms: { L: ke(pL, [.9, -.8, .1], 2.3), R: ke(pR, [.9, -.8, .1], 2.3) } }); tangan3(MT(pL, .16), 1); tangan3(MT(pR, -.16), -1);
    const I = orang({ P: IBU3, x: .88, z: -.12, yaw: -.6, t, face: fI, headYaw: -.1, arms: { L: camp(lok(.3, .94 + Math.sin(t * 9) * .02, .42), lok(.26, 1.02, .5), sg), R: lok(.32, .78, .1, [1, -.2, -.6]) } }); tangan3(M4.chain(M4.T(I.hand.L), M4.RY(-.6), M4.S(.95)), 1, { kepal: .9 * (1 - sg) }); });
  const k = win(t, T1.tu - .1, ls(2) + .2); gelembung(ctx, 500, 560, 185, k, [330, 900], c => tanganRematik2(c, 500, 600, .92, t));
  tag(ctx, 'BERHENTI!', win(t, T1.be - .08, T1.tu - .1), '#ff7a5a', 540, 290, 136); tag(ctx, 'NANTI REMATIK!', win(t, T1.tu, ls(2) + .2), '#ffd23a', 540, 270, 104, .04);
});

// ===== 2 Budi penasaran. Mulai hari itu, yang dikretekin cuma tangan kiri. Tangan kanannya dibiarin. =====
const T2 = { pe: wt(2, 'penasaran'), mu: wt(2, 'mulai'), di: wt(2, 'dikretekin'), cu: wt(2, 'cuma'), ki: wt(2, 'kiri'), t2: wt(2, 'tangan', 0, 1), ka: wt(2, 'kanannya'), db: wt(2, 'dibiarin') };
const labelTangan = (ctx, k, a, b, sz = 74) => { if (k <= 0) return; const L = G3.project(a), R = G3.project(b); scr(ctx, c => { popText(c, 'KANAN', cxA(L[0], 190, 800), L[1], sz, k, '#8fc2ff', INK, -.04); popText(c, 'KIRI', cxA(R[0], 280, 900), R[1], sz, k, '#ff9a8a', INK, .04); }); };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const H = [T2.di + .02, T2.di + .3, T2.cu + .16, T2.ki - .02, T2.ki + .28], cam = goyang(kam(t, [[ls(2), camS(JX, .55, .05)], [T2.mu, camS(JX, .75, .02), ease], [T2.di, camS(JX, .95, -.01), ease], [T2.t2, camS(JX, .98, -.01), ease], [ls(3), camS(JX, .9, -.01), ease]]), t, H, .012);
  const fB = EM(t, [[ls(2), 'curiga', { look: [0, .8] }], [T2.mu, 'licik', { look: [0, .8] }], [T2.di, 'ngeden', { eyes: 'normal', look: [.5, .9] }], [T2.t2 - .1, 'netral', { look: [-.6, .9] }], [T2.db, 'lega']], 5), g = { L: t > T2.mu + .2 ? JRP.kanan : null, R: t > T2.mu + .2 ? JRP.kiri : null }, K = kretek3(t, H, Object.assign({ sisi: () => 'R', jari: i => i % 5, s: 1.12, gelang: g }, tgH(t)));
  draw3d(ctx, cam, () => { kamarJ(t); const wv = win(t, T2.ka, ls(3) + .2), P = K.P; if (wv > 0) { K.arms.L = ke(V3.add(P.L, [-.03 * wv, .1 * wv, 0]), [.9, -.8, .1], 2.3); } orang({ x: JX, z: JZ, yaw: 0, t, face: fB, headPitch: .1, headTilt: K.tk * -.07, arms: K.arms }); if (wv > 0) { tangan3(MT(V3.add(P.L, [-.03 * wv, .1 * wv, 0]), .16 + Math.sin(t * 9) * .16 * wv, 1.12), 1, { gelang: g.L }); tangan3(MT(P.R, -.16, 1.12), -1, { gelang: g.R }); } else K.gambar(); });
  teksSendi(ctx, K, t, H); labelTangan(ctx, win(t, T2.cu - .3, ls(3) + .2), [JX - .25, .64, .42], [JX + .25, .64, .42]);
  tag(ctx, 'PENASARAN', win(t, T2.pe - .1, T2.mu + .1), '#9fd3ff', 540, 290, 116); tag(ctx, 'CUMA TANGAN KIRI', win(t, T2.di, T2.t2 - .05), '#ff9a8a', 540, 270, 96, .04); tag(ctx, 'KANAN DIBIARIN', win(t, T2.t2, ls(3) + .2), '#8fc2ff', 540, 270, 102);
});

// ===== 3 Sehari 2 kali. Setahun, 10 tahun, sampai 50 tahun. =====
const T3 = { se: wt(3, 'sehari'), d2: wt(3, '2'), st: wt(3, 'setahun'), p: wt(3, '10'), sa: wt(3, 'sampai'), l: wt(3, '50') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const H = [T3.d2, T3.d2 + .35, T3.st + .1, T3.p + .05, T3.p + .6, T3.sa + .15, T3.l + .05].filter((h, i, a) => !i || h > a[i - 1] + .2), th = t < T3.p ? 1 : t < T3.sa ? 10 : Math.round(lerp(10, 50, easeInOut(inv(T3.sa, T3.l + .05, t)))), ab = t < T3.p ? 0 : t < T3.sa + .25 ? 1 : 2, bk = ab === 2 ? easeOut(inv(T3.sa + .25, T3.l + .3, t)) : 0;
  const cam = goyang(kam(t, [[ls(3), camS(JX, .8, .0)], [T3.st, camS(JX, .62, .02), ease], [ls(4), camS(JX, .72, .0), ease]]), t, H.concat([T3.p, T3.sa + .25]), .014), fB = EM(t, [[ls(3), 'ngeden', { eyes: 'normal', look: [.4, .9] }], [T3.st, 'bangga'], [T3.p, 'licik', { look: [.4, .8] }], [T3.l, 'datar', { look: [.3, .8] }]], 6);
  const K = kretek3(t, H, Object.assign({ sisi: () => 'R', jari: i => (i * 2) % 5, s: 1.12, gelang: { L: JRP.kanan, R: JRP.kiri } }, tgH(t, .755 - .05 * bk)));
  draw3d(ctx, cam, () => { kamarJ(t); const B = orang({ P: ab === 2 ? BUDI_T : BUDI3, x: JX, z: JZ - .06 * bk, yaw: 0, t, face: fB, pitch: .22 * bk, headPitch: .08 - .1 * bk, headTilt: K.tk * -.07, arms: K.arms }); if (ab === 1) tua3(B, { kumis: 1, col: '#2a2430' }); if (ab === 2) tua3(B, { kumis: 1, jenggot: 1 }); K.gambar(); });
  malam(ctx, t > T3.st - .1 && t < T3.l + .1 ? .8 * Math.pow(Math.abs(Math.sin((t - T3.st) * 6.5)), 1.5) : 0); teksSendi(ctx, K, t, H);
  const ub = [T3.p, T3.sa + .25].map(h => 1 - inv(h, h + .22, t)).filter((v, i) => t >= [T3.p, T3.sa + .25][i]); const kl = ub.length ? Math.max(...ub) : 0; if (kl > 0) scr(ctx, c => { c.fillStyle = `rgba(255,255,255,${.75 * kl})`; c.fillRect(0, 0, 1080, 1920); });
  tag(ctx, 'SEHARI 2 KALI', win(t, T3.se, T3.st - .1), '#ffd23a', 540, 290, 112); hitungan(ctx, 'TAHUN KE-' + th, win(t, T3.st - .05, ls(4) + .2), '#ffd23a', t > T3.sa ? .3 * (1 - inv(T3.l, T3.l + .3, t)) : 0, { y: 285 });
});

// ===== 4 Rambutnya udah putih, jalannya udah bungkuk. Rani yang jadi jurinya. =====
const T4 = { ra: wt(4, 'rambutnya'), pu: wt(4, 'putih'), ja: wt(4, 'jalannya'), bu: wt(4, 'bungkuk'), rn: wt(4, 'rani'), ju: wt(4, 'jurinya') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), camS(-.42, .85, .1)], [T4.pu + .3, camS(-.3, .75, .06), ease], [T4.bu, camS(-.05, .35, .02), ease], [T4.rn, camS(.38, -.1, .04), ease], [ls(5), camS(.4, .0, .04), ease]]), jl = inv(T4.ja - .2, T4.rn + .1, t), bx = lerp(-.46, .0, jl), w = win(t, T4.ja - .2, T4.rn + .1, .2), fB = EM(t, [[ls(4), 'lega'], [T4.ja, 'ngeden', { eyes: 'half', look: [.4, .3] }], [T4.rn + .1, 'lega', { eyes: 'normal', look: [.7, 0] }]], 7), fR = bicara(EM(t, [[ls(4), 'netral', { look: [-.7, 0] }], [T4.ju, 'bangga', { eyes: 'normal', look: [-.6, 0] }]], 8), t, 0, 0);
  draw3d(ctx, cam, () => { kamarJ(t, { karpetX: .3 }); const hd = [bx + .36, .56 + .02 * Math.sin(t * 7) * w, .3]; const B = orang({ P: BUDI_T, x: bx, z: .05, yaw: .3, t, face: fB, pitch: .42, headPitch: -.3, walk: { dist: bx + 1, w, amp: .2 }, arms: { R: ke(hd, [.8, -.6, -.2], 2.2), L: lok(.2, .55, -.12, [.8, .3, -.8]) } }); tua3(B, { kumis: 1, jenggot: 1 }); tongkat3(B.hand.R);
    const ang = easeOut(inv(T4.rn, T4.ju, t)), R = orang({ P: RANI_T, x: .95, z: -.1, yaw: -.4, t, face: fR, arms: { R: lok(.3, .8, .1, [1, -.2, -.6]), L: camp([.3, -.12], lok(.36, 1.28, .22, [.9, -.3, 0], 2.2), ang) } }); tua3(R, { kacamata: 1 }); if (ang > .2) papan3(M4.chain(M4.T(V3.add(R.hand.L, [-.02, .16, .05])), M4.RY(-.15), M4.S(ang)), 'JURI'); });
  tag(ctx, 'UDAH PUTIH', win(t, T4.pu - .15, T4.ja - .05), '#ffffff', 540, 270, 118); tag(ctx, 'UDAH BUNGKUK', win(t, T4.bu - .2, T4.rn), '#ffd23a', 540, 290, 110, .04);
});

// ===== 5 Tangan kanan, nggak rematik. Tangan kiri, eh, nggak rematik juga. =====
const T5 = { ka: wt(5, 'kanan'), n1: wt(5, 'nggak'), r1: wt(5, 'rematik'), ki: wt(5, 'kiri'), eh: wt(5, 'eh'), n2: wt(5, 'nggak', 0, 1), r2: wt(5, 'rematik', 0, 1), ju: wt(5, 'juga') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cx = .02, A = [cx, 1.5, 2.5, cx, .88, .1, 40], cam = kam(t, [[ls(5), A], [T5.eh - .15, [cx + .02, 1.5, 2.4, cx + .02, .88, .1, 40], ease], [T5.eh + .25, camS(.36, -.05, .04), ease], [ls(6), camS(.38, .04, .04), ease]]), g = easeInOut(inv(T5.r1 + .35, T5.ki, t));
  const fB = EM(t, [[ls(5), 'cemas', { sweat: 0, look: [.2, .7] }], [T5.eh + .1, 'takjub', { look: [.5, .2] }], [T5.r2 + .15, 'bangga']], 9), fR = EM(t, [[ls(5), 'curiga', { look: [-.6, .7] }], [T5.eh, 'kaget', { look: [-.7, .5] }]], 10), pk = [cx - .17, MJ.y + .035, .3], pr = [cx + .17, MJ.y + .035, .3];
  draw3d(ctx, cam, () => { kamarJ(t); meja3d(cx, { w: 1.1 }); const B = orang({ P: BUDI_T, x: cx, z: -.36, yaw: 0, t, face: fB, pitch: .12, headPitch: .05, arms: { L: ke(V3.add(pk, [0, .01, -.03]), [.9, .2, .1], 2.4), R: ke(V3.add(pr, [0, .01, -.03]), [.9, .2, .1], 2.4) } }); tua3(B, { kumis: 1, jenggot: 1 }); tangan3(M4.chain(M4.T(pk), M4.RX(Math.PI / 2 - .12), M4.RZ(-.1), M4.S(1.25)), -1, { gelang: JRP.kanan }); tangan3(M4.chain(M4.T(pr), M4.RX(Math.PI / 2 - .12), M4.RZ(.1), M4.S(1.25)), 1, { gelang: JRP.kiri });
    const lp = V3.lerp([pk[0], .84, .5], [pr[0], .84, .5], g), pg = lup3(V3.add(lp, [Math.sin(t * 2.2) * .02, 0, 0]), .15, [1, -.25], .72), R = orang({ P: RANI_T, x: .98, z: -.12, yaw: -.55, t, face: fR, pitch: .1, arms: { L: ke(pg, [.4, -1, .1], 2.6), R: [.3, -.12] } }); tua3(R, { kacamata: 1 }); });
  const a = G3.project([pk[0], .62, .22]), b = G3.project([pr[0], .62, .22]), dk = win(t, ls(5), T5.eh + .1); scr(ctx, c => { popText(c, 'KANAN', cxA(a[0] - 40, 190, 800), a[1] + 150, 84, dk, '#8fc2ff', INK, -.04); popText(c, 'KIRI', cxA(b[0] + 40, 280, 890), b[1] + 150, 84, win(t, T5.ki - .25, T5.eh + .1), '#ff9a8a', INK, .04); });
  centangS(ctx, clamp(a[0] - 150, 120, 900), a[1] - 60, 66, win(t, T5.r1, T5.eh + .1)); tag(ctx, 'NGGAK REMATIK', win(t, T5.n1, T5.ki - .3), '#7cf0a0', 540, 290, 106); tag(ctx, 'NGGAK REMATIK JUGA', win(t, T5.n2, ls(6) + .2), '#7cf0a0', 540, 290, 84, .04); centangS(ctx, 880, 470, 84, win(t, T5.r2, ls(6) + .2)); centangS(ctx, 200, 470, 84, win(t, T5.r2 + .12, ls(6) + .2));
});

// ===== 6 Kedengarannya ngarang. Tapi ada orang yang beneran nyoba ini, 50 tahun. =====
const T6 = { ng: wt(6, 'ngarang'), ta: wt(6, 'tapi'), or: wt(6, 'orang'), be: wt(6, 'beneran'), l: wt(6, '50') };
SH(ls(6), T6.ta - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), camS(JX, .75, .06)], [T6.ta, camS(JX, .95, .08), ease]]), fB = EM(t, [[ls(6), 'licik', { look: [0, 0] }]], 11);
  draw3d(ctx, cam, () => { kamarJ(t); const B = orang({ P: BUDI_T, x: JX, z: JZ, yaw: 0, t, face: fB, pitch: .14, headPitch: -.1, headTilt: .1 + .04 * Math.sin(t * 3), arms: { L: lok(.36, .86, .24, [.9, -.6, 0]), R: lok(.36, .86, .24, [.9, -.6, 0]) } }); tua3(B, { kumis: 1, jenggot: 1 }); for (const [k, m] of [['L', 1], ['R', -1]]) tangan3(MT(B.hand[k], m * .5), m); });
  tag(ctx, 'NGARANG?', win(t, T6.ng - .15, T6.ta + .1), '#ffd23a', 540, 280, 134);
});
SH(T6.ta - .06, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const H = deret(T6.or, 12, .26), cam = goyang(kam(t, [[T6.ta - .06, camS(JX, .5, .05)], [T6.be, camS(JX, .8, .02), ease], [ls(7), camS(JX, .95, .0), ease]]), t, H, .008), fK = EM(t, [[T6.ta - .1, 'netral'], [T6.be, 'bangga', { eyes: 'normal', look: [.4, .7] }]], 12), K = kretek3(t, H, Object.assign({ sisi: () => 'R', jari: i => i % 5, s: 1.12, gelang: { R: JRP.kiri }, tahan: 1 }, tgH(t)));
  draw3d(ctx, cam, () => { latar3d('#ffe7a8', '#e59a3c'); G3.add({ mesh: G3.mesh.lathe('jr:podium', [[0, 0], [.62, 0], [.6, .05], [0, .05]]), M: M4.T(JX, -.05, JZ), col: '#fff3d6', line: .011 }); const B = orang({ P: KAKEK, x: JX, z: JZ, yaw: 0, t, face: fK, headTilt: K.tk * -.06, arms: K.arms }); tua3(B, { kumis: 1, kacamata: 1 }); K.gambar(); });
  teksSendi(ctx, K, t, H); tag(ctx, 'BENERAN ADA', win(t, T6.be - .3, T6.l - .1), '#7cf0a0', 540, 270, 116); tag(ctx, '50 TAHUN', win(t, T6.l - .05, ls(7) + .2), '#ffffff', 540, 270, 150, .04); scr(ctx, c => medali(c, 885, 560, 1.15, win(t, T6.l, ls(7) + .3)));
});

// ===== 7 Terus bunyi kreknya dari mana? Bukan tulang yang patah. =====
const T7 = { bu: wt(7, 'bunyi'), kr: wt(7, 'kreknya'), ma: wt(7, 'mana'), bk: wt(7, 'bukan'), pa: wt(7, 'patah') };
SH(ls(7), T7.bk - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const H = [T7.kr + .02], cam = goyang(kam(t, [[ls(7), camS(JX, .8, .0)], [T7.bk, camS(JX, 1.0, .0), ease]]), t, H, .014), fB = EM(t, [[ls(7), 'curiga', { look: [.4, .8] }], [T7.ma, 'curiga', { look: [.5, -.4] }]], 13), K = kretek3(t, H, Object.assign({ sisi: () => 'R', jari: () => 1, s: 1.12, tahan: 1 }, tgH(t))); let h;
  draw3d(ctx, cam, () => { kamarJ(t); h = orang({ x: JX, z: JZ, yaw: 0, t, face: fB, headTilt: .12, arms: K.arms }).head; K.gambar(); }); teksSendi(ctx, K, t, H); sfxS(ctx, 'KREK!', 560, 285, 160, win(t, H[0], T7.ma - .25), '#fff', .06); const a = kepalaScr(h); scr(ctx, c => { const k = win(t, T7.ma - .1, T7.bk + .1); if (k > 0) qmark(c, a[0] + a[2] * 1.35, a[1] - a[2] * .75, 170 * backOut(k), .2); }); tag(ctx, 'DARI MANA?', win(t, T7.ma - .2, T7.bk), '#ffd23a', 540, 270, 118);
});
SH(T7.bk - .06, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const pt = easeOut(inv(T7.pa - .02, T7.pa + .1, t)), cam = shCam(CKS(t, [[T7.bk - .06, { x: 540, y: 900, z: .9 }], [ls(8), { x: 540, y: 900, z: 1.04 }, ease]], 1.5), hitShake(t, [T7.pa], 18)); applyCam(ctx, cam, 1); bgSinar(ctx, '#ffd9d2', '#d9665c', t);
  for (const s of [1, -1]) { ctx.save(); ctx.translate(540, 880); ctx.rotate((s > 0 ? -1 : 1) * .2 * pt + .35); ctx.translate(-540, -880 - s * 34 * pt); ctx.beginPath(); const u = s; ctx.moveTo(470, 880 - u * 6); for (const [x, y] of [[496, -26], [520, 16], [548, -24], [578, 14], [610, -10]]) ctx.lineTo(x, 880 + y); ctx.lineTo(612, 880 - u * 250); ctx.bezierCurveTo(700, 880 - u * 300, 690, 880 - u * 420, 600, 880 - u * 390); ctx.bezierCurveTo(560, 880 - u * 450, 520, 880 - u * 450, 480, 880 - u * 390); ctx.bezierCurveTo(390, 880 - u * 420, 380, 880 - u * 300, 468, 880 - u * 250); ctx.closePath(); fillStroke(ctx, JRP.tulang, 17); ctx.restore(); }
  silangS(ctx, 790, 1080, 120, win(t, T7.pa + .12, ls(8) + .2)); tag(ctx, 'BUKAN TULANG PATAH', win(t, T7.bk, ls(8) + .2), '#ffffff', 540, 290, 84);
});

// ===== 8 Jadi begini. Di sela tulang jari ada cairan pelicin. Pas ditarik, selanya melebar mendadak, terus muncul rongga gas. Krek! =====
const T8 = { se: wt(8, 'sela'), tu: wt(8, 'tulang'), ca: wt(8, 'cairan'), pe: wt(8, 'pelicin'), di: wt(8, 'ditarik'), me: wt(8, 'melebar'), md: wt(8, 'mendadak'), mu: wt(8, 'muncul'), ro: wt(8, 'rongga'), ga: wt(8, 'gas'), kr: wt(8, 'krek') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const tr = .16 * easeInOut(inv(T8.di, T8.me, t)) + .84 * easeOut(inv(T8.me, T8.md + .1, t)), gs = inv(T8.mu, T8.mu + .16, t), kr = T8.kr, cam = shCam(CKS(t, [[ls(8), { x: 540, y: 960, z: .72 }], [T8.se, { x: 540, y: 960, z: .95 }, ease], [T8.ca, { x: 540, y: 990, z: 1.2 }, ease], [T8.di - .1, { x: 540, y: 960, z: 1.06 }, ease], [T8.mu, { x: 540, y: 965, z: 1.14 }, ease], [kr, { x: 540, y: 965, z: 1.2 }, ease], [ls(9), { x: 540, y: 965, z: 1.12 }, ease]], 1.5), hitShake(t, [T8.mu, kr], 22)); applyCam(ctx, cam, 1); bgSinar(ctx, '#cfe9ff', '#5f97d6', t);
  const fA = EM(t, [[ls(8), 'netral'], [T8.ca, 'lega'], [T8.di, 'ngeden'], [T8.mu, 'kaget', { look: [0, .8] }], [kr + .2, 'lega']], 14), fB = EM(t, [[ls(8), 'netral'], [T8.ca, 'lega'], [T8.di, 'cemas', { sweat: 0, look: [0, -.8] }], [T8.mu, 'kaget', { look: [0, -.8] }], [kr + .2, 'lega']], 15); sendi2(ctx, t, { tarik: tr, gas: gs, fA, fB, fG: gs > 0 ? EM(t, [[T8.mu - 1, 'bangga', { eyes: 'normal' }]], 16) : null });
  scr(ctx, c => { const k = win(t, T8.di, T8.mu, .2); if (k > 0) for (const s of [-1, 1]) panahTebal(c, 540 + s * 400, 560 + 0 * s, -Math.PI / 2, 170 * easeOut(clamp(k)) * (1 + .1 * Math.sin(t * 10)), '#ff5a3c', 46); bintangPukul(c, 540, 850, inv(kr, kr + .35, t), 330, 14, '#fff'); });
  tag(ctx, 'SELA TULANG', win(t, T8.se - .1, T8.ca - .05), '#ffffff', 540, 270, 116); tag(ctx, 'CAIRAN PELICIN', win(t, T8.ca, T8.di - .05), '#8fe0ff', 540, 270, 108, .04); tag(ctx, 'DITARIK', win(t, T8.di, T8.mu - .1), '#ffd23a', 540, 270, 130); tag(ctx, 'RONGGA GAS', win(t, T8.mu, kr - .05), '#7cf0a0', 540, 270, 124, .04); sfxS(ctx, 'KREK!', 540, 250, 180, win(t, kr - .02, ls(9) + .1), '#fff', -.06);
});

// ===== 9 Kayak nyabut tutup termos. Bunyinya plop, tapi termosnya nggak rusak. =====
const T9 = { ny: wt(9, 'nyabut'), te: wt(9, 'termos'), pl: wt(9, 'plop'), ta: wt(9, 'tapi'), ng: wt(9, 'nggak'), ru: wt(9, 'rusak') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const hp = T9.pl, tx = .2, tp = [tx + .06, MJ.y, .26], cam = goyang(kam(t, [[ls(9), [tx - .1, 1.2, 3.1, tx - .1, .74, .1, 40]], [hp, [tx - .1, 1.18, 2.8, tx - .1, .74, .1, 40], ease], [T9.ta, [tx - .1, 1.18, 2.8, tx - .1, .74, .1, 40], ease], [T9.ru, [tx - .15, 1.15, 2.64, tx - .15, .76, .1, 40], ease], [ls(10), [tx - .15, 1.15, 2.58, tx - .15, .76, .1, 40], ease]]), t, [hp], .02), an = easeInOut(inv(ls(9), T9.ny, t)), up = easeOut(inv(hp, hp + .16, t));
  const fB = EM(t, [[ls(9), 'netral', { look: [0, .7] }], [T9.ny + .3, 'ngeden', { eyes: 'normal', look: [.8, .5] }], [hp, 'takjub', { look: [.8, .1] }], [T9.ng, 'lega']], 17), fT = EM(t, [[ls(9), 'netral'], [T9.ny + .3, 'cemas', { sweat: 0, look: [0, -.8] }], [hp, 'kaget', { look: [0, -.8] }], [T9.ng, 'bangga', { eyes: 'normal' }]], 18);
  draw3d(ctx, cam, () => { kamarJ(t); meja3d(tx, { w: 1.2 }); const m = termos3(tp, { f: fT, t }), gy = t > T9.ny && t < hp ? Math.sin(t * 40) * .006 : 0, s = V3.add(m, [.17 * up + gy, .01 + .2 * up, 0]); sumbat3(s, -.5 * up); orang({ x: tx - .36, z: -.32, yaw: .12, t, face: fB, headPitch: .06, lean: -.08 * up, arms: { R: camp(ke([tx - .02, .72, .1], [.9, -.6, .1], 2.2), ke(V3.add(s, [.03, .05, -.01]), [.9, -.5, .1], 2.4), an), L: ke([tx - .52, MJ.y + .04, .06], [.9, -.3, .1], 2.4) } }); });
  const a = G3.project([tx + .06, MJ.y + .54, .26]); scr(ctx, c => { bintangPukul(c, a[0], a[1], inv(hp, hp + .35, t), 230, 11, '#fff'); const k = inv(hp, hp + .3, t); if (k > 0) for (let i = 0; i < 6; i++) { const p = (t * .5 + i / 6) % 1; uap(c, a[0] - 10 + Math.sin(t * 2 + i) * 26, a[1] - p * 330, 40 + p * 70, .4 * Math.sin(p * Math.PI) * k); } });
  sfxS(ctx, 'PLOP!', 640, 290, 170, win(t, hp, T9.ng - .05), '#fff', -.06); tag(ctx, 'TUTUP TERMOS', win(t, T9.te - .2, hp - .05), '#ffd23a', 540, 270, 108); tag(ctx, 'NGGAK RUSAK', win(t, T9.ng, ls(10) + .2), '#7cf0a0', 540, 270, 118, .04); centangS(ctx, 930, 620, 84, win(t, T9.ru, ls(10) + .2));
});

// ===== 10 Makanya habis bunyi, jari yang sama nggak bisa langsung bunyi lagi. Tunggu sekitar 20 menit. =====
const TA = { ha: wt(10, 'habis'), bu: wt(10, 'bunyi'), ja: wt(10, 'jari'), ng: wt(10, 'nggak'), bl: wt(10, 'bunyi', 0, 1), la: wt(10, 'lagi'), tu: wt(10, 'tunggu'), d: wt(10, '20'), me: wt(10, 'menit') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const H = [TA.bu + .05, TA.ng, TA.ng + .4, TA.bl, TA.la], cam = goyang(kam(t, [[ls(10), camS(JX, .8, .0)], [TA.ng, camS(JX, .98, .0), ease], [TA.tu, camS(JX, .9, .0), ease], [ls(11), camS(JX, .6, .06), ease]]), t, H.slice(0, 1), .014), fB = EM(t, [[ls(10), 'lega', { eyes: 'normal', look: [.4, .8] }], [TA.ng, 'ngeden', { eyes: 'normal', look: [.4, .9] }], [TA.la + .1, 'datar', { look: [0, 0] }], [TA.d, 'datar', { look: [0, -.9] }]], 19);
  const K = kretek3(t, H, Object.assign({ sisi: () => 'R', jari: () => 1, s: 1.12 }, tgH(t))); draw3d(ctx, cam, () => { kamarJ(t); orang({ x: JX, z: JZ, yaw: 0, t, face: fB, headPitch: t < TA.tu ? .1 : -.02, headTilt: K.tk * -.06, arms: K.arms }); K.gambar(); });
  if (K.n === 1) teksSendi(ctx, K, t, H); sfxS(ctx, 'KREK!', 560, 285, 160, win(t, H[0], H[0] + .75), '#fff', .06); if (K.sendi) { H.slice(1).forEach((h, i) => sfxS(ctx, '...', 930, 560 - (i % 2) * 50, 190, win(t, h, h + .36), '#cfd6e4', 0)); }
  tag(ctx, 'NGGAK BUNYI LAGI', win(t, TA.ng, TA.tu - .05), '#ff9a6a', 540, 270, 96); const kj = win(t, TA.tu - .05, ls(11) + .2); if (kj > 0) scr(ctx, c => { jamCepat(c, 880, 440, 1.0 * backOut(clamp(kj)), (t - TA.tu) * 3.4); }); tag(ctx, '20 MENIT', win(t, TA.d - .1, ls(11) + .2), '#ffd23a', 540, 1510, 140, .03);
});

// ===== 11 Tapi jangan dipaksa. Kalau sampai sakit atau bengkak, berhenti. =====
const TB = { ja: wt(11, 'jangan'), di: wt(11, 'dipaksa'), sa: wt(11, 'sakit'), be: wt(11, 'bengkak'), br: wt(11, 'berhenti') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const mr = easeInOut(inv(TB.sa - .1, TB.be + .1, t)), H = [TB.di], cam = kam(t, [[ls(11), camS(.42, -.08, .04)], [TB.sa, camS(.38, .08, .02), ease], [TB.br - .1, camS(.38, .1, .02), ease], [ls(12), camS(.42, .0, .04), ease]]), fB = EM(t, [[ls(11), 'ngeden', { eyes: 'normal', look: [.4, .9] }], [TB.sa - .1, 'meringis', { sweat: 1 }], [TB.br + .05, 'lega']], 20), fI = bicara(EM(t, [[ls(11), 'curiga', { look: [-.8, .3] }], [TB.br - .1, 'ngeden', { look: [-.8, .1] }]], 21), t, TB.br - .05, TB.br + .5);
  const lp = easeInOut(inv(TB.sa - .3, TB.sa, t)), G = tgH(t), pL = V3.lerp([JX + .1, .92, .46], G.pL, lp), pR = V3.add(G.pR, t < TB.sa - .2 ? [Math.sin(t * 34) * .006, 0, 0] : [0, Math.sin(t * 22) * .006 * mr * (1 - inv(TB.br, TB.br + .3, t)), 0]);
  draw3d(ctx, cam, () => { kamarJ(t); orang({ x: JX, z: JZ, yaw: 0, t, face: fB, headPitch: .08, arms: { L: ke(pL, [.9, -.8, .1], 2.3), R: ke(pR, [.9, -.8, .1], 2.3) } }); tangan3(MT(pL, .16 * lp, 1.12), 1, { kepal: 1 - lp }); tangan3(MT(pR, -.16, 1.12), -1, { merah: { 1: mr } }); const st = easeOut(inv(TB.br - .25, TB.br, t)), I = orang({ P: IBU3, x: .9, z: -.12, yaw: -.55, t, face: fI, headYaw: -.1, arms: { L: camp(lok(.3, .78, .1, [1, -.2, -.6]), lok(.26, 1.04, .5), st), R: lok(.3, .78, .1, [1, -.2, -.6]) } }); if (st > .1) tangan3(M4.chain(M4.T(I.hand.L), M4.RY(-.5), M4.S(1.1)), 1, { kepal: 1 - st }); });
  const p = G3.project(M4.pt(MT(pR, -.16, 1.12), [0, .13, 0])); if (mr > .3) scr(ctx, c => { const k = .5 + .5 * Math.sin(t * 10); for (let i = 0; i < 6; i++) { const a = -Math.PI * (.12 + i * .15), r0 = 74 + 10 * k; line(c, p[0] + Math.cos(a) * r0, p[1] + Math.sin(a) * r0, p[0] + Math.cos(a) * (r0 + 40), p[1] + Math.sin(a) * (r0 + 40), 12, '#ff4a3a'); } });
  tag(ctx, 'JANGAN DIPAKSA', win(t, TB.ja - .1, TB.sa - .15), '#ffd23a', 540, 270, 104); tag(ctx, 'SAKIT? BENGKAK?', win(t, TB.sa - .1, TB.br - .1), '#ff7a5a', 540, 270, 100, .04); tag(ctx, 'BERHENTI', win(t, TB.br - .05, ls(12) + .2), '#ff5a4a', 540, 270, 144);
});

// ===== 12 Nah, 20 menit kemudian, -> loop =====
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
