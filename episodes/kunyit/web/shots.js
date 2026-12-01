// ---------- Fakta Unik: "Noda kunyit jadi merah" (~54 dtk, tanpa CTA) ----------
// Bentuk cerita keenam belas: "barang pinjaman + tenggat" (kemeja Rani dipinjam tanpa izin, Rani pulang jam 5). Tanpa taruhan, tanpa lelucon sisipan
// (arahan pemilik 1-12-2026: natural saja). Dua solusi populer gagal (sabun ditambah, disikat), Ibu: "bilas, jemur", merah balik kuning,
// analogi bunglon, sinar matahari memecah warna kunyit (dunia mikro), noda hilang, Rani pulang. Loop: "kalau pagi itu," = frame 0.
// Set: halaman cuci (halamanKN + mejaCuci + baskom + papan gilesan, env_kunyit) dan ruang tengah (rumahBG, env_jemur) + cermin.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const C = (b, e) => Object.assign({}, b, e);
const RANI_K = C(RANI, { cols: [KNP.shirt, KNP.shirt] });   // Rani memakai kemejanya (akhir)
const LN = {}; WORDS.forEach(w => { (LN[w.line] = LN[w.line] || []).push(w); });
const ls = i => LN[i][0].s;
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const fw = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.s; };
const wt = (i, str, d = 0, n = 0) => fw(i, str, n) + d;
const ENDT = WORDS[WORDS.length - 1].e + .6;
const SH = (s, e, o, draw) => SHOTS.push(Object.assign({ start: s, end: e, draw }, o));
const CKS = (t, keys, sh = 2) => camKeys(t, t, keys, sh);
const standL = { L: [.1, -.04], R: [.1, -.04] };
const _warned = new Set();
const gapCheck = (keys, seed) => { for (let i = 1; i < keys.length; i++) if (keys[i][0] - keys[i - 1][0] < .55 && !_warned.has(seed)) { _warned.add(seed); console.log('PERINGATAN ekspresi seed ' + seed + ': jarak ganti ' + (keys[i][0] - keys[i - 1][0]).toFixed(2) + ' dtk < 0,55'); } };
const EF = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false, idleBlink: false }));
const EM = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false }));
const EC = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed }));
const _blurBuf = document.createElement('canvas'); _blurBuf.width = W; _blurBuf.height = H; const _bctx = _blurBuf.getContext('2d');
function blurLayer(ctx, draw, px) {
  _bctx.setTransform(1, 0, 0, 1, 0, 0); _bctx.filter = 'none'; _bctx.globalAlpha = 1; _bctx.clearRect(0, 0, W, H); draw(_bctx);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${px}px)`; ctx.drawImage(_blurBuf, -W * .02, -H * .02, W * 1.04, H * 1.04); ctx.restore();
}
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', y, size || 104));
const BK = KNL.back, S = KNL.s, FT = JL.feet, BX = KNL.budi;
const [SX, SY] = KNL.shirt, [NX, NY, NR] = KNL.noda, NW = [SX + NX, SY + NY];   // noda di dunia (444, 1070)
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}, y = BK) {
  drawStick(ctx, C(P, Object.assign({ x, y, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const rB = (wx, wy, bend = 1, px = BX, flip = -1, py = BK) => reach(px, py, S, flip, wx, wy, bend);

// ===== adegan halaman cuci (bersama) =====
// o: { fB, armsB, bx, flipB, bExtra, fI, armsI, ix, flipI, iExtra, shirt (opsi drawKemejaN) | false, sabun (true|false), sikat, ember,
//      sun [x,y], sunFace, jemur (opsi kemeja di tali) , extra(ctx), front(ctx) }
function halaman(ctx, t, cam, o = {}) {
  halamanKN(ctx, o.tBG == null ? t : o.tBG, cam, { sun: o.sun, sunFace: o.sunFace, sunR: o.sunR });
  drawTaliJemur(ctx);
  if (o.jemur) drawKemejaN(ctx, KNL.jemur, jemurY(KNL.jemur), 1, Object.assign({ t, sway: 1 }, o.jemur));
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? KNL.ibu : o.ix, o.fI, o.armsI, o.flipI || 1, o.iExtra || {});
  baskomBack(ctx, KNL.basin[0], KNL.basin[1], 1, {});
  drawGilesan(ctx, KNL.board[0], KNL.board[1], 1, -.03);
  if (o.shirt !== false) drawKemejaN(ctx, SX, SY, 1, Object.assign({ t, hanger: false }, o.shirt || {}));
  baskomFront(ctx, KNL.basin[0], KNL.basin[1], 1, { t, foam: o.basinFoam == null ? .5 : o.basinFoam });
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.flipB || -1, o.bExtra || {});
  mejaCuci(ctx);
  if (o.ember !== false) drawEmber(ctx, KNL.ember[0], KNL.ember[1], KNL.emberS, { t, water: 1 });
  if (o.gayungRim !== false) drawGayung(ctx, KNL.ember[0] + 80, KNL.ember[1] - 166, .6, 0, {});
  if (o.sabun !== false) drawSabunBatang(ctx, KNL.sabun[0], KNL.sabun[1], .7, {});
  if (o.sikat !== false) drawSikatCuci(ctx, KNL.sikat[0], KNL.sikat[1] - 30, .55, .05);
  if (o.extra) o.extra(ctx);
}
// ===== ruang tengah (bersama) =====  o: { jam, door, mirror (fn pantulan | true), fR, armsR, rx, flipR, raniP, rExtra, fB, armsB, bx, flipB, bExtra, extra(ctx) }
function rumahKN(ctx, t, cam, o = {}) {
  rumahBG(ctx, t, cam, { rain: 0, jam: o.jam == null ? 10 : o.jam, door: o.door || 0 });
  if (o.mirror) drawCermin(ctx, KNL.mirror[0], KNL.mirror[1], 1, typeof o.mirror === 'function' ? o.mirror : null);
  if (o.under) o.under(ctx);
  if (o.fR) tokoh(ctx, t, o.raniP || RANI, o.rx == null ? KNL.rani : o.rx, o.fR, o.armsR, o.flipR || 1, Object.assign({ armLen: 1.3 }, o.rExtra || {}), FT);
  if (o.fB) tokoh(ctx, t, BUDI, o.bx, o.fB, o.armsB, o.flipB || 1, Object.assign({ armLen: 1.3 }, o.bExtra || {}), FT);
  if (o.extra) o.extra(ctx);
}
const rR = (px, flip, wx, wy, bend = 1) => reach(px, FT, S, flip, wx, wy, bend);

// ===== 0 HOOK: Budi ngucek noda kunyit di kemeja putih pakai sabun, dan nodanya malah berubah jadi merah =====
const H0 = { bu: wt(0, 'budi'), ng: wt(0, 'ngucek'), no: wt(0, 'noda'), ku: wt(0, 'kunyit'), ke: wt(0, 'kemeja'), pu: wt(0, 'putih'), sa: wt(0, 'sabun'), da: wt(0, 'dan'), ny: wt(0, 'nodanya'), ma: wt(0, 'malah'), be: wt(0, 'berubah'), me: wt(0, 'merah') };
const cam0 = tl => CKS(tl, [[-3, { x: 540, y: 1045, z: 1.42 }], [0, { x: 545, y: 1045, z: 1.45 }, ease], [.7, { x: 530, y: 1045, z: 1.56 }, easeOut], [H0.da, { x: 515, y: 1048, z: 1.62 }, ease],
  [H0.me - .15, { x: 480, y: 1058, z: 2.05 }, easeInOut], [ls(1), { x: 470, y: 1055, z: 2.15 }, ease]], 2);
const scrubHand = (tl, amp = 34, f = 15) => [NW[0] + 14 + amp * Math.sin(tl * f), NW[1] - 4 + 10 * Math.cos(tl * f)];
function hookScene(ctx, t, cam, tl) {
  const stop = easeInOut(inv(H0.da, H0.da + .35, tl)), sh = scrubHand(tl), hand = [lerp(sh[0], 560, stop), lerp(sh[1], 1150, stop)];
  const red = tl < 0 ? 0 : .25 * inv(.6, 3.4, tl) + .75 * easeInOut(inv(H0.ma, H0.me + .1, tl));
  const foam = .45 * inv(-1.6, .4, tl) * (1 - inv(H0.da + .1, H0.ma + .1, tl));
  halaman(ctx, t, cam, { sabun: false, shirt: { noda: { red }, foam, foamDx: 26, foamDy: 22 },
    fB: EM(tl, [[-9, 'ngeden', { look: [.6, .45] }], [H0.da + .05, { eyes: 'normal', mouth: 'flat', look: [.7, .4] }], [H0.be, 'curiga', { look: [.7, .45] }], [H0.me, 'kaget', { look: [.7, .4] }]], 1),
    bExtra: { headTilt: Math.sin(tl * 15) * .02 * (1 - stop) },
    armsB: { R: rB(hand[0], hand[1], -1), L: rB(600, 1300, 1) },
    extra: c => drawSabunBatang(c, hand[0] + 6, hand[1] + 26, .45, { rot: -.3 + .1 * Math.sin(tl * 15) * (1 - stop) }) });
  if (tl > H0.me - .05) scr(ctx, c => { const p = toScreen(cam, NW[0], NW[1]); glint(c, p[0] + 90, p[1] - 90, 80, tl, H0.me); });
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, t, cam0(t), t);
  tagSeq(ctx, t, [['NODA KUNYIT', H0.no - .05, H0.da, '#ffd23a', 112], ['MALAH MERAH?!', H0.me - .05, null, '#ff5a5a', 116]], 290);
});

// ===== 1a Masalahnya, itu kemeja Rani yang dipinjam tanpa izin, =====
const T1 = { ma: wt(1, 'masalahnya'), it: wt(1, 'itu'), ra: wt(1, 'rani'), di: wt(1, 'dipinjam'), ta: wt(1, 'tanpa'), iz: wt(1, 'izin'), da: wt(1, 'dan'), ra2: wt(1, 'rani', 0, 1), pu: wt(1, 'pulang'), ja: wt(1, 'jam'), so: wt(1, 'sore') };
const EMB = [SX + 53, SY + 128];
SH(ls(1), T1.da, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 470, y: 1055, z: 2.15 }], [T1.it, { x: 480, y: 1050, z: 2.1 }, ease], [T1.ra, { x: 560, y: 1030, z: 2.0 }, easeInOut], [T1.ta, { x: 575, y: 1028, z: 2.06 }, ease], [T1.da, { x: 585, y: 1034, z: 2.18 }, easeIn]], 2);
  halaman(ctx, t, cam, { sabun: false, shirt: { noda: { red: 1 }, foam: .15 },
    fB: EC(t, [[ls(1), 'cemas', { look: [.6, .3] }], [T1.ra + .1, 'sadar', { look: [.5, -.2] }], [T1.ta, { eyes: 'wide', mouth: 'wobble', browAng: .3, sweat: 1, look: [-.35, .1] }]], 3),
    armsB: { R: rB(560, 1150, -1), L: rB(600, 1300, 1) }, extra: c => drawSabunBatang(c, 566, 1176, .45, { rot: -.3 }) });
  scr(ctx, c => { const p = toScreen(cam, EMB[0], EMB[1]); glint(c, p[0] + 40, p[1] - 20, 80, t, T1.ra);
    if (t > T1.ra) { c.save(); c.globalAlpha = win(t, T1.ra, T1.da + .3); c.lineWidth = 8; c.strokeStyle = '#ff4a4a'; ellipse(c, p[0], p[1] - 8, 95 * backOut(inv(T1.ra, T1.ra + .25, t)), 48 * backOut(inv(T1.ra, T1.ra + .25, t)), -.05); c.stroke(); c.restore(); } });
  tagSeq(ctx, t, [['PUNYA RANI!', T1.ra - .05, T1.ta, '#ffd23a', 112], ['DIPINJAM TANPA IZIN', T1.ta - .05, null, '#fff', 88]], 290);
});
// ===== 1b dan Rani pulang jam 5 sore. (gelembung pikiran Budi) =====
function thoughtBubble(c, k) {
  if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 3);
  const sc = backOut(clamp(k)); c.translate(700, 520); c.scale(sc, sc);
  c.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = Math.cos(a) * 300, y = Math.sin(a) * 250; c.moveTo(x + 70, y); c.arc(x, y, 70, 0, TAU); }
  c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); ellipse(c, 0, 0, 320, 270); c.fillStyle = '#ffffff'; c.fill();
  c.restore();
  c.save(); c.globalAlpha = clamp(k * 3); for (const [x, y, r] of [[430, 860, 34], [380, 940, 22]]) { circle(c, x, y, r * backOut(clamp(k))); fillStroke(c, '#fff', 6); } c.restore();
}
SH(T1.da, ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T1.da, { x: 560, y: 1030, z: 1.5 }], [ls(2), { x: 600, y: 1020, z: 1.62 }]], 2);
  blurLayer(ctx, c => halaman(c, t, cam, { sabun: false, shirt: { noda: { red: 1 } } }), 8);
  scr(ctx, c => {
    const bk = inv(T1.da, T1.da + .3, t); thoughtBubble(c, bk);
    if (bk > 0) {
      c.save(); c.beginPath(); ellipse(c, 700, 520, 320 * backOut(bk), 270 * backOut(bk)); c.clip();
      const rk = backOut(inv(T1.ra2 - .1, T1.ra2 + .2, t));
      if (rk > 0) { c.save(); c.translate(600, 760); c.scale(rk, rk);
        drawStick(c, C(RANI, { x: 0, y: 0, s: 380, flip: 1, armLen: 1.3, shadow: false, legs: standL, arms: { L: [.95, -2.2], R: [.95, -2.2] },
          face: EF(t, [[T1.ra2, { eyes: 'half', mouth: 'frown', browAng: -.45, look: [.5, .1] }]], 4), headTilt: Math.sin(t * 3) * .03 })); c.restore(); }
      const ck = backOut(inv(T1.ja - .1, T1.ja + .2, t));
      if (ck > 0) { c.save(); c.translate(845, 470); c.scale(ck, ck); drawWallClock(c, 0, 0, 92, 5 + .02 * Math.sin(t * 6)); c.restore(); text(c, '17.00', 845, 610, 54 * ck, '#e8453c', INK, 0); }
      c.restore();
    }
    drawStick(c, C(BUDI, { x: 260, y: 2250, s: 1800, shadow: false, flip: 1, armLen: 1.3, legs: standL, arms: { L: [.3, -.3], R: [.3, -.3] },
      face: EC(t, [[T1.da, 'cemas', { look: [.6, -.55] }], [T1.ja, { eyes: 'wide', mouth: 'wobble', browAng: .35, sweat: 1, look: [.7, -.6] }]], 5), headTilt: -.06 }));
  });
});

// ===== 2 Sabunnya ditambah, merahnya makin nyala. =====
const T2 = { sa: wt(2, 'sabunnya'), di: wt(2, 'ditambah'), me: wt(2, 'merahnya'), ma: wt(2, 'makin'), ny: wt(2, 'nyala') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 540, y: 1040, z: 2.0 }], [T2.di, { x: 530, y: 1042, z: 2.12 }, easeOut], [T2.me, { x: 515, y: 1048, z: 2.2 }, ease], [T2.ny, { x: 500, y: 1052, z: 2.42 }, easeInOut], [ls(3), { x: 498, y: 1052, z: 2.5 }, ease]], 3);
  const stop = easeInOut(inv(T2.me - .25, T2.me + .1, t)), sh = scrubHand(t, 40, 19), hand = [lerp(sh[0], 575, stop), lerp(sh[1], 1145, stop)];
  const glow = inv(T2.ny - .1, T2.ny + .3, t);
  halaman(ctx, t, cam, { sabun: false, shirt: { noda: { red: 1, glow }, foam: lerp(.6, 1, inv(T2.di, T2.di + .4, t)) * (1 - .7 * stop) },
    fB: EM(t, [[ls(2), 'ngeden', { look: [.6, .45] }], [T2.me, 'kaget', { look: [.7, .4] }], [T2.ny, 'meringis']], 6),
    bExtra: { headTilt: Math.sin(t * 19) * .025 * (1 - stop) },
    armsB: { R: rB(hand[0], hand[1], -1), L: rB(600, 1300, 1) },
    extra: c => { drawSabunBatang(c, hand[0] + 6, hand[1] + 26, .45, { rot: -.3 + .12 * Math.sin(t * 19) * (1 - stop) });
      // sabun kedua masuk (ditambah)
      const k = inv(T2.di - .1, T2.di + .25, t); if (k > 0 && k < 1) drawSabunBatang(c, lerp(760, hand[0] + 40, easeIn(k)), lerp(800, hand[1], easeIn(k)), .45, { rot: k * 3 }); } });
  const p = toScreen(cam, NW[0], NW[1]);
  if (t > T2.di) sfxS(ctx, '+ SABUN', p[0] - 120, p[1] - 330, 80, win(t, T2.di, T2.me), '#8fd8f2', -.1);
  tagSeq(ctx, t, [['MAKIN NYALA!', T2.ny - .05, null, '#ff5a5a', 116]], 290);
});

// ===== 3 Disikat sekuat tenaga, nodanya malah melebar. =====
const T3 = { di: wt(3, 'disikat'), se: wt(3, 'sekuat'), te: wt(3, 'tenaga'), no: wt(3, 'nodanya'), ma: wt(3, 'malah'), me: wt(3, 'melebar') };
SH(ls(3), ls(4), { tr: 'dissolve' }, (ctx, lt, t) => {
  const hard = inv(T3.di, T3.se, t) * (1 - inv(T3.no, T3.no + .3, t));
  const cam = CKS(t, [[ls(3), { x: 540, y: 1045, z: 1.75 }], [T3.se, { x: 530, y: 1045, z: 1.9 }, easeOut], [T3.no, { x: 505, y: 1055, z: 2.0 }, ease], [T3.me, { x: 470, y: 1062, z: 2.3 }, easeInOut], [ls(4), { x: 465, y: 1060, z: 2.35 }, ease]], 2 + 7 * hard);
  const stop = easeInOut(inv(T3.no - .1, T3.no + .25, t)), sh = scrubHand(t, 52, 24), hand = [lerp(sh[0], 585, stop), lerp(sh[1] - 20, 1120, stop)];
  const spread = easeOut(inv(T3.no, T3.me + .2, t));
  halaman(ctx, t, cam, { sabun: false, sikat: false, shirt: { noda: { red: 1, glow: .4 * (1 - inv(ls(3), ls(3) + .4, t)), spread }, foam: .5 * (1 - stop) },
    fB: EM(t, [[ls(3), 'ngeden', { look: [.6, .45] }], [T3.no + .05, 'kaget', { look: [.7, .4] }], [T3.me + .1, { eyes: 'x', mouth: 'wobble', sweat: 1 }]], 7),
    bExtra: { headTilt: Math.sin(t * 24) * .035 * hard, lean: -.06 * hard },
    armsB: { R: rB(hand[0], hand[1], -1), L: rB(600, 1300, 1) },
    extra: c => drawSikatCuci(c, hand[0] - 10, hand[1] + 6, .5, -.4 + .15 * Math.sin(t * 24) * hard) });
  const p = toScreen(cam, NW[0], NW[1]);
  if (hard > .2) sfxS(ctx, 'SREK SREK', p[0] + 60, p[1] - 300, 74, hard, '#fff', -.12);
  tagSeq(ctx, t, [['MALAH MELEBAR!', T3.me - .05, null, '#ff5a5a', 112]], 290);
});

// ===== 4 Jam 10 pagi, Budi udah latihan minta maaf di depan cermin. =====
const T4 = { ja: wt(4, 'jam'), sp: wt(4, '10'), pa: wt(4, 'pagi'), bu: wt(4, 'budi'), ud: wt(4, 'udah'), la: wt(4, 'latihan'), mi: wt(4, 'minta'), ma: wt(4, 'maaf'), de: wt(4, 'depan'), ce: wt(4, 'cermin') };
const B4 = 330, HOLD4 = [455, 1040];
function budiMinta(c, t, x, s, flip, face, y = FT) {   // Budi memegang kemeja (dipakai juga di pantulan)
  drawStick(c, C(BUDI, { x, y, s, flip, armLen: 1.3, legs: standL, face, headTilt: Math.sin(t * 2.2) * .03 - .05,
    arms: { R: reach(x, y, s, flip, x + flip * (HOLD4[0] - B4) * s / 600, y + (HOLD4[1] - FT) * s / 600, 1), L: reach(x, y, s, flip, x + flip * 20 * s / 600, y - 330 * s / 600, -1) } }));
  drawKemejaN(c, x + flip * (HOLD4[0] - B4) * s / 600, y + (HOLD4[1] - FT + 14) * s / 600, .7 * s / 600, { t, hanger: false, noda: { red: 1, spread: 1 }, sway: 0, rot: flip * .05 });
}
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 230, y: 545, z: 2.1 }], [T4.pa + .1, { x: 240, y: 570, z: 1.95 }, ease], [T4.bu, { x: 540, y: 1080, z: 1.3 }, easeInOut], [T4.ma, { x: 560, y: 1075, z: 1.38 }, ease], [ls(5), { x: 585, y: 1070, z: 1.5 }, easeIn]], 2);
  const face = EC(t, [[ls(4), 'cemas', { look: [.7, 0] }], [T4.mi, { eyes: 'wide', mouth: 'wobble', browAng: .4, sweat: 1, look: [.8, -.1] }]], 8);
  rumahKN(ctx, t, cam, { jam: 10 + .03 * Math.sin(t * 2),
    mirror: c => budiMinta(c, t, 820, 520, -1, face, 1495),
    extra: c => budiMinta(c, t, B4, 600, 1, face) });
  // balon ucapan latihan
  const bk = backOut(inv(T4.mi - .1, T4.mi + .2, t));
  if (bk > 0) scr(ctx, c => { const p = toScreen(cam, B4 + 150, 860); c.save(); c.translate(p[0], p[1]); c.scale(bk, bk); rrect(c, -170, -62, 340, 110, 40); fillStroke(c, '#fff', 7);
    path(c, [[-60, 46], [-110, 110], [-10, 46]]); fillStroke(c, '#fff', 7); rrect(c, -163, -55, 326, 96, 34); c.fillStyle = '#fff'; c.fill(); text(c, 'MAAF, KAK...', 0, 0, 52, INK, INK, 0); c.restore(); });
  tagSeq(ctx, t, [['JAM 10 PAGI', T4.ja - .05, T4.bu + .1, '#ffd23a', 112]], 290);
});

// ===== 5 Ibu lewat, ngelirik kemejanya, terus cuma bilang, "Bilas pakai air, terus jemur." =====
const T5 = { ib: wt(5, 'ibu'), le: wt(5, 'lewat'), ng: wt(5, 'ngelirik'), ke: wt(5, 'kemejanya'), te: wt(5, 'terus'), cu: wt(5, 'cuma'), bi: wt(5, 'bilang'), bl: wt(5, 'bilas'), pa: wt(5, 'pakai'), ai: wt(5, 'air'), te2: wt(5, 'terus', 0, 1), je: wt(5, 'jemur') };
const IX0 = -520, IX5 = KNL.ibu;
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const wk = easeOut(inv(ls(5) - .3, T5.ng, t)), ix = lerp(IX0, IX5, wk), walking = wk < .98;
  const wc = walkCycle(ix - IX0, S, 1);
  const cam = CKS(t, [[ls(5), { x: 240, y: 1040, z: 1.3 }], [T5.ng, { x: 320, y: 1040, z: 1.32 }, easeOut], [T5.bi, { x: 340, y: 1030, z: 1.38 }, ease], [T5.bl, { x: 330, y: 1025, z: 1.5 }, easeInOut], [T5.je, { x: 420, y: 1010, z: 1.45 }, easeInOut], [ls(6), { x: 440, y: 1015, z: 1.5 }, ease]], 2);
  const point = inv(T5.bl - .15, T5.bl + .1, t) * (1 - inv(T5.te2 - .1, T5.te2 + .1, t)), up = inv(T5.te2 - .05, T5.je + .1, t);
  const armsI = walking ? wc.arms : { R: point > 0 ? reach(ix, BK, S, 1, lerp(ix + 60, 420, point), lerp(1230, 1010, point), 1) : (up > 0 ? reach(ix, BK, S, 1, lerp(ix + 60, ix + 330, up), lerp(1230, 880, up), 1) : [.22, -.28]), L: [.3, -.3] };
  halaman(ctx, t, cam, { sabun: true, sikat: false, shirt: { noda: { red: 1, spread: 1 } },
    fI: EM(t, [[ls(5) - .3, 'netral', { look: [.6, 0] }], [T5.ng, 'curiga', { look: [.9, .1] }], [T5.bl, 'lega', {}]], 9), ix,
    armsI, iExtra: walking ? { legs: wc.legs, bob: wc.bob, footDir: wc.footDir, lean: wc.lean } : {},
    fB: EM(t, [[ls(5), 'cemas', { look: [-.7, .1] }], [T5.cu, 'curiga', { look: [-.8, 0] }], [T5.je + .1, 'sadar', { look: [-.6, -.3] }]], 10),
    armsB: { R: rB(560, 1150, -1), L: rB(600, 1300, 1) }, extra: c => drawSikatCuci(c, 550, 1158, .5, -.5) });
  if (t > T5.cu) scr(ctx, c => { const p = toScreen(cam, BX + 40, 870); qmark(c, p[0], p[1], 110, .15 + .05 * Math.sin(t * 6), win(t, T5.cu, T5.bl + .2)); });
  tagSeq(ctx, t, [['"BILAS PAKAI AIR..."', T5.bl - .05, T5.te2, '#8fd8f2', 92], ['"...TERUS JEMUR."', T5.te2 - .05, null, '#ffd23a', 100]], 290);
});

// ===== 6 Budi bilas, dan pelan-pelan merahnya balik jadi kuning. =====
const T6 = { bu: wt(6, 'budi'), bi: wt(6, 'bilas'), da: wt(6, 'dan'), pe: wt(6, 'pelanpelan'), me: wt(6, 'merahnya'), ba: wt(6, 'balik'), ja: wt(6, 'jadi'), ku: wt(6, 'kuning') };
const GH6 = [585, 932];   // genggaman gayung
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 520, y: 1030, z: 1.85 }], [T6.bi, { x: 505, y: 1035, z: 1.95 }, easeOut], [T6.pe, { x: 485, y: 1048, z: 2.12 }, ease], [T6.ku, { x: 470, y: 1060, z: 2.3 }, easeInOut], [ls(7), { x: 466, y: 1062, z: 2.36 }, ease]], 2);
  const tilt = easeInOut(inv(ls(6), T6.bi + .2, t)), rot = lerp(.08, .45, tilt), pour = inv(T6.bi, T6.bi + .25, t) * (1 - inv(T6.ku + .25, T6.ku + .5, t));
  const front = lerp(NY - 60, NY + 100, easeInOut(inv(T6.da, T6.ku, t)));   // garis bilas (lokal kemeja) turun pelan-pelan
  const m = gayungMouth(GH6[0], GH6[1], .75, rot);
  halaman(ctx, t, cam, { sabun: true, gayungRim: false, shirt: { noda: { red: 1, spread: 1, rinse: front }, foam: .35 * (1 - inv(T6.bi, T6.pe, t)), wet: .25 * pour, splash: pour > 0 ? { top: NY - 70, front: front + 30 } : null },
    fB: EM(t, [[ls(6), 'ngeden', { look: [.6, .2] }], [T6.me, 'takjub', { look: [.7, .4] }], [T6.ku + .05, 'lega']], 11),
    bExtra: { armLen: 1.55 }, armsB: { R: rB(GH6[0], GH6[1], -1), L: rB(600, 1300, 1) },
    extra: c => { aliranAir(c, m[0], m[1], NW[0] - 4, NW[1] + 60, 24, t, pour); drawGayung(c, GH6[0], GH6[1], .75, rot, { water: 1 - tilt * .7 }); } });
  const p = toScreen(cam, NW[0], NW[1]);
  if (t > T6.ku - .1) scr(ctx, c => glint(c, p[0] + 70, p[1] - 60, 90, t, T6.ku));
  tagSeq(ctx, t, [['BALIK KUNING!', T6.ku - .05, null, '#ffd23a', 120]], 290);
});

// ===== 7a Kata Ibu, "Kunyit itu kayak bunglon." =====
const T7 = { ka: wt(7, 'kata'), ib: wt(7, 'ibu'), ku: wt(7, 'kunyit'), it: wt(7, 'itu'), ky: wt(7, 'kayak'), bu: wt(7, 'bunglon'), ke: wt(7, 'kena'), sa: wt(7, 'sabun'), ja: wt(7, 'jadi'), me: wt(7, 'merah'), sn: wt(7, 'sabunnya'), hi: wt(7, 'hilang'), ba: wt(7, 'balik'), kn: wt(7, 'kuning'), la: wt(7, 'lagi') };
const IX7 = 40, RIMP = [222, 1000];
SH(ls(7), T7.ke, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 200, y: 1030, z: 1.7 }], [T7.ku, { x: 195, y: 1020, z: 1.85 }, easeOut], [T7.bu, { x: 215, y: 1005, z: 2.05 }, easeInOut], [T7.ke, { x: 228, y: 995, z: 2.3 }, easeIn]], 2);
  const lift = easeOut(inv(T7.ka - .2, T7.ku, t)), rp = [lerp(170, RIMP[0], lift), lerp(1230, RIMP[1], lift)];
  const bk = backOut(inv(T7.bu - .08, T7.bu + .25, t));
  halaman(ctx, t, cam, { sabun: true, shirt: { noda: { red: 0, spread: 1 }, wet: .25 },
    fI: EM(t, [[ls(7), 'netral', { look: [.7, -.2] }], [T7.bu, 'bangga', {}]], 12), ix: IX7,
    armsI: { R: reach(IX7, BK, S, 1, rp[0] - 14, rp[1] + 32, 1), L: [.3, -.3] },
    extra: c => { drawRimpang(c, rp[0], rp[1], .75, { rot: -.15, t, face: EF(t, [[ls(7), 'netral', { look: [-.4, -.2] }], [T7.bu, 'sombong']], 13) });
      if (bk > 0) { c.save(); c.translate(rp[0] + 10, rp[1] - 40); c.scale(bk, bk); drawBunglon(c, 0, 0, .42, { col: KNP.kuning, t, face: EF(t, [[T7.bu, 'lega']], 14) }); c.restore(); } } });
  if (bk > 0) scr(ctx, c => { const p = toScreen(cam, rp[0] + 10, rp[1] - 90); glint(c, p[0], p[1] - 40, 70, t, T7.bu); });
  tagSeq(ctx, t, [['KUNYIT...', T7.ku - .05, T7.bu - .05, '#ffd23a', 112], ['KAYAK BUNGLON!', T7.bu - .05, null, '#9dff7a', 116]], 290);
});
// ===== 7b Kena sabun jadi merah, sabunnya hilang, balik kuning lagi. (bunglon di ranting) =====
SH(T7.ke, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T7.ke, { x: 300, y: 1000, z: 1.3 }], [T7.me, { x: 300, y: 1000, z: 1.38 }, ease], [ls(8), { x: 300, y: 995, z: 1.48 }, ease]], 2);
  blurLayer(ctx, c => halaman(c, t, cam, { sabun: true, shirt: { noda: { red: 0, spread: 1 }, wet: .25 } }), 10);
  const BG = { x: 570, y: 1160 };
  scr(ctx, c => {
    const zz = lerp(1, 1.08, inv(T7.ke, ls(8), t)); c.translate(540, 960); c.scale(zz, zz); c.translate(-540, -960);
    drawRanting(c, BG.x, BG.y + 10, 1000, t);
    const red = easeInOut(inv(T7.sa + .3, T7.me + .05, t)) * (1 - easeInOut(inv(T7.hi, T7.kn + .05, t)));
    drawBunglon(c, BG.x - 10, BG.y, 2.05, { col: mixC(KNP.kuning, KNP.merah, red), t,
      face: EM(t, [[T7.ke - .3, 'netral', { look: [-.5, -.3] }], [T7.sa + .35, 'kaget', { look: [-.4, -.3] }], [T7.kn, 'lega']], 15) });
    // gelembung sabun melayang lalu pecah di kepala bunglon
    const bf = inv(T7.ke - .3, T7.sa + .3, t), hx = BG.x - 205, hy = BG.y - 240;
    if (bf < 1) gelembungSabun(c, lerp(110, hx, easeInOut(bf)), lerp(620, hy - 40, easeInOut(bf)) + Math.sin(t * 4) * 14, 95, 'SABUN', 1);
    else { const k = inv(T7.sa + .3, T7.sa + .55, t); if (k < 1) { c.save(); c.globalAlpha = 1 - k; burst(c, hx, hy - 40, 120 * (.6 + k), 10, '#e8f6ff', 3); c.restore(); } }
    drawBusa(c, BG.x - 60, BG.y - 300, 90, t, 8, 6, inv(T7.sa + .35, T7.sa + .6, t) * (1 - inv(T7.sn, T7.hi + .2, t)));
    // air bilasan mengguyur
    const wk = inv(T7.sn - .1, T7.hi + .5, t) * (1 - inv(T7.kn - .2, T7.kn + .2, t));
    if (wk > 0) for (let i = 0; i < 14; i++) { const q = ((t - T7.sn) * 2.2 + i / 14) % 1; drawTetes(c, BG.x - 260 + i * 38, lerp(560, BG.y - 40, q), 16, wk * (1 - q * .4)); }
    if (red > .5 && t < T7.sn) text(c, 'MERAH!', BG.x + 250, BG.y - 420, 76, '#ff5a5a', INK, 12);
  });
  tagSeq(ctx, t, [['KENA SABUN = MERAH', T7.me - .1, T7.sn, '#ff5a5a', 80], ['DIBILAS = KUNING LAGI', T7.kn - .1, null, '#ffd23a', 78]], 290);
});

// ===== 8a "Yang beneran bisa ngapus warnanya cuma sinar matahari." (jemuran + matahari) =====
const T8 = { ya: wt(8, 'yang'), be: wt(8, 'beneran'), ng: wt(8, 'ngapus'), wa: wt(8, 'warnanya'), cu: wt(8, 'cuma'), si: wt(8, 'sinar'), ma: wt(8, 'matahari'), ca: wt(8, 'cahayanya'), me: wt(8, 'mecah'), wr: wt(8, 'warna'), ku: wt(8, 'kunyit'), sa: wt(8, 'sampai'), bn: wt(8, 'bening') };
const JX = KNL.jemur, JY = jemurY(JX), SUN8 = [2010, 300];
const jemurNoda = (t) => kemejaPt(JX, JY, 1, NX, NY, Math.sin(t * 1.6 + JX * .01) * .03);
const cam8 = t => CKS(t, [[ls(8), { x: 1810, y: 990, z: 1.55 }], [T8.ng, { x: 1815, y: 975, z: 1.6 }, ease], [T8.si - .15, { x: 1890, y: 760, z: 1.05 }, easeInOut], [T8.ma + .45, { x: 1890, y: 740, z: 1.08 }, ease], [T8.ca, { x: 1846, y: 975, z: 1.9 }, easeIn]], 2);
const CAM8E = cam8(T8.ca), NOD8 = toScreen(CAM8E, ...jemurNoda(T8.ca));
SH(ls(8), T8.ca, { tr: 'match', zoomOut: { x: NOD8[0], y: NOD8[1], r: 95 } }, (ctx, lt, t) => {
  const cam = cam8(t), beam = inv(T8.ma - .1, T8.ma + .3, t);
  halaman(ctx, t, cam, { sun: SUN8, sunR: 110, sunFace: EF(t, [[ls(8), 'netral', { look: [-.4, .5] }], [T8.ma, 'bangga']], 16), jemur: { noda: { red: 0, spread: 1, glow: .6 * beam }, wet: .3, hanger: true }, sabun: true });
  if (beam > 0) { const n = jemurNoda(t); applyCam(ctx, cam, 1); drawSinar(ctx, n[0], n[1], Math.atan2(SUN8[0] - n[0], -(SUN8[1] - n[1])), Math.hypot(SUN8[0] - n[0], SUN8[1] - n[1]), 120, beam, t); }
  scr(ctx, c => { const p = toScreen(cam, SUN8[0], SUN8[1]); glint(c, p[0] - 120, p[1] - 100, 110, t, T8.ma); });
  tagSeq(ctx, t, [['CUMA SINAR MATAHARI', T8.si - .1, null, '#ffd23a', 80]], 290);
});
// ===== 8b "Cahayanya mecah warna kunyit sampai bening." (dunia mikro serat kain) =====
const KRK = [[300, 760, 95, 1], [640, 640, 80, 2], [820, 980, 100, 3], [420, 1110, 85, 4], [700, 1260, 70, 5], [240, 1420, 75, 6], [900, 1500, 80, 7]];
SH(T8.ca, ls(9), { tr: 'dissolve', zoomIn: { x: 540, y: 960, r: 130 } }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.ca, { x: 560, y: 1000, z: 1.12 }], [T8.me, { x: 545, y: 990, z: 1.06 }, easeOut], [ls(9), { x: 540, y: 960, z: 1.0 }, ease]], 1.5);
  kainMikroBG(ctx, t, cam, { sun: .7 });
  const sw = inv(T8.ca - .2, T8.me, t);
  for (let i = 0; i < 4; i++) drawSinar(ctx, lerp(-200, 260, sw) + i * 330, 1900, -.42, 2600, 150, .9, t + i);
  KRK.forEach(([x, y, r, sd], i) => {
    const t0 = T8.me + i * .07, cr = inv(t0, t0 + .45, t), cl = inv(T8.bn - .5 + i * .04, T8.bn + .1, t);
    drawKurkumin(ctx, x, y, r, { seed: sd, t, crack: cr, clear: cl, drift: inv(T8.sa, ls(9), t),
      face: EF(t, [[T8.ca - .5, 'netral', { look: [.5, -.6] }], [T8.me - .05, 'kaget', { look: [.5, -.6] }]], 20 + i) });
  });
  if (t > T8.me && t < T8.me + .6) sfxS(ctx, 'KRAK!', 760, 520, 96, win(t, T8.me, T8.me + .6), '#fff', .1);
  tagSeq(ctx, t, [['DIPECAH CAHAYA', T8.me - .05, T8.bn - .1, '#fff', 96], ['JADI BENING', T8.bn - .1, null, '#bfe9ff', 116]], 290);
});

// ===== 9 Jam 3 sore, nodanya udah nggak kelihatan. (timelapse jemuran) =====
const T9 = { ja: wt(9, 'jam'), ti: wt(9, '3'), so: wt(9, 'sore'), no: wt(9, 'nodanya'), ud: wt(9, 'udah'), ng: wt(9, 'nggak'), ke: wt(9, 'kelihatan') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const lap = easeInOut(inv(ls(9), T9.no, t)), sun = [lerp(SUN8[0], 2330, lap), lerp(SUN8[1], 470, lap)];
  const cam = CKS(t, [[ls(9), { x: 1900, y: 820, z: 1.12 }], [T9.no, { x: 1880, y: 860, z: 1.25 }, ease], [T9.ke, { x: 1845, y: 960, z: 1.62 }, easeInOut], [ls(10), { x: 1842, y: 965, z: 1.68 }, ease]], 2);
  const fade = easeInOut(inv(T9.no - .2, T9.ke + .1, t));
  halaman(ctx, t, cam, { tBG: t + lap * 40, sun, sunR: 110, sunFace: EF(t, [[ls(9), 'bangga']], 21), jemur: { noda: { red: 0, spread: 1, fade }, wet: .3 * (1 - lap), hanger: true, fresh: inv(T9.ke, T9.ke + .3, t) }, sabun: true });
  timeGrade(ctx, .3 * lap, 'senja');
  scr(ctx, c => { const n = jemurNoda(t), p = toScreen(cam, n[0] + 150, n[1] - 120), k = backOut(inv(T9.ke, T9.ke + .25, t)); if (k > 0) { c.save(); c.translate(p[0], p[1]); c.scale(k, k); drawCheck(c, 0, 0, 62); c.restore(); }
  });
  tagSeq(ctx, t, [['JAM 3 SORE', T9.ja - .05, T9.no + .2, '#ffd23a', 116], ['NODANYA HILANG', T9.ng - .1, null, '#9dff7a', 104]], 290);
});

// ===== 10a Rani pulang, langsung pakai kemejanya, =====
const T10 = { ra: wt(10, 'rani'), pu: wt(10, 'pulang'), la: wt(10, 'langsung'), pa: wt(10, 'pakai'), ke: wt(10, 'kemejanya'), da: wt(10, 'dan'), sa: wt(10, 'sampai'), se: wt(10, 'sekarang'), ng: wt(10, 'nggak'), ta: wt(10, 'tahu'), ka: wt(10, 'kalau'), pg: wt(10, 'pagi'), it: wt(10, 'itu') };
const RX0 = KNL.door, RX10 = -430, BX10 = -70, HANG10 = [-215, 1060];
SH(ls(10), T10.da, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: -420, y: 1110, z: 1.22 }], [T10.la, { x: -330, y: 1100, z: 1.3 }, easeInOut], [T10.pa, { x: -300, y: 1095, z: 1.38 }, ease], [T10.da, { x: -290, y: 1090, z: 1.44 }, easeIn]], 2);
  const wk = easeOut(inv(ls(10) - .2, T10.la, t)), rx = lerp(RX0, RX10, wk), walking = wk < .98, wc = walkCycle(rx - RX0, S, 1);
  const worn = t >= T10.pa + .08, give = easeInOut(inv(T10.la - .1, T10.pa, t));
  const hang = [lerp(HANG10[0], -300, give), lerp(HANG10[1], 1040, give)];
  rumahKN(ctx, t, cam, { jam: 5, door: inv(ls(10) - .5, ls(10) + .1, t) * (1 - inv(T10.pa, T10.da, t)) * .9,
    fR: EM(t, [[ls(10) - .3, 'netral', { look: [.7, 0] }], [T10.pa + .1, 'bangga']], 22), rx, raniP: worn ? RANI_K : RANI,
    armsR: walking ? wc.arms : (worn ? { L: [.3, -.3], R: [.3, -.3] } : { R: rR(rx, 1, hang[0] - 10, hang[1] + 20, 1), L: [.3, -.3] }),
    rExtra: walking ? { legs: wc.legs, bob: wc.bob, footDir: wc.footDir, lean: wc.lean } : {},
    fB: EM(t, [[ls(10), 'cemas', { look: [-.7, 0] }], [T10.pa + .1, { eyes: 'normal', mouth: 'wobble', sweat: 1, look: [-.6, -.1] }]], 23), bx: BX10, flipB: -1,
    armsB: worn ? { R: [.3, -.3], L: [.3, -.3] } : { R: rR(BX10, -1, hang[0], hang[1] - 22, 1), L: [.3, -.3] },
    extra: c => { if (!worn) drawKemejaN(c, hang[0], hang[1], .62, { t, hanger: true, noda: null, fresh: .7, sway: .5 });
      if (t > T10.pa - .05 && t < T10.pa + .45) puff(c, rx, FT - 330, 200, t + 50, '#ffffff', 7, 1 - inv(T10.pa + .1, T10.pa + .45, t)); } });
  tagSeq(ctx, t, [['RANI PULANG!', T10.pu - .05, T10.la, '#fff', 112]], 290);
});
// ===== 10b dan sampai sekarang nggak tahu, (Rani bercermin, Budi melirik kamera) =====
const T10E = T10.pg;
SH(T10.da, T10E, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T10.da, { x: 565, y: 1100, z: 1.25 }], [T10.se, { x: 520, y: 1095, z: 1.34 }, ease], [T10.ta, { x: 370, y: 1085, z: 1.72 }, easeInOut], [T10E, { x: 350, y: 1080, z: 1.86 }, easeIn]], 2);
  const rf = EF(t, [[T10.da, 'bangga', { look: [.8, -.2] }]], 24);
  const tw = Math.sin(t * 3) * .04;
  rumahKN(ctx, t, cam, { jam: 5,
    mirror: c => drawStick(c, C(RANI_K, { x: 815, y: 1500, s: 520, flip: -1, armLen: 1.3, legs: standL, face: rf, arms: { L: [.5, -.2], R: [.5, -.2] }, lean: -tw })),
    fR: rf, rx: 520, raniP: RANI_K, armsR: { L: [.5, -.2], R: [.5, -.2] }, rExtra: { lean: tw },
    fB: EC(t, [[T10.da, { eyes: 'normal', mouth: 'wobble', sweat: 1, look: [0, .05] }], [T10.ta, { eyes: 'half', mouth: 'smirk', sweat: 1, browOne: 1, look: [0, .05] }]], 25), bx: 260, flipB: 1,
    armsB: { L: [.2, -.3], R: [.2, -.3] } });
});
// ===== 11 loop: "kalau pagi itu," -> komposisi frame 0 (Budi ngucek) =====
SH(T10E, ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  const tl = t - ENDT + 1 / 30;
  hookScene(ctx, t, cam0(tl), tl);
});
