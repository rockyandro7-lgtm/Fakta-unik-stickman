// ---------- Mitos Rumahan: "Baterai remote dijemur, keisi lagi?" (VERSI 3D, ~61,3 dtk, tanpa CTA) ----------
// Bentuk cerita ke-57 "hidup lagi, makin sebentar": sukses palsu (TV nyala) -> kuat sampai malam -> 10 menit -> sekali pencet mati -> bocor.
// Jawaban: matahari tidak mengisi; hangat cuma melancarkan sisa tenaga terakhir. Analogi: odol tipis digulung. Loop: baterai lama sayang dibuang, dijemur lagi.
const TX1 = 0, TPZ = .24, TPY = MJ.y + .06, TR = .36, MTH = [.52, 1.92, -1.2];
const halB = (t, o = {}) => { kebun3d(t, Object.assign({ rumah: -1 }, o)); };
const suryaF = { eyes: 'happy', mouth: 'smile' };
// titik di atas tampah (miring ke kamera): u = -1..1 (x), v = -1..1 (depan ke belakang)
const TIL = .5, tpM = M4.chain(M4.T(TX1, TPY + .13, TPZ), M4.RX(TIL)), tpP = (u, v, h = 0) => M4.pt(tpM, [u * TR, .04 + h, -v * TR]);
const jajar = (u, v, s = .088, o = {}) => baterai3(M4.chain(M4.T(tpP(u, v, .03)), M4.RX(TIL), M4.RY(o.y || 0), M4.RX(-Math.PI / 2)), s, o);
function mejaTampah(t) { meja3d(TX1, { w: 1.2 }); tampah3(TX1, TPY + .13, TPZ, TR, TIL); G3.add({ mesh: G3.mesh.rbox(.5, .18, .12, .02), M: M4.T(TX1, MJ.y + .09, TPZ - .16), col: '#c98b4e', line: .009 }); }
const SLOT = [[-.52, .3], [-.17, .3], [.18, .3], [.53, .3], [-.35, -.38], [0, -.38], [.35, -.38]];

// ===== 0 HOOK: Budi ngejemur baterai remote di tampah, biar keisi lagi. =====
const T0 = { ng: wt(0, 'ngejemur'), re: wt(0, 'remote'), ta: wt(0, 'tampah'), bi: wt(0, 'biar'), ke: wt(0, 'keisi') };
const M11 = { jd: wt(11, 'jadi') - ENDT };
const TARUH = [.34, 1.02, 1.66, 2.26];
function hookScene(ctx, lt) {
  const te = lt + 80, cx = TX1, cam = goyang(kam(lt, [[-3, camS(cx, -.05, .02)], [-.4, camS(cx, .3, .02, .1), ease], [0, [cx + .05, 1.55, 2.35, cx, 1.0, 0, 40], ease], [T0.ta, [cx + .02, 1.5, 2.15, cx, .98, 0, 40], ease], [ls(1), [cx, 1.5, 2.3, cx, 1.03, 0, 40], ease]]), lt, TARUH, .012);
  const f = EM(lt, [[-3, 'licik', { look: [-.5, .3] }], [-.5, 'netral', { look: [0, .8] }], [T0.bi - .1, 'bangga']], 1);
  draw3d(ctx, cam, () => {
    halB(te); matahari3(...MTH, .2, te, suryaF); mejaTampah(te); let tgn = null, tgnL = null;
    // tiga sudah di tampah, empat berikutnya ditaruh satu per satu (tangan kanan & kiri bergantian)
    for (let i = 0; i < 3; i++) jajar(SLOT[i][0], SLOT[i][1], .088, { y: .12 * Math.sin(i * 3) });
    TARUH.forEach((q, i) => { const [u, v] = SLOT[i + 3], k = easeInOut(inv(q - .5, q, lt)), kiri = u < 0, dari = [cx + (kiri ? -.42 : .42), .98, .1]; if (lt < q - .5 && !(i === 0 && lt < q)) return; const tj = tpP(u, v, .03), p = V3.lerp(dari, tj, k); p[1] += Math.sin(k * Math.PI) * .12; if (lt >= q) jajar(u, v, .088, { y: .1 * Math.sin(i * 5) }); else { baterai3(M4.chain(M4.T(p), M4.RX(TIL * k), M4.RX(-Math.PI / 2 * k), M4.RZ((1 - k) * .4)), .088, {}); (kiri ? tgnL = p : tgn = p); } if (lt >= q && lt < q + .22) (kiri ? tgnL = V3.add(tj, [0, .05 + .3 * inv(q, q + .22, lt), 0]) : tgn = V3.add(tj, [0, .05 + .3 * inv(q, q + .22, lt), 0])); });
    const usap = lt > TARUH[3] + .2, gl = inv(-1.4, -.2, lt), hd = lt < .02 && gl < 1 ? V3.lerp([cx + .3, .95, .3], [cx + .42, .98, .1], gl) : null; if (lt < -.16) { for (const d of [0, 1]) baterai3(M4.chain(M4.T(V3.add(hd || [cx + .42, .98, .1], [-.03 + d * .06, .05, .03])), M4.RZ(.1 - d * .2)), .088, {}); }
    orang({ x: cx, z: JZB, yaw: 0, t: te, tt: lt, face: f, headPitch: lt < T0.bi - .1 ? .14 : -.02, arms: { L: tgn ? ke(tgn, [.9, -.5, 0], 2.4) : hd ? ke(hd, [.9, -.5, 0], 2.4) : usap ? lok(.36, 1.05 + .05 * Math.sin(lt * 12), .22, [.9, -.6, 0]) : ke([cx + .38, .95, .14], [.9, -.5, 0], 2.2), R: tgnL ? ke(tgnL, [.9, -.5, 0], 2.4) : usap ? lok(.36, 1.05 + .05 * Math.sin(lt * 12 + 1), .22, [.9, -.6, 0]) : ke([cx - .38, .95, .14], [.9, -.5, 0], 2.2) } });
  });
  tag(ctx, 'BATERAI DIJEMUR', win(lt, T0.ng - .1, T0.bi - .05), '#ffd23a', 540, 290, 106); tag(ctx, 'BIAR KEISI LAGI', win(lt, T0.bi, ls(1) + .2), '#7cf0a0', 540, 290, 106, .04);
}
const JZB = -.32;
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Itu baterai, Bud, bukan kerupuk!" =====
const T1 = { it: wt(1, 'itu'), ba: wt(1, 'baterai'), bu: wt(1, 'bukan'), ke: wt(1, 'kerupuk') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.42, -.02, .06)], [ls(2), camS(.42, .16, .06), ease]]), fR = bicara(EM(t, [[ls(1), 'curiga', { look: [-.7, .4] }], [T1.bu, 'datar', { look: [-.8, .1] }]], 3), t, T1.it - .05, ls(2)), fB = EM(t, [[ls(1), 'netral', { look: [.7, 0] }], [T1.ke, 'datar', { look: [.8, 0] }]], 4), tj = easeOut(inv(T1.it - .1, T1.it + .15, t));
  draw3d(ctx, cam, () => { halB(t); mejaTampah(t); SLOT.forEach(([u, v], i) => jajar(u, v, .088, { y: .1 * Math.sin(i * 3) })); orang({ x: -.12, z: JZB, yaw: .15, t, face: fB, headYaw: .3, arms: { L: ke([.2, 1.0, .1], [.9, -.6, 0], 2.2), R: ke([-.42, .95, .14], [.9, -.6, 0], 2.2) } }); const R = orang({ P: RANI3, x: .84, z: -.14, yaw: -.35, t, face: fR, headYaw: -.12, headPitch: .06, arms: { L: camp(lok(.1, .72, .26, [.9, -.4, 0]), lok(.3, .92 + Math.sin(t * 9) * .02, .42, [.9, -.6, 0]), tj), R: lok(.05, .7, .26, [.9, -.4, 0]) } }); if (tj > .7) jari3(R.hand.L, [-.9, -.05, .2], .1); });
  const k = win(t, T1.bu - .05, ls(2) + .2); gelembung(ctx, 800, 560, 175, k, [820, 780], c => { drawKerupuk(c, 800, 560, 1.25, { puff: 1, t }); }); silangS(ctx, 910, 690, 62, win(t, T1.ke + .1, ls(2) + .2));
  tag(ctx, 'ITU BATERAI', win(t, T1.ba - .1, T1.bu - .05), '#ff9a6a', 540, 290, 124); tag(ctx, 'BUKAN KERUPUK!', win(t, T1.bu, ls(2) + .2), '#ffd23a', 540, 290, 110, .04);
});

// ===== ruang tengah: TV di kiri, Budi & Rani di kanan =====
const TVX = -.66, TVZ = -.62, TVY = .3;
const isiTV = (t, k = 1) => (c, w, h) => { if (k <= 0) return; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6fd0ff'); g.addColorStop(1, '#d8f4ff'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#7ec66a'; c.fillRect(0, h * .72, w, h); circle(c, w * .8, h * .22, 60); c.fillStyle = '#ffd84a'; c.fill(); for (let i = 0; i < 3; i++) { const x = (w * .2 + i * 300 + t * 90) % (w + 200) - 100, y = h * .68 - Math.abs(Math.sin(t * 5 + i)) * 70; ellipse(c, x, y, 74, 62); fillStroke(c, ['#ffd23a', '#ff8fb0', '#9fd3ff'][i], 10); circle(c, x + 22, y - 14, 10); c.fillStyle = INK; c.fill(); circle(c, x + 50, y - 14, 10); c.fill(); } };
function ruangTV(t, o = {}) { ruang3d(t, { hujan: 0, malam: o.malam || 0, karpetX: .1 }); return tv3d(TVX, TVZ, TVY, { t, isi: isiTV(t, o.on ? 1 : 0), nyala: !!o.on }); }
const pegangR = (p, yaw = -.9, o = {}) => remote3(M4.chain(M4.T(p), M4.RY(-.95), M4.RX(1.0)), 1, o);

// ===== 2 Eh, 2 jam kemudian dipasang, TV-nya nyala. Rani langsung diam. =====
const T2 = { ja: wt(2, 'jam'), di: wt(2, 'dipasang'), tv: wt(2, 'tvnya'), ny: wt(2, 'nyala'), ra: wt(2, 'rani'), dm: wt(2, 'diam') };
SH(ls(2), T2.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const q = inv(ls(2), T2.di - .1, t), cam = kam(t, [[ls(2), [0, 1.55, 1.75, 0, .84, .2, 40]], [T2.di, [.05, 1.45, 1.5, 0, .82, .2, 40], ease]]);
  draw3d(ctx, cam, () => { halB(t, { rumah: 0 }); mejaTampah(t); SLOT.forEach(([u, v], i) => jajar(u, v, .088, { y: .1 * Math.sin(i * 3), f: i === 5 ? { eyes: 'happy', mouth: 'smile' } : null, id: i, t })); });
  jamCepat(ctx, 540, 560, 1.0, 1 + easeInOut(q) * 2, { col: '#ffd23a' }); tag(ctx, '2 JAM KEMUDIAN', win(t, T2.ja - .2, T2.di), '#ffd23a', 540, 290, 108);
});
SH(T2.di - .06, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const on = t > T2.ny - .06, cam = goyang(kam(t, [[T2.di - .06, camS(.02, -.1, .1)], [T2.ny, camS(-.02, .02, .1), ease], [T2.ra, camS(.46, .12, .08), ease], [ls(3), camS(.72, .45, .08), ease]]), t, [T2.ny], .02);
  const fB = EM(t, [[T2.di - .1, 'netral', { look: [-.8, .1] }], [T2.ny - .02, 'takjub', { look: [-.7, 0] }], [T2.ra, 'bangga']], 5), fR = EM(t, [[T2.di - .1, 'sombong', { look: [-.6, .1] }], [T2.ny + .1, 'kaget', { look: [-.8, 0] }], [T2.dm - .1, 'datar', { look: [.6, .2] }]], 6);
  draw3d(ctx, cam, () => { ruangTV(t, { on }); const B = orang({ x: .22, z: -.05, yaw: -.4, t, tt: t, hop: on ? [T2.ny + .12] : null, hopH: .16, face: fB, headYaw: -.2, keep: true, arms: { R: lok(.2, .72, .4, [.9, -.6, 0]), L: lok(.02, .66, .27, [.9, -.5, 0]) } }); pegangR(V3.add(B.hand.R, [-.05, .035, .03]), -.4, { tekan: t > T2.di + .3 ? 1 : 0 }); orang({ P: RANI3, x: .92, z: -.16, yaw: -.2, t, face: fR, headYaw: -.1, arms: { L: lok(-.02, .74, .27, [.9, -.4, 0]), R: lok(-.02, .7, .25, [.9, -.4, 0]) } }); });
  const a = G3.project([TVX + .1, .82, TVZ + .2]); if (on) scr(ctx, c => bintangPukul(c, a[0], a[1], inv(T2.ny - .06, T2.ny + .5, t), 260, 14, '#ffe98a')); tag(ctx, 'TV-NYA NYALA!', win(t, T2.tv - .05, T2.ra), '#7cf0a0', 540, 290, 116); const r = G3.project([.92, 1.52, 0]); scr(ctx, c => { const k = win(t, T2.dm - .1, ls(3) + .2); if (k > 0) text(c, '...', r[0], r[1] - 20, 150 * k, '#ffffff', INK, 14); }); tag(ctx, 'RANI DIAM', win(t, T2.dm - .1, ls(3) + .2), '#9fd3ff', 540, 290, 124, .04);
});

// ===== 3 Kata Budi: "Tuh, matahari kan gratis!" Baterai jam sama baterai senter ikut dijemur semua. =====
const T3 = { tu: wt(3, 'tuh'), ma: wt(3, 'matahari'), gr: wt(3, 'gratis'), ba: wt(3, 'baterai'), ja: wt(3, 'jam'), se: wt(3, 'senter'), ik: wt(3, 'ikut'), sm: wt(3, 'semua') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cx = 0, a = t < T3.ba - .1, cam = kam(t, a ? [[ls(3), camS(.1, .1, -.02)], [T3.ba - .1, camS(.12, .3, -.02), ease]] : [[T3.ba - .1, [cx, 1.6, 3.0, cx, 1.02, .1, 40]], [T3.ik, [cx, 1.6, 2.75, cx, 1.0, .1, 40], ease], [ls(4), [cx, 1.6, 2.6, cx, .98, .1, 40], ease]]);
  const fB = a ? bicara(EM(t, [[ls(3), 'sombong'], [T3.gr - .1, 'bangga']], 7), t, T3.tu - .05, T3.ba - .15) : EM(t, [[T3.ba - .1, 'licik', { look: [0, .7] }], [T3.sm - .1, 'bangga']], 8), tk = easeOut(inv(T3.ma - .1, T3.ma + .15, t));
  draw3d(ctx, cam, () => { halB(t, { rumah: a ? 0 : -1 }); matahari3(...(a ? [.62, 1.95, -.9] : MTH), a ? .3 : .2, t, suryaF); mejaTampah(t); SLOT.forEach(([u, v], i) => jajar(u, v, .088, { y: .1 * Math.sin(i * 3) }));
    let L = lok(.32, 1.0, .24, [.9, -.6, 0]), R = lok(.32, 1.0, .24, [.9, -.6, 0]);
    if (!a) { const dj = (at, u, v, s, i) => { const k = easeInOut(inv(at - .35, at + .05, t)); if (k <= 0) return null; const tj = tpP(u, v, .05), p = V3.lerp([u < 0 ? -.5 : .5, 1.1, .15], tj, k); p[1] += Math.sin(k * Math.PI) * .12; baterai3(M4.chain(M4.T(p), M4.RX(TIL * k), M4.RY(i), M4.RX(-Math.PI / 2 * k)), s, {}); return k < 1 ? p : null; }; const p1 = dj(T3.ja, -.72, -.05, .07, .5), p2 = dj(T3.se, .72, -.05, .12, -.4); if (p1) R = ke(p1, [.9, -.6, 0], 2.4); if (p2) L = ke(p2, [.9, -.6, 0], 2.4);
      jam3(M4.chain(M4.T(-.42, .76, .5), M4.RY(.2)), .11, 10.2, { id: 1 }); senterB3(M4.chain(M4.T(.42, .77, .5), M4.RZ(-.2))); }
    const B = orang({ x: cx, z: JZB, yaw: a ? .1 : 0, t, face: fB, headPitch: a ? -.06 : .12, arms: a ? { L: camp(lok(.2, .8, .3, [.9, -.5, 0]), lok(.4, 1.36, .2, [.9, -.4, 0]), tk), R } : { L, R } }); if (a && tk > .7) jari3(B.hand.L, [.35, .9, -.2], .1); });
  tag(ctx, 'MATAHARI KAN GRATIS', win(t, T3.ma - .1, T3.ba - .15), '#ffd23a', 540, 290, 82); if (!a) { const j = G3.project([-.4, .6, .5]), s = G3.project([.4, .6, .5]); tag(ctx, 'JAM', win(t, T3.ja - .05, ls(4) + .2), '#9fe0ff', j[0], j[1] + 40, 66, 0); tag(ctx, 'SENTER', win(t, T3.se - .05, ls(4) + .2), '#ff9a8a', s[0] - 10, s[1] + 40, 66, 0); } tag(ctx, 'DIJEMUR SEMUA', win(t, T3.ik - .1, ls(4) + .2), '#ff9a6a', 540, 290, 108, .04);
});

// ===== 4 Hari pertama, remotenya kuat sampai malam. / 5 Hari kedua 10 menit. Hari ketiga, sekali pencet, mati. =====
const T4 = { ha: wt(4, 'hari'), ku: wt(4, 'kuat'), ma: wt(4, 'malam') }, T5 = { ke: wt(5, 'kedua'), ku: wt(5, 'kuatnya'), me: wt(5, 'menit'), h3: wt(5, 'hari', 0, 1), k3: wt(5, 'ketiga'), se: wt(5, 'sekali'), pe: wt(5, 'pencet'), mt: wt(5, 'mati') };
const duduk = (t, f, o = {}) => { bangku3d(.42, -.05); return orang(Object.assign({ x: .42, z: -.05, yaw: -.45, sit: .42, t, face: f, headYaw: -.15, arms: { R: lok(.2, .74, .4, [.9, -.6, 0]), L: lok(.02, .66, .3, [.9, -.5, 0]) } }, o)); };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const m = inv(T4.ku - .2, T4.ma, t), cam = kam(t, [[ls(4), camS(.0, -.05, .1)], [ls(5), camS(.02, .14, .1), ease]]), f = EM(t, [[ls(4), 'lega', { look: [-.7, 0] }], [T4.ma - .1, 'bangga']], 9);
  draw3d(ctx, cam, () => { ruangTV(t, { on: 1, malam: m }); const B = duduk(t, f); pegangR(V3.add(B.hand.R, [-.01, .06, .04]), -.4); }); if (m > 0) malam(ctx, .42 * m, { glow: [[...G3.project([TVX + .1, .85, TVZ + .2]).slice(0, 2), 420, .4, '150,215,255']] });
  jamCepat(ctx, 235, 560, .8, 1 + easeInOut(inv(ls(4) + .2, T4.ma, t)) * 9, { col: '#7cf0a0' }); tag(ctx, 'HARI 1: KUAT', win(t, T4.ha, ls(5) + .1), '#7cf0a0', 540, 290, 116);
});
SH(ls(5), T5.h3 - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const of = T5.me + .02, on = t > T5.ku - .35 && t < of, cam = kam(t, [[ls(5), camS(.0, .0, .1)], [T5.ku, camS(0, .08, .1), ease], [T5.h3, camS(.08, .3, .1), ease]]), f = EM(t, [[ls(5), 'licik', { look: [-.7, 0] }], [T5.ku - .2, 'lega', { look: [-.7, 0] }], [of + .06, 'kaget', { look: [-.7, .1] }]], 10);
  draw3d(ctx, cam, () => { ruangTV(t, { on }); const B = duduk(t, f); pegangR(V3.add(B.hand.R, [-.01, .06, .04]), -.4, { tekan: Math.sin(t * 14) > 0 && t > of ? 1 : 0 }); });
  jamCepat(ctx, 235, 560, .8, 1 + inv(T5.ku - .3, of, t) * .17, { col: '#ffd23a' }); tag(ctx, 'HARI 2', win(t, T5.ke - .2, T5.ku - .05), '#ffd23a', 540, 290, 130); tag(ctx, 'CUMA 10 MENIT', win(t, T5.ku, T5.h3), '#ff9a6a', 540, 290, 110, .04);
});
SH(T5.h3 - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const on = t > T5.pe + .05 && t < T5.mt - .04, cam = kam(t, [[T5.h3 - .06, camS(.05, .1, .1)], [T5.pe, camS(.08, .22, .1), ease], [ls(6), camS(.26, .5, .1), ease]]), f = EM(t, [[T5.h3 - .1, 'cemas', { look: [-.4, .7] }], [T5.pe, 'takjub', { look: [-.7, 0] }], [T5.mt + .02, 'datar', { look: [-.6, .1] }]], 11);
  draw3d(ctx, cam, () => { ruangTV(t, { on }); const B = duduk(t, f); pegangR(V3.add(B.hand.R, [-.01, .06, .04]), -.4, { tekan: t > T5.pe - .05 && t < T5.pe + .25 ? 1 : 0 }); });
  sfxS(ctx, 'PET.', 300, 1000, 120, win(t, T5.mt, ls(6)), '#fff', -.08); tag(ctx, 'HARI 3', win(t, T5.k3 - .2, T5.se - .05), '#ff9a6a', 540, 290, 130); tag(ctx, 'SEKALI PENCET, MATI', win(t, T5.pe - .05, ls(6) + .2), '#ff6a5a', 540, 290, 84, .04);
});

// ===== 6 Budi jemur lebih lama, dari pagi sampai sore. Baterainya malah ngeluarin cairan. =====
const T6 = { le: wt(6, 'lebih'), pa: wt(6, 'pagi'), so: wt(6, 'sore'), ba: wt(6, 'baterainya'), ng: wt(6, 'ngeluarin'), ca: wt(6, 'cairan') };
SH(ls(6), T6.ba - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const q = easeInOut(inv(T6.pa - .3, T6.so + .3, t)), an = lerp(2.6, .5, q), S = [Math.cos(an) * .85, 1.35 + Math.sin(an) * .62, -1.1], cam = kam(t, [[ls(6), [0, 1.5, 3.1, 0, 1.12, 0, 40]], [T6.ba, [0, 1.5, 2.8, 0, 1.1, 0, 40], ease]]), f = EM(t, [[ls(6), 'licik', { look: [0, .6] }], [T6.pa, 'netral', { look: [lerp(-.7, .7, q), -.6] }], [T6.so, 'ngeden', { look: [.6, .2] }]], 12);
  draw3d(ctx, cam, () => { halB(t, { rumah: 0, sore: inv(.6, 1, q) }); matahari3(...S, .22, t, q > .75 ? { eyes: 'half', mouth: 'flat' } : suryaF); mejaTampah(t); SLOT.forEach(([u, v], i) => jajar(u, v, .088, { y: .1 * Math.sin(i * 3) })); const kp = Math.sin(t * 13) * .1; const B = orang({ x: 0, z: JZB, yaw: 0, t, face: f, arms: { R: lok(.3, 1.02 + kp, .3, [.9, -.6, 0]), L: lok(.02, .72, .26, [.9, -.4, 0]) } }); G3.add({ mesh: G3.mesh.rbox(.24, .2, .012, .02), M: M4.chain(M4.T(V3.add(B.hand.R, [.02, .12, .03])), M4.RX(kp * 3), M4.RZ(.2)), col: '#e6b86a', line: .009 }); });
  timeGrade(ctx, .5 * inv(.65, 1, q), 'senja'); tag(ctx, 'DARI PAGI...', win(t, T6.pa - .15, T6.so - .15), '#ffd23a', 540, 290, 124); tag(ctx, 'SAMPAI SORE', win(t, T6.so - .1, T6.ba), '#ff9a6a', 540, 290, 124, .04);
});
SH(T6.ba - .08, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const k = easeOut(inv(T6.ng, T6.ca + .3, t)), cam = kam(t, [[T6.ba - .08, [.05, 1.6, 2.5, 0, 1.03, .1, 40]], [T6.ng, [0, 1.5, 2.05, 0, .98, .1, 40], ease], [ls(7), [0, 1.48, 1.85, 0, .96, .1, 40], ease]]), f = EM(t, [[T6.ba - .1, 'netral', { look: [0, .8] }], [T6.ng + .1, 'kaget', { look: [0, .9] }]], 13);
  draw3d(ctx, cam, () => { halB(t, { rumah: 0, sore: 1 }); mejaTampah(t); SLOT.forEach(([u, v], i) => { const sak = i === 5 || i === 4; jajar(u, v, .088, { y: .1 * Math.sin(i * 3), kena: sak ? k : 0, f: i === 5 ? (t > T6.ng ? { eyes: 'flinch', mouth: 'wobble' } : { eyes: 'half', mouth: 'flat' }) : null, id: i, t }); if (sak && k > 0) { const p = tpP(u, v - .27, .012); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.RX(TIL), M4.S(.045 * k, .008, .03 * k)), col: BT.bocor, line: .006, rim: .8 }); } }); orang({ x: 0, z: JZB - .12, yaw: 0, t, face: f, headPitch: .12, arms: { L: lok(.36, 1.05, .2, [.9, -.6, 0]), R: lok(.36, 1.05, .2, [.9, -.6, 0]) } }); });
  timeGrade(ctx, .4, 'senja'); tag(ctx, 'KELUAR CAIRAN!', win(t, T6.ng - .05, ls(7) + .2), '#ff6a5a', 540, 290, 110, .04);
});

// ===== 7 Jadi begini. Matahari nggak ngisi baterainya. Yang keluar itu sisa tenaga terakhir. =====
const T7 = { ma: wt(7, 'matahari'), ng: wt(7, 'ngisi'), ya: wt(7, 'yang'), si: wt(7, 'sisa'), te: wt(7, 'terakhir') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(7), [0, 1.3, 2.7, 0, 1.12, 0, 40]], [T7.ya, [0, 1.25, 2.4, 0, 1.08, 0, 40], ease], [ls(8), [.05, 1.2, 2.15, .03, 1.02, 0, 40], ease]]), k = .25, f = t < T7.ya ? { eyes: 'normal', mouth: 'flat', look: [-.7, -.6] } : { eyes: 'half', mouth: 'wobble', look: [0, .4] };
  draw3d(ctx, cam, () => { halB(t, { rumah: 0 }); matahari3(-.4, 1.62, -.5, .2, t, t > T7.ng && t < T7.ya ? { eyes: 'normal', mouth: 'wobble', look: [.7, .5] } : suryaF); G3.add({ mesh: G3.mesh.lathe('jb:tunggul', [[.62, 0], [.56, .3], [0, .31]]), M: M4.chain(M4.T(.12, 0, 0), M4.S(.8, 1, .8)), col: '#b97b42', line: .012 }); baterai3(M4.T(.16, .79, 0), .48, { sisa: k, t }); });
  const S = G3.project([-.2, 1.42, -.4]), B = G3.project([.02, 1.12, .1]), a = win(t, T7.ma, T7.ya); scr(ctx, c => { const an = Math.atan2(B[1] - S[1], B[0] - S[0]); panahTebal(c, S[0], S[1], an, 230 * clamp(a), '#ffd23a', 44); }); silangS(ctx, (S[0] + B[0]) / 2, (S[1] + B[1]) / 2, 100, win(t, T7.ng - .15, T7.ya));
  const e = G3.project([.16, .524, .17]); scr(ctx, c => { const q = win(t, T7.si - .1, ls(8) + .2); if (q > 0) { rrect(c, e[0] - 105, e[1] - 60, 210, 120, 30); c.lineWidth = 22 * q; c.strokeStyle = INK; c.stroke(); c.lineWidth = 12 * q; c.strokeStyle = '#ff3b3b'; c.stroke(); } });
  tag(ctx, 'NGGAK NGISI', win(t, T7.ng - .25, T7.ya - .05), '#ff7a5a', 540, 290, 124); tag(ctx, 'SISA TERAKHIR', win(t, T7.si - .1, ls(8) + .2), '#ffd23a', 540, 290, 112, .04);
});

// ===== 8 Baterai yang hampir habis masih punya sisa sedikit, tapi keluarnya susah. Kena hangat, jalannya lancar sebentar. =====  (dunia dalam baterai)
const T8 = { ha: wt(8, 'habis'), pu: wt(8, 'punya'), si: wt(8, 'sisa'), ta: wt(8, 'tapi'), su: wt(8, 'susah'), ke: wt(8, 'kena'), hg: wt(8, 'hangat'), ja: wt(8, 'jalannya'), la: wt(8, 'lancar'), se: wt(8, 'sebentar') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const pn = easeInOut(inv(T8.ke, T8.hg + .4, t)), jl = inv(T8.ja - .1, T8.se + .1, t), hb = inv(T8.se - .1, T8.se + .45, t); bgSinar(ctx, mixC('#2c2f5c', '#a8482c', pn), mixC('#383c74', '#c8602f', pn), t);
  scr(ctx, c => {
    const y = 820; rrect(c, 110, y - 250, 700, 500, 70); fillStroke(c, mixC('#4a4f86', '#e08a4a', pn), 20); rrect(c, 800, y - 92, 90, 184, 24); fillStroke(c, '#d9dee8', 18); rrect(c, 160, y - 200, 600, 400, 44); c.fillStyle = mixC('#1b1f45', '#6a2f1f', pn); c.fill();
    // jalan keluar: lorong bergerigi, sempit saat dingin, lebar saat hangat
    const lb = lerp(30, 74, pn); c.save(); rrect(c, 160, y - 200, 600, 400, 44); c.clip(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(430, y + s * 220); for (let i = 0; i <= 10; i++) { const x = 430 + i * 35; c.lineTo(x, y + s * (lb + (i % 2 ? 26 : 0) + Math.sin(t * 3 + i) * 3)); } c.lineTo(800, y + s * 220); c.closePath(); fillStroke(c, mixC('#7a80b8', '#ffb06a', pn), 12); } c.restore();
    c.fillStyle = mixC('#1b1f45', '#6a2f1f', pn); c.fillRect(752, y - lb, 70, lb * 2);
    // tiga butir tenaga terakhir
    for (let i = 0; i < 3; i++) { const g = clamp(jl * 1.9 - i * .42), x0 = 250 + (i % 2) * 90, y0 = y + [-90, 0, 95][i], sus = t > T8.ta && pn < .3 ? inv(T8.ta, T8.su, t) * (1 - pn) : 0; let x = x0 + (i === 1 ? sus * 90 : sus * 30), yy = y0 + Math.sin(t * 3 + i * 2) * 10; if (i === 1 && sus > .9) x += Math.sin(t * 40) * 6; if (g > 0) { x = lerp(x, 960, easeInOut(g)); yy = lerp(yy, y, clamp(g * 2.2)); } if (g >= 1) continue; const r = 52; circle(c, x, yy, r); fillStroke(c, '#ffe45a', 13); propFace(c, x, yy, r * 1.35, g > 0 ? { eyes: 'happy', mouth: 'grin' } : sus > .6 && i === 1 ? { eyes: 'flinch', mouth: 'teeth' } : { eyes: 'half', mouth: 'flat' }, { t }); }
    // lampu di ujung
    const ny = clamp(jl * 2.2 - .7) * (1 - hb); if (ny > 0) { const gr = c.createRadialGradient(950, y - 150, 10, 950, y - 150, 190); gr.addColorStop(0, `rgba(255,240,150,${.75 * ny})`); gr.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = gr; c.fillRect(740, y - 360, 340, 400); } line(c, 890, y, 950, y, 16, INK); line(c, 950, y, 950, y - 80, 16, INK); circle(c, 950, y - 150, 62); fillStroke(c, mixC('#8b93a8', '#fff0a0', ny), 14); rrect(c, 922, y - 100, 56, 40, 8); fillStroke(c, '#c3cad8', 10);
    if (pn > 0) { c.globalAlpha = pn; for (let i = 0; i < 4; i++) { const x = 230 + i * 150; c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = '#ffd23a'; c.beginPath(); for (let k = 0; k <= 12; k++) { const yy = y + 390 - k * 9 - ((t * 60) % 20), xx = x + Math.sin(k * .8 + t * 5) * 14; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.globalAlpha = 1; }
  });
  tag(ctx, 'SISA SEDIKIT', win(t, T8.pu - .1, T8.ta - .05), '#ffe45a', 540, 290, 122); tag(ctx, 'KELUARNYA SUSAH', win(t, T8.ta, T8.ke - .05), '#ff9a8a', 540, 290, 100); tag(ctx, 'KENA HANGAT', win(t, T8.ke, T8.ja - .05), '#ffb06a', 540, 290, 124); tag(ctx, 'LANCAR SEBENTAR', win(t, T8.la - .1, ls(9) + .2), '#ffd23a', 540, 290, 102, .04);
});

// ===== 9 Kayak odol yang udah tipis. Digulung, dipencet, keluar lagi. Tapi nggak ada odol baru yang masuk. =====
const T9 = { od: wt(9, 'odol'), ti: wt(9, 'tipis'), gu: wt(9, 'digulung'), pe: wt(9, 'dipencet'), ke: wt(9, 'keluar'), ta: wt(9, 'tapi'), ba: wt(9, 'baru'), ms: wt(9, 'masuk') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const g = easeInOut(inv(T9.gu, T9.pe, t)), pc = win(t, T9.pe, T9.ta, .15, .2), kl = easeOut(inv(T9.pe + .15, T9.ke + .2, t)), P = [.0, .9, .4], cam = kam(t, [[ls(9), [.05, 1.4, 2.5, 0, 1.12, 0, 40]], [T9.gu, [.04, 1.35, 2.1, 0, 1.08, 0, 40], ease], [T9.ta, [.04, 1.35, 1.95, .02, 1.08, 0, 40], ease], [ls(10), [.04, 1.35, 2.2, .0, 1.1, 0, 40], ease]]);
  const f = EM(t, [[ls(9), 'netral', { look: [0, .7] }], [T9.gu, 'ngeden', { look: [0, .7] }], [T9.ke, 'bangga'], [T9.ta, 'netral', { look: [0, .7] }], [T9.ba, 'sadar', { look: [0, .5] }]], 14);
  draw3d(ctx, cam, () => { latar3d('#bfe9e2', '#e9fbf6'); const O = odol3(M4.chain(M4.T(V3.add(P, [-.12 * g, 0, 0])), M4.RZ(.04)), { gulung: g, pencet: pc, keluar: kl, t }); orang({ x: 0, z: -.08, yaw: 0, t, face: f, headPitch: .06, arms: { R: ke(V3.add(O.ekor, [-.03, -.04 + .02 * Math.sin(t * 16) * (g > 0 && g < 1 ? 1 : 0), .02]), [.9, -.6, 0], 2.4), L: ke(V3.add(O.tutup, [0, -.1, -.02]), [.9, -.6, 0], 2.4) } }); });
  tag(ctx, 'ODOL UDAH TIPIS', win(t, T9.od - .1, T9.gu - .05), '#9fe0ff', 540, 290, 104); tag(ctx, 'DIGULUNG', win(t, T9.gu, T9.pe - .02), '#ffd23a', 540, 290, 130); tag(ctx, 'KELUAR LAGI!', win(t, T9.pe, T9.ta - .05), '#7cf0a0', 540, 290, 122); tag(ctx, 'NGGAK ADA YANG MASUK', win(t, T9.ta + .1, ls(10) + .2), '#ff7a5a', 540, 290, 80, .04);
});

// ===== 10 Dan kalau kepanasan, baterainya bisa bocor, remotenya ikut rusak. =====
const TA = { kp: wt(10, 'kepanasan'), bo: wt(10, 'bocor'), re: wt(10, 'remotenya'), ru: wt(10, 'rusak') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const k = easeOut(inv(TA.bo - .1, TA.re, t)), P = [.27, 1.04, .3], cam = goyang(kam(t, [[ls(10), [.06, 1.4, 2.6, .04, 1.1, 0, 40]], [TA.bo, [.14, 1.32, 1.9, .12, 1.04, .1, 40], ease], [TA.re, [.14, 1.3, 1.8, .12, 1.04, .1, 40], ease], [ls(11), [.06, 1.36, 2.4, .04, 1.08, 0, 40], ease]]), t, [TA.ru], .015), f = EM(t, [[ls(10), 'cemas', { look: [0, .7] }], [TA.bo, 'meringis'], [TA.ru - .1, 'kaget', { look: [0, .7] }]], 15);
  draw3d(ctx, cam, () => { ruangTV(t, { on: 0 }); remoteBelakang3(M4.chain(M4.T(P), M4.RX(-.12), M4.RZ(Math.sin(t * 2) * .02)), .8, { kena: k }); orang({ x: -.2, z: -.12, yaw: .15, t, face: Object.assign({}, f, { look: [.7, .2] }), headYaw: .1, arms: { L: ke([P[0] + .02, P[1] - .24, P[2] - .03], [.9, -.6, 0], 2.4), R: lok(.05, .74, .28, [.9, -.5, 0]) } }); });
  const a = G3.project([.27, 1.04, .4]); if (t < TA.re) scr(ctx, c => { for (let i = 0; i < 3; i++) uap(c, a[0] - 60 + i * 60, a[1] - 190 - ((t * 90 + i * 40) % 120), 34, .5 * (1 - ((t * 90 + i * 40) % 120) / 120), '255,217,176'); });
  silangS(ctx, a[0] + 90, a[1] - 230, 90, win(t, TA.ru - .05, ls(11) + .2)); tag(ctx, 'KEPANASAN', win(t, TA.kp - .1, TA.bo - .1), '#ff9a6a', 540, 290, 128); tag(ctx, 'BISA BOCOR', win(t, TA.bo - .05, TA.re - .05), '#ff6a5a', 540, 290, 128); tag(ctx, 'REMOTE IKUT RUSAK', win(t, TA.re, ls(11) + .2), '#ffd23a', 540, 290, 92, .04);
});

// ===== 11 Akhirnya Ibu beliin baterai baru. Tapi yang lama, sayang kalau dibuang. Jadi, -> loop =====
const TB = { ib: wt(11, 'ibu'), ba: wt(11, 'baru'), ta: wt(11, 'tapi'), la: wt(11, 'lama'), sa: wt(11, 'sayang'), di: wt(11, 'dibuang'), jd: wt(11, 'jadi') };
SH(ls(11), TB.jd - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > TB.ta - .08, cam = kam(t, b ? [[TB.ta - .08, camS(-.24, .55, .0)], [TB.jd, camS(-.24, .85, .0), ease]] : [[ls(11), camS(.12, -.02, .08)], [TB.ta - .08, camS(.12, .12, .08), ease]]), fB = b ? EM(t, [[TB.ta - .1, 'netral', { look: [.1, .8] }], [TB.sa - .1, 'cemas', { look: [.1, .8] }], [TB.di + .15, 'licik', { look: [.7, -.4] }]], 16) : EM(t, [[ls(11), 'takjub', { look: [.6, .3] }], [TB.ba, 'bangga']], 17), k = easeOut(inv(TB.ib, TB.ba, t));
  draw3d(ctx, cam, () => { ruangTV(t, { on: t > TB.ba }); const B = orang({ x: -.24, z: -.05, yaw: b ? 0 : .3, t, face: fB, headYaw: b ? 0 : .15, headPitch: b ? .1 : 0, arms: b ? { L: lok(.02, .7, .36, [.9, -.6, 0]), R: lok(.02, .68, .36, [.9, -.6, 0]) } : { L: lok(.2, .9, .4, [.9, -.6, 0]), R: lok(.1, .74, .3, [.9, -.5, 0]) } });
    if (b) { const p = V3.lerp(B.hand.L, B.hand.R, .5); for (const d of [-1, 1]) baterai3(M4.chain(M4.T(p[0] + d * .045, p[1] + .08, p[2] + .05), M4.RZ(-d * .12)), .088, { f: { eyes: d > 0 ? 'wide' : 'normal', mouth: 'wobble', look: [0, -.8] }, id: 20 + d, t }); }
    else { const I = orang({ P: IBU3, x: .56, z: -.1, yaw: -.35, t, face: EM(t, [[ls(11), 'netral', { look: [-.7, .1] }], [TB.ba - .1, 'lega']], 18), headYaw: -.1, arms: { L: lok(.0, .7, .24, [.9, -.4, 0]), R: camp(lok(.0, .74, .28, [.9, -.5, 0]), lok(.24, .92, .44, [.9, -.6, 0]), k) } }); const p = V3.add(I.hand.R, [0, .1, .05]); G3.add({ mesh: G3.mesh.rbox(.24, .26, .02, .02), M: M4.T(p[0], p[1] + .02, p[2] - .03), col: '#ffd23a', line: .009 }); for (const d of [-1, 1]) baterai3(M4.T(p[0] + d * .05, p[1], p[2] + .02), .085, {}); } });
  if (!b) { const a = G3.project([.3, 1.08, .4]); scr(ctx, c => glint(c, a[0], a[1], 90, t, TB.ba, .6)); } tag(ctx, 'BATERAI BARU', win(t, TB.ib + .1, TB.ta - .1), '#7cf0a0', 540, 290, 116); tag(ctx, 'SAYANG DIBUANG', win(t, TB.sa - .1, TB.jd), '#ffd23a', 540, 290, 104, .04);
});
SH(TB.jd - .1, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));
