// ---------- Fakta Unik: "Roti tawar di kulkas malah cepat keras" (~63 dtk, tanpa CTA) ----------
// Bentuk cerita kedelapan belas: "tenggat + sumber daya menipis" (lima teman datang setengah jam lagi menagih roti isi, warung belum buka,
// roti tinggal sebungkus dan keras). Dua perbaikan populer gagal (semprot air, lap basah), Ibu memanaskan di teflon tanpa air, roti empuk lagi.
// Tanpa taruhan, tanpa lelucon sisipan. Sisipan close-up tangan (luar lembek / dalam keras) dipakai tiga kali: dua gagal, yang ketiga berhasil.
// Dapur = dapurBack/dapurMeja (set Listrik/Ikan) + kulkas (env_home) + kompor (env_kerupuk) + aset baru env_roti.js. Loop: shot terakhir = hook dengan waktu negatif.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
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
// guncang kamera sesaat setelah benturan
const hitShake = (t, hits, amp = 14) => { let a = 0; hits.forEach(h => { const d = t - h; if (d > 0 && d < .25) a = Math.max(a, amp * (1 - d / .25)); }); return a ? shake(t, a, 3, 1) : [0, 0]; };
const shCam = (cam, sh) => Object.assign({}, cam, { x: cam.x + sh[0] / cam.z, y: cam.y + sh[1] / cam.z });

const BK = RTL.back, S = 600, HEADY = BK - .765 * S, HR = .19 * S, PL = RTL.plate, PLS = RTL.plateS, PAN = RTL.pan, PS = RTL.panS;
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.3, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// irisan roti di tangan: (hx,hy) = tangan (memegang bagian bawah irisan), rot = miring
const rotiDi = (ctx, hx, hy, s, rot, o = {}) => drawRoti(ctx, hx + Math.sin(rot) * 100 * s, hy - Math.cos(rot) * 100 * s, s, Object.assign({ rot }, o));
// lengan besar untuk shot sisipan close-up (koordinat layar)
function lengan(ctx, x0, y0, x1, y1, w = 46) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, x1, y1, w * .62); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }

// ===== adegan dapur bersama =====
// o: { fB, armsB, bx, flipB, bExtra, fR, armsR, rx, rExtra, fI, armsI, ix, flipI, iExtra, door, freezer, freezerIn, fMood, fLook, back(ctx),
//      plate(false), plateN, crumbs, bag(false), bagN, bagFace, spray(false), fire, heat, panIn(ctx), extra(ctx), jam }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: o.jam == null ? 6 : o.jam });
  drawFridge(ctx, RTL.fridge, RTL.fridgeY, 1, { t, mood: o.fMood || 'happy', look: o.fLook == null ? .4 : o.fLook, door: o.door || 0, cold: o.door ? 1 : 0,
    items: [[0, 30, 44, 66, '#ff8a5b'], [0, 150, 52, 40, '#ffd34e'], [1, 24, 56, 54, '#6aa8f0'], [1, 100, 40, 70, '#f06a8a'], [2, 30, 60, 46, '#8bd1c4']] });
  if (o.freezer) drawFreezerBuka(ctx, RTL.fridge, RTL.fridgeY, 1, o.freezer, o.freezerIn, t);
  if (o.back) o.back(ctx);
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RTL.rani : o.rx, o.fR, o.armsR, o.flipR || 1, o.rExtra || {});
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? RTL.ibu : o.ix, o.fI, o.armsI, o.flipI || -1, o.iExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? RTL.budi : o.bx, o.fB, o.armsB, o.flipB || 1, o.bExtra || {});
  dapurMeja(ctx);
  if (o.plate !== false) drawPiringRoti(ctx, PL[0], PL[1], PLS, { n: o.plateN == null ? 3 : o.plateN, hard: 1, crumbs: o.crumbs || 0 });
  if (o.bag !== false) drawBungkusRoti(ctx, RTL.bag[0], RTL.bag[1], .5, { n: o.bagN == null ? 6 : o.bagN, face: o.bagFace, t });
  if (o.spray !== false) drawBotolSemprot(ctx, RTL.spray[0], RTL.spray[1], .5, {});
  drawStove(ctx, RTL.stove[0], RTL.stove[1], .9, { fire: o.fire || 0, t });
  if (o.pan !== false) drawTeflon(ctx, PAN[0], PAN[1], PS, { t, heat: o.heat || 0, dir: -1 }, o.panIn);
  if (o.extra) o.extra(ctx);
}
// irisan rebah di teflon (koordinat teflon). o: { lift, flip 0..1 (sedang dibalik), toast, steam, t }
function rotiTeflon(c, o = {}) { const u = clamp(o.flip || 0); drawRoti(c, 0, -14 - (o.lift || 0) - Math.sin(u * Math.PI) * 90, .78, { sy: .42 * Math.cos(u * Math.PI), toast: o.toast || 0, hard: o.hard || 0, t: o.t || 0, steam: o.steam || 0 }); }

// ===== 0 HOOK: Budi membenturkan roti ke meja: TOK! "Roti tawar ini baru dua hari di kulkas, udah keras kayak papan." =====
// Waktu negatif (dipakai shot loop terakhir): Budi mengambil roti dari kulkas, lalu mengangkatnya. Frame 0 = roti sedang diayun ke meja.
const H0 = { ro: wt(0, 'roti'), ba: wt(0, 'baru'), du: wt(0, 'dua'), ku: wt(0, 'kulkas'), ud: wt(0, 'udah'), ke: wt(0, 'keras'), ka: wt(0, 'kayak'), pa: wt(0, 'papan') };
const HIT0 = [.08, H0.ke + .05, H0.ka + .05, H0.pa + .08];
const P_IN = [385, 1275, -.06], P_OUT = [420, 1080, .18], P_REST = [560, 1120, .12], P_UP = [548, 1030, .25], P_HIT = [505, 1318, 0], P_MID = [530, 1210, .1];
const HAND0 = mono([[-9, P_IN], [-2.0, P_IN], [-1.45, P_OUT, easeInOut], [-1.0, P_REST, easeOut], [-.6, P_REST], [-.3, P_UP, easeInOut], [HIT0[0], P_HIT, easeIn], [.4, P_REST, easeOut],
  [H0.ke - .6, P_REST], [H0.ke - .28, P_UP, easeInOut], [HIT0[1], P_HIT, easeIn], [HIT0[2] - .13, P_MID, easeOut], [HIT0[2], P_HIT, easeIn], [HIT0[3] - .12, P_MID, easeOut], [HIT0[3], P_HIT, easeIn], [HIT0[3] + .4, P_REST, easeOut]]);
const cam0 = tl => CKS(tl, [[-3, { x: 230, y: 1080, z: 1.45 }], [-1.6, { x: 240, y: 1085, z: 1.45 }], [-.9, { x: 340, y: 1130, z: 1.55 }, easeInOut], [0, { x: 385, y: 1160, z: 1.6 }, ease],
  [.6, { x: 400, y: 1160, z: 1.66 }, ease], [H0.ku - .2, { x: 405, y: 1160, z: 1.68 }, ease], [H0.ku + .25, { x: 280, y: 1100, z: 1.48 }, easeInOut], [H0.ud, { x: 285, y: 1102, z: 1.5 }, ease],
  [H0.ke - .15, { x: 420, y: 1175, z: 1.85 }, easeInOut], [ls(1), { x: 425, y: 1178, z: 1.95 }, ease]], 2);
function hookScene(ctx, tl) {
  const sh = hitShake(tl, HIT0, 16), cam = shCam(cam0(tl), sh), te = tl + 100;
  const bx = kf(tl, [[-9, 210], [-1.55, 210], [-.95, RTL.budi, easeInOut]]), wk = bx < RTL.budi - .5 && bx > 210.5 ? walkCycle(bx - 210, S, 1) : null;
  const hd = kf(tl, HAND0), door = tl < -1.3 ? 1 : 1 - easeInOut(inv(-1.3, -.85, tl));
  const point = win(tl, H0.ku - .25, H0.ud + .15, .2);
  const armL = point > 0 ? reach(bx, BK, S, 1, lerp(bx - 60, 235, easeOut(point)), lerp(1250, 1050, easeOut(point)), -1) : idleArms(te, 2).L;
  const fB = EM(tl, [[-9, 'curiga', { look: [-.8, .2] }], [-1.15, 'datar', { look: [.8, .1] }], [HIT0[0], 'meringis'], [.75, 'datar', { look: [.2, .1] }], [H0.ku - .1, 'curiga', { look: [-.85, -.1] }],
    [H0.ke - .25, 'ngeden', { look: [.7, .4] }], [HIT0[3] + .3, { eyes: 'half', mouth: 'frown', browAng: -.3, look: [0, .1] }]], 1);
  dapur(ctx, te, cam, { door, plateN: 3, fB, bx, armsB: { R: reach(bx, BK, S, 1, hd[0], hd[1], 1), L: armL }, bExtra: wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {},
    extra: c => rotiDi(c, hd[0], hd[1], .8, hd[2], { hard: 1, t: te, face: EF(tl, [[-9, 'datar', { look: [0, 0] }], [HIT0[0], 'meringis'], [.72, 'datar', { look: [-.5, 0] }], [HIT0[1], 'meringis'], [HIT0[3] + .6, 'datar']], 2) }) });
  if (tl > H0.ku - .1 && tl < H0.ud) inCam(ctx, cam, c => glint(c, RTL.fridge + 110, RTL.fridgeY - 650, 80, tl, H0.ku));
  HIT0.forEach((h, i) => { const p = toScreen(cam, P_HIT[0] + (i % 2 ? 90 : -90), P_HIT[1] - 120); sfxS(ctx, 'TOK!', p[0], p[1], i ? 84 : 100, win(tl, h, h + .32, .08), '#fff', i % 2 ? .14 : -.14); });
  tagSeq(ctx, tl, [['BARU 2 HARI', H0.ba - .05, H0.ku], ['DI KULKAS', H0.ku - .05, H0.ud, '#9fd3ff'], ['KERAS KAYAK PAPAN!', H0.ke - .05, null, '#ffd23a', 96]], 290);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 Rani ngakak: "Kulkas nyedot airnya, Bud. Kering itu." (teori salah di awan pikiran) =====
const T1 = { ra: ls(1), ng: wt(1, 'ngakak'), ku: wt(1, 'kulkas'), ny: wt(1, 'nyedot'), ai: wt(1, 'airnya'), bd: wt(1, 'bud'), ke: wt(1, 'kering'), it: wt(1, 'itu') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: -190, y: 1080, z: 1.32 }], [T1.ku, { x: -200, y: 1085, z: 1.36 }, ease], [ls(2), { x: -205, y: 1090, z: 1.4 }, ease]], 2);
  const laugh = win(t, T1.ng - .05, T1.ku + .1, .1), pt = win(t, T1.ku - .1, T1.bd + .1, .2);
  dapur(ctx, t, cam, { plateN: 3,
    fR: EM(t, [[ls(1) - .1, 'licik', { look: [.7, 0] }], [T1.ng, { eyes: 'happy', mouth: 'teeth', browUp: .35 }], [T1.ny, 'sombong', { look: [.7, -.2] }], [T1.ke, 'licik', { look: [.9, .1] }]], 3),
    rExtra: { bob: laugh * Math.abs(Math.sin(t * 16)) * .02, headTilt: laugh * Math.sin(t * 13) * .07 },
    armsR: { L: laugh > 0 ? reach(RTL.rani, BK, S, 1, RTL.rani - 40, 1290, -1) : idleArms(t, 1).L, R: pt > 0 ? reach(RTL.rani, BK, S, 1, lerp(RTL.rani + 80, RTL.rani + 230, easeOut(pt)), lerp(1250, 1040, easeOut(pt)), 1) : idleArms(t, 1).R } });
  const hk = inv(T1.ku - .1, T1.ku + .25, t), hp = toScreen(cam, RTL.rani + 70, HEADY - 120);
  scr(ctx, c => drawAwanPikir(c, 680, 640, 640, 450, hk, hp, cc => {
    cc.fillStyle = '#e9f6ff'; cc.fillRect(-400, -300, 800, 600);
    const fl = win(t, T1.ny, T1.bd + .3, .15), hard = easeInOut(inv(T1.ny, T1.ke + .2, t));
    drawFridge(cc, -150, 175, .42, { t, mood: fl > .1 ? 'joy' : 'happy', look: .6 });
    drawSedotan(cc, [[140, 30], [70, -70], [-40, -92], [-138, -66]], t, fl);
    drawRoti(cc, 150, 40, .72, { hard, t, face: EF(t, [[ls(1), 'netral'], [T1.ny + .1, 'kaget'], [T1.ke, 'meringis']], 4) });
  }, t));
  tagSeq(ctx, t, [['KULKAS NYEDOT AIR?', T1.ny - .05, T1.ke, '#9fd3ff', 96], ['KERING!', T1.ke - .05, null, '#ffd23a', 116]], 300);
});

// ===== 2 Setengah jam lagi, lima temannya datang nagih roti isi yang Budi janjiin (grup HP) =====
const T2 = { se: ls(2), ja: wt(2, 'jam'), li: wt(2, 'lima'), te: wt(2, 'temannya'), da: wt(2, 'datang'), na: wt(2, 'nagih'), ro: wt(2, 'roti'), bu: wt(2, 'budi'), jj: wt(2, 'janjiin') };
const CHAT2 = [['Dika', 'otw ya, 30 menit', 0], ['Sinta', 'berlima, laper!', 0], ['Bayu', 'roti isinya jadi kan?', 0], ['Budi', 'AMAN!', 1]];
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 380, y: 1080, z: 1.35 }], [ls(3), { x: 400, y: 1075, z: 1.42 }]], 1);
  blurLayer(ctx, c => dapur(c, t, cam, { plateN: 3, fB: EXPR.cemas, armsB: { R: reach(RTL.budi, BK, S, 1, P_REST[0], P_REST[1], 1), L: idleArms(t).L } }), 9);
  scr(ctx, c => {
    c.fillStyle = 'rgba(255,248,230,.25)'; c.fillRect(0, 0, W, H);
    const k = inv(T2.li - .1, T2.li + .2, t) + inv(T2.da - .1, T2.da + .2, t) + inv(T2.na - .1, T2.na + .2, t) + inv(T2.jj - .05, T2.jj + .2, t);
    const ph = [700, 810], rot = .06 + Math.sin(t * 2) * .012, typing = inv(T2.bu - .2, T2.jj, t) * (1 - inv(T2.jj + .2, T2.jj + .3, t));
    drawStick(c, C(BUDI, { x: 200, y: 2250, s: 1600, shadow: false, armLen: 1.3, headTilt: -.04,
      arms: { L: [.3, -.2], R: reach(200, 2250, 1600, 1, ph[0] - 150 + Math.sin(t * 30) * 6 * typing, ph[1] + 330, 1) },
      face: EC(t, [[ls(2), 'cemas', { look: [.85, -.35] }], [T2.na, 'sadar', { look: [.8, -.4] }], [T2.jj + .1, { eyes: 'normal', mouth: 'wobble', sweat: 1, browAng: .3, look: [.1, .1] }]], 5) }));
    drawHPKelompok(c, ph[0], ph[1], 1.02, { chats: CHAT2, k, members: inv(T2.li - .1, T2.li + .2, t), rot });
  });
  tagSeq(ctx, t, [['30 MENIT LAGI!', T2.se - .05, T2.li, '#ffd23a', 104], ['5 TEMAN DATANG', T2.li - .05, T2.na, '#fff', 100], ['NAGIH ROTI ISI', T2.na - .05, null, '#ff9ad0', 104]], 270);
});

// ===== 3a Warung belum buka =====
const T3 = { wa: ls(3), be: wt(3, 'belum'), bk: wt(3, 'buka'), ro: wt(3, 'rotinya'), ti: wt(3, 'tinggal'), se: wt(3, 'sebungkus'), in: wt(3, 'ini') };
SH(ls(3), T3.ro, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 500, y: 1080, z: 1.08 }], [T3.ro, { x: 520, y: 1090, z: 1.16 }]], 2);
  warungTutupBG(ctx, t, cam);
  drawPapanTutup(ctx, 540, 1180, 1, inv(T3.be - .15, T3.be + .3, t), t);
  const bx = kf(t, [[ls(3) - .1, -260], [T3.be + .05, 220, easeOut]]), run = bx < 219, wk = walkCycle(bx + 260, 600, 1, { amp: .5 });
  const up = easeOut(inv(T3.be, T3.be + .25, t)), face = EM(t, [[ls(3) - .2, 'cemas', { look: [.8, -.1] }], [T3.be + .1, 'kaget', { look: [.5, .1] }]], 6);
  drawStick(ctx, C(BUDI, run ? { x: bx, y: 1580, s: 600, armLen: 1.3, face, legs: wk.legs, arms: wk.arms, bob: wk.bob, footDir: wk.footDir, lean: .1 }
    : { x: bx, y: 1580, s: 600, armLen: 1.3, face, legs: standL, arms: { L: reach(bx, 1580, 600, 1, bx - 70 - 70 * up, lerp(1380, 1160, up), -1), R: reach(bx, 1580, 600, 1, bx + 70 + 70 * up, lerp(1380, 1160, up), 1) } }));
  tagSeq(ctx, t, [['BELUM BUKA', T3.be - .05, null, '#ff8a6a', 112]], 290);
});
// ===== 3b Rotinya tinggal sebungkus ini =====
SH(T3.ro, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T3.ro, { x: 430, y: 1085, z: 1.62 }], [T3.se, { x: 450, y: 1070, z: 1.76 }, easeOut], [ls(4), { x: 455, y: 1068, z: 1.82 }, ease]], 2);
  const lift = easeOut(inv(T3.ro - .1, T3.ro + .3, t)), wob = win(t, T3.in - .05, ls(4), .1) * Math.sin(t * 22) * .05;
  const hand = [555, lerp(1200, 1075, lift)];
  dapur(ctx, t, cam, { bag: false, plateN: 3,
    fB: EM(t, [[T3.ro - .2, 'cemas', { look: [.8, -.1] }], [T3.se, 'sadar', { look: [.75, -.15] }]], 7),
    armsB: { R: reach(RTL.budi, BK, S, 1, hand[0], hand[1], 1), L: idleArms(t).L },
    extra: c => drawBungkusRoti(c, hand[0] + 40, hand[1] + 10, .62, { n: 6, rot: wob, t, face: EF(t, [[T3.ro, 'datar', { look: [-.5, 0] }], [T3.se, 'cemas']], 8) }) });
  tagSeq(ctx, t, [['TINGGAL SEBUNGKUS', T3.ti - .05, null, '#ffd23a', 96]], 290);
});

// ===== 4a Budi semprot pakai air =====
const T4 = { bu: ls(4), se: wt(4, 'semprot'), pa: wt(4, 'pakai'), ai: wt(4, 'air'), lu: wt(4, 'luarnya'), le: wt(4, 'lembek'), da: wt(4, 'dalamnya'), te: wt(4, 'tetap'), ke: wt(4, 'keras') };
const SL = [PL[0], PL[1] - 56 - 91];   // irisan uji berdiri di atas tumpukan piring (pusat irisan, skala .8)
const camUji = (t, a, b) => CKS(t, [[a, { x: 480, y: 1120, z: 1.66 }], [b, { x: 500, y: 1125, z: 1.78 }, ease]], 2);
SH(ls(4), T4.lu, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = camUji(t, ls(4), T4.lu), puls = [T4.se, T4.pa, T4.ai], press = Math.max(...puls.map(p => win(t, p - .05, p + .22, .06)));
  const hand = [470 + Math.sin(t * 3) * 6, 1090], base = [hand[0] - 10, hand[1] + 120], m = semprotMulut(base[0], base[1], .5, 1), ang = Math.atan2(SL[1] - m[1], SL[0] - m[0]);
  const wet = easeOut(inv(T4.se, T4.lu, t));
  dapur(ctx, t, cam, { plateN: 2, fB: EM(t, [[ls(4) - .3, 'ngeden', { look: [.8, .5] }], [T4.ai + .1, 'sombong', { look: [.7, .4] }]], 9),
    armsB: { R: reach(RTL.budi, BK, S, 1, hand[0], hand[1], 1), L: idleArms(t).L },
    extra: c => { drawRoti(c, SL[0], SL[1], .8, { hard: 1, wet, t, drip: wet > .3 });
      drawBotolSemprot(c, base[0], base[1], .5, { press }); kabutSemprot(c, m[0], m[1], ang, press, t, 3, 190); } });
  puls.forEach((p, i) => { const q = toScreen(cam, m[0] + 20, m[1] - 70); sfxS(ctx, 'PSST!', q[0] + i * 70, q[1] - i * 80, 70, win(t, p, p + .28, .06), '#9fd3ff', -.1 + i * .08); });
  tagSeq(ctx, t, [['SEMPROT AIR', T4.se - .05, null, '#9fd3ff', 108]], 290);
});
// ===== 4b (sisipan) Luarnya lembek, dalamnya tetap keras =====
const camSisip = t => ({ x: 600, y: 1150, z: 1.5 });
const knocks = (t, list) => list.map(p => win(t, p, p + .14, .05)).reduce((a, b) => Math.max(a, b), 0);
SH(T4.lu, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, camSisip(t), { plateN: 2, fB: EXPR.ngeden }), 10);
  const z = lerp(1, 1.06, inv(T4.lu, ls(5), t)), K = [T4.te + .02, T4.ke + .05], kn = knocks(t, K), core = easeOut(inv(T4.da - .05, T4.da + .3, t));
  const pr = win(t, T4.le - .1, T4.da, .2), sh = hitShake(t, K, 10);
  scr(ctx, c => {
    c.fillStyle = 'rgba(255,248,230,.3)'; c.fillRect(0, 0, W, H); c.translate(540 + sh[0], 880 + sh[1]); c.scale(z, z); c.translate(-540, -880);
    drawRoti(c, 540, 880, 2.6, { hard: 1, wet: 1, t, core, press: pr * .9, pressAt: [58, -40], drip: true });
    // tangan Budi: menekan pinggir (lembek), lalu mengetuk tengah (keras)
    const toKnock = easeInOut(inv(T4.da - .1, T4.te - .15, t)), fx = lerp(540 + 58 * 2.6 + 10, 560, toKnock), fy = lerp(880 - 40 * 2.6 + 10, 900, toKnock) - kn * 0 - (1 - kn) * toKnock * 40;
    if (t > T4.lu + .05) lengan(c, 1250, 1500, fx, fy, 48);
  });
  const pk = toScreen({ x: 540, y: 960, z: 1 }, 760, 700); sfxS(ctx, 'NYEK', pk[0] + 60, pk[1] - 120, 80, win(t, T4.le, T4.da, .1), '#9fd3ff', .1);
  K.forEach((k, i) => sfxS(ctx, 'TOK!', 300 + i * 120, 620 - i * 60, 96, win(t, k, k + .35, .06), '#fff', -.12));
  tagSeq(ctx, t, [['LUARNYA LEMBEK', T4.lu - .05, T4.da, '#9fd3ff', 96], ['DALAMNYA TETAP KERAS', T4.da - .05, null, '#ffd23a', 84]], 290);
});

// ===== 5a Dibungkus lap basah =====
const T5 = { di: ls(5), la: wt(5, 'lap'), ba: wt(5, 'basah'), ma: wt(5, 'malah'), le: wt(5, 'lepek'), te: wt(5, 'tetap'), ke: wt(5, 'keras') };
SH(ls(5), T5.ma, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = camUji(t, ls(5), T5.ma), w = easeInOut(inv(ls(5) + .05, T5.ba + .2, t)), pat = inv(T5.ba, T5.ba + .2, t) * Math.abs(Math.sin(t * 9)) * 26;
  dapur(ctx, t, cam, { plateN: 2, fB: EM(t, [[ls(5) - .3, 'ngeden', { look: [.8, .5] }], [T5.ba + .2, 'sombong', { look: [.6, .2] }]], 10),
    armsB: { R: reach(RTL.budi, BK, S, 1, lerp(560, 585, w), lerp(1150, 1110, w) + pat, 1), L: reach(RTL.budi, BK, S, 1, 470, 1175 + pat * .6, -1) },
    extra: c => { if (w < 1) drawRoti(c, SL[0], SL[1], .8, { hard: 1, wet: 1, t, drip: false, alpha: 1 - w * w });
      drawLapBasah(c, PL[0], PL[1] - 56, .82, { wrap: w, t, drip: w }); } });
  tagSeq(ctx, t, [['LAP BASAH', T5.la - .05, null, '#ff9ac2', 112]], 290);
});
// ===== 5b (sisipan) Malah lepek, tetap keras =====
SH(T5.ma, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, camSisip(t), { plateN: 2, fB: EXPR.cemas }), 10);
  const K = [T5.te + .02, T5.ke + .05], kn = knocks(t, K), sh = hitShake(t, K, 10), core = easeOut(inv(T5.te - .1, T5.te + .25, t));
  const dr = .35 + .5 * easeOut(inv(T5.ma, T5.le + .1, t)) + Math.sin(t * 7) * .04 * (1 - inv(T5.le, T5.te, t));
  scr(ctx, c => {
    c.fillStyle = 'rgba(255,248,230,.3)'; c.fillRect(0, 0, W, H); c.translate(sh[0], sh[1]);
    const hx = 520, hy = 470 + Math.sin(t * 2.5) * 8, sw = Math.sin(t * 3) * .04, s = 2.3;
    lengan(c, -120, 160, hx - 40, hy + 10, 48);
    drawRoti(c, hx + Math.sin(sw) * 150 * s, hy + Math.cos(sw) * 150 * s, s, { rot: sw, hard: 1, wet: 1, droop: dr, droopDir: 1, core, t, drip: true });
    const kx = hx + 20, ky = hy + 100 * s + 40;
    if (t > T5.te - .35) { const g = easeOut(inv(T5.te - .35, T5.te - .05, t)); lengan(c, 1250, 1350, lerp(1150, kx + 120 - kn * 60, g), lerp(1300, ky + 20, g), 48); }
  });
  K.forEach((k, i) => sfxS(ctx, 'TOK!', 820 - i * 40, 640 - i * 70, 96, win(t, k, k + .35, .06), '#fff', .12));
  tagSeq(ctx, t, [['MALAH LEPEK', T5.ma - .05, T5.te, '#ff9ac2', 108], ['TETAP KERAS', T5.te - .05, null, '#ffd23a', 112]], 290);
});

// ===== 6a Ibu lewat, ngambil selembar =====
const T6 = { ib: ls(6), le: wt(6, 'lewat'), ng: wt(6, 'ngambil'), se: wt(6, 'selembar'), te: wt(6, 'terus'), di: wt(6, 'ditaruh'), tf: wt(6, 'teflon'), pa: wt(6, 'panas'), ta: wt(6, 'tanpa'), ai: wt(6, 'air') };
const HANDI = [1160, 1075];
SH(ls(6), T6.te, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 1010, y: 1085, z: 1.3 }], [T6.se, { x: 1030, y: 1080, z: 1.42 }, easeOut], [T6.te, { x: 1035, y: 1078, z: 1.46 }, ease]], 2);
  const ix = kf(t, [[ls(6) - .3, RTL.ibuIn], [T6.ng - .1, RTL.ibu, easeOut]]), walking = ix > RTL.ibu + .5, wk = walkCycle(RTL.ibuIn - ix, S, -1);
  const g = easeInOut(inv(T6.ng - .1, T6.ng + .2, t)), up = easeInOut(inv(T6.ng + .25, T6.se + .25, t));
  const hand = up > 0 ? [lerp(1248, HANDI[0], up), lerp(1262, HANDI[1], up)] : [lerp(ix - 120, 1248, g), lerp(1250, 1262, g)];
  dapur(ctx, t, cam, { plateN: 2, bagN: up > 0 ? 5 : 6, ix, fI: EM(t, [[ls(6) - .3, 'netral', { look: [-.8, .2] }], [T6.ng, 'datar', { look: [.3, .7] }], [T6.se + .35, 'sombong', { look: [-.6, .1] }]], 11),
    iExtra: walking ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {},
    armsI: walking ? { L: wk.arms.L, R: wk.arms.R } : { L: reach(ix, BK, S, -1, hand[0], hand[1], -1), R: idleArms(t, 3).R },
    extra: c => { if (up > 0) rotiDi(c, hand[0], hand[1], .7, -.1 * up, { hard: 1, t, face: EF(t, [[T6.ng, 'datar', { look: [.5, 0] }]], 12) }); } });
});
// ===== 6b terus ditaruh di teflon panas. Tanpa air. =====
SH(T6.te, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T6.te, { x: 1040, y: 1075, z: 1.6 }], [T6.tf, { x: 1020, y: 1085, z: 1.72 }, easeOut], [ls(7), { x: 1010, y: 1088, z: 1.8 }, ease]], 2);
  const mv = easeInOut(inv(T6.te, T6.di + .15, t)), drop = easeIn(inv(T6.di + .15, T6.tf + .05, t)), hand = [lerp(HANDI[0], 1005, mv), lerp(HANDI[1], 995, mv)];
  const inPan = drop >= 1;
  dapur(ctx, t, cam, { plateN: 2, bagN: 5, fire: 1, heat: easeOut(inv(T6.te, T6.pa + .2, t)),
    fI: EM(t, [[T6.te - .2, 'sombong', { look: [-.7, .4] }], [T6.ta, 'lega', { look: [-.4, .2] }]], 13), iExtra: { armLen: 1.6 },
    armsI: { L: reach(RTL.ibu, BK, S, -1, hand[0] + (inPan ? 60 : 0) * inv(T6.tf, T6.pa, t), hand[1], -1), R: idleArms(t, 3).R },
    panIn: inPan ? c => rotiTeflon(c, { t, hard: 1 - inv(T6.ai, T6.ai + 3, t) }) : null,
    extra: c => { if (!inPan) { const p0 = [hand[0] + Math.sin(-.1) * 70, hand[1] - 70], p1 = [PAN[0], PAN[1] - 14];
      drawRoti(c, lerp(p0[0], p1[0], drop), lerp(p0[1], p1[1], drop), lerp(.7, .78, drop), { rot: lerp(-.1, .2, drop), sy: lerp(1, .42, drop * drop), hard: 1, t }); } } });
  const pp = toScreen(cam, PAN[0], PAN[1] - 60); sfxS(ctx, 'TAP', pp[0] - 160, pp[1] - 90, 70, win(t, T6.tf, T6.ta, .08), '#fff', -.1);
  scr(ctx, c => { const k = inv(T6.ta - .05, T6.ta + .2, t); if (k > 0) { c.save(); c.translate(640, 560); c.scale(backOut(k), backOut(k)); drawDrop(c, 0, 0, 62, { t }); drawX(c, 46, 40, 48); c.restore(); } });
  tagSeq(ctx, t, [['TEFLON PANAS', T6.tf - .05, T6.ta, '#ffb43a', 100], ['TANPA AIR', T6.ta - .05, null, '#9fd3ff', 116]], 290);
});

// ===== 7 Budi panik: "Bu, dipanasin malah makin kering!" =====
const T7 = { bu: ls(7), pa: wt(7, 'panik'), b2: wt(7, 'bu'), dp: wt(7, 'dipanasin'), ma: wt(7, 'malah'), mk: wt(7, 'makin'), ke: wt(7, 'kering') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 420, y: 1075, z: 1.7 }], [T7.b2, { x: 430, y: 1070, z: 1.82 }, easeOut], [ls(8), { x: 440, y: 1065, z: 1.9 }, ease]], 2);
  const hd = easeOut(inv(ls(7) - .1, T7.pa, t)), jit = Math.sin(t * 26) * 6;
  dapur(ctx, t, cam, { plateN: 2, bagN: 5, fire: 1, heat: 1, panIn: c => rotiTeflon(c, { t, hard: .7 }),
    fB: EM(t, [[ls(7) - .2, 'kaget', { look: [.7, .1] }], [T7.dp, 'cemas', { look: [.85, .2] }], [T7.mk, { eyes: 'wide', mouth: 'wobble', sweat: 1, browAng: .35, look: [.8, .1] }]], 14),
    bExtra: { headTilt: Math.sin(t * 15) * .04 * hd },
    armsB: { L: reach(RTL.budi, BK, S, 1, lerp(250, 212, hd) + jit, lerp(1250, 1010, hd), -1), R: reach(RTL.budi, BK, S, 1, lerp(430, 468, hd) - jit, lerp(1250, 1010, hd), 1) } });
  const hp = toScreen(cam, RTL.budi + 80, HEADY - 110);
  scr(ctx, c => drawAwanPikir(c, 755, 500, 520, 380, inv(T7.dp - .15, T7.dp + .2, t), hp, cc => {
    cc.fillStyle = '#fff0e0'; cc.fillRect(-300, -200, 600, 400);
    const dry = easeIn(inv(T7.dp, T7.ke + .2, t));
    drawStove(cc, 0, 250, .62, { fire: 1, t });
    drawRoti(cc, 0, -10, .95, { hard: 1, toast: dry * .9, t, rot: Math.sin(t * 9) * .03 * dry, sy: 1 - dry * .12 });
    if (dry > .4) for (let i = 0; i < 3; i++) { const p = (t * .8 + i * .33) % 1; puff(cc, -90 + i * 90, -60 - p * 110, 16 + p * 18, t, '#d9c7a3', i + 2, (1 - p) * dry); }
  }, t));
  sfxS(ctx, 'KRAK!', 880, 400, 88, win(t, T7.ke, ls(8) + .2, .1), '#ffd23a', .1);
  tagSeq(ctx, t, [['MAKIN KERING?!', T7.mk - .05, null, '#ff8a6a', 104]], 230);
});

// ===== 8a Bolak-balik sebentar =====
const T8 = { bo: ls(8), se: wt(8, 'sebentar'), ro: wt(8, 'rotinya'), em: wt(8, 'empuk'), la: wt(8, 'lagi'), ka: wt(8, 'kayak'), ba: wt(8, 'baru'), be: wt(8, 'beli') };
const FLIP8 = [T8.bo + .05, Math.min(T8.bo + .62, T8.ro - .5)];
SH(ls(8), T8.ro, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 1050, y: 1080, z: 1.55 }], [T8.ro, { x: 1030, y: 1090, z: 1.66 }, ease]], 2);
  const fl = FLIP8.map(f => inv(f, f + .42, t)), u = fl[0] < 1 ? fl[0] : fl[1], lift = Math.sin(u * Math.PI);
  const grip = [1078, 1040 - lift * 60], tip = [PAN[0] - 10, PAN[1] - 4 - lift * 90], rot = Math.atan2(tip[1] - grip[1], tip[0] - grip[0]);
  const toast = .3 + .6 * inv(T8.bo, T8.ro + .3, t);
  dapur(ctx, t, cam, { plateN: 2, bagN: 5, fire: 1, heat: 1, panIn: c => rotiTeflon(c, { t, flip: u, toast, steam: .5 }),
    fI: EM(t, [[ls(8) - .3, 'lega', { look: [-.7, .4] }]], 15), iExtra: { armLen: 1.6 }, armsI: { L: reach(RTL.ibu, BK, S, -1, grip[0], grip[1], -1), R: idleArms(t, 3).R },
    extra: c => drawSutil(c, grip[0], grip[1], .8, rot) });
  FLIP8.forEach((f, i) => { const p = toScreen(cam, PAN[0] + (i ? 120 : -120), PAN[1] - 170); sfxS(ctx, 'SRET!', p[0], p[1], 72, win(t, f + .05, f + .45, .08), '#fff', i ? .12 : -.12); });
  tagSeq(ctx, t, [['BOLAK-BALIK', T8.bo - .05, null, '#fff', 108]], 290);
});
// ===== 8b (sisipan) rotinya empuk lagi, kayak baru beli =====
SH(T8.ro, ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, { x: 1000, y: 1100, z: 1.5 }, { plateN: 2, bagN: 5, fire: 1, heat: .6, fI: EXPR.lega }), 10);
  const pin = inv(T8.em - .2, T8.em + .05, t), rel = t - (T8.em + .3), pr = pin * (rel < 0 ? 1 : Math.max(0, 1 - rel / .12));
  const bounce = rel > 0 ? Math.sin(rel * 26) * Math.exp(-rel * 5) * .07 : 0;
  scr(ctx, c => {
    c.fillStyle = 'rgba(255,240,215,.3)'; c.fillRect(0, 0, W, H);
    c.save(); c.translate(540, 1150); c.scale(1 + bounce * .5 - pr * .03, 1 - pr * .08 + bounce); c.translate(-540, -1150);
    drawRoti(c, 540, 860, 2.6, { toast: .85, t, steam: 1, press: pr * .95, pressAt: [0, 10],
      face: t > T8.ka - .1 ? EF(t, [[T8.ka - .1, 'bangga']], 16) : null }); c.restore();
    const fx = lerp(900, 560, easeOut(inv(T8.ro, T8.em - .2, t))), fy = lerp(1250, 900, easeOut(inv(T8.ro, T8.em - .2, t))) + pr * 30 - Math.max(0, rel) * 0;
    const away = easeIn(inv(T8.em + .32, T8.ka, t));
    if (away < 1) lengan(c, 1300, 1450, lerp(fx, 1150, away), lerp(fy, 1350, away), 48);
    [[300, 620, 0], [790, 640, .25], [700, 1080, .5], [360, 1040, .75]].forEach(([gx, gy, d]) => glint(c, gx, gy, 70, t, T8.ka + d));
  });
  sfxS(ctx, 'BOING!', 820, 720, 96, win(t, T8.em + .3, T8.ka + .1, .08), '#9dff7a', .12);
  tagSeq(ctx, t, [['EMPUK LAGI!', T8.em - .05, T8.ka, '#9dff7a', 112], ['KAYAK BARU BELI', T8.ka - .05, null, '#ffd23a', 100]], 290);
});

// ===== 9 Rani melongo. Nggak ada air setetes pun. =====
const T9 = { ra: ls(9), me: wt(9, 'melongo'), ng: wt(9, 'nggak'), ad: wt(9, 'ada'), ai: wt(9, 'air'), st: wt(9, 'setetes'), pu: wt(9, 'pun') };
const RX9 = 520;
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 700, y: 1075, z: 1.45 }], [T9.ng, { x: 715, y: 1085, z: 1.5 }, easeOut], [ls(10), { x: 725, y: 1090, z: 1.55 }, ease]], 2);
  const lean = easeInOut(inv(T9.ng - .2, T9.ai, t)) * .1, pt = win(t, T9.ng - .1, ls(10) + .2, .2);
  dapur(ctx, t, cam, { plateN: 2, bagN: 5, fire: 1, heat: 1, panIn: c => rotiTeflon(c, { t, toast: .8, steam: 1 }), rx: RX9,
    fR: EM(t, [[ls(9) - .2, 'kaget', { look: [.7, .3] }], [T9.ng, 'takjub', { look: [.85, .5] }], [T9.st + .1, 'kaget', { look: [.6, .4], browUp: 1 }]], 17),
    rExtra: { lean }, armsR: { L: idleArms(t, 1).L, R: pt > 0 ? reach(RX9, BK, S, 1, lerp(RX9 + 90, 760, easeOut(pt)), lerp(1250, 1090, easeOut(pt)), 1) : idleArms(t, 1).R } });
  scr(ctx, c => { const k = inv(T9.ng - .05, T9.ng + .2, t); if (k > 0) { c.save(); c.translate(850, 600); c.scale(backOut(k), backOut(k)); drawDrop(c, 0, 0, 62, { t }); drawX(c, 46, 40, 48); c.restore(); } });
  tagSeq(ctx, t, [['MELONGO', T9.me - .05, T9.ng, '#fff', 104], ['NGGAK ADA AIR', T9.ng - .05, T9.st, '#9fd3ff', 100], ['SETETES PUN!', T9.st - .05, null, '#9fd3ff', 108]], 290);
});

// ===== 10a Jadi begini. Roti keras itu... (masuk ke dalam remah lewat portal) =====
const T10 = { ja: ls(10), be: wt(10, 'begini'), ro: wt(10, 'roti'), ke: wt(10, 'keras'), it: wt(10, 'itu'), bu: wt(10, 'bukan'), kr: wt(10, 'kering'), ai: wt(10, 'airnya'), ma: wt(10, 'masih'), ad: wt(10, 'ada'), cu: wt(10, 'cuma'), kk: wt(10, 'kekunci') };
SH(ls(10), T10.bu, { tr: 'portal', zoomOut: { x: 540, y: 880, r: 210 } }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, { x: 600, y: 1150, z: 1.5 }, { plateN: 2, bagN: 5, fire: 1, heat: .6 }), 10);
  const z = lerp(1, 1.5, easeIn(inv(T10.ro - .2, T10.bu, t)));
  scr(ctx, c => { c.fillStyle = 'rgba(255,248,230,.3)'; c.fillRect(0, 0, W, H); c.translate(540, 880); c.scale(z, z); c.translate(-540, -880);
    drawRoti(c, 540, 880, 2.5, { hard: 1, t, face: EF(t, [[ls(10) - .2, 'datar', { look: [0, .1] }]], 18) }); });
  tagSeq(ctx, t, [['ROTI KERAS', T10.ro - .05, null, '#ffd23a', 112]], 290);
});
// ===== 10b (dunia mikro) bukan kering. Airnya masih ada, cuma kekunci. =====
const dropF = (t, keys, base) => i => EF(t, keys, base + i);
SH(T10.bu, ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  scr(ctx, c => { const z = 1 + .05 * inv(T10.bu, ls(11), t); c.translate(540, 900); c.scale(z, z); c.translate(-540, -900);
    remahBG(c, t, {});
    mikroPati(c, t, { k: 1, lock: inv(T10.kk - .05, T10.kk + .4, t), dropFaces: dropF(t, [[T10.bu - .2, 'kaget', { look: [0, .2] }], [T10.ma, 'lega'], [T10.kk + .05, 'cemas']], 20) }); });
  sfxS(ctx, 'KLIK!', 820, 520, 88, win(t, T10.kk + .1, ls(11) + .2, .08), '#ffcf3a', .12);
  tagSeq(ctx, t, [['BUKAN KERING', T10.bu - .05, T10.ai, '#fff', 108], ['AIRNYA MASIH ADA', T10.ai - .05, T10.cu, '#8fd3ff', 96], ['CUMA KEKUNCI', T10.cu - .05, null, '#ffcf3a', 108]], 290);
});
// ===== 11a Begitu dingin, tepungnya merapat dan mengunci air =====
const T11 = { bg: ls(11), di: wt(11, 'dingin'), te: wt(11, 'tepungnya'), me: wt(11, 'merapat'), da: wt(11, 'dan'), mk: wt(11, 'mengunci'), ai: wt(11, 'air'), pa: wt(11, 'paling'), ce: wt(11, 'cepat'), ju: wt(11, 'justru'), su: wt(11, 'suhu'), ku: wt(11, 'kulkas') };
SH(ls(11), T11.pa, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cold = easeOut(inv(T11.bg, T11.di + .3, t)), k = inv(T11.te - .05, T11.da + .1, t), lock = inv(T11.mk - .05, T11.ai + .25, t);
  scr(ctx, c => { remahBG(c, t, { cold });
    mikroPati(c, t, { k, lock, cold, shiver: cold * (1 - k * .6), faces: i => i === 2 ? EF(t, [[ls(11) - .4, 'lega'], [T11.di, 'meringis'], [T11.me, 'ngeden']], 30) : null,
      dropFaces: dropF(t, [[ls(11) - .4, 'lega'], [T11.di, 'kaget'], [T11.mk, 'cemas']], 31) }); });
  sfxS(ctx, 'KLIK!', 820, 520, 88, win(t, T11.mk + .1, T11.pa, .08), '#ffcf3a', .12);
  tagSeq(ctx, t, [['BEGITU DINGIN', T11.bg - .05, T11.te, '#9fd3ff', 108], ['TEPUNG MERAPAT', T11.te - .05, T11.mk, '#fff', 100], ['AIR TERKUNCI', T11.mk - .05, null, '#ffcf3a', 112]], 290);
});
// ===== 11b Paling cepat justru di suhu kulkas (papan freezer / kulkas / meja) =====
SH(T11.pa, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, { x: 200, y: 950, z: 1.15 }, { plateN: 2, bagN: 5, fMood: t > T11.ku ? 'worry' : 'happy' }), 9);
  const pop = backOut(inv(T11.pa - .1, T11.pa + .2, t)), sh = hitShake(t, [T11.ku + .1], 12);
  scr(ctx, c => { c.fillStyle = 'rgba(255,248,230,.25)'; c.fillRect(0, 0, W, H); c.translate(540 + sh[0], 250 + sh[1]); c.scale(pop, pop); c.translate(-540, -250);
    drawTermoRoti(c, 540, 250, .92, { t, ks: [inv(T11.pa, T11.pa + .3, t), inv(T11.ku - .15, T11.ku + .15, t), inv(T11.ce, T11.ce + .3, t)], hi: inv(T11.ku, T11.ku + .3, t) }); });
});
// ===== 12a Dipanasin, kuncinya lepas =====
const T12 = { dp: ls(12), ku: wt(12, 'kuncinya'), le: wt(12, 'lepas'), ka: wt(12, 'kayak'), na: wt(12, 'nasi'), di: wt(12, 'dingin'), ke: wt(12, 'keras'), dk: wt(12, 'dikukus'), pu: wt(12, 'pulen'), la: wt(12, 'lagi') };
SH(ls(12), T12.ka, { tr: 'whip' }, (ctx, lt, t) => {
  const heat = easeOut(inv(T12.dp - .1, T12.dp + .4, t)), k = 1 - .8 * easeInOut(inv(T12.ku - .1, T12.le + .45, t)), open = inv(T12.le - .12, T12.le + .15, t), lock = 1 - .6 * inv(T12.le + .4, T12.ka, t);
  scr(ctx, c => { remahBG(c, t, { heat });
    mikroPati(c, t, { k, lock, open, faces: i => i === 2 ? EF(t, [[ls(12) - .2, 'ngeden'], [T12.le, 'lega']], 40) : null, dropFaces: dropF(t, [[ls(12) - .2, 'cemas'], [T12.le, 'bangga']], 41) }); });
  sfxS(ctx, 'KLIK! KLIK!', 760, 520, 80, win(t, T12.le, T12.ka + .2, .08), '#9dff7a', .12);
  tagSeq(ctx, t, [['DIPANASIN', T12.dp - .05, T12.ku, '#ffb43a', 112], ['KUNCINYA LEPAS!', T12.ku - .05, null, '#9dff7a', 100]], 290);
});
// ===== 12b Kayak nasi dingin yang keras, dikukus pulen lagi =====
SH(T12.ka, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  blurLayer(ctx, c => dapur(c, t, { x: 700, y: 1000, z: 1.2 }, { plateN: 2, bagN: 5 }), 10);
  const into = easeIn(inv(T12.dk - .25, T12.dk + .15, t)), lidOn = easeOut(inv(T12.dk + .15, T12.dk + .4, t)), out = easeOut(inv(T12.pu - .3, T12.pu + .15, t)), dk = inv(T12.dk - .4, T12.dk - .15, t);
  const lift = 300 * (1 - lidOn) * (dk > 0 ? 1 : 0) + 330 * out, by = lerp(lerp(1080, 1210, into), 870, out), soft = out > 0;
  const K = [T12.ke + .05], kn = knocks(t, K), sh = hitShake(t, K, 10);
  scr(ctx, c => { c.fillStyle = 'rgba(255,248,230,.3)'; c.fillRect(0, 0, W, H); c.translate(sh[0], sh[1]);
    const face = EF(t, [[T12.ka - .2, 'datar', { look: [0, .2] }], [T12.ke, 'meringis'], [T12.pu, 'lega']], 42);
    drawMangkukNasi(c, 540, by, 1.25, { hard: soft ? 0 : 1, steam: soft ? out : 0, t, face: into < .6 || soft ? face : null });
    if (dk > 0) { c.save(); c.translate(540, 1240); const q = backOut(dk); c.scale(q, q); c.translate(-540, -1240); drawDandang(c, 540, 1240, 1.15, { t, lift, steam: lidOn * (1 - out * .5) + out }); c.restore(); }
    if (t < T12.dk - .3) { const kx = 810 - kn * 55; lengan(c, 1180, 1500, kx, 930, 46); }
  });
  sfxS(ctx, 'TOK!', 300, 700, 96, win(t, K[0], K[0] + .35, .06), '#fff', -.12);
  tagSeq(ctx, t, [['NASI DINGIN KERAS', T12.na - .05, T12.dk, '#fff', 92], ['DIKUKUS', T12.dk - .05, T12.pu, '#ffffff', 112], ['PULEN LAGI!', T12.pu - .05, null, '#9dff7a', 112]], 290);
});

// ===== 13a Roti isinya ludes (lima teman makan) =====
const T13 = { ro: ls(13), is: wt(13, 'isinya'), lu: wt(13, 'ludes'), si: wt(13, 'sisanya'), ma: wt(13, 'masuk'), fr: wt(13, 'freezer'), bi: wt(13, 'biar'), be: wt(13, 'beku'), se: wt(13, 'sekalian'), so: wt(13, 'soalnya'), bu: wt(13, 'budi'), ms: wt(13, 'masih'), in: wt(13, 'ingat') };
const TX13 = [-60, 150, 530, 740, 950];
SH(ls(13), T13.si, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(13), { x: 445, y: 1080, z: .95 }], [T13.si, { x: 445, y: 1085, z: 1.0 }, ease]], 2);
  const gone = i => inv(T13.lu - .25 + i * .06, T13.lu + .1 + i * .06, t);
  dapur(ctx, t, cam, { plateN: 0, crumbs: 1, bagN: 3, fire: 0, heat: 0, pan: false,
    back: c => TX13.forEach((x, i) => { const P = TEMAN[i], g = gone(i), chew = .5 + .5 * Math.sin(t * 15 + i * 2), side = x < RTL.budi ? 1 : -1;
      const hx = x + side * 72, hy = 1110 + Math.sin(t * 6 + i) * 6;
      drawStick(c, C(P, { x, y: BK, s: 560, flip: side, armLen: 1.3, legs: standL, arms: { R: reach(x, BK, 560, side, hx, hy, 1), L: idleArms(t, i).L },
        face: g < 1 ? { eyes: 'happy', mouth: 'smile', talk: chew, blush: true } : EF(t, [[T13.lu + .1, 'lega']], 50 + i) }));
      if (g < 1) { c.save(); c.translate(hx, hy - 34); c.scale(1 - g, 1 - g); drawRotiIsi(c, 0, 0, .34, { bite: Math.min(2, Math.floor((t - ls(13)) * 3 + i) % 3), rot: side * .25 }); c.restore(); }
      else if (g < 1.01) puff(c, hx, hy - 30, 30, t, '#ffe7b0', i + 3, 1); }),
    fB: EM(t, [[ls(13) - .3, 'lega', { look: [.2, .2] }], [T13.lu + .1, 'bangga']], 19), armsB: idleArms(t) });
  TX13.forEach((x, i) => { const g = gone(i); if (g > 0 && g < 1) { const p = toScreen(cam, x + (x < RTL.budi ? 72 : -72), 1040); scr(ctx, c => puff(c, p[0], p[1], 20 + 40 * g, t, '#ffe7b0', 9 + i, 1 - g)); } });
  sfxS(ctx, 'NYAM NYAM', 540, 520, 76, win(t, T13.is - .1, T13.lu, .1), '#fff', -.08);
  tagSeq(ctx, t, [['LUDES!', T13.lu - .05, null, '#ffd23a', 120]], 290);
});
// ===== 13b Sisanya masuk freezer, biar beku sekalian =====
const FZ = [RTL.fridge, RTL.fridgeY - 566];   // pusat ruang freezer (dunia)
SH(T13.si, T13.so, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T13.si, { x: FZ[0] + 40, y: FZ[1] + 90, z: 2.2 }], [T13.be, { x: FZ[0] + 20, y: FZ[1] + 70, z: 2.45 }, easeOut], [T13.so, { x: FZ[0] + 15, y: FZ[1] + 65, z: 2.55 }, ease]], 2);
  const open = easeOut(inv(T13.si - .1, T13.si + .3, t)) * (1 - easeIn(inv(T13.se + .1, T13.so, t))), push = easeInOut(inv(T13.ma - .1, T13.fr + .3, t)), frost = easeOut(inv(T13.bi, T13.se + .2, t));
  const bx = lerp(FZ[0] + 320, FZ[0] - 6, push);
  dapur(ctx, t, cam, { plateN: 0, crumbs: 1, bag: false, freezer: open, fMood: 'happy',
    freezerIn: c => { if (push > 0) drawBungkusRoti(c, bx - RTL.fridge, -470, .42, { n: 3, frost, label: false, t, face: EF(t, [[T13.si, 'cemas'], [T13.be, 'lega']], 60) }); },
    extra: c => { if (push < 1 && open > .5) { drawBungkusRoti(c, bx, RTL.fridgeY - 470, .42, { n: 3, label: false, t }); lengan(c, bx + 420, RTL.fridgeY - 300, bx + 90, RTL.fridgeY - 520, 18); } } });
  scr(ctx, c => { if (frost > 0) for (let i = 0; i < 6; i++) { const p = (t * .5 + i * .17) % 1; c.save(); c.globalAlpha = frost * (1 - p); c.translate(200 + i * 140, 700 + p * 400); c.rotate(t + i); c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); for (let q = 0; q < 3; q++) { c.moveTo(-22, 0); c.lineTo(22, 0); c.rotate(Math.PI / 3); } c.stroke(); c.restore(); } });
  tagSeq(ctx, t, [['MASUK FREEZER', T13.ma - .05, T13.bi, '#9fd3ff', 104], ['BEKU SEKALIAN', T13.bi - .05, null, '#fff', 104]], 290);
});
// ===== 13c loop: "soalnya Budi masih ingat," -> komposisi frame 0 (Budi mengambil roti dari kulkas, lalu TOK!) =====
SH(T13.so, ENDT, {}, (ctx, lt, t) => hookScene(ctx, t - ENDT + 1 / 30));
