// ---------- Fakta Unik: "Goreng ikan meletup" (~55 dtk, tanpa CTA) ----------
// Bentuk cerita kelima belas: "mata-mata dapur" (Budi goreng ikan pakai helm motor; minyak baru & api kecil gagal; Ibu tanpa helm, minyaknya anteng;
// Budi curiga ada minyak rahasia lalu mengintip; rahasianya cuma tisu; ikan Budi justru dicuci 3x). Tanpa taruhan.
// Dapur = dapurBack/dapurMeja (set Bawang goreng) + kompor & wajan (env_kerupuk). Aset baru env_ikan.js. Loop: shot terakhir = hook dengan waktu negatif.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const BUDI_H = Object.assign({}, BUDI, { hat: hatHelm });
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
const BK = IKL.back, S = 600, WK = IKL.wok, WS = IKL.wokS, PL = IKL.plate, HEADY = BK - .765 * S, HR = .19 * S;
// IK tangan yang memperhitungkan badan condong (lean): titik dunia -> koordinat lokal yang sudah diputar balik
function reachL(px, flip, wx, wy, bend = 1, lean = 0, s = S, py = BK) { const lx = (wx - px) / (s * flip), ly = (wy - py) / s, c = Math.cos(lean), sn = Math.sin(lean); return { ik: [c * lx + sn * ly, -sn * lx + c * ly], bend }; }
const headPos = (px, flip, lean = 0, s = S, py = BK) => [px + flip * s * .765 * Math.sin(lean), py - s * .765 * Math.cos(lean)];
// bercak minyak di kaca helm. (hx,hy) = pusat kepala, hr = jari-jari kepala (px), n = jumlah bercak (0..3), k = kemunculan bercak terakhir
const SPLAT = [[-.66, .28, .15], [.62, -.34, .14], [.08, -.46, .11]];
function visorSplat(ctx, hx, hy, hr, n, k = 1) {
  for (let i = 0; i < Math.min(n, SPLAT.length); i++) { const [dx, dy, r] = SPLAT[i], q = i === Math.ceil(n) - 1 ? clamp(k) : 1; if (q <= 0) continue;
    const R = rng(40 + i), cx = hx + dx * hr, cy = hy + dy * hr, rr = r * hr * backOut(q);
    ctx.save(); ctx.beginPath(); for (let j = 0; j <= 14; j++) { const a = j / 14 * TAU, w = 1 + (j % 2 ? .35 : -.05) * (R() * .8 + .4); const px = cx + Math.cos(a) * rr * w, py = cy + Math.sin(a) * rr * w; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
    ctx.fillStyle = 'rgba(244,184,60,.88)'; ctx.fill(); ctx.lineWidth = Math.max(2, hr * .03); ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, cx, cy + rr * 1.1 + rr * .6 * q, rr * .22, rr * .4 * q); ctx.fillStyle = 'rgba(244,184,60,.88)'; ctx.fill(); ctx.stroke();
    ellipse(ctx, cx - rr * .3, cy - rr * .3, rr * .18, rr * .1, -.4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
}
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.3, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
  if (extra.splat) { const [hx, hy] = headPos(x, flip, extra.lean || 0); visorSplat(ctx, hx, hy, HR, extra.splat, extra.splatK == null ? 1 : extra.splatK); }
}
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', y, size || 104));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
// daftar letupan berkala (deterministik): [[waktu, dx, dy, seed, skala], ...]
function popsRange(a, b, step, seed, sc = 1) { const R = rng(seed), out = []; for (let x = a; x < b; x += step * (.75 + R() * .5)) out.push([x, (R() - .5) * 280, 0, Math.floor(R() * 999), sc * (.8 + R() * .4)]); return out; }
// helm yang dilepas (benda): pusat kepala (cx,cy), hr = jari-jari kepala px
function drawHelmProp(ctx, cx, cy, hr, visor = 1, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); const k = hr / .19; ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(-.19 * .8, -.19 * .5, .19 * 1.6, .19 * 1.3, .19 * .32); ctx.fillStyle = '#2c2540'; ctx.fill();
  hatHelm(ctx, 0, 0, .19, .017, { visor }); ctx.restore();
}

// ===== adegan dapur bersama =====
// o: { fB, armsB, bx, flipB, bExtra, helm(false = tanpa helm), fI, armsI, ix, flipI, iExtra, fR, armsR, rx, flipR, fire, heat, wokFish{dx,wet,fry,face}, plateFish, puddle,
//      bottle(false), sutil:[x,y,s,rot,len], pops, slosh, jam, helmProp:[cx,cy,visor], extra }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: o.jam == null ? 4 : o.jam, fast: o.fast || 0 });
  drawFridge(ctx, IKL.fridge, 1160, 1.0, { t, mood: 'happy', look: .4 });
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? IKL.rani : o.rx, o.fR, o.armsR, o.flipR || 1, o.rExtra || {});
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IKL.ibu : o.ix, o.fI, o.armsI, o.flipI || -1, o.iExtra || {});
  if (o.fB) tokoh(ctx, t, o.helm === false ? BUDI : BUDI_H, o.bx == null ? IKL.budi : o.bx, o.fB, o.armsB, o.flipB || -1, o.bExtra || {});
  dapurMeja(ctx);
  drawBaskomAir(ctx, IKL.basin[0], IKL.basin[1], .9, { t, slosh: o.slosh || 0 });
  drawKotakTisu(ctx, IKL.tisu[0], IKL.tisu[1], .8);
  if (o.helmProp) drawHelmProp(ctx, o.helmProp[0], o.helmProp[1], HR, o.helmProp[2] == null ? 1 : o.helmProp[2], o.helmProp[3] || 0);
  drawPiringIkan(ctx, PL[0], PL[1], .9, { puddle: o.puddle || 0 });
  if (o.plateFish) drawIkan(ctx, PL[0] + 6, PL[1] - 50, .82, Object.assign({ t }, o.plateFish));
  if (o.bottle !== false) drawBotolGoreng(ctx, IKL.bottle[0], IKL.bottle[1], .55, {});
  drawStove(ctx, IKL.stove[0], IKL.stove[1], .9, { fire: o.fire == null ? .8 : o.fire, t });
  drawWok(ctx, WK[0], WK[1], WS, { t, heat: o.heat == null ? .8 : o.heat }, o.wokFish ? c => drawIkan(c, o.wokFish.dx || 0, 4, .85, Object.assign({ t }, o.wokFish)) : null);
  if (o.sutil) { const [x, y, s, rot, len] = o.sutil; drawSutilPanjang(ctx, x, y, s, rot, len); }
  if (o.pops) letupWajan(ctx, t, o.pops, WK[0], WK[1] - 8, WS);
  if (o.extra) o.extra(ctx);
}
// sutil dari titik di wajan (bx,by) ke tangan (hx,hy): [x,y,s,rot,len]
const sutilTo = (bx, by, hx, hy, s = .8) => [bx, by, s, Math.atan2(hy - by, hx - bx), Math.hypot(hx - bx, hy - by) / s];

// ===== 0 HOOK: Budi goreng ikan pakai helm motor, soalnya minyaknya meletup kayak petasan =====
const H0 = { bu: wt(0, 'budi'), go: wt(0, 'goreng'), ik: wt(0, 'ikan'), pa: wt(0, 'pakai'), he: wt(0, 'helm'), mo: wt(0, 'motor'), so: wt(0, 'soalnya'), mi: wt(0, 'minyaknya'), me: wt(0, 'meletup'), ka: wt(0, 'kayak'), pe: wt(0, 'petasan') };
const POPS0 = [[-2.6, -80, 0, 11, .9], [-1.9, 90, 0, 12, .8], [-1.25, -20, 0, 13, 1], [-.65, 120, 0, 14, .8], [-.16, -110, 0, 15, 1.1], [.5, 60, 0, 16, .9], [1.15, -60, 0, 17, .8], [1.8, 100, 0, 18, .9],
  [2.5, -30, 0, 19, .9], [3.05, 80, 0, 20, .8], [H0.me - .04, 10, 0, 21, 1.7], [H0.ka, -100, 0, 22, 1.1], [H0.pe, 110, 0, 23, 1.2], [H0.pe + .22, -50, 0, 24, 1.2], [H0.pe + .44, 50, 0, 25, 1.4], [H0.pe + .66, -120, 0, 26, 1.1]];
const BIGPOP = new Set([21, 23, 25]);
const LEAN0 = -.13, BX0 = 1000, HAND0 = [835, 1080];
const cam0 = tl => CKS(tl, [[-3, { x: 775, y: 1095, z: 1.24 }], [0, { x: 790, y: 1088, z: 1.3 }, ease], [.7, { x: 820, y: 1075, z: 1.44 }, easeOut], [H0.he + .1, { x: 905, y: 1060, z: 1.78 }, ease],
  [H0.so, { x: 890, y: 1066, z: 1.72 }, ease], [H0.me - .12, { x: 700, y: 1100, z: 1.58 }, easeInOut], [H0.pe, { x: 680, y: 1092, z: 1.82 }, ease], [ls(1), { x: 660, y: 1090, z: 1.95 }, easeIn]], 2);
function hookScene(ctx, t, cam, tl) {
  const bx = WK[0] + 30 + Math.sin(tl * 4) * 34, by = WK[1] - 4, hand = HAND0;
  const flinch = BIGPOP.has(21) && POPS0.some(([te, , , sd]) => BIGPOP.has(sd) && tl > te && tl < te + .4);
  dapur(ctx, tl + 100, cam, { fire: 1, heat: 1, wokFish: { fry: .3, wet: .7 }, pops: POPS0.map(p => [p[0] + 100, p[1], p[2], p[3], p[4]]), bottle: true,
    fB: EM(tl, [[-9, 'cemas', { look: [-.8, .4] }], [H0.he - .05, 'bangga', { look: [-.3, -.2] }], [H0.me, 'kaget', { look: [-.8, .3] }], [H0.pe + .05, { eyes: 'flinch', mouth: 'wobble', sweat: 1, browAng: .25 }]], 30),
    bx: BX0, bExtra: { lean: LEAN0 + (flinch ? -.05 : 0), headTilt: flinch ? .12 : .04 },
    armsB: { R: reachL(BX0, -1, hand[0], hand[1], -1, LEAN0), L: [2.35, 1.5] },
    sutil: sutilTo(bx, by, hand[0], hand[1]) });
  const hp = headPos(BX0, -1, LEAN0);
  if (tl > H0.he - .05 && tl < H0.so) scr(ctx, c => { const p = toScreen(cam, hp[0] - 60, hp[1] - 90); glint(c, p[0], p[1], 70, tl, H0.he); });
  POPS0.forEach(([te, dx, , sd]) => { const k = (tl - te) / .6; if (k <= 0 || k >= 1 || (!BIGPOP.has(sd) && (sd % 2 === 0 || te > H0.me - .3))) return; const p = toScreen(cam, WK[0] + dx * WS, WK[1] - 120);
    sfxS(ctx, BIGPOP.has(sd) ? 'DOR!' : 'PLETAK', p[0] + (dx > 0 ? 40 : -40), p[1] - (BIGPOP.has(sd) ? 80 : 30), BIGPOP.has(sd) ? 92 : 56, inv(0, .2, k) * (1 - inv(.8, 1, k)), BIGPOP.has(sd) ? '#ffd23a' : '#fff', dx > 0 ? .12 : -.12); });
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = cam0(t); hookScene(ctx, t, cam, t);
  tagSeq(ctx, t, [['PAKAI HELM?!', H0.he - .05, H0.so, '#fff', 116], ['KAYAK PETASAN!', H0.ka - .05, null, '#ffb43a', 112]], 290);
});

// ===== 1 Rani bukannya nolong, malah ngerekam buat status =====
const T1 = { ra: wt(1, 'rani'), bk: wt(1, 'bukannya'), no: wt(1, 'nolong'), ma: wt(1, 'malah'), ng: wt(1, 'ngerekam'), bu: wt(1, 'buat'), st: wt(1, 'status') };
const POPS1 = popsRange(ls(1) - .4, ls(2) + .3, .55, 61);
function miniDapur(c, t) {   // isi layar ponsel (200 x 380)
  c.fillStyle = '#ffd98f'; c.fillRect(0, 0, 200, 380); c.fillStyle = '#34c0b9'; c.fillRect(0, 262, 200, 120); line(c, 0, 262, 200, 262, 5);
  const fl = ((t * 1.7) % 1) < .35;
  drawStick(c, C(BUDI_H, { x: 150, y: 400, s: 210, flip: -1, armLen: 1.3, legs: standL, shadow: false, lean: -.12, arms: { R: reachL(150, -1, 92, 250, -1, -.12, 210, 400), L: [2.35, 1.5] }, face: fl ? { eyes: 'flinch', mouth: 'wobble' } : EXPR.cemas }));
  drawWok(c, 62, 262, .22, { t, heat: 1 }, cc => drawIkan(cc, 0, 4, .85, { t, fry: .3 }));
  const k = (t * 1.7) % 1; letupan(c, 62 + (Math.floor(t * 1.7) % 2 ? 20 : -20), 250, k, { seed: 3 + Math.floor(t * 1.7), s: .35 });
}
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 800, y: 1090, z: 1.3 }], [ls(2), { x: 850, y: 1080, z: 1.42 }]], 2);
  blurLayer(ctx, c => dapur(c, t, cam, { fire: 1, heat: 1, wokFish: { fry: .35, wet: .6 }, pops: POPS1, bx: BX0, fB: EXPR.meringis, bExtra: { lean: LEAN0 },
    armsB: { R: reachL(BX0, -1, HAND0[0], HAND0[1], -1, LEAN0), L: [2.35, 1.5] }, sutil: sutilTo(WK[0] + 30, WK[1] - 4, HAND0[0], HAND0[1]) }), 7);
  scr(ctx, c => {
    const ph = [700, 860], prot = .1 + Math.sin(t * 2) * .02;
    drawStick(c, C(RANI, { x: 250, y: 2250, s: 1800, shadow: false, flip: 1, armLen: 1.3, headTilt: t > T1.ng ? Math.sin(t * 20) * .03 - .04 : -.04,
      arms: { L: [.3, -.2], R: reach(250, 2250, 1800, 1, ph[0] - 60, ph[1] + 200, 1) },
      face: EC(t, [[ls(1), 'licik', { look: [.75, -.2] }], [T1.ng, { eyes: 'happy', mouth: 'teeth', browUp: .3 }], [T1.st + .1, 'sombong', { look: [.8, -.3] }]], 2) }));
    drawHPRekam(c, ph[0], ph[1], 1.2, prot, { t, status: inv(T1.st, T1.st + .25, t), screen: cc => miniDapur(cc, t) });
  });
  tagSeq(ctx, t, [['BUKANNYA NOLONG...', T1.bk - .05, T1.ma, '#fff', 92], ['MALAH NGEREKAM!', T1.ng - .05, null, '#ff6a6a', 100]], 250);
});

// ===== 2a Ganti minyak baru, tetap meletup =====
const T2 = { ga: wt(2, 'ganti'), mi: wt(2, 'minyak'), ba: wt(2, 'baru'), te: wt(2, 'tetap'), me: wt(2, 'meletup'), ap: wt(2, 'api'), di: wt(2, 'dikecilin'), te2: wt(2, 'tetap', 0, 1), me2: wt(2, 'meletup', 0, 1) };
const BX2 = 990;
SH(ls(2), T2.ap, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 780, y: 1060, z: 1.45 }], [T2.ba, { x: 760, y: 1065, z: 1.6 }, easeOut], [T2.te - .1, { x: 770, y: 1065, z: 1.62 }, ease], [T2.te + .2, { x: 900, y: 1050, z: 1.85 }, easeInOut], [T2.ap, { x: 920, y: 1045, z: 1.95 }, easeIn]], 2);
  const pk = easeInOut(inv(T2.mi - .1, T2.ba + .15, t)), back = easeInOut(inv(T2.te + .05, T2.te + .35, t));
  const brot = lerp(-.15, -2.05, pk) * (1 - back), bxx = lerp(lerp(880, 852, pk), 800, back), byy = lerp(lerp(1060, 985, pk), 1300, back);
  const hand = [bxx + Math.sin(brot) * 80, byy - Math.cos(brot) * 80], hit = inv(T2.te + .12, T2.te + .3, t);
  dapur(ctx, t, cam, { fire: 1, heat: 1, wokFish: { fry: .35, wet: .6 }, bottle: false, pops: [[T2.te - .02, 40, 0, 31, 1.6]], bx: BX2,
    fB: EM(t, [[ls(2), 'sombong', { look: [-.7, .3] }], [T2.te + .1, { eyes: 'flinch', mouth: 'wobble', sweat: 1, browAng: .25 }]], 31), bExtra: { splat: hit > 0 ? 1 : 0, splatK: hit, headTilt: hit > 0 && hit < 1 ? .1 : 0 },
    armsB: { R: reach(BX2, BK, S, -1, hand[0], hand[1], -1), L: [.3, -.3] },
    extra: c => {
      drawBotolGoreng(c, bxx, byy, .55, { rot: brot, label: 'BARU' });
      if (pk > .85 && t < T2.te) { const m = botolMulut(bxx, byy, .55, brot); c.save(); c.beginPath(); c.moveTo(m[0], m[1]); c.quadraticCurveTo(m[0] - 30 + Math.sin(t * 20) * 6, (m[1] + WK[1]) / 2, m[0] - 36, WK[1] + 8); c.lineWidth = 22; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); c.lineWidth = 12; c.strokeStyle = IKP.oil; c.stroke(); c.restore(); }
      if (t > T2.te && hit < 1) { const q = inv(T2.te, T2.te + .14, t), hp = headPos(BX2, -1); c.save(); ellipse(c, lerp(WK[0] + 40, hp[0] - 30, q), lerp(WK[1] - 30, hp[1] - 10, q) - Math.sin(q * Math.PI) * 120, 16, 22); fillStroke(c, IKP.oil, 4); c.restore(); }
    } });
  if (t > T2.ba - .05 && t < T2.te) scr(ctx, c => { const p = toScreen(cam, bxx - 10, byy - 120); glint(c, p[0], p[1], 66, t, T2.ba); });
  const hp = toScreen(cam, ...headPos(BX2, -1)); sfxS(ctx, 'TENG!', hp[0] - 150, hp[1] - 170, 96, win(t, T2.te + .2, T2.ap + .2), '#fff', -.15);
  tagSeq(ctx, t, [['MINYAK BARU', T2.mi - .05, T2.te, '#ffd23a', 112], ['TETAP MELETUP!', T2.te - .05, null, '#ff8a5a', 112]], 290);
});

// ===== 2b Api dikecilin, tetap meletup =====
const BX2b = 960;
SH(T2.ap, ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const knob = [IKL.stove[0] + 150 * .9, IKL.stove[1] - 56 * .9];
  const cam = CKS(t, [[T2.ap, { x: 700, y: 1215, z: 2.0 }], [T2.di + .3, { x: 690, y: 1225, z: 2.25 }, easeOut], [T2.te2 - .08, { x: 700, y: 1220, z: 2.3 }, ease], [T2.te2 + .25, { x: 900, y: 1060, z: 1.9 }, easeInOut], [ls(3), { x: 910, y: 1050, z: 2.0 }, easeIn]], 2);
  const reachK = easeInOut(inv(T2.ap - .1, T2.ap + .3, t)) * (1 - easeInOut(inv(T2.te2 + .05, T2.te2 + .3, t))), turn = inv(T2.di - .05, T2.di + .3, t);
  const fire = lerp(1, .22, turn), hit = inv(T2.te2 + .12, T2.te2 + .3, t);
  dapur(ctx, t, cam, { fire, heat: .9, wokFish: { fry: .4, wet: .55 }, pops: [[T2.te2 - .02, -30, 0, 33, 1.6]], bx: BX2b,
    fB: EM(t, [[T2.ap, 'ngeden', { look: [-.6, .8] }], [T2.di + .3, 'sombong', { look: [-.7, .5] }], [T2.te2 + .12, { eyes: 'flinch', mouth: 'wobble', sweat: 1, browAng: .25 }]], 32),
    bExtra: { splat: 1 + (hit > 0 ? 1 : 0), splatK: hit, headTilt: hit > 0 && hit < 1 ? .1 : 0 },
    armsB: { R: reachK > .01 ? reach(BX2b, BK, S, -1, lerp(880, knob[0] + 10, reachK), lerp(1120, knob[1], reachK), -1) : [.3, -.3], L: [.3, -.3] },
    extra: c => { if (turn > 0 && turn < 1 || (t > T2.di && t < T2.te2)) { c.save(); c.translate(knob[0], knob[1]); c.rotate(-turn * 1.4); line(c, 0, 0, 0, -26, 8, '#fff'); c.restore(); }
      if (t > T2.te2 && hit < 1) { const q = inv(T2.te2, T2.te2 + .14, t), hp = headPos(BX2b, -1); ellipse(c, lerp(WK[0] - 20, hp[0] + 20, q), lerp(WK[1] - 30, hp[1] + 20, q) - Math.sin(q * Math.PI) * 120, 16, 22); fillStroke(c, IKP.oil, 4); } } });
  const kp = toScreen(cam, knob[0], knob[1]); sfxS(ctx, 'KLIK', kp[0] + 40, kp[1] - 110, 70, win(t, T2.di, T2.te2), '#fff', -.1);
  const hp = toScreen(cam, ...headPos(BX2b, -1)); sfxS(ctx, 'TENG!', hp[0] + 150, hp[1] - 170, 96, win(t, T2.te2 + .2, ls(3) + .2), '#fff', .15);
  tagSeq(ctx, t, [['API KECIL', T2.di - .05, T2.te2, '#9fd3ff', 116], ['TETAP MELETUP!', T2.te2 - .05, null, '#ff8a5a', 112]], 290);
});

// ===== 3 Anehnya, Ibu goreng ikan di wajan yang sama, tanpa helm, dan minyaknya anteng =====
const T3 = { an: wt(3, 'anehnya'), ib: wt(3, 'ibu'), go: wt(3, 'goreng'), wa: wt(3, 'wajan'), sa: wt(3, 'sama'), ta: wt(3, 'tanpa'), he: wt(3, 'helm'), mi: wt(3, 'minyaknya'), at: wt(3, 'anteng') };
const BX3 = 110;
function calmScene(ctx, t, cam, o = {}) {   // Ibu menggoreng dengan tenang (dipakai shot 3 dan latar shot 4)
  const bx = WK[0] - 10 + Math.sin(t * 2.2) * 24, hand = [800, 1100];
  dapur(ctx, t, cam, Object.assign({ fire: .7, heat: .3, wokFish: { fry: .55, face: o.fishFace || EXPR.lega }, puddle: .5,
    fI: o.fI || EXPR.lega, armsI: { R: reach(IKL.ibu, BK, S, -1, hand[0], hand[1], -1), L: [.3, -.3] }, sutil: sutilTo(bx, WK[1] - 4, hand[0], hand[1]),
    fB: o.fB || EXPR.kaget, bx: BX3, flipB: 1, bExtra: { splat: 2 } }, o.dap || {}));
}
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 200, y: 1060, z: 1.75 }], [T3.an + .6, { x: 190, y: 1055, z: 1.85 }, easeOut], [T3.ib - .05, { x: 195, y: 1058, z: 1.85 }, ease], [T3.ib + .55, { x: 840, y: 1070, z: 1.5 }, easeInOut],
    [T3.wa - .05, { x: 780, y: 1085, z: 1.5 }, ease], [T3.sa, { x: 640, y: 1110, z: 1.75 }, ease], [T3.ta - .05, { x: 660, y: 1100, z: 1.75 }, ease], [T3.he, { x: 880, y: 1035, z: 2.0 }, easeInOut],
    [T3.mi - .05, { x: 870, y: 1040, z: 2.0 }, ease], [T3.at, { x: 620, y: 1115, z: 2.25 }, easeInOut], [ls(4), { x: 610, y: 1118, z: 2.35 }, ease]], 2);
  calmScene(ctx, t, cam, {
    fI: EM(t, [[ls(3), 'netral', { look: [-.7, .5] }], [T3.he, 'lega', { look: [-.3, .2] }]], 33),
    fB: EM(t, [[ls(3), 'kaget', { look: [.8, .1] }], [T3.at, 'curiga', { look: [.8, .2] }]], 34),
    fishFace: EF(t, [[ls(3), 'lega']], 35) });
  inCam(ctx, cam, c => { if (t < T3.ib + .3) qmark(c, BX3 + 150, HEADY - 170, 110, .15 + Math.sin(t * 6) * .08, inv(T3.an, T3.an + .2, t));
    if (t > T3.wa - .05 && t < T3.ta) glint(c, WK[0] + 160, WK[1] - 50, 70, t, T3.wa); });
  const wp = toScreen(cam, WK[0] + 120, WK[1] - 90); sfxS(ctx, 'sss...', wp[0], wp[1], 58, win(t, T3.mi - .1, ls(4) + .2), '#fff', -.08);
  tagSeq(ctx, t, [['ANEHNYA...', T3.an - .05, T3.ib + .3, '#fff', 110], ['WAJAN YANG SAMA', T3.wa - .05, T3.ta, '#fff', 92], ['TANPA HELM', T3.ta - .05, T3.mi, '#ff9ad0', 112], ['MINYAKNYA ANTENG?!', T3.mi - .05, null, '#9dff7a', 86]], 290);
});

// ===== 4 Budi curiga Ibu punya minyak rahasia =====
const T4 = { bu: wt(4, 'budi'), cu: wt(4, 'curiga'), ib: wt(4, 'ibu'), pu: wt(4, 'punya'), mi: wt(4, 'minyak'), ra: wt(4, 'rahasia') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 760, y: 1080, z: 1.35 }], [ls(5), { x: 720, y: 1080, z: 1.42 }]], 2);
  blurLayer(ctx, c => calmScene(c, t, cam, { dap: { fB: null } }), 7);
  scr(ctx, c => {
    const z = lerp(1.06, 1, easeOut(inv(ls(4), ls(4) + .7, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    // gelembung pikiran
    const bk = backOut(inv(T4.ib - .1, T4.ib + .2, t));
    if (bk > 0) { c.save(); c.translate(290, 600); c.scale(bk, bk); c.translate(-290, -600);
      for (const [x, y, r] of [[500, 900, 22], [455, 830, 34]]) { circle(c, x, y, r); fillStroke(c, '#fff', 6); }
      cloudShape(c, 290, 640, 235, 4); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); cloudShape(c, 290, 640, 235, 4); c.fillStyle = '#fff'; c.fill();
      const bp = backOut(inv(T4.mi - .1, T4.mi + .2, t));
      if (bp > 0) { innerGlow(c, 290, 600, 170 * bp, .55 + .2 * Math.sin(t * 7), t, '190,110,255');
        c.save(); c.translate(290, 760); c.scale(bp, bp); drawBotolGoreng(c, 0, 0, .78, { label: 'RAHASIA', face: EF(t, [[T4.mi, 'licik', { look: [.4, -.2] }]], 36), t }); c.restore();
        for (let i = 0; i < 4; i++) star5(c, 150 + i * 95, 470 + Math.sin(t * 4 + i) * 16 + (i % 2) * 40, 18 * bp, t * 2 + i); }
      c.restore(); }
    const hp = [820, 2250 - .765 * 1800];
    drawStick(c, C(BUDI_H, { x: 820, y: 2250, s: 1800, shadow: false, flip: -1, armLen: 1.3, headTilt: .05,
      arms: { L: [.3, -.2], R: reach(820, 2250, 1800, -1, 700, 1240, -1) },
      face: EC(t, [[ls(4), 'curiga', { look: [-.8, -.2] }], [T4.ra, 'licik', { look: [-.8, -.5] }]], 37) }));
    visorSplat(c, hp[0], hp[1], .19 * 1800, 2);
  });
  tagSeq(ctx, t, [['CURIGA...', T4.cu - .05, T4.mi, '#fff', 116], ['MINYAK RAHASIA?!', T4.mi - .05, null, '#c9a2ff', 104]], 250);
});

// ===== 5 Kucing ngintip ikannya, cicak ngintip nyamuknya, Budi ngintip masih pakai helm =====
const T5 = { ku: wt(5, 'kucing'), ik: wt(5, 'ikannya'), ci: wt(5, 'cicak'), ny: wt(5, 'nyamuknya'), bu: wt(5, 'budi'), ng: wt(5, 'ngintip', 0, 2), ma: wt(5, 'masih'), pa: wt(5, 'pakai'), he: wt(5, 'helm') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 640, y: 1400, z: 1.6 }], [T5.ik, { x: 630, y: 1430, z: 1.72 }, easeOut], [T5.ci - .08, { x: 625, y: 1430, z: 1.72 }, ease], [T5.ci + .35, { x: 610, y: 430, z: 1.6 }, easeInOut],
    [T5.bu - .1, { x: 615, y: 420, z: 1.66 }, ease], [T5.bu + .3, { x: 660, y: 1070, z: 1.5 }, easeInOut], [T5.ma, { x: 650, y: 1065, z: 1.62 }, ease], [T5.he, { x: 690, y: 960, z: 1.0 }, easeInOut], [ls(6), { x: 690, y: 960, z: .97 }, easeIn]], 2);
  pintuIntipBG(ctx, t, cam);
  const ko = easeOut(inv(T5.ku - .12, T5.ku + .3, t)), bo = easeOut(inv(T5.bu - .12, T5.bu + .3, t)), co = easeOut(inv(T5.ci - .3, T5.ci + .15, t));
  const bl = .3 * bo, bxF = 330 + 165 * bo;
  ctx.save(); ctx.beginPath(); ctx.rect(540, -2000, 3000, 5000); ctx.clip();
  drawStick(ctx, C(BUDI_H, { x: bxF, y: 1700, s: 820, flip: 1, lean: bl, armLen: 1.3, legs: standL, arms: { L: [.2, -.2], R: [.2, -.2] }, headTilt: .08,
    face: EM(t, [[ls(5), 'curiga', { look: [.8, .1] }], [T5.ma, 'datar', { look: [0, 0] }]], 39) }));
  drawKucing(ctx, 300 + 160 * ko, 1700, 1.3, { t, flip: -1, crouch: .2, face: EF(t, [[ls(5), 'licik', { look: [.8, .2] }]], 38) });
  ctx.restore();
  pintuIntipFG(ctx);
  const nyx = 760 + Math.sin(t * 2.3) * 60, nyy = 250 + Math.cos(t * 3.1) * 40;
  drawNyamuk(ctx, nyx, nyy, .55, { t, flip: Math.cos(t * 2.3) > 0 ? 1 : -1 });
  drawCicakB(ctx, 495, lerp(60, 330, co), .5, { t, rot: .55, walk: co < 1 ? 1 : 0, face: EF(t, [[ls(5), 'licik', { look: [.7, -.5] }]], 40) });
  const hp = headPos(bxF, 1, bl, 820, 1700);
  if (t > T5.he - .05) glint(ctx, hp[0] + 40, hp[1] - 160, 80, t, T5.he);
  scrTag(ctx, 'MASIH PAKAI HELM!', inv(T5.ma - .05, T5.ma + .1, t), '#ffd23a', 1760, 92);
});

// ===== 6 Ternyata Ibu cuma ngelap ikannya pakai tisu sampai kering =====
const T6 = { te: wt(6, 'ternyata'), ib: wt(6, 'ibu'), cu: wt(6, 'cuma'), ng: wt(6, 'ngelap'), ik: wt(6, 'ikannya'), pa: wt(6, 'pakai'), ti: wt(6, 'tisu'), sa: wt(6, 'sampai'), ke: wt(6, 'kering') };
const IX6 = 360;
SH(ls(6), ls(7), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 290, y: 1090, z: 1.45 }], [T6.ng, { x: 240, y: 1170, z: 1.95 }, easeInOut], [T6.ke, { x: 205, y: 1215, z: 2.35 }, ease], [ls(7), { x: 200, y: 1220, z: 2.45 }, easeIn]], 2);
  const wipe = inv(T6.ng, T6.ke + .05, t), wiping = inv(T6.ng - .15, T6.ng, t) * (1 - inv(T6.ke - .05, T6.ke + .15, t));
  const tx = PL[0] + 10 + Math.sin((t - T6.ng) * 9) * 85 * wiping + (1 - inv(T6.ng - .3, T6.ng, t)) * 160, ty = PL[1] - 72 - (1 - inv(T6.ng - .3, T6.ng, t)) * 120;
  dapur(ctx, t, cam, { fire: 0, heat: .1, plateFish: { wet: 1 - easeInOut(wipe), dryShine: inv(T6.ke - .1, T6.ke + .2, t), face: EF(t, [[ls(6), 'cemas', { look: [.5, -.4] }], [T6.ke, 'lega']], 41) },
    fI: EM(t, [[ls(6), 'netral', { look: [-.6, .7] }], [T6.ke + .1, 'bangga', { look: [-.2, .2] }]], 42), ix: IX6,
    armsI: { R: reach(IX6, BK, S, -1, tx + 40, ty + 10, -1), L: [.3, -.3] },
    extra: c => { drawTisu(c, tx, ty, .55, { rot: Math.sin(t * 3) * .2, wet: wipe }); if (t > T6.ke - .05) glint(c, PL[0] - 40, PL[1] - 110, 60, t, T6.ke); } });
  scr(ctx, c => { const p = toScreen(cam, IKL.tisu[0] + 10, IKL.tisu[1] - 160); if (t > T6.ti - .05 && t < T6.ke) glint(c, p[0], p[1], 60, t, T6.ti);
    const k = backOut(inv(T6.ke, T6.ke + .25, t)); if (k > 0) { const q = toScreen(cam, PL[0] + 150, PL[1] - 150); c.save(); c.translate(q[0], q[1]); c.scale(k, k); drawCheck(c, 0, 0, 62); c.restore(); } });
  tagSeq(ctx, t, [['CUMA DILAP?', T6.cu - .05, T6.ti, '#fff', 104], ['PAKAI TISU', T6.ti - .05, T6.ke, '#ff9ad0', 108], ['SAMPAI KERING!', T6.ke - .05, null, '#9dff7a', 108]], 1620);
});

// ===== 7 Padahal ikan Budi barusan dicuci tiga kali, biar paling bersih =====
const T7 = { pa: wt(7, 'padahal'), ik: wt(7, 'ikan'), bu: wt(7, 'budi'), ba: wt(7, 'barusan'), di: wt(7, 'dicuci'), ti: wt(7, 'tiga'), ka: wt(7, 'kali'), bi: wt(7, 'biar'), pl: wt(7, 'paling'), be: wt(7, 'bersih') };
const BX7 = -380, DUNK = [T7.ba + .05, T7.di + .2, T7.ka];
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: -470, y: 1110, z: 1.4 }], [T7.di, { x: -480, y: 1140, z: 1.6 }, easeOut], [T7.bi, { x: -470, y: 1120, z: 1.62 }, ease], [T7.be + .2, { x: -440, y: 1060, z: 1.85 }, easeInOut], [ls(8), { x: -440, y: 1055, z: 1.9 }, easeIn]], 2);
  let fy = 1090; DUNK.forEach(d => { const q = (t - d) / .4; if (q > 0 && q < 1) fy += Math.sin(q * Math.PI) * 110; });
  const lift = easeOut(inv(T7.bi - .1, T7.bi + .3, t)); fy = lerp(fy, 1010, lift);
  const fx = IKL.basin[0] + 10 - lift * 90, dunkNow = DUNK.some(d => t > d && t < d + .4), n = DUNK.filter(d => t > d + .2).length;
  dapur(ctx, t, cam, { fire: 0, heat: .1, slosh: dunkNow ? 1 : .3, plateFish: null, wokFish: null,
    fB: EM(t, [[ls(7), 'ngeden', { look: [-.6, .6] }], [T7.bi, 'bangga', { look: [-.4, -.3] }]], 43), bx: BX7, bExtra: { headTilt: -.04 },
    armsB: { R: reach(BX7, BK, S, -1, fx + 110, fy + 10, -1), L: reach(BX7, BK, S, -1, fx + 60, fy + 20, -1) },
    extra: c => { c.save(); if (!lift) { c.beginPath(); c.rect(-3000, -3000, 6000, 3000 + IKL.basin[1] - 118); c.clip(); }
      drawIkan(c, fx, fy, .7, { t, wet: 1, drip: lift > .5 ? 1 : .4, rot: -.05 }); c.restore();
      DUNK.forEach(d => { const q = (t - d - .12) / .45; if (q > 0 && q < 1) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .45; ellipse(c, fx + Math.cos(a) * 160 * q, IKL.basin[1] - 130 + Math.sin(a) * 110 * q + 260 * q * q, 9, 12); fillStroke(c, IKP.drop, 3, IKP.dropDk); } });
      if (lift > .5) { for (let i = 0; i < 3; i++) star5(c, fx - 120 + i * 120, fy - 110 - (i % 2) * 40 + Math.sin(t * 5 + i) * 8, 22 * lift, t * 2 + i); } } });
  tagSeq(ctx, t, [['DICUCI ' + Math.max(1, n) + 'x', T7.di - .05, T7.bi, '#9fd3ff', 120], ['PALING BERSIH!', T7.pl - .05, null, '#fff', 116]], 290);
});

// ===== 8 Kata Ibu: "Yang meletup itu bukan minyaknya, tapi airnya." =====
const T8 = { ka: wt(8, 'kata'), ib: wt(8, 'ibu'), ya: wt(8, 'yang'), me: wt(8, 'meletup'), it: wt(8, 'itu'), bu: wt(8, 'bukan'), mi: wt(8, 'minyaknya'), ta: wt(8, 'tapi'), ai: wt(8, 'airnya') };
const DROP8 = [790, 760, 135];
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: DROP8[0], y: DROP8[1], r: DROP8[2] * 1.1 } }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 300, y: 1150, z: 1.4 }], [ls(9), { x: 320, y: 1140, z: 1.48 }]], 2);
  blurLayer(ctx, c => dapur(c, t, cam, { fire: .4, heat: .3, plateFish: { wet: 0 }, puddle: .3 }), 7);
  scr(ctx, c => {
    const z = lerp(1.05, 1, easeOut(inv(ls(8), ls(8) + .6, t))) + .03 * inv(T8.ai, ls(9), t); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const bIn = backOut(inv(T8.ya - .1, T8.ya + .2, t)), bOut = easeIn(inv(T8.ta - .1, T8.ta + .25, t)), dIn = backOut(inv(T8.ai - .12, T8.ai + .15, t));
    const pt = t < T8.ta ? [800, 800] : [DROP8[0] - 60, DROP8[1]];
    drawStick(c, C(IBU, { x: 250, y: 2250, s: 1800, shadow: false, flip: 1, armLen: 1.3, headTilt: -.04,
      arms: { L: [.3, -.2], R: inv(T8.ya - .2, T8.ya, t) > 0 ? reach(250, 2250, 1800, 1, pt[0] - 120, pt[1] + 160, 1) : [.3, -.2] },
      face: EC(t, [[ls(8), 'netral', { look: [.6, -.2] }], [T8.ai, 'licik', { look: [.8, -.2] }]], 44) }));
    if (bIn > 0 && bOut < 1) { c.save(); c.translate(800 + 500 * bOut, 840); c.scale(bIn, bIn); c.translate(-800, -840);
      drawBotolGoreng(c, 800, 1000, .95, { face: EF(t, [[T8.ya, 'cemas', { look: [-.6, 0] }], [T8.bu + .1, 'lega', {}]], 45), t });
      const ck = backOut(inv(T8.bu, T8.bu + .25, t)); if (ck > 0) { c.save(); c.translate(930, 640); c.scale(ck, ck); drawCheck(c, 0, 0, 64); c.restore(); }
      c.restore(); }
    if (dIn > 0) { glowRing(c, DROP8[0], DROP8[1] - 40, DROP8[2] * 1.9 * dIn, .6 + .2 * Math.sin(t * 9), '255,80,60');
      drawDrop(c, DROP8[0], DROP8[1], DROP8[2] * dIn, { t, face: EF(t, [[T8.ai, 'licik', { look: [-.6, .1] }]], 46) });
      const sk = backOut(inv(T8.ai + .15, T8.ai + .4, t)); if (sk > 0) { c.save(); c.translate(DROP8[0], DROP8[1] + 230); c.rotate(-.12); c.scale(sk, sk); rrect(c, -170, -42, 340, 84, 14); fillStroke(c, '#e5262a', 8); text(c, 'TERSANGKA', 0, 2, 50, '#fff', INK, 0); c.restore(); } }
  });
  tagSeq(ctx, t, [['BUKAN MINYAKNYA', T8.bu - .05, T8.ta, '#ffd23a', 104], ['TAPI AIRNYA!', T8.ta - .05, null, '#8fd3ff', 120]], 250);
});

// ===== 9 Minyaknya jauh lebih panas dari air mendidih, jadi airnya langsung jadi uap (dunia mikro) =====
const T9 = { mi: wt(9, 'minyaknya'), ja: wt(9, 'jauh'), le: wt(9, 'lebih'), pa: wt(9, 'panas'), da: wt(9, 'dari'), ai: wt(9, 'air'), me: wt(9, 'mendidih'), jd: wt(9, 'jadi'), ai2: wt(9, 'airnya'), la: wt(9, 'langsung'), jd2: wt(9, 'jadi', 0, 1), ua: wt(9, 'uap') };
const DROP9 = [790, 400], STEAM = [790, 1010];
SH(ls(9), ls(10), { tr: 'whip', zoomIn: { x: DROP9[0], y: DROP9[1], r: 120 } }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = lerp(1.1, 1, easeOut(inv(ls(9), ls(9) + .8, t))) + .05 * inv(T9.ua, ls(10), t); c.translate(540, 900); c.scale(z, z); c.translate(-540, -900);
    if (t > T9.ua) { const sh = shake(t, 14 * (1 - inv(T9.ua, T9.ua + .5, t)), 2, 1); c.translate(sh[0], sh[1]); }
    mikroMinyakBG(c, t, { heat: 1, surf: 520 });
    drawTermoMinyak(c, 150, 1150, .95, { level: lerp(.25, .9, easeOut(inv(T9.mi, T9.pa + .3, t))), markOil: inv(T9.pa - .1, T9.pa + .2, t), mark100: inv(T9.ai - .1, T9.ai + .2, t) });
    const fall = easeIn(inv(T9.jd - .05, T9.ai2 + .25, t)), dy = lerp(DROP9[1], 1060, fall) + (fall < .01 ? Math.sin(t * 3) * 10 : 0), poof = inv(T9.ua - .08, T9.ua + .35, t), hot = inv(T9.ai2, T9.la + .3, t);
    if (poof < .35) drawDrop(c, DROP9[0], dy, 120 * (1 - poof * 1.5), { t, hot, wob: hot, face: EF(t, [[ls(9), 'cemas', { look: [0, .8] }], [T9.ai2, { eyes: 'squint', mouth: 'teeth', sweat: 1, browAng: .3 }], [T9.la + .1, 'meringis']], 47) });
    if (fall > 0 && fall < 1 && t < T9.ai2 + .3) for (let i = 0; i < 4; i++) { const q = (t * 3 + i / 4) % 1; circle(c, DROP9[0] - 60 + i * 40, dy - 120 - q * 160, 7 + i * 2); c.lineWidth = 3; c.strokeStyle = `rgba(255,255,255,${.8 * (1 - q)})`; c.stroke(); }
    if (poof > 0) { const r = lerp(60, 330, easeOut(poof));
      if (poof < .6) puff(c, STEAM[0], STEAM[1], Math.max(1, 200 * poof + 40), t, '#ffffff', 7, 1 - poof / .6);
      drawSteamBall(c, STEAM[0], lerp(dy, STEAM[1], easeOut(poof)), r, { t, seed: 3, face: EF(t, [[T9.ua, 'kaget', { look: [0, -.5] }]], 48) });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; pushArrow(c, STEAM[0] + Math.cos(a) * (r + 30), STEAM[1] + Math.sin(a) * (r + 30), a, 90, inv(T9.ua + .1, T9.ua + .3, t)); } }
  });
  tagSeq(ctx, t, [['JAUH LEBIH PANAS', T9.ja - .05, T9.jd, '#ff9f5a', 100], ['LANGSUNG JADI UAP!', T9.la - .05, null, '#fff', 100]], 250);
});

// ===== 10a Satu sendok air bisa jadi uap segede galon =====
const T10 = { sa: wt(10, 'satu'), se: wt(10, 'sendok'), ai: wt(10, 'air'), bi: wt(10, 'bisa'), ja: wt(10, 'jadi'), ua: wt(10, 'uap'), sg: wt(10, 'segede'), ga: wt(10, 'galon'), da: wt(10, 'dan'), un: wt(10, 'uapnya'), me: wt(10, 'melempar'), mi: wt(10, 'minyak'), ke: wt(10, 'ke'), mm: wt(10, 'manamana') };
const SPOON = [300, 1000], GAL = [760, 1210, 1.9];
const STB = (() => { const r = rng(9), o = []; for (let i = 0; i < 9; i++) o.push({ x: GAL[0] + ((i % 3) - 1) * 82 + (r() - .5) * 14, y: GAL[1] - 140 - Math.floor(i / 3) * 150 - r() * 12, r: 78 + r() * 10, d: r() * .25 }); return o; })();
SH(ls(10), T10.da, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 520, y: 980, z: 1.15 }], [T10.da, { x: 540, y: 960, z: 1.22 }]], 1);
  blurLayer(ctx, c => dapur(c, t, cam, { fire: 0, heat: .1, bottle: false }), 9);
  scr(ctx, c => {
    const z = lerp(1.08, 1, easeOut(inv(ls(10), ls(10) + .7, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    c.fillStyle = 'rgba(255,248,230,.35)'; c.fillRect(0, 0, W, H);
    const em = inv(T10.ua - .1, T10.ua + .25, t), sp = backOut(inv(ls(10) - .05, T10.se + .1, t));
    if (sp > 0) { c.save(); c.translate(SPOON[0], SPOON[1]); c.scale(sp, sp); drawSendokAir(c, 0, 0, 1.45, 2.55, { water: 1 - em }); c.restore(); }
    if (t > T10.se - .05 && t < T10.ua) glint(c, SPOON[0] - 20, SPOON[1] - 70, 60, t, T10.se);
    const gk = backOut(inv(T10.ga - .1, T10.ga + .2, t));
    if (gk > 0) { c.save(); c.translate(GAL[0], GAL[1]); c.scale(gk, gk); drawGalon(c, 0, 0, GAL[2], { fill: 0 }); c.restore(); }
    STB.forEach((b, i) => { const q = easeInOut(clamp((t - T10.ua + .05 - b.d) / (T10.ga - T10.ua + .1))); if (q <= 0) return;
      const x = lerp(SPOON[0], b.x, q), y = lerp(SPOON[1] - 30, b.y, q) - Math.sin(q * Math.PI) * 120, r = lerp(14, b.r, q);
      drawSteamBall(c, x, y, r, { t, seed: i + 2, alpha: .93, face: i === 4 && q > .9 ? EF(t, [[T10.sg, 'bangga', { look: [-.4, -.2] }]], 49) : null }); });
    const ak = inv(T10.ua, T10.ua + .3, t); if (ak > 0 && ak < 1.01) { c.save(); c.globalAlpha = ak; c.setLineDash([20, 16]); c.lineWidth = 10; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(SPOON[0] + 60, SPOON[1] - 120); c.quadraticCurveTo(520, 560, GAL[0] - 230, GAL[1] - 420); c.stroke(); c.restore(); }
  });
  tagSeq(ctx, t, [['1 SENDOK AIR', T10.sa - .05, T10.ua, '#8fd3ff', 112], ['= SEGALON UAP!', T10.ga - .05, null, '#fff', 116]], 250);
});

// ===== 10b dan uapnya melempar minyak ke mana-mana (dunia mikro) =====
function tetesMinyakF(c, x, y, r, face, t, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(0, -r * 1.5); c.quadraticCurveTo(r, -r * .3, r, r * .1); c.arc(0, 0, r, 0, Math.PI); c.quadraticCurveTo(-r, -r * .3, 0, -r * 1.5); c.closePath();
  fillStroke(c, IKP.oil, Math.max(3, r * .09)); ellipse(c, -r * .4, -r * .3, r * .15, r * .26, .4); c.fillStyle = 'rgba(255,255,255,.8)'; c.fill(); c.restore();
  if (face) propFace(c, x, y + r * .1, r * 1.2, face, { t });
}
const FLY = (() => { const r = rng(17), o = []; for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i / 13 - .5) * 2.6 + (r() - .5) * .2; o.push({ a, v: 900 + r() * 700, r: 26 + r() * 22, face: i === 3 || i === 7 || i === 10 }); } return o; })();
SH(T10.da, ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = 1 + .06 * inv(T10.da, ls(11), t); c.translate(540, 900); c.scale(z, z); c.translate(-540, -900);
    const brk = inv(T10.me - .1, T10.me + .05, t);
    if (brk > 0) { const sh = shake(t, 18 * (1 - inv(T10.me, T10.me + .7, t)), 2, 4); c.translate(sh[0], sh[1]); }
    mikroMinyakBG(c, t, { heat: 1, surf: 520 });
    const rise = easeIn(inv(T10.da, T10.me, t)), sx = lerp(STEAM[0], 560, rise), sy = lerp(STEAM[1], 520, rise), sr = lerp(300, 250, rise);
    if (brk < 1) drawSteamBall(c, sx, sy, sr * (1 + brk * .3), { t, seed: 3, alpha: 1 - brk, face: EF(t, [[T10.da, 'ngeden', { look: [0, -.8] }]], 50) });
    if (brk > 0) { const k = inv(T10.me - .05, T10.me + .6, t); if (k < 1) puff(c, 560, 500, Math.max(1, 120 + 200 * k), t, '#ffffff', 5, 1 - k);
      const ft = Math.max(0, t - T10.me + .05);
      FLY.forEach((d, i) => { const px = 560 + Math.cos(d.a) * d.v * ft, py = 500 + Math.sin(d.a) * d.v * ft + 700 * ft * ft; if (py > 2100 || px < -200 || px > 1300) return;
        tetesMinyakF(c, px, py, d.r * (d.face ? 1.7 : 1), d.face ? EF(t, [[T10.me, 'kaget', { look: [Math.cos(d.a), Math.sin(d.a)] }]], 51 + i) : null, t, d.a + Math.PI / 2 - .2); });
      for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i / 7 - .5) * 2.4; pushArrow(c, 560 + Math.cos(a) * 140, 500 + Math.sin(a) * 140, a, 110, inv(T10.me, T10.me + .15, t) * (1 - inv(T10.mi + .2, T10.ke, t))); } }
    sfxText(c, 'DUARR!', 560, 330, 120, inv(T10.me, T10.me + .15, t) * (1 - inv(T10.ke, T10.mm, t)), '#ffd23a', -.1);
  });
  // ke mana-mana: satu tetes terbang ke kamera, menempel di layar
  const sp = inv(T10.ke - .1, T10.mm + .25, t);
  if (sp > 0) scr(ctx, c => { const k = easeIn(sp), r = lerp(30, 230, k);
    if (sp < 1) tetesMinyakF(c, lerp(700, 560, k), lerp(450, 820, k), r, null, t, .3 * (1 - k));
    else { const R = rng(8); c.save(); c.beginPath(); for (let j = 0; j <= 18; j++) { const a = j / 18 * TAU, w = 1 + .16 * Math.sin(j * 2.7 + 1) + .1 * (R() - .5); const px = 560 + Math.cos(a) * 250 * w, py = 820 + Math.sin(a) * 210 * w; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath();
      c.fillStyle = 'rgba(244,184,60,.85)'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); ellipse(c, 470, 740, 50, 26, -.4); c.fillStyle = 'rgba(255,255,255,.8)'; c.fill(); c.restore();
      sfxText(c, 'PLOK!', 560, 820, 110, inv(T10.mm + .25, T10.mm + .4, t), '#fff', -.1); } });
  tagSeq(ctx, t, [['KE MANA-MANA!', T10.ke - .05, null, '#ffd23a', 112]], 250);
});

// ===== 11a Besoknya ikan Budi udah kering =====
const T11 = { be: wt(11, 'besoknya'), ik: wt(11, 'ikan'), bu: wt(11, 'budi'), ud: wt(11, 'udah'), ke: wt(11, 'kering'), ta: wt(11, 'tapi'), bt: wt(11, 'buat'), jj: wt(11, 'jagajaga') };
const BX11 = 120, HELMR = [-50, IKL.top - HR * 1.17 + 6];
SH(ls(11), T11.ta, {}, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 210, y: 1130, z: 1.55 }], [T11.ke, { x: 170, y: 1150, z: 1.75 }, easeOut], [T11.ta, { x: 150, y: 1140, z: 1.8 }, ease]], 2);
  const wiping = 1 - inv(T11.ke - .1, T11.ke + .1, t), tx = PL[0] + 10 + Math.sin(t * 9) * 80 * wiping, ty = PL[1] - 72 - (1 - wiping) * 40;
  dapur(ctx, t, cam, { fire: .6, heat: .3, jam: 8, bottle: false, plateFish: { wet: 0, dryShine: 1, face: EF(t, [[ls(11), 'netral', { look: [.4, -.4] }], [T11.ke, 'lega']], 52) }, helmProp: [HELMR[0], HELMR[1], 1],
    fB: EM(t, [[ls(11), 'ngeden', { look: [.6, .7] }], [T11.ke + .05, 'bangga', { look: [.3, .1] }]], 53), bx: BX11, flipB: 1, helm: false,
    armsB: { R: reach(BX11, BK, S, 1, tx - 30, ty + 10, 1), L: [.3, -.3] },
    extra: c => drawTisu(c, tx, ty, .55, { rot: Math.sin(t * 3) * .2, wet: .3 }) });
  scr(ctx, c => { const k = backOut(inv(T11.ke, T11.ke + .25, t)); if (k > 0) { const q = toScreen(cam, PL[0] + 160, PL[1] - 150); c.save(); c.translate(q[0], q[1]); c.scale(k, k); drawCheck(c, 0, 0, 58); c.restore(); } });
  tagSeq(ctx, t, [['BESOKNYA...', T11.be - .05, T11.ud, '#fff', 116], ['UDAH KERING', T11.ud - .05, null, '#9dff7a', 112]], 290);
});
// ===== 11b tapi buat jaga-jaga, (helm dipakai lagi) =====
const T11E = T11.jj + .5;
SH(T11.ta, T11E, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T11.ta, { x: 150, y: 1140, z: 1.8 }], [T11.bt, { x: 115, y: 1100, z: 1.88 }, ease], [T11.jj + .2, { x: 125, y: 1060, z: 2.15 }, easeInOut], [T11E, { x: 130, y: 1055, z: 2.25 }, easeIn]], 2);
  const grab = easeInOut(inv(T11.ta, T11.bt, t)), lift = easeInOut(inv(T11.bt, T11.jj + .15, t)), on = lift >= 1, hp = headPos(BX11, 1);
  const hx = (1 - lift) * (1 - lift) * HELMR[0] + 2 * (1 - lift) * lift * (-80) + lift * lift * hp[0], hy = (1 - lift) * (1 - lift) * HELMR[1] + 2 * (1 - lift) * lift * 760 + lift * lift * (hp[1] - 4);
  const vz = on ? inv(T11.jj + .25, T11.jj + .35, t) : 0;
  dapur(ctx, t, cam, { fire: .6, heat: .3, jam: 8, bottle: false, plateFish: { wet: 0, dryShine: 1 }, helmProp: on ? null : [hx, hy, 0, -lift * .3],
    fB: EM(t, [[T11.ta, 'curiga', { look: [-.8, .4] }], [T11.jj + .2, 'sombong', { look: [.3, 0] }]], 54), bx: BX11, flipB: 1, helm: !on ? false : true,
    bExtra: { visor: vz }, armsB: { R: !on ? reach(BX11, BK, S, 1, lerp(80, hx + 60, grab), lerp(1150, hy + 40, grab), 1) : [.3, -.3], L: [.3, -.3] } });
  const p = toScreen(cam, hp[0] + 120, hp[1] - 150); sfxS(ctx, 'KLAK!', p[0], p[1], 84, win(t, T11.jj + .25, T11E + .2), '#fff', .12);
  tagSeq(ctx, t, [['TAPI BUAT JAGA-JAGA...', T11.ta - .05, null, '#fff', 76]], 290);
});
// ===== 12 loop: komposisi frame 0 (Budi pakai helm, minyak meletup) =====
SH(T11E, ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  const tl = t - ENDT + 1 / 30;
  hookScene(ctx, t, cam0(tl), tl);
});
