// ---------- Fakta Unik: "Tutup toples macet" (~64 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh satu: "yang paling kuat kalah" (Budi 10 menit + lap + tarik berdua gagal; Nenek membuka pakai sendok dan dua jari).
// Tekanan dtk 9-17: selai bikinan Nenek, Nenek menunggu di meja, roti panggang keburu dingin. Tanpa taruhan, tanpa lelucon sisipan.
// Dapur = dapurBack/dapurMeja (set Listrik/Roti) + kulkas + aset baru env_toples.js. Nenek dari env_kipas, Rani dari env_nasi.
// Loop: shot terakhir = hook dengan waktu negatif (Budi mengambil toples baru dari meja), frame terakhir = frame 0.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const C = (b, e) => Object.assign({}, b, e);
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
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const mono = keys => { for (let i = 1; i < keys.length; i++) if (keys[i][0] <= keys[i - 1][0]) keys[i][0] = keys[i - 1][0] + .04; return keys; };
const hitShake = (t, hits, amp = 14) => { let a = 0; hits.forEach(h => { const d = t - h; if (d > 0 && d < .25) a = Math.max(a, amp * (1 - d / .25)); }); return a ? shake(t, a, 3, 1) : [0, 0]; };
const shCam = (cam, sh) => Object.assign({}, cam, { x: cam.x + sh[0] / cam.z, y: cam.y + sh[1] / cam.z });
// lengan besar untuk sisipan close-up (koordinat layar)
function lengan(ctx, x0, y0, x1, y1, w = 46) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, x1, y1, w * .62); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
// raih titik dunia untuk tokoh yang condong (lean): target diputar balik ke kerangka badan
function reachLean(px, py, s, flip, wx, wy, lean = 0, bend = 1) { const a = (wx - px) / (s * flip), b = (wy - py) / s, c = Math.cos(-lean), d = Math.sin(-lean); return { ik: [a * c - b * d, a * d + b * c], bend }; }
const handDot = (ctx, x, y) => { circle(ctx, x, y, .03 * S * 1.05); ctx.fillStyle = INK; ctx.fill(); };

const BK = TSL.back, S = 600, HEADY = BK - .765 * S, HR = .19 * S, JS = TSL.jarS;
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.45, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}

// ===== adegan dapur bersama =====
// o: { fB, armsB, bx, flipB, bExtra, fR, armsR, rx, flipR, rExtra, fN, armsN, nx, flipN, nExtra, nSit 0..1, steam 0..1, cupTake, jarRest (opsi toples di meja | false),
//      front(ctx) (benda di depan tokoh, sebelum meja), extra(ctx) (setelah meja) }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: 7 });
  drawFridge(ctx, TSL.fridge, TSL.fridgeY, 1, { t, mood: 'happy', look: .4, items: [] });
  const sit = clamp(o.nSit == null ? 0 : o.nSit);
  if (o.fN) tokoh(ctx, t, NENEK, o.nx == null ? TSL.nenek : o.nx, o.fN, o.armsN, o.flipN || -1, Object.assign({ y: BK + sit * 75 }, o.nExtra || {}));
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? TSL.rani : o.rx, o.fR, o.armsR, o.flipR || 1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? TSL.budi : o.bx, o.fB, o.armsB, o.flipB || 1, o.bExtra || {});
  if (o.front) o.front(ctx);
  dapurMeja(ctx);
  drawPiringRoti(ctx, TSL.plate[0], TSL.plate[1], TSL.plateS, { n: 3 });
  if (o.steam > 0) uapGaris(ctx, TSL.plate[0], TSL.plate[1] - 110, .9, o.steam, t);
  drawGelasSendok(ctx, TSL.cup[0], TSL.cup[1], .7, { take: o.cupTake });
  if (o.jarRest) drawToplesSelai(ctx, TSL.jarRest[0], TSL.jarRest[1], JS, Object.assign({ t }, o.jarRest));
  if (o.extra) o.extra(ctx);
}

// ===== pegangan toples Budi: tangan kiri di badan toples, tangan kanan memutar tutup (meleset, tutup tidak ikut)
const JH = TSL.jarHeld;
const lidTop = (jx, jy) => [jx, jy - (206 + 40) * JS];
// tangan kanan memutar: siklus .6 dtk, geser 548 -> 612 lalu genggam ulang
function twistHand(tl, jx, jy, per = .6) { const p = ((tl % per) + per) % per / per, u = p < .78 ? easeInOut(p / .78) : 1 - easeInOut((p - .78) / .22); const lt = lidTop(jx, jy); return [lt[0] - 30 + u * 62, lt[1] + 14 - Math.sin(u * Math.PI) * 6]; }

// ===== 0 HOOK: "Budi udah 10 menit muter tutup toples selai ini, mukanya sampai merah, tutupnya nggak gerak sedikit pun."
// Waktu negatif (shot loop): Budi mengambil toples dari meja lalu mulai memutar. Frame 0 = tangan kanan di awal putaran.
const H0 = { se: wt(0, '10'), mu: wt(0, 'muter'), to: wt(0, 'toples'), mk: wt(0, 'mukanya'), me: wt(0, 'merah'), tt: wt(0, 'tutupnya'), ng: wt(0, 'nggak'), ge: wt(0, 'gerak'), pu: wt(0, 'pun') };
const JR = TSL.jarRest;
const cam0 = tl => CKS(tl, [[-1.2, { x: 520, y: 1150, z: 1.32 }], [-.3, { x: 490, y: 1135, z: 1.5 }, easeInOut], [0, { x: 480, y: 1130, z: 1.6 }, ease], [.7, { x: 485, y: 1125, z: 1.74 }, easeOut],
  [H0.mk - .2, { x: 470, y: 1110, z: 1.8 }, ease], [H0.me + .2, { x: 420, y: 1060, z: 2.05 }, easeInOut], [H0.tt - .1, { x: 425, y: 1062, z: 2.08 }, ease], [H0.ng + .1, { x: 540, y: 1110, z: 1.85 }, easeInOut], [ls(1), { x: 520, y: 1110, z: 1.8 }, ease]], 2);
function jarPose(tl) { // posisi dasar toples (dipegang) untuk waktu hook
  const k = easeInOut(inv(-.6, -.22, tl)); return [lerp(JR[0], JH[0], k), lerp(JR[1], JH[1], k)];
}
function budiJar(ctx, t, tl, o = {}) { // Budi memegang + memutar toples (dipakai hook, shot 1, shot 3)
  const bx = TSL.budi, jp = jarPose(tl), shk = tl > 0 ? Math.sin(t * 34) * 2.5 * (o.strain == null ? 1 : o.strain) : 0, jx = jp[0] + shk, jy = jp[1];
  const grab = easeInOut(inv(-1.0, -.62, tl)), lt = lidTop(jx, jy);
  const hL = [lerp(bx - 30, jx - 70 * JS, grab), lerp(1250, jy - 70 * JS, grab)];
  const rest = [jx + 30, jy - 90 * JS], tw = twistHand(tl * (o.speed || 1), jx, jy, o.per || .6);
  const toLid = easeInOut(inv(-.25, 0, tl)), hR = tl < -.25 ? [lerp(bx + 40, rest[0], grab), lerp(1250, rest[1], grab)] : [lerp(rest[0], tw[0], toLid), lerp(rest[1], tw[1], toLid)];
  return { jx, jy, hL, hR, arms: { L: reach(bx, BK, S, 1, hL[0], hL[1], -1), R: reach(bx, BK, S, 1, hR[0], hR[1], 1) },
    draw: (c, jo = {}) => { drawToplesSelai(c, jx, jy, JS, Object.assign({ t, rot: shk * .004, lidSpin: Math.sin(t * 30) * .01 }, jo)); handDot(c, hL[0], hL[1]); handDot(c, hR[0], hR[1]); } };
}
function hookScene(ctx, tl) {
  const te = tl + 100, cam = cam0(tl), bj = budiJar(ctx, te, tl);
  const red = tl < 0 ? 0 : .25 + .75 * easeOut(inv(H0.me - .3, H0.me + .4, tl));
  const fB = EM(tl, [[-9, 'datar', { look: [.8, .3] }], [-.05, 'ngeden', { look: [.8, -.3] }], [H0.me, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }], [H0.ng - .05, 'ngeden', { look: [.9, -.4], sweat: 1 }],
    [H0.pu, { eyes: 'half', mouth: 'wobble', browAng: .3, sweat: 1, look: [.8, -.2] }]], 1);
  dapur(ctx, te, cam, { fB, armsB: bj.arms, bExtra: { headTilt: tl > 0 ? Math.sin(te * 34) * .015 : 0 }, front: c => bj.draw(c, { face: EF(tl, [[-9, 'netral'], [-.05, 'sombong'], [H0.ng, 'licik']], 2) }),
    extra: c => mukaMerah(c, TSL.budi, HEADY, HR, red, te) });
  if (tl > 0) { const NG = [.25, 1.6, 2.9, 4.2]; NG.forEach((h, i) => { const p = toScreen(cam, TSL.budi + (i % 2 ? 150 : -150), HEADY - 160); sfxS(ctx, 'NGGH!', p[0], p[1], 76, win(tl, h, h + .55, .08), '#fff', i % 2 ? .12 : -.12); }); }
  tagSeq(ctx, tl, [['10 MENIT!', H0.se - .05, H0.mk], ['MUKA MERAH', H0.me - .05, H0.tt, '#ff9a8a'], ['NGGAK GERAK!', H0.ng - .05, null, '#ffd23a', 110]], 280);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 Rani ketawa: "Gitu aja nggak kuat."
const T1 = { ke: wt(1, 'ketawa'), gi: wt(1, 'gitu'), ku: wt(1, 'kuat') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 160, y: 1110, z: 1.22 }], [T1.gi, { x: 150, y: 1110, z: 1.27 }, ease], [ls(2), { x: 170, y: 1105, z: 1.32 }, ease]], 2);
  const bj = budiJar(ctx, t, t, { strain: .6 }), laugh = win(t, T1.ke - .05, T1.gi + .05, .1), pt = win(t, T1.gi - .1, ls(2) + 1, .2);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(1), 'ngeden', { look: [.9, -.3], sweat: 1 }], [T1.ku, { eyes: 'half', mouth: 'flat', look: [-.9, 0], sweat: 1 }]], 1), armsB: bj.arms, front: c => bj.draw(c, { face: EF(t, [[0, 'licik']], 2) }),
    extra: c => mukaMerah(c, TSL.budi, HEADY, HR, 1, t),
    fR: EM(t, [[ls(1) - .1, { eyes: 'happy', mouth: 'teeth', browUp: .35 }], [T1.gi, 'sombong', { look: [.8, .1] }]], 3),
    rExtra: { bob: laugh * Math.abs(Math.sin(t * 16)) * .02, headTilt: laugh * Math.sin(t * 13) * .07 },
    armsR: { L: laugh > 0 ? reach(TSL.rani, BK, S, 1, TSL.rani - 40, 1290, -1) : idleArms(t, 1).L, R: pt > 0 ? reach(TSL.rani, BK, S, 1, lerp(TSL.rani + 80, TSL.rani + 230, easeOut(pt)), lerp(1250, 1060, easeOut(pt)), 1) : idleArms(t, 1).R } });
  if (laugh > 0) { const p = toScreen(cam, TSL.rani - 60, HEADY - 170); sfxS(ctx, 'HAHA!', p[0], p[1], 80, laugh, '#fff', -.12); }
  tagSeq(ctx, t, [['GITU AJA NGGAK KUAT', T1.gi - .05, null, '#ffd23a', 82]], 280);
});

// ===== 2a Masalahnya, ini selai nanas bikinan Nenek (close-up label)
const T2 = { ma: ls(2), in: wt(2, 'ini'), se: wt(2, 'selai'), na: wt(2, 'nanas'), bi: wt(2, 'bikinan'), ne: wt(2, 'nenek'), ne2: wt(2, 'nenek', 0, 1), lg: wt(2, 'nungguin'), me: wt(2, 'meja'), ro: wt(2, 'rotinya'), kb: wt(2, 'keburu'), di: wt(2, 'dingin') };
SH(ls(2), T2.ne2, { tr: 'whip' }, (ctx, lt, t) => {
  const bj = budiJar(ctx, t, t, { strain: .4 }), lab = [bj.jx, bj.jy - 60 * JS];
  const cam = CKS(t, [[ls(2), { x: lab[0] - 10, y: lab[1] - 30, z: 2.1 }], [T2.se, { x: lab[0], y: lab[1] - 20, z: 2.45 }, easeOut], [T2.ne2, { x: lab[0] + 10, y: lab[1] - 15, z: 2.6 }, ease]], 1.5);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(2), { eyes: 'half', mouth: 'wobble', browAng: .3, sweat: 1, look: [.9, .2] }]], 1), armsB: bj.arms, front: c => bj.draw(c, { face: EF(t, [[0, 'licik'], [T2.bi, 'sombong']], 2) }),
    extra: c => mukaMerah(c, TSL.budi, HEADY, HR, .8, t) });
  inCam(ctx, cam, c => { glint(c, lab[0] - 55, lab[1] - 30, 70, t, T2.se); glint(c, lab[0] + 60, lab[1] + 10, 50, t, T2.bi); });
  tagSeq(ctx, t, [['SELAI NANAS', T2.se - .05, T2.bi, '#ffd23a', 112], ['BIKINAN NENEK', T2.bi - .05, null, '#ff9ad0', 112]], 290);
});

// ===== 2b Nenek lagi nungguin di meja, dan rotinya keburu dingin
SH(T2.ne2, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.ne2, { x: 1010, y: 1150, z: 1.5 }], [T2.ro, { x: 970, y: 1175, z: 1.6 }, ease], [T2.di + .2, { x: 900, y: 1215, z: 1.9 }, easeInOut], [ls(3), { x: 895, y: 1218, z: 1.95 }, ease]], 2);
  const steam = 1 - easeInOut(inv(T2.kb, T2.di + .35, t));
  dapur(ctx, t, cam, { nSit: 1, steam, fN: EM(t, [[T2.ne2 - .1, 'netral', { look: [-.8, .1] }], [T2.di, { eyes: 'normal', mouth: 'smile', look: [-.5, .6] }]], 4),
    armsN: { L: [.35, -.5], R: [.35, -.5] } });
  const p = toScreen(cam, TSL.plate[0], TSL.plate[1] - 240); if (t > T2.di) sfxS(ctx, 'DINGIN...', p[0], p[1], 70, inv(T2.di, T2.di + .15, t), '#9fd3ff', -.08);
  tagSeq(ctx, t, [['NENEK NUNGGUIN', T2.ne2 - .05, T2.ro], ['ROTI KEBURU DINGIN!', T2.ro - .05, null, '#ffd23a', 96]], 280);
});

// ===== 3 Budi pakai lap biar nggak licin. Tetap nggak gerak.
const T3 = { la: wt(3, 'lap'), li: wt(3, 'licin'), te: wt(3, 'tetap'), ge: wt(3, 'gerak') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 520, y: 1100, z: 1.62 }], [T3.la + .3, { x: 540, y: 1080, z: 1.85 }, easeOut], [T3.te, { x: 520, y: 1085, z: 1.9 }, ease], [ls(4), { x: 500, y: 1095, z: 2.0 }, ease]], 2);
  const bj = budiJar(ctx, t, t + 3, { per: .42, strain: 1.6 }), wrap = easeOut(inv(T3.la - .1, T3.la + .3, t));
  dapur(ctx, t, cam, { fB: EM(t, [[ls(3), 'ngeden', { look: [.9, -.3], sweat: 1 }], [T3.te, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }], [T3.ge + .2, { eyes: 'half', mouth: 'wobble', browAng: .3, sweat: 1, look: [.8, -.2] }]], 1),
    armsB: bj.arms, front: c => bj.draw(c, { wrap, face: EF(t, [[0, 'sombong'], [T3.te, 'licik']], 2) }), extra: c => mukaMerah(c, TSL.budi, HEADY, HR, 1, t) });
  const lt0 = lidTop(bj.jx, bj.jy), p = toScreen(cam, lt0[0] + 130, lt0[1] - 60);
  scr(ctx, c => drawX(c, p[0], p[1], 64, backOut(inv(T3.te, T3.te + .2, t))));
  tagSeq(ctx, t, [['PAKAI LAP', T3.la - .05, T3.te], ['TETAP NGGAK GERAK!', T3.te - .05, null, '#ffd23a', 96]], 280);
});

// ===== 4 Rani turun tangan: Budi pegang toples, Rani tarik tutupnya. Dua-duanya hampir jatuh.
const T4 = { ra: ls(4), tu: wt(4, 'turun'), bu: wt(4, 'budi'), pe: wt(4, 'pegang'), ra2: wt(4, 'rani', 0, 1), ta: wt(4, 'tarik'), du: wt(4, 'duaduanya'), ha: wt(4, 'hampir'), ja: wt(4, 'jatuh') };
const RX4 = 860, BX4 = 290, JY4 = 1150;
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 470, y: 1110, z: 1.12 }], [T4.bu, { x: 500, y: 1115, z: 1.15 }, ease], [T4.ta, { x: 560, y: 1140, z: 1.3 }, easeInOut], [T4.ja + .2, { x: 570, y: 1150, z: 1.38 }, ease], [ls(5), { x: 575, y: 1150, z: 1.4 }, ease]], 2);
  // Rani berjalan dari kiri ke kanan Budi
  const rx = kf(t, [[T4.ra, TSL.rani], [T4.ra + .2, TSL.rani], [T4.bu - .05, RX4, easeInOut]]), walking = rx > TSL.rani + .5 && rx < RX4 - .5, wk = walking ? walkCycle(rx - TSL.rani, S, 1) : null;
  const bx = kf(t, [[T4.bu - .3, TSL.budi], [T4.bu + .2, BX4, easeInOut]]);
  // toples diputar rebah (tutup ke kanan) begitu dipegang berdua
  const lay = easeInOut(inv(T4.bu - .1, T4.pe + .25, t)), jx = lerp(JH[0], 455, lay), jy = lerp(JH[1], JY4 + 0, lay), rot = lay * Math.PI / 2;
  const pull = easeOut(inv(T4.ta, T4.ta + .3, t)), fall = Math.sin(Math.PI * inv(T4.ha - .05, T4.ja + .55, t)), lean = -(.08 * pull + .22 * fall), tug = Math.sin(t * 26) * 5 * pull;
  const jxx = jx + tug, lidX = jxx + 246 * JS * Math.sin(rot), lidY = jy - 246 * JS * Math.cos(rot) * 1;
  const bodyMid = [jxx + 90 * JS * Math.sin(rot), jy - 90 * JS * Math.cos(rot)];
  const hB = lay > .5 ? [[bodyMid[0] - 70, bodyMid[1] - 38], [bodyMid[0] - 70, bodyMid[1] + 38]] : [[jx - 70 * JS, jy - 70 * JS], [jx + 30, jy - 90 * JS]];
  const rStand = rx >= RX4 - .5, hR = rStand && t > T4.ta - .3 ? [[lidX + 20, lidY - 34], [lidX + 20, lidY + 34]] : null;
  const fallFace = [T4.ha, { eyes: 'flinch', mouth: 'o', browUp: .6, sweat: 1 }];
  dapur(ctx, t, cam, {
    fB: EM(t, mono([[ls(4), { eyes: 'half', mouth: 'wobble', sweat: 1, look: [-.9, 0] }], [T4.bu, 'ngeden', { look: [.9, 0] }], fallFace, [T4.ja + .7, { eyes: 'normal', mouth: 'wobble', browAng: .3, sweat: 1 }]]), 1),
    bx, armsB: { L: reachLean(bx, BK, S, 1, hB[0][0], hB[0][1], lean, -1), R: reachLean(bx, BK, S, 1, hB[1][0], hB[1][1], lean, 1) }, bExtra: { lean },
    fR: EM(t, mono([[ls(4) - .1, 'sombong', { look: [.8, 0] }], [T4.ta, 'ngeden', { look: [-.9, 0] }], fallFace, [T4.ja + .7, { eyes: 'wide', mouth: 'wobble', browAng: .3 }]]), 3),
    rx, flipR: rStand ? -1 : 1, rExtra: Object.assign({ lean: rStand ? lean : 0 }, wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {}),
    armsR: hR ? { L: reachLean(rx, BK, S, -1, hR[1][0], hR[1][1], lean, 1), R: reachLean(rx, BK, S, -1, hR[0][0], hR[0][1], lean, -1) } : idleArms(t, 2),
    front: c => { drawToplesSelai(c, jxx, jy, JS, { t, rot, face: EF(t, [[0, 'licik'], [T4.ta, 'sombong']], 2) }); hB.forEach(h => handDot(c, h[0], h[1])); if (hR) hR.forEach(h => handDot(c, h[0], h[1])); },
    extra: c => mukaMerah(c, bx, HEADY, HR, .7, t) });
  if (pull > 0) { const p = toScreen(cam, lidX + 40, lidY - 150); sfxS(ctx, 'TARIK!', p[0], p[1], 84, win(t, T4.ta, T4.du, .1), '#fff', .1); }
  tagSeq(ctx, t, [['RANI TURUN TANGAN', T4.tu - .05, T4.ta, '#ff9ad0', 96], ['HAMPIR JATUH!', T4.ha - .05, null, '#ffd23a', 104]], 280);
});

// ===== 5a Nenek berdiri, ambil sendok
const T5 = { ne: ls(5), be: wt(5, 'berdiri'), am: wt(5, 'ambil'), se: wt(5, 'sendok'), ny: wt(5, 'nyelipin'), uj: wt(5, 'ujungnya'), ba: wt(5, 'bawah'), tu: wt(5, 'tutup'), te: wt(5, 'terus'), di: wt(5, 'dicungkil'), sd: wt(5, 'sedikit') };
SH(ls(5), T5.ny, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 1000, y: 1150, z: 1.3 }], [T5.be + .3, { x: 1040, y: 1110, z: 1.42 }, easeOut], [T5.se, { x: 1090, y: 1110, z: 1.5 }, ease], [T5.ny, { x: 1060, y: 1100, z: 1.6 }, ease]], 2);
  const sit = 1 - easeInOut(inv(T5.be - .05, T5.be + .45, t)), nx = TSL.nenek, ny = BK + sit * 75;
  const grab = easeInOut(inv(T5.am - .1, T5.se, t)), up = easeInOut(inv(T5.se + .1, T5.se + .5, t));
  const cupP = [TSL.cup[0] - 20, TSL.cup[1] - 190], hold = [nx - 120, 1070];
  const hL = up > 0 ? [lerp(cupP[0], hold[0], up), lerp(cupP[1], hold[1], up)] : [lerp(nx + 60, cupP[0], grab), lerp(1250, cupP[1], grab)];
  const taken = up > 0;
  dapur(ctx, t, cam, { nSit: sit, cupTake: taken,
    fN: EM(t, [[ls(5) - .1, 'netral', { look: [-.9, 0] }], [T5.be + .1, { eyes: 'happy', mouth: 'smile' }], [T5.se, 'licik', { look: [-.9, 0] }]], 4),
    armsN: { L: reach(nx, ny, S, -1, hL[0], hL[1], 1), R: idleArms(t, 3).R },
    extra: c => { if (taken) drawSendokMakan(c, hL[0] - 70, hL[1] - 60, .8, -Math.PI / 2 + .35 + up * .2); } });
  if (taken) inCam(ctx, cam, c => glint(c, hL[0] - 70, hL[1] - 70, 60, t, T5.se + .3));
  tagSeq(ctx, t, [['NENEK BERDIRI', T5.be - .05, T5.am, '#fff', 96], ['SENDOK?', T5.se - .05, null, '#ffd23a', 120]], 280);
});

// ===== 5b + 6 sisipan close-up: sendok diselipkan, dicungkil (PSST), lalu dua jari membuka tutup
const T6 = { tu: ls(6), db: wt(6, 'dibuka'), pk: wt(6, 'pakai'), du: wt(6, 'dua'), ja: wt(6, 'jari') };
const IJ = [560, 1330], IS = 2.55; // toples sisipan (koordinat layar)
SH(T5.ny, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const zk = kf(t, [[T5.ny, 1], [T5.di, 1.12, easeInOut], [T6.tu + .2, 1.08, ease], [ls(7), 1.0, ease]]), zx = kf(t, [[T5.ny, 320], [T5.di, 330], [T6.tu + .3, 540, easeInOut], [ls(7), 540]]);
  blurLayer(ctx, c => dapur(c, t, CKS(t, [[0, { x: 560, y: 1080, z: 2.4 }]], 1), { fN: EXPR.netral, nSit: 0, cupTake: true }), 9);
  scr(ctx, c => { c.fillStyle = 'rgba(255,248,230,.22)'; c.fillRect(0, 0, W, H); });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(zx, 700); ctx.scale(zk, zk); ctx.translate(-zx, -700); ctx.translate(0, Math.sin(t * 2) * 4);
  const ins = easeOut(inv(T5.ny - .05, T5.tu, t)), pry = easeOut(inv(T5.di, T5.di + .3, t)) * (1 - easeInOut(inv(T6.tu - .1, T6.tu + .2, t)));
  const spin = easeInOut(inv(T6.db, T6.du, t)) * 2.4, lift = easeOut(inv(T6.du, T6.ja + .3, t)) * 260, pinch = easeOut(inv(T6.tu, T6.db, t)) * (1 - inv(T6.ja + .45, T6.ja + .7, t));
  const tilt = pry * .07, sh = 1 - inv(T5.di + .1, T5.di + .4, t);
  // tangan Budi memegang badan toples dari kanan bawah
  lengan(ctx, 1220, 1700, IJ[0] + 120 * IS * .62, IJ[1] - 70 * IS, 80);
  drawToplesSelai(ctx, IJ[0], IJ[1], IS, { t, shrink: sh, lidTilt: tilt, lidSpin: spin, lidUp: lift / IS, face: EF(t, [[0, 'sombong'], [T5.di + .05, 'kaget'], [T6.ja, { eyes: 'x', mouth: 'o' }]], 6), noShadow: true });
  circle(ctx, IJ[0] + 120 * IS * .62, IJ[1] - 70 * IS, 52); ctx.fillStyle = INK; ctx.fill();
  // sendok + lengan Nenek dari kiri atas
  const edge = [IJ[0] - 84 * IS, IJ[1] - 212 * IS], tip = [lerp(edge[0] - 260, edge[0] + 34, ins), lerp(edge[1] - 120, edge[1] + 6, ins)], srot = Math.PI + .22 - ins * .1 - pry * .38;
  const out = inv(T6.tu - .2, T6.tu + .15, t), tipO = [tip[0] - out * 420, tip[1] - out * 260];
  if (out < 1) { drawSendokMakan(ctx, tipO[0], tipO[1], 1.9, srot); const hd = [tipO[0] + Math.cos(srot) * 470, tipO[1] + Math.sin(srot) * 470]; lengan(ctx, -200, 300, hd[0], hd[1], 70); }
  // udara menyelinap masuk saat dicungkil
  const air = win(t, T5.di + .05, T6.tu + .1, .1);
  if (air > 0) for (let i = 0; i < 4; i++) { const p = ((t - T5.di) * 1.6 + i / 4) % 1; udaraBola(ctx, lerp(edge[0] - 160, edge[0] + 20, p), lerp(edge[1] - 140, edge[1] + 40, p), 22, { alpha: air * (1 - p * .5) }); }
  // dua jari memutar tutup
  if (pinch > 0) { const lt0 = [IJ[0], IJ[1] - (206 + 40) * IS - lift], fx = Math.sin(spin * 2) * 40;
    ctx.save(); ctx.globalAlpha = pinch; lengan(ctx, 640, -120, lt0[0] + 40 + fx * .3, lt0[1] - 130, 70);
    for (const [dx, dy] of [[-50 + fx, -40], [60 + fx, -30]]) { ctx.lineCap = 'round'; line(ctx, lt0[0] + 40 + fx * .3, lt0[1] - 130, lt0[0] + dx, lt0[1] + dy, 44); circle(ctx, lt0[0] + dx, lt0[1] + dy, 26); ctx.fillStyle = INK; ctx.fill(); }
    ctx.restore(); }
  ctx.restore();
  const ep = [edge[0] * zk + zx * (1 - zk), (edge[1] - 700) * zk + 700];
  sfxS(ctx, 'PSST!', ep[0] - 40, ep[1] - 170, 110, win(t, T5.di + .05, T5.di + .8, .08), '#9fd3ff', -.15);
  sfxS(ctx, 'TING!', 760, 380, 110, win(t, T6.ja, T6.ja + .7, .08), '#ffd23a', .12);
  tagSeq(ctx, t, [['DISELIPIN...', T5.ny - .05, T5.di, '#fff', 96], ['DICUNGKIL', T5.di - .05, T6.tu, '#ffd23a', 110], ['DUA JARI!', T6.du - .05, null, '#ffd23a', 120]], 240);
});

// ===== 7 Budi bengong: "Nenek kok kuat banget?" (dari balik bahu Budi)
const T7 = { bu: ls(7), be: wt(7, 'bengong'), ne: wt(7, 'nenek'), ku: wt(7, 'kuat'), ba: wt(7, 'banget') };
const JN = [TSL.nenek - 150, 1150]; // toples terbuka di tangan Nenek
function nenekBuka(ctx, t, o = {}) { // Nenek memegang toples terbuka (tangan kiri) + tutup (tangan kanan)
  const nx = TSL.nenek, jp = o.jp || JN, lp = o.lp || [nx + 140, 1080];
  return { arms: { R: reach(nx, BK, S, -1, jp[0] + 60, jp[1] - 50, 1), L: reach(nx, BK, S, -1, lp[0], lp[1] + 30, -1) },
    draw: c => { drawToplesSelai(c, jp[0], jp[1], JS, { t, noLid: true, face: o.jf }); drawTutupLepas(c, lp[0], lp[1] + 40, JS, { rot: .25 }); handDot(c, jp[0] + 60, jp[1] - 50); handDot(c, lp[0], lp[1] + 30); } };
}
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 960, y: 1290, z: 1.25 }], [T7.ne, { x: 975, y: 1285, z: 1.32 }, ease], [ls(8), { x: 985, y: 1280, z: 1.38 }, ease]], 2);
  const nb = nenekBuka(ctx, t, { jf: EF(t, [[0, { eyes: 'x', mouth: 'o' }]], 6) });
  dapur(ctx, t, cam, { fN: EM(t, [[ls(7) - .1, { eyes: 'happy', mouth: 'smile' }]], 4), armsN: nb.arms, cupTake: true, front: c => nb.draw(c) });
  scr(ctx, c => drawStick(c, C(BUDI, { x: 300, y: 2780, s: 1520, shadow: false, armLen: 1.3, flip: 1, headTilt: -.06, arms: { L: [.3, -.2], R: [.3, -.2] },
    face: EC(t, [[ls(7), 'takjub', { look: [.7, -.7] }], [T7.ne, { eyes: 'wide', mouth: 'o', browUp: 1, look: [.7, -.7] }]], 5) })));
  tagSeq(ctx, t, [['NENEK KOK', T7.ne - .05, null, '#ffd23a', 110], ['KUAT BANGET?', T7.ku - .05, null, '#ffd23a', 110]], 260);
});

// ===== 8 Kata Nenek: yang nahan tutupnya bukan tenaga, tapi udara.
const T8 = { ka: ls(8), ne: wt(8, 'nenek'), na: wt(8, 'nahan'), bu: wt(8, 'bukan'), te: wt(8, 'tenaga'), ta: wt(8, 'tapi'), ud: wt(8, 'udara') };
const AIR8 = [[-150, -40], [150, -70], [-120, -260], [140, -250], [0, -360], [-200, -170], [200, -170]];
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 950, y: 1130, z: 1.4 }], [T8.bu, { x: 930, y: 1140, z: 1.5 }, ease], [T8.ud, { x: 900, y: 1150, z: 1.62 }, easeInOut], [ls(9), { x: 895, y: 1150, z: 1.7 }, ease]], 2);
  const nb = nenekBuka(ctx, t, {});
  dapur(ctx, t, cam, { fN: EM(t, [[ls(8) - .1, 'netral', { look: [-.6, 0] }], [T8.bu, { eyes: 'half', mouth: 'smile', look: [-.4, 0] }], [T8.ud, { eyes: 'happy', mouth: 'grin' }]], 4), armsN: nb.arms, cupTake: true, front: c => nb.draw(c) });
  const ak = easeOut(inv(T8.ud - .1, T8.ud + .4, t));
  if (ak > 0) inCam(ctx, cam, c => AIR8.forEach(([dx, dy], i) => { const a = t * 1.4 + i, r = 14; udaraBola(c, JN[0] + dx * ak + Math.cos(a) * r, JN[1] - 100 + dy * ak + Math.sin(a) * r, 26, { alpha: ak }); }));
  const ok = backOut(inv(T8.bu - .05, T8.bu + .25, t)) * (1 - inv(T8.ud - .2, T8.ud, t));
  if (ok > 0) scr(ctx, c => { c.save(); c.translate(440, 600); c.scale(1.6 * ok, 1.6 * ok); drawOtot(c, 0, 0, 1, .5 + .5 * Math.sin(t * 8));
    const xk = easeOut(inv(T8.te, T8.te + .2, t)); if (xk > 0) { c.lineCap = 'round'; for (const [a, b] of [[[-230, -200], [80, 80]], [[80, -200], [-230, 80]]]) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(lerp(a[0], b[0], xk), lerp(a[1], b[1], xk)); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 19; c.strokeStyle = '#e5262a'; c.stroke(); } }
    c.restore(); });
  tagSeq(ctx, t, [['BUKAN TENAGA', T8.bu - .05, T8.ta, '#fff', 104], ['TAPI UDARA!', T8.ud - .1, null, '#9fd3ff', 120]], 220);
});

// ===== 9a kilas balik: waktu Nenek tutup, selainya masih panas
const T9 = { wa: ls(9), ne: wt(9, 'nenek'), tu: wt(9, 'tutup'), se: wt(9, 'selainya'), ma: wt(9, 'masih'), pa: wt(9, 'panas'), ps: wt(9, 'pas'), di: wt(9, 'dingin'), is: wt(9, 'isinya'), me: wt(9, 'menyusut'),
  ud: wt(9, 'udara'), lu: wt(9, 'luar'), md: wt(9, 'mendorong'), tt: wt(9, 'tutupnya'), ku: wt(9, 'kuat'), bg: wt(9, 'banget'), at: wt(9, 'atas') };
const FJ = [640, 1330];
SH(ls(9), T9.ps, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 700, y: 1130, z: 1.5 }], [T9.pa, { x: 680, y: 1150, z: 1.75 }, easeInOut], [T9.ps, { x: 670, y: 1160, z: 1.82 }, ease]], 2);
  const close = easeInOut(inv(T9.tu - .2, T9.tu + .4, t)), nx = 860;
  dapur(ctx, t, cam, { fN: EM(t, [[0, { eyes: 'happy', mouth: 'smile' }]], 4), nx,
    armsN: { L: reach(nx, BK, S, -1, FJ[0] + 10, FJ[1] - 250 * JS - (1 - close) * 70, 1), R: reach(nx, BK, S, -1, FJ[0] + 60, FJ[1] - 90, -1) },
    extra: c => { drawStove(c, 300, 1330, .8, { fire: 1, t }); drawPot(c, 300, 1240, .7, { t, steam: 1 });
      drawToplesSelai(c, FJ[0], FJ[1], JS, { t, hot: 1, lidUp: (1 - close) * 70, lidSpin: close * 3, face: EF(t, [[0, { eyes: 'squint', mouth: 'o', sweat: 1 }]], 6) });
      handDot(c, FJ[0] + 10, FJ[1] - 250 * JS - (1 - close) * 70); handDot(c, FJ[0] + 60, FJ[1] - 90); } });
  kilasBalik(ctx, 1);
  const p = toScreen(cam, FJ[0], FJ[1] - 330); sfxS(ctx, 'PANAS!', p[0] + 120, p[1] - 30, 80, win(t, T9.pa - .1, T9.ps + .1, .1), '#ff8a5b', .1);
  tagSeq(ctx, t, [['DITUTUP...', T9.tu - .05, T9.ma, '#fff', 104], ['WAKTU MASIH PANAS', T9.ma - .05, null, '#ffb070', 96]], 270);
});

// ===== 9b + 10 penampang toples: dingin -> isi menyusut -> udara luar mendorong; sendok bikin celah -> udara masuk -> dorongan hilang
const T10 = { se: ls(10), ce: wt(10, 'celah'), ud: wt(10, 'udara'), ma: wt(10, 'masuk'), do: wt(10, 'dorongannya'), hi: wt(10, 'hilang') };
const PJ = [540, 1580];
function penampangScene(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6fbff'); g.addColorStop(1, '#d6ecfa'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(120,170,210,.12)'; for (let y = 60; y < H; y += 120) for (let x = 60 + ((y / 120) % 2) * 60; x < W; x += 120) { circle(ctx, x, y, 5); ctx.fill(); }
  const zk = kf(t, [[T9.ps, 1], [T9.md, 1.04], [T10.se, 1.06], [T10.ce, 1.14, easeInOut], [T10.do, 1.06, easeInOut], [ls(11), 1.04]]), zx = kf(t, [[T10.se, 540], [T10.ce, 420, easeInOut], [T10.do, 540, easeInOut]]);
  ctx.save(); ctx.translate(zx, 900); ctx.scale(zk, zk); ctx.translate(-zx, -900);
  const hot = 1 - easeInOut(inv(T9.ps, T9.di + .4, t)), shrink = easeInOut(inv(T9.is, T9.me + .5, t)), out = easeOut(inv(T9.ud - .1, T9.lu + .2, t));
  const push = easeOut(inv(T9.md - .05, T9.md + .35, t)) * .75 + easeOut(inv(T9.ku - .05, T9.bg + .2, t)) * .25;
  const sp = easeOut(inv(T10.se - .05, T10.ce - .1, t)), gap = easeOut(inv(T10.ce - .05, T10.ce + .25, t)), inflow = easeInOut(inv(T10.ud - .1, T10.do + .1, t));
  drawPenampangToples(ctx, PJ[0], PJ[1], 1, { t, hot, shrink, out, push, gap, inflow });
  // termometer kecil: panas -> dingin
  const tk = 1 - hot; ctx.save(); ctx.translate(900, 1040); rrect(ctx, -22, -200, 44, 220, 22); fillStroke(ctx, '#fff', 6); circle(ctx, 0, 30, 38); fillStroke(ctx, mixC('#ff5a3a', '#4fa8f0', tk), 6);
  rrect(ctx, -10, -180 + tk * 130, 20, 210 - tk * 130, 10); ctx.fillStyle = mixC('#ff5a3a', '#4fa8f0', tk); ctx.fill(); ctx.restore();
  // sendok menyelip di sisi kiri tutup
  if (sp > 0) { const ex = PJ[0] - 232, ey = PJ[1] - 640 + 4, tip = [lerp(ex - 300, ex + 26, sp), lerp(ey - 170, ey - 6, sp)], r = Math.PI + .5 - sp * .2 + gap * .3;
    drawSendokMakan(ctx, tip[0], tip[1], 1.25, r); }
  ctx.restore();
  return { push, gap, inflow };
}
SH(T9.ps, ls(10), { tr: 'dissolve' }, (ctx, lt, t) => {
  penampangScene(ctx, t);
  sfxS(ctx, 'DORONG!', 300, 420, 96, win(t, T9.md, T9.at + .5, .1), '#ffffff', -.1);
  tagSeq(ctx, t, [['DINGIN', T9.di - .05, T9.is, '#9fd3ff', 110], ['ISINYA MENYUSUT', T9.is - .05, T9.ud, '#ffd23a', 100], ['UDARA LUAR', T9.ud - .05, T9.md, '#9fd3ff', 104], ['MENDORONG KUAT!', T9.md - .05, null, '#ffffff', 100]], 200);
});
SH(ls(10), ls(11), {}, (ctx, lt, t) => {
  penampangScene(ctx, t);
  sfxS(ctx, 'WUSS!', 260, 560, 96, win(t, T10.ud, T10.do + .2, .1), '#9fd3ff', -.12);
  tagSeq(ctx, t, [['CUMA CELAH KECIL', T10.se + .3, T10.ud, '#fff', 96], ['UDARA MASUK', T10.ud - .05, T10.do, '#9fd3ff', 104], ['DORONGAN HILANG', T10.do - .05, null, '#ffd23a', 100]], 200);
});

// ===== 11 analogi: gantungan tempel di kamar mandi: ditarik nggak lepas, dicungkil pinggirnya, langsung copot
const T11 = { ka: ls(11), ga: wt(11, 'gantungan'), te: wt(11, 'tempel'), km: wt(11, 'kamar'), md: wt(11, 'mandi'), dt: wt(11, 'ditarik'), ng: wt(11, 'nggak'), le: wt(11, 'lepas'), dc: wt(11, 'dicungkil'), pi: wt(11, 'pinggirnya'), la: wt(11, 'langsung'), co: wt(11, 'copot') };
const GT = [540, 640], GS = 1.25;
SH(ls(11), ls(12), { tr: 'dissolve' }, (ctx, lt, t) => {
  const off = easeIn(inv(T11.co - .05, T11.co + .55, t));
  const cam = CKS(t, [[ls(11), { x: 560, y: 900, z: .95 }], [T11.dt - .2, { x: 545, y: 860, z: 1.08 }, easeOut], [T11.dc, { x: 520, y: 840, z: 1.12 }, ease], [T11.co, { x: 500, y: 860, z: 1.14 }, ease], [ls(12), { x: 520, y: 1050, z: 1.0 }, easeInOut]], 2);
  kamarMandiBG(ctx, t, cam);
  const pull = Math.sin(Math.PI * clamp(inv(T11.dt, T11.le + .45, t))) * (t < T11.le + .45 ? 1 : 0), jig = pull * Math.sin(t * 30) * 6;
  const pry = easeOut(inv(T11.dc + .1, T11.pi + .5, t));
  drawGantunganTempel(ctx, GT[0], GT[1], GS, { t, pull, pry, off, face: EF(t, [[0, 'sombong'], [T11.dc + .1, 'kaget'], [T11.co, { eyes: 'x', mouth: 'o' }]], 7) });
  scr(ctx, c => {
    // tangan menarik kait
    if (pull > 0) { const hk = toScreen(cam, GT[0] - 30 * GS, GT[1] + (95 + pull * 40) * GS); lengan(c, 1250, 1500, hk[0] + 20 + jig, hk[1] + 20 + pull * 30, 80); }
    // jari mencungkil pinggir kiri
    const pa = win(t, T11.dc - .1, T11.co + .1, .15);
    if (pa > 0) { const rim = toScreen(cam, GT[0] - 104 * GS, GT[1]); c.save(); c.globalAlpha = pa; lengan(c, -150, 1300, rim[0] - 30 + (1 - pa) * -200, rim[1] + 10 - pry * 18, 80); c.restore(); }
    const p = toScreen(cam, GT[0] + 150, GT[1] - 140); drawX(c, p[0], p[1], 70, backOut(inv(T11.le - .05, T11.le + .2, t)) * (1 - inv(T11.dc - .2, T11.dc, t)));
  });
  const rp = toScreen(cam, GT[0] - 104 * GS, GT[1] - 60);
  sfxS(ctx, 'PSST!', rp[0] - 30, rp[1] - 120, 100, win(t, T11.pi, T11.la + .1, .08), '#9fd3ff', -.15);
  sfxS(ctx, 'COPOT!', 560, 420, 110, win(t, T11.co, ls(12) + .3, .08), '#ffd23a', .1);
  tagSeq(ctx, t, [['GANTUNGAN TEMPEL', T11.ga - .05, T11.dt, '#fff', 96], ['NGGAK LEPAS', T11.ng - .05, T11.dc, '#ff9a8a', 104], ['CUNGKIL PINGGIRNYA', T11.dc - .05, T11.co, '#ffd23a', 92]], 230);
});

// ===== 12a Besok paginya, Nenek pulang kampung (melambai, keluar ke kanan)
const T12 = { be: ls(12), pg: wt(12, 'paginya'), ne: wt(12, 'nenek'), pu: wt(12, 'pulang'), ka: wt(12, 'kampung'), dan: wt(12, 'dan') };
const LOOP0 = T12.dan - .08;
SH(ls(12), LOOP0, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 760, y: 1110, z: 1.05 }], [T12.ka, { x: 720, y: 1110, z: 1.1 }, ease], [LOOP0 + .3, { x: 600, y: 1120, z: 1.25 }, easeInOut]], 2);
  const nx = kf(t, [[T12.ne, TSL.nenek], [T12.ka + .6, 1680, easeInOut]]), wk = nx > TSL.nenek + .5 ? walkCycle(nx - TSL.nenek, S, 1) : null, wave = Math.sin(t * 9);
  const waveArm = (x, flip) => ({ R: reach(x, BK, S, flip, x + flip * 150, 820 + wave * 25, 1), L: idleArms(t, x).L });
  dapur(ctx, t, cam, { jarRest: { face: EF(t, [[0, 'sombong']], 2) }, cupTake: true,
    fN: EM(t, [[0, { eyes: 'happy', mouth: 'smile' }]], 4), nx, flipN: wk ? 1 : -1, nExtra: wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {},
    armsN: { L: reach(nx, BK, S, wk ? 1 : -1, nx + (wk ? 1 : -1) * 40, BK - 230, 1), R: reach(nx, BK, S, wk ? 1 : -1, nx - (wk ? 1 : -1) * 160, 800 + wave * 25, 1) },
    fB: EM(t, [[0, 'lega']], 1), armsB: waveArm(TSL.budi, 1), fR: EM(t, [[0, 'lega']], 3), armsR: waveArm(TSL.rani, 1),
    front: c => { if (nx < 1700) drawTasNenek(c, nx + (wk ? 1 : -1) * 40, BK - 228, .7); } });
  tagSeq(ctx, t, [['BESOK PAGINYA', ls(12) - .05, T12.ne], ['NENEK PULANG KAMPUNG', T12.ne - .05, null, '#ffd23a', 80]], 280);
});
// ===== 12b loop: hook diputar dengan waktu negatif, frame terakhir = frame 0
SH(LOOP0, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));
