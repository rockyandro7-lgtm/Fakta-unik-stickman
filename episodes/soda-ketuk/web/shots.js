// ---------- Mitos Rumahan: "Kaleng soda diketuk biar nggak muncrat?" (VERSI 3D, ~66 dtk, tanpa CTA) ----------
// Bentuk cerita ke-49 "resep yang makin keras + pembanding yang diam": Budi ngetuk 3x -> nyembur ke muka; saran Rani 10x; kaleng Ibu dari
// kresek yang sama tidak diketuk, anteng. 10x nyembur, 30x sampai bawahnya nyembur, tinggal 2 kaleng; kaleng Ibu ternyata sama,
// bedanya ditaruh dulu + ngobrol sebentar. Jawaban: guncangan bikin gelembung kecil nyebar; dibuka -> ngembang, ndorong soda keluar;
// ketukan terlalu lemah, didiamkan gelembungnya naik sendiri; yang keluar cuma gas. Analogi: ampas kopi tubruk turun karena ditunggu.
// Loop: "Besoknya, Budi beli soda lagi. Pulangnya lari-lari, nggak sabar, jadi" -> hookScene waktu negatif (Budi lari bawa kresek), frame terakhir = frame 0.
const kam = (t, keys, sc) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: sc || [.6, .9, -.5] }; };
// kamera dapur: menatap titik x = cx dari depan (q = 0 jauh, 1 dekat), dy = geser tinggi
const camS = (cx0, q, dy = 0) => [cx0 + .15, lerp(1.4, 1.22, q) + dy, lerp(3.7, 2.3, q), cx0, lerp(.98, .88, q) + dy, -.4, 40];
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const ngobrol = (f, t, k, ph = 0) => Object.assign({}, f, { talk: k * (.2 + .6 * Math.abs(Math.sin(t * 8 + ph))) });
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); return e; };
const kepalaScr = head => { const a = G3.project(head), b = G3.project(V3.add(head, [0, .285, 0])); return [a[0], a[1], Math.abs(a[1] - b[1])]; };
const BD = [.95, -.22], RD = [1.78, -.12], ID = [.08, -.26], KRS = [.52, -.93];   // posisi Budi, Rani, Ibu, kresek di meja
const KRS_H = [KRS[0], DP.counterTop + .42, KRS[1]];                                  // titik pegangan kresek di meja
// tinggi jari dari tutup kaleng (0 = menyentuh) untuk deret ketukan
const jariH = (lt, times, d = .1) => times.reduce((m, tt) => Math.min(m, clamp(Math.abs(lt - tt) / d)), 1);
const deret = (a, n, step) => Array.from({ length: n }, (_, i) => a + i * step);
const nKetuk = (lt, times) => times.filter(x => lt >= x).length;
// matriks kaleng di depan dada (pusat bawah). o: { angkat 0..1 (ke mulut), flip 0..1 (dibalik), dx, dy }
function matDada(x, z, yaw, o = {}) {
  const an = clamp(o.angkat || 0), fl = clamp(o.flip || 0);
  const base = locW(x, z, yaw, .02 + (o.dx || 0), lerp(.42, .8, an) + (o.dy || 0), lerp(.36, .3, an));
  return M4.chain(M4.T(V3.add(base, [0, KAL.h * .5, 0])), M4.RY(yaw), M4.RX(-an * 1.0), M4.RZ(fl * Math.PI), M4.T(0, -KAL.h * .5, 0));
}
// tokoh berdiri memegang kaleng di depan dada. o: { P, x, z, yaw, t, face, M (matriks kaleng), buka, tap (tinggi jari 0..1; null = tangan kanan ikut memegang),
// angkat, flip, walk, lean, headYaw, headPitch, armR/armL (override), kaleng (false = tanpa kaleng) }
function pegang(o) {
  const x = o.x, z = o.z, yaw = o.yaw || 0, M = o.M || matDada(x, z, yaw, o);
  let k = null; if (o.kaleng !== false) k = kaleng3d(M, { buka: o.buka });
  const fl = clamp(o.flip || 0), tipP = k ? (fl > .5 ? k.bawah : k.atas) : null;
  let hd = null;
  if (k && o.tap != null) hd = V3.add(tipP, [0, .07 + .09 * clamp(o.tap), .045]);
  const arms = {
    L: o.armL || (k ? { to: k.sisi(-1), poleL: [.6, -1, -.2], max: 1.8 } : [.3, -.12]),
    R: o.armR || (hd ? { to: hd, poleL: [.5, -1, -.4], max: 1.9 } : k ? { to: k.sisi(1), poleL: [.6, -1, -.2], max: 1.8 } : [.3, -.12]) };
  if (k && o.gripR > 0) arms.R = { mix: [arms.R, { to: k.tengah, poleL: [.5, -1, -.2], max: 1.9 }, clamp(o.gripR)] };
  const B = stick3d(Object.assign({}, o.P || BUDI3, { x, z, yaw, t: o.t, face: o.face, armLen: 1.6, walk: o.walk, lean: o.lean || 0, headYaw: o.headYaw || 0, headPitch: o.headPitch || 0, arms }));
  if (hd && !(o.gripR > .5)) jari3(B.hand.R, V3.sub(tipP, B.hand.R), Math.max(.02, Math.min(.12, Math.hypot(...V3.sub(tipP, B.hand.R)) - .01)));
  return { B, k, M };
}
// semburan dari mulut kaleng ke wajah (2D). q 0..1 fase
function nyembur(ctx, P, k, q, t, o = {}) {
  if (!P.k || q <= 0 || q >= 1) return;
  const a = G3.project(P.k.atas), h = kepalaScr(P.B.head), ang = Math.atan2(h[1] + h[2] * .2 - a[1], h[0] - a[0]), L = Math.hypot(h[0] - a[0], h[1] - a[1]) * 1.25;
  scr(ctx, c => { semburan(c, a[0], a[1], ang, k, q, t, { len: L, w: o.w || 110, seed: o.seed || 3 }); busaKaleng(c, a[0], a[1] - 10, 1.1, k * (1 - inv(.6, 1, q)), t); });
}
const basah = (ctx, B, k, seed = 2) => { if (k <= 0) return; const h = kepalaScr(B.head); scr(ctx, c => tetesSoda(c, h[0], h[1] + h[2] * .15, h[2] * .75, k, seed)); };
const psst = (ctx, P, k, t) => { if (!P.k || k <= 0) return; const a = G3.project(P.k.atas); scr(ctx, c => { for (let i = 0; i < 3; i++) uap(c, a[0] + Math.sin(t * 3 + i) * 14, a[1] - 30 - k * 60 * (i + 1) * .6, 34 + 20 * i, .55 * (1 - k * .5), '255,255,255'); sfxText(c, 'psst', a[0] + 90, a[1] - 90, 54, clamp(k * 3) * (1 - inv(.7, 1, k)), '#fff', -.1); }); };
const tok = (ctx, P, lt, times, col = '#fff') => { if (!P.k) return; const i = nKetuk(lt, times); if (!i) return; const d = lt - times[i - 1]; if (d > .25) return; const a = G3.project(P.k.atas); sfxS(ctx, 'TOK', clamp(a[0] + 110, 200, 900), a[1] - 40 - d * 120, 60, 1 - d / .25, col, -.1 + (i % 2) * .2); };

// ===== 0 HOOK: Budi ngetuk kaleng soda 3 kali, terus dibuka. Nyembur ke muka. =====
const H0 = { ng: wt(0, 'ngetuk'), ti: wt(0, '3'), te: wt(0, 'terus'), di: wt(0, 'dibuka'), ny: wt(0, 'nyembur'), mu: wt(0, 'muka') };
const TAP0 = [.16, .52, .88], SP0 = H0.di + .22;
// waktu negatif (loop): lari bawa kresek (-5.7..-2.3), taruh kresek di meja (-2.3..-1.7), ambil kaleng (-1.7..-1.2), balik badan + kaleng ke dada (-1.2..-.35)
function hookScene(ctx, lt, t) {
  const te = lt + 50;
  const run = inv(-5.7, -2.35, lt), turn1 = easeInOut(inv(-2.5, -1.9, lt)), turn2 = easeInOut(inv(-1.25, -.4, lt)), place = easeInOut(inv(-2.3, -1.75, lt));
  const x = lt < -2.35 ? lerp(2.95, BD[0], easeOut(run)) : BD[0], walk = { dist: 2.95 - x, w: 1 - inv(-2.6, -2.3, lt), amp: .55 };
  let yaw = lt < -2.5 ? -1.05 : lt < -1.25 ? lerp(-1.05, -Math.PI + .35, turn1) : lerp(-Math.PI + .35, .1, turn2);
  const buka = easeOut(inv(H0.di, H0.di + .16, lt)), q = inv(SP0, SP0 + 1.5, lt);
  const fB = EM(lt, [[-9, 'bangga', { look: [-.9, 0] }], [-1.2, 'licik', { look: [.3, .4] }], [-.35, 'sombong', { look: [.2, .5] }], [H0.di, 'kaget'], [SP0 + .45, 'meringis'], [H0.mu + .2, 'datar']], 1);
  const cam = kam(lt, [[-5.7, camS(1.75, .05)], [-2.4, camS(1.15, .2), ease], [-.8, camS(.98, .3), ease], [0, camS(.95, .38)], [TAP0[2], camS(.95, .52, -.04), ease], [H0.di, camS(.95, .5, -.02), ease], [ls(1), camS(.95, .4), ease]]);
  const hs = q > 0 && q < .4 ? shake(te, .012, 1, 6) : [0, 0]; cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  let P;
  draw3d(ctx, cam, () => {
    dapur3d(te);
    genangan3d(BD[0] + .12, BD[1] + .4, .26, easeOut(inv(SP0 + .3, SP0 + 1.2, lt)));
    if (lt >= -.35) {
      // memegang kaleng di dada, telunjuk siap mengetuk / membuka
      const tap = lt < TAP0[2] + .2 ? jariH(lt, TAP0, .14) : lt < H0.di + .3 ? 0 : 1;
      P = pegang({ x, z: BD[1], yaw, t: te, face: fB, buka, tap, gripR: 1 - easeInOut(inv(-.35, -.05, lt)), lean: -.06 * easeOut(inv(SP0, SP0 + .3, lt)) });
      kresek3d(M4.T(KRS_H), { n: 5 });
    } else {
      // tangan kanan: bawa kresek -> taruh di meja -> ambil kaleng -> kaleng ke dada
      const carry = locW(x, BD[1], yaw, .24, .66, .06), grabTop = V3.add(KRS_H, [0, -.12, .02]), dada = M4.pt(matDada(x, BD[1], yaw), [0, KAL.h * .45, 0]);
      let R, M = null, kres;
      if (lt < -1.75) { R = V3.lerp(carry, KRS_H, place); kres = R; }
      else { kres = KRS_H; const g = easeInOut(inv(-1.75, -1.35, lt)), b = easeInOut(inv(-1.35, -.4, lt)); R = b > 0 ? V3.lerp(grabTop, dada, b) : V3.lerp(KRS_H, grabTop, g); if (lt > -1.4) M = M4.chain(M4.T(V3.add(R, [0, -KAL.h * .45, 0])), M4.RY(yaw)); }
      kresek3d(M4.chain(M4.T(kres), M4.RY(lt < -1.75 ? yaw : 0)), { ayun: lt < -2.3 ? Math.sin(te * 10) * .5 * walk.w : 0, n: lt < -1.4 ? 6 : 5 });
      const B = stick3d(Object.assign({}, BUDI3, { x, z: BD[1], yaw, t: te, face: fB, armLen: 1.6, walk, lean: lt < -2.35 ? -.12 : 0,
        arms: { R: { to: R, poleL: [.5, -1, -.2], max: 1.9 }, L: lt < -2.35 ? [.6 * Math.sin(te * 9), -.5] : M ? { mix: [[.3, -.12], { to: M4.pt(M4.mul(M, M4.S(KS3)), [-.06, .09, 0]), poleL: [.6, -1, -.2], max: 1.8 }, easeInOut(inv(-.8, -.4, lt))] } : [.3, -.12] } }));
      if (M) kaleng3d(M, {});
      P = { B, k: null };
    }
  });
  if (lt >= 0) { tok(ctx, P, lt, TAP0); hitungan(ctx, nKetuk(lt, TAP0) + 'x', win(lt, TAP0[0] - .05, H0.di), '#ffd23a', jariH(lt, TAP0, .14) < .3 ? 1 : 0, { x: 820, y: 700, s: .7 }); }
  nyembur(ctx, P, 1, q, te);
  basah(ctx, P.B, easeOut(inv(SP0 + .4, SP0 + .8, lt)));
  if (lt < -2.35 && lt > -5.2) { const p = G3.project(locW(x, BD[1], yaw, .24, .5, .06)); sfxS(ctx, 'KLONTANG', clamp(p[0] + 60, 260, 820), Math.min(p[1] - 170, 1150), 64, Math.abs(Math.sin(te * 5)), '#fff', -.1); }
  tag(ctx, 'NYEMBUR KE MUKA', win(lt, H0.ny - .1, ls(1) + .2), '#ffb35e', 540, 300, 92);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani ngasih saran: "Kurang banyak ngetuknya. Harus 10 kali, biar gasnya turun." =====
const T1 = { ra: wt(1, 'rani'), ku: wt(1, 'kurang'), ha: wt(1, 'harus'), se: wt(1, '10'), bi: wt(1, 'biar'), tu: wt(1, 'turun') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const fR = bicara(EM(t, [[ls(1), 'datar', { look: [-.8, 0] }], [T1.ku, 'sombong', { look: [-.8, 0] }], [T1.se, 'bangga']], 2), t, T1.ku, ls(2));
  const fB = EM(t, [[ls(1), 'datar', { look: [.8, 0] }], [T1.se + .1, 'curiga', { look: [.8, -.1] }]], 3);
  const cam = kam(t, [[ls(1), camS(1.38, .08)], [T1.ku, camS(1.4, .18), ease], [ls(2), camS(1.42, .22), ease]]);
  const up = easeOut(inv(T1.ha - .2, T1.ha + .2, t));
  let R, P;
  draw3d(ctx, cam, () => {
    dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .26, 1); kresek3d(M4.T(KRS_H), { n: 5 });
    P = pegang({ x: BD[0], z: BD[1], yaw: .45, t, face: fB, buka: 1, headYaw: .2 });
    const hand = locW(RD[0], RD[1], -.5, .3, lerp(.7, 1.18, up), .18);
    R = stick3d(Object.assign({}, RANI3, { x: RD[0], z: RD[1], yaw: -.5, t, face: fR, armLen: 1.5, arms: { L: [.3, -.12], R: up > 0 ? { to: hand, poleL: [.6, -1, -.3], max: 1.8 } : [.3, -.12] } }));
    if (up > .5) jari3(R.hand.R, [0, 1, 0], .09);
  });
  basah(ctx, P.B, 1);
  hitungan(ctx, '10x', win(t, T1.se - .05, ls(2) + .2), '#ffd23a', Math.abs(Math.sin((t - T1.se) * 5)) * win(t, T1.se, T1.se + .5), { x: 540, y: 520, s: .9 });
  tag(ctx, 'KURANG BANYAK?', win(t, T1.ku - .1, T1.se), '#fff', 540, 300, 100);
  tag(ctx, 'BIAR GASNYA TURUN', win(t, T1.bi - .1, ls(2) + .2), '#7cf0a0', 540, 300, 86, .04);
});

// ===== 2 Padahal kaleng Ibu, dari kantong kresek yang sama, nggak diketuk sama sekali. Dibuka, anteng. =====
const T2 = { ka: wt(2, 'kaleng'), ib: wt(2, 'ibu'), kr: wt(2, 'kantong'), ng: wt(2, 'nggak'), di: wt(2, 'dibuka'), an: wt(2, 'anteng') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const buka = easeOut(inv(T2.di, T2.di + .2, t)), minum = easeInOut(inv(T2.an + .1, T2.an + .6, t));
  const fI = EM(t, [[ls(2), 'netral', { look: [.6, .3] }], [T2.di - .1, 'lega']], 4);
  const fB = EM(t, [[ls(2), 'datar', { look: [-.8, 0] }], [T2.an, 'curiga', { look: [-.8, .1] }]], 5);
  const cam = kam(t, [[ls(2), camS(.42, .2)], [T2.kr, camS(.5, .3, -.04), ease], [T2.ng, camS(.3, .32), ease], [T2.di, camS(.25, .42), ease], [ls(3), camS(.28, .38), ease]]);
  let I, P;
  draw3d(ctx, cam, () => {
    dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .26, 1); kresek3d(M4.T(KRS_H), { n: 4, ayun: 0 });
    I = pegang({ P: IBU3, x: ID[0], z: ID[1], yaw: .3, t, face: fI, buka, angkat: minum, headPitch: -.15 * minum });
    P = pegang({ x: BD[0], z: BD[1], yaw: -.35, t, face: fB, buka: 1, headYaw: -.2 });
  });
  basah(ctx, P.B, 1);
  psst(ctx, I, inv(T2.di + .05, T2.di + 1.0, t), t);
  if (t > T2.kr - .1 && t < T2.ng) { const p = G3.project(V3.add(KRS_H, [0, -.2, .1])); scr(ctx, c => { c.globalAlpha = win(t, T2.kr - .1, T2.ng); c.beginPath(); c.arc(p[0], p[1], 150, 0, TAU); c.lineWidth = 10; c.setLineDash([24, 16]); c.strokeStyle = '#ffd23a'; c.stroke(); }); }
  hitungan(ctx, '0x', win(t, T2.ng - .05, T2.di), '#7cf0a0', 0, { x: 540, y: 520, s: .8 });
  tag(ctx, 'KRESEK YANG SAMA', win(t, T2.kr - .1, T2.ng), '#ffd23a', 540, 300, 90);
  tag(ctx, 'NGGAK DIKETUK', win(t, T2.ng - .05, T2.di), '#fff', 540, 300, 100);
  tag(ctx, 'ANTENG', win(t, T2.an - .1, ls(3) + .2), '#7cf0a0', 540, 300, 124, .04);
});

// ===== 3 Budi naik level. Kaleng kedua diketuk 10 kali. Nyembur. =====
const T3 = { na: wt(3, 'naik'), ka: wt(3, 'kaleng'), di: wt(3, 'diketuk'), se: wt(3, '10'), ny: wt(3, 'nyembur') };
const TAP3 = deret(T3.di - .1, 10, .13), BK3 = T3.ny - .42, SP3 = T3.ny - .2;
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const q = inv(SP3, SP3 + 1.3, t), tap = t < TAP3[9] + .15 ? jariH(t, TAP3, .065) : t < BK3 + .25 ? 0 : 1;
  const fB = EM(t, [[ls(3), 'licik', { look: [.2, .5] }], [TAP3[0], 'ngeden', { look: [.1, .6] }], [SP3 + .1, 'meringis'], [SP3 + .9, 'datar']], 6);
  const cam = kam(t, [[ls(3), camS(.95, .35)], [TAP3[0], camS(.95, .56, -.05), ease], [BK3, camS(.95, .5, -.03), ease], [ls(4), camS(.95, .44), ease]]);
  const hs = q > 0 && q < .4 ? shake(t, .012, 1, 6) : [0, 0]; cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  let P;
  draw3d(ctx, cam, () => { dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .26 + .1 * easeOut(inv(SP3 + .3, SP3 + 1.2, t)), 1); kresek3d(M4.T(KRS_H), { n: 3 }); P = pegang({ x: BD[0], z: BD[1], yaw: .1, t, face: fB, buka: easeOut(inv(BK3, BK3 + .16, t)), tap, lean: -.06 * easeOut(inv(SP3, SP3 + .3, t)) }); });
  tok(ctx, P, t, TAP3);
  hitungan(ctx, nKetuk(t, TAP3) + 'x', win(t, TAP3[0] - .05, SP3 + .6), '#ffd23a', jariH(t, TAP3, .065) < .3 ? 1 : 0, { x: 820, y: 700, s: .7 });
  nyembur(ctx, P, 1, q, t, { seed: 5 });
  basah(ctx, P.B, 1);
  tag(ctx, 'KALENG KEDUA', win(t, T3.ka - .1, T3.ny), '#fff', 540, 300, 100);
  tag(ctx, 'NYEMBUR', win(t, T3.ny - .05, ls(4) + .2), '#ffb35e', 540, 300, 124, .04);
});

// ===== 4 Kaleng ketiga diketuk 30 kali, sampai bawahnya. Tetap nyembur. =====
const T4 = { ke: wt(4, 'ketiga'), di: wt(4, 'diketuk'), sa: wt(4, 'sampai'), ba: wt(4, 'bawahnya'), te: wt(4, 'tetap'), ny: wt(4, 'nyembur') };
const TAP4 = deret(T4.di - .2, 20, .088).concat(deret(T4.sa + .25, 10, .06)), BK4 = T4.te - .2, SP4 = T4.te + .02;
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const fl = easeInOut(inv(T4.sa - .05, T4.sa + .22, t)) * (1 - easeInOut(inv(TAP4[29] + .08, TAP4[29] + .32, t)));
  const q = inv(SP4, SP4 + 1.2, t), tap = t < TAP4[29] + .1 ? (fl > .02 && fl < .98 ? 1 : jariH(t, TAP4, .04)) : t < BK4 + .25 ? (t < BK4 - .05 ? 1 : 0) : 1;
  const fB = EM(t, [[ls(4), 'ngeden', { look: [.1, .6] }], [T4.sa, 'ngeden', { eyes: 'squint' }], [SP4 + .1, 'meringis'], [SP4 + .75, 'datar']], 7);
  const cam = kam(t, [[ls(4), camS(.95, .45)], [T4.di, camS(.95, .58, -.06), ease], [T4.sa, camS(.95, .62, -.06), ease], [BK4, camS(.95, .5, -.03), ease], [ls(5), camS(.95, .42), ease]]);
  const hs = q > 0 && q < .4 ? shake(t, .014, 1, 6) : t > T4.di && t < BK4 ? shake(t, .004, 1, 9) : [0, 0]; cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  let P;
  draw3d(ctx, cam, () => { dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .36 + .1 * easeOut(inv(SP4 + .3, SP4 + 1.1, t)), 1); kresek3d(M4.T(KRS_H), { n: 2 }); P = pegang({ x: BD[0], z: BD[1], yaw: .1, t, face: fB, buka: easeOut(inv(BK4, BK4 + .16, t)), tap, flip: fl, lean: -.06 * easeOut(inv(SP4, SP4 + .3, t)) }); });
  if (t < TAP4[29] + .3) tok(ctx, P, t, TAP4);
  hitungan(ctx, nKetuk(t, TAP4) + 'x', win(t, TAP4[0] - .05, SP4 + .5), '#ffd23a', jariH(t, TAP4, .04) < .3 ? 1 : 0, { x: 820, y: 700, s: .7 });
  nyembur(ctx, P, 1, q, t, { seed: 8, w: 130 });
  basah(ctx, P.B, 1);
  tag(ctx, 'KALENG KETIGA', win(t, ls(4), T4.sa), '#fff', 540, 300, 100);
  tag(ctx, 'SAMPAI BAWAHNYA', win(t, T4.sa - .05, T4.te), '#ffd23a', 540, 300, 92, .04);
  tag(ctx, 'TETAP NYEMBUR', win(t, T4.te, ls(5) + .2), '#ffb35e', 540, 300, 106);
});

// ===== 5 Sodanya tinggal 2 kaleng. Budi mulai curiga: "Kaleng Ibu pasti beda." =====
const T5 = { ti: wt(5, 'tinggal'), du: wt(5, '2'), bu: wt(5, 'budi'), cu: wt(5, 'curiga'), ka: wt(5, 'kaleng', 0, 1), be: wt(5, 'beda') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const pt = easeOut(inv(T5.cu - .2, T5.cu + .3, t)), minum = .5 + .5 * Math.sin(t * 1.3) * 0;
  const fB = bicara(EM(t, [[ls(5), 'sadar', { look: [-.6, .3] }], [T5.cu - .1, 'curiga', { look: [-.9, .2] }]], 8), t, T5.ka, ls(6));
  const fI = EM(t, [[ls(5), 'lega', { look: [.6, .2] }], [T5.be, 'datar', { look: [.8, .1] }]], 9);
  const cam = kam(t, [[ls(5), camS(.52, .45, .02)], [T5.du, camS(.52, .5, .02), ease], [T5.bu, camS(.48, .2), ease], [ls(6), camS(.46, .28), ease]]);
  let P, I;
  draw3d(ctx, cam, () => {
    dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .46, 1); kresek3d(M4.T(KRS_H), { n: 2 });
    I = pegang({ P: IBU3, x: ID[0], z: ID[1], yaw: .3, t, face: fI, buka: 1, angkat: .25 });
    const tgt = I.k.tengah;
    P = pegang({ x: lerp(BD[0], .8, pt), z: BD[1], yaw: -.45, t, face: fB, kaleng: false, lean: -.1 * pt, headYaw: -.2,
      armL: pt > 0 ? { mix: [[.3, -.12], { to: V3.lerp(locW(.8, BD[1], -.45, -.15, .95, .3), tgt, .5), poleL: [.6, -1, .2], max: 1.8 }, pt] } : null });
    if (pt > .6) jari3(P.B.hand.L, V3.sub(tgt, P.B.hand.L));
  });
  basah(ctx, P.B, 1);
  hitungan(ctx, 'SISA 2', win(t, T5.du - .1, T5.bu + .2), '#ffd23a', Math.abs(Math.sin((t - T5.du) * 5)) * win(t, T5.du, T5.du + .5), { x: 540, y: 520, s: .9 });
  tag(ctx, 'KALENG IBU BEDA?', win(t, T5.ka - .1, ls(6) + .2), '#ff8a5e', 540, 300, 96);
});

// ===== 6a Ternyata sama. =====
const T6 = { te: wt(6, 'ternyata'), sa: wt(6, 'sama'), be: wt(6, 'bedanya'), ib: wt(6, 'ibu'), na: wt(6, 'naruh'), du: wt(6, 'dulu'), ng: wt(6, 'ngobrol'), se: wt(6, 'sebentar'), ba: wt(6, 'baru'), di: wt(6, 'dibuka') };
SH(ls(6), T6.be, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), camS(.55, 1.6, .2)], [T6.be, camS(.55, 1.72, .2), ease]]);
  draw3d(ctx, cam, () => {
    dapur3d(t);
    kaleng3d(M4.chain(M4.T(.38, DP.counterTop, -.84), M4.RY(.15)), {});
    kaleng3d(M4.chain(M4.T(.72, DP.counterTop, -.84), M4.RY(-.15)), {});
  });
  const mid = G3.project([.55, DP.counterTop + KAL.h * .5, -.84]);
  hitungan(ctx, '=', win(t, ls(6), T6.be + .2), '#fff', 0, { x: mid[0], y: mid[1], s: .6 });
  scr(ctx, c => { const a = win(t, ls(6), T6.be + .2); c.globalAlpha = a; for (const [x, s] of [[.38, 'KALENG IBU'], [.72, 'KALENG BUDI']]) { const p = G3.project([x, DP.counterTop - .08, -.72]); text(c, s, p[0], p[1] + 40, 48, '#fff', INK, 10); } });
  tag(ctx, 'SAMA PERSIS', win(t, T6.sa - .1, T6.be + .2), '#7cf0a0', 540, 300, 110);
});
// ===== 6b Bedanya, Ibu naruh kalengnya dulu, ngobrol sebentar, baru dibuka. (kilas balik) =====
SH(T6.be, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const taruh = easeInOut(inv(T6.na - .1, T6.du, t)), ambil = easeInOut(inv(T6.ba - .25, T6.di, t)), buka = easeOut(inv(T6.di + .1, T6.di + .3, t)), ob = win(t, T6.ng - .1, T6.ba - .1, .1);
  const fI = ngobrol(EM(t, [[T6.be - 1, 'netral', { look: [.8, 0] }], [T6.ng, 'bangga', { look: [.8, 0] }], [T6.ba, 'lega', { look: [.3, .4] }]], 10), t, ob * (Math.sin(t * 2.2) > 0 ? 1 : .2));
  const fR = ngobrol(EM(t, [[T6.be - 1, 'netral', { look: [-.8, 0] }], [T6.ng + .2, 'bangga', { look: [-.8, 0] }]], 11), t, ob * (Math.sin(t * 2.2) > 0 ? .2 : 1), 1);
  const cam = kam(t, [[T6.be, camS(.45, .2)], [T6.ng, camS(.5, .26), ease], [T6.ba, camS(.35, .34), ease], [ls(7), camS(.32, .38), ease]]);
  const meja = M4.chain(M4.T(ID[0] + .4, DP.counterTop, -.8), M4.RY(.3));
  const tg = taruh * (1 - ambil);
  let I;
  draw3d(ctx, cam, () => {
    dapur3d(t); kresek3d(M4.T(KRS_H), { n: 5 });
    const Md = matDada(ID[0], ID[1], .45), M = tg > .99 ? meja : M4.mul(tg > 0 ? lerpM(Md, meja, tg) : Md, M4.I());
    I = pegang({ P: IBU3, x: ID[0], z: ID[1], yaw: .45 + .25 * ob, t, face: fI, M, buka, headYaw: .3 * ob, armL: tg > .6 ? [.3, -.12] : null, armR: tg > .6 ? (ob > 0 ? [.5 + .3 * Math.sin(t * 3), -.9] : [.3, -.12]) : null });
    stick3d(Object.assign({}, RANI3, { x: .95, z: -.2, yaw: -.6, t, face: fR, arms: { L: [.3, -.12], R: ob > 0 ? [.5 + .3 * Math.sin(t * 3), -.9] : [.3, -.12] } }));
  });
  psst(ctx, I, inv(T6.di + .15, T6.di + 1.0, t), t);
  scr(ctx, c => { c.fillStyle = 'rgba(255,190,110,.13)'; c.fillRect(0, 0, 1080, 1920); const g = c.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(60,30,10,0)'); g.addColorStop(1, 'rgba(60,30,10,.45)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); });
  if (ob > 0) scr(ctx, c => { c.globalAlpha = ob; jamCepat(c, 850, 560, .55, (t - T6.ng) * 1.4); });
  tag(ctx, 'TADI', win(t, T6.be - .05, T6.na), '#fff', 540, 300, 120);
  tag(ctx, 'DITARUH DULU', win(t, T6.na - .1, T6.ng), '#ffd23a', 540, 300, 100);
  tag(ctx, 'NGOBROL SEBENTAR', win(t, T6.ng - .05, T6.ba), '#fff', 540, 300, 90, .04);
  tag(ctx, 'BARU DIBUKA', win(t, T6.ba - .05, ls(7) + .2), '#7cf0a0', 540, 300, 104);
});
// matriks antara dua matriks (lerp elemen; cukup untuk perpindahan pendek tanpa putaran besar)
function lerpM(A, B, q) { return A.map((v, i) => lerp(v, B[i], q)); }

// ===== 7-9 Penjelasan 2D: kresek terayun -> gelembung nyebar -> dibuka ngembang -> ketukan lemah, didiamkan naik =====
const T7 = { ja: wt(7, 'jadi'), ka: wt(7, 'kantongnya'), ke: wt(7, 'keayunayun'), ga: wt(7, 'gas'), ge: wt(7, 'gelembung'), ny: wt(7, 'nyebar') };
const T8 = { be: wt(8, 'begitu'), di: wt(8, 'dibuka'), ng: wt(8, 'ngembang'), nd: wt(8, 'ndorong'), ke: wt(8, 'keluar') };
const T9 = { ke: wt(9, 'ketukan'), le: wt(9, 'lemah'), ng: wt(9, 'ngusir'), ka: wt(9, 'kalau'), di: wt(9, 'didiamkan'), na: wt(9, 'naik'), at: wt(9, 'atas') };
const KP = [540, 900, 1.15];                      // penampang kaleng
SH(ls(7), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 540, y: 960, z: 1 }], [T7.ga, { x: 540, y: 940, z: 1.04 }, ease], [T8.nd, { x: 540, y: 900, z: 1.0 }, ease], [T9.ke, { x: 540, y: 960, z: 1.02 }, ease], [ls(10), { x: 540, y: 960, z: 1.04 }, ease]], 2);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#3b3f8f', '#141838', t);
  // kresek terayun (sebelum penampang muncul)
  const kr = win(t, ls(7), T7.ga + .3), ay = Math.sin(t * 8) * .45 * easeOut(inv(T7.ka - .2, T7.ke, t));
  if (kr > 0) { ctx.save(); ctx.globalAlpha = kr; kresek2d(ctx, 540, 640, 1.5 * backOut(inv(ls(7), ls(7) + .35, t)), ay, 4); if (ay) { for (let i = 0; i < 3; i++) drawWind(ctx, 540 + Math.sign(Math.cos(t * 8)) * (260 + i * 30), 820 + i * 60, Math.cos(t * 8) > 0 ? Math.PI : 0, 160, (t * 2 + i * .3) % 1, t, '#ffffff', 9); } ctx.restore(); }
  // penampang kaleng: kaleng 1 (dibuka nyembur) lalu kaleng 2 (diketuk, didiamkan)
  const s1 = t < ls(9) - .15, pk = backOut(inv(T7.ga - .1, T7.ga + .3, t)) * (s1 ? 1 : 1);
  if (pk > 0) {
    if (s1) {
      const sb = easeOut(inv(T7.ga + .2, T7.ny, t)), bk = easeOut(inv(T8.di, T8.di + .35, t)), shk = inv(T7.ga - .2, T7.ga + .4, t) * (1 - inv(T7.ge, T7.ny, t));
      ctx.save(); ctx.translate(KP[0], KP[1]); ctx.rotate(Math.sin(t * 14) * .1 * shk); ctx.translate(-KP[0], -KP[1]);
      drawKalengP(ctx, KP[0], KP[1], KP[2] * pk, { sebar: sb, buka: bk, t });
      ctx.restore();
      const sp = inv(T8.nd - .3, ls(9) - .1, t); if (sp > 0) semburan(ctx, KP[0], KP[1] - 250 * KP[2], -Math.PI / 2, 1, sp, t, { len: 340, w: 120, seed: 4 });
    } else {
      const k2 = backOut(inv(ls(9) - .15, ls(9) + .2, t)), ket = t < T9.ka ? Math.max(0, Math.sin((t - T9.ke) * 22)) : 0, nk = easeInOut(inv(T9.di + .5, T9.at + .3, t));
      drawKalengP(ctx, KP[0], KP[1], KP[2] * k2, { sebar: 1, naik: nk, ketuk: ket, t });
      if (ket > .8) sfxText(ctx, 'tok', 800, 760 + Math.sin(t * 9) * 20, 64, 1, '#fff', -.1);
      const x = win(t, T9.le - .1, T9.ka); if (x > 0) { ctx.save(); ctx.globalAlpha = x; line(ctx, 330, 700, 750, 1100, 22, '#ff4a3a'); line(ctx, 750, 700, 330, 1100, 22, '#ff4a3a'); ctx.restore(); }
      const jk = win(t, T9.di - .1, ls(10) + .2); if (jk > 0) { ctx.save(); ctx.globalAlpha = jk; jamCepat(ctx, 870, 560, .5, (t - T9.di) * 1.2); ctx.restore(); }
    }
  }
  tag(ctx, 'KEAYUN-AYUN', win(t, T7.ke - .1, T7.ga + .1), '#ffd23a', 540, 300, 100);
  tag(ctx, 'GELEMBUNG KECIL', win(t, T7.ge - .1, T8.be), '#fff', 540, 300, 96);
  tag(ctx, 'NGEMBANG', win(t, T8.ng - .1, T8.nd), '#ffb35e', 540, 300, 118);
  tag(ctx, 'NDORONG KELUAR', win(t, T8.nd - .05, ls(9) - .1), '#ffb35e', 540, 300, 96, .04);
  tag(ctx, 'KETUKAN TERLALU LEMAH', win(t, T9.le - .2, T9.ka), '#ff8a5e', 540, 300, 78);
  tag(ctx, 'DIDIAMKAN', win(t, T9.di - .1, T9.na), '#7cf0a0', 540, 300, 112);
  tag(ctx, 'NAIK SENDIRI', win(t, T9.na - .1, ls(10) + .2), '#7cf0a0', 540, 300, 104, .04);
});

// ===== 10 Jadi pas dibuka, yang keluar cuma gasnya, sodanya tetap di kaleng. =====
const T10 = { pa: wt(10, 'pas'), di: wt(10, 'dibuka'), ke: wt(10, 'keluar'), cu: wt(10, 'cuma'), ga: wt(10, 'gasnya'), so: wt(10, 'sodanya'), te: wt(10, 'tetap') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const buka = easeOut(inv(T10.di, T10.di + .2, t)), minum = easeInOut(inv(T10.te - .2, T10.te + .4, t));
  const fI = EM(t, [[ls(10), 'netral', { look: [.2, .6] }], [T10.di + .1, 'lega']], 12);
  const cam = kam(t, [[ls(10), camS(.15, .62, -.1)], [T10.di, camS(.15, .7, -.12), ease], [T10.so, camS(.15, .5, -.04), ease], [ls(11), camS(.15, .46), ease]]);
  let I;
  draw3d(ctx, cam, () => { dapur3d(t); kresek3d(M4.T(KRS_H), { n: 2 }); I = pegang({ P: IBU3, x: ID[0], z: ID[1], yaw: .2, t, face: fI, buka, angkat: minum, headPitch: -.15 * minum }); });
  psst(ctx, I, inv(T10.di + .05, T10.di + 1.1, t), t);
  const ik = backOut(inv(T10.cu - .2, T10.cu + .2, t)) * (1 - inv(T10.te + .4, T10.te + .6, t));
  if (ik > 0) scr(ctx, c => { c.save(); c.translate(840, 640); c.scale(ik, ik); circle(c, 0, 0, 200); fillStroke(c, '#20264a', 10); c.save(); circle(c, 0, 0, 192); c.clip(); drawKalengP(c, 0, 30, .55, { naik: 1, t }); for (let i = 0; i < 3; i++) uap(c, Math.sin(t * 3 + i) * 10, -130 - i * 30 - ((t * 60) % 40), 30 + 8 * i, .7); c.restore(); c.restore(); });
  tag(ctx, 'CUMA GASNYA', win(t, T10.cu - .1, T10.so), '#fff', 540, 300, 110);
  tag(ctx, 'SODANYA TETAP', win(t, T10.so - .05, ls(11) + .2), '#7cf0a0', 540, 300, 100, .04);
});

// ===== 11 Kayak kopi tubruk: ampasnya turun karena ditunggu, bukan karena gelasnya diketuk. =====
const T11 = { ko: wt(11, 'kopi'), am: wt(11, 'ampasnya'), di: wt(11, 'ditunggu'), bu: wt(11, 'bukan'), ge: wt(11, 'gelasnya'), ke: wt(11, 'diketuk') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 540, y: 960, z: 1 }], [ls(12), { x: 540, y: 960, z: 1.04 }, ease]], 3);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#7a4a2a', '#2a160a', t);
  const g1 = backOut(inv(ls(11), ls(11) + .35, t)), g2 = backOut(inv(T11.bu - .2, T11.bu + .15, t));
  const tn = easeInOut(inv(T11.am, T11.di + .4, t)), ket = t > T11.ge - .1 ? Math.max(0, Math.sin((t - T11.ge) * 22)) * (1 - inv(ls(12) - .2, ls(12), t)) : 0;
  const lx = lerp(540, 300, easeInOut(inv(T11.bu - .3, T11.bu + .1, t)));
  drawKopi(ctx, lx, 900, .95 * g1, { tenang: tn, t });
  if (t > T11.am - .1) { ctx.save(); ctx.globalAlpha = win(t, T11.am - .1, ls(12) + 1); jamCepat(ctx, lx, 560, .42, (t - T11.am) * 1.4); ctx.restore(); }
  if (g2 > 0) { drawKopi(ctx, 790, 900, .95 * g2, { tenang: 0, ketuk: ket, t }); if (ket > .8) sfxText(ctx, 'tok', 960, 760, 58, 1, '#fff', -.1); }
  const x = win(t, T11.ke - .05, ls(12) + .5); if (x > 0) { ctx.save(); ctx.globalAlpha = x; line(ctx, 660, 760, 920, 1040, 20, '#ff4a3a'); line(ctx, 920, 760, 660, 1040, 20, '#ff4a3a'); ctx.restore(); }
  if (t > T11.di - .2) text(ctx, 'DITUNGGU', lx, 1150, 62, '#7cf0a0', INK, 12);
  if (g2 > 0) text(ctx, 'DIKETUK', 790, 1150, 62, '#ff8a5e', INK, 12);
  tag(ctx, 'KOPI TUBRUK', win(t, T11.ko - .1, T11.bu), '#ffd23a', 540, 300, 112);
});

// ===== 12 LOOP: Besoknya, Budi beli soda lagi. Pulangnya lari-lari, nggak sabar, jadi -> hook (waktu negatif) =====
const T12 = { be: wt(12, 'besoknya'), pu: wt(12, 'pulangnya'), la: wt(12, 'larilari'), sa: wt(12, 'sabar') };
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t);
  tag(ctx, 'BESOKNYA', win(t, ls(12), T12.pu), '#fff', 540, 300, 112);
  tag(ctx, 'LARI-LARI', win(t, T12.la - .1, T12.sa + .4), '#ffd23a', 540, 300, 110, .04);
});
