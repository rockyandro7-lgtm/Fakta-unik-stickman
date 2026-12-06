// ---------- Fakta Unik: "Kipas angin di kamar kosong" (~60 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh: "menabung dingin" (Budi menyalakan kipas di kamar kosong sejak jam 3 untuk Nenek; tanpa taruhan, tanpa lelucon sisipan).
// Jam 5 jendela ditutup, jam 7 kipas kedua; jam 9 Nenek masuk: gerah, termometer tetap 31. Pembalikan: kipas bambu Nenek langsung adem.
// Penjelas: Nenek. Satu "kenapa" (dunia mikro: angin membuat keringat menguap, uap membawa panas) + satu analogi (tidak ada yang mengipasi kursi kosong).
// Loop: "Besoknya, nggak kapok," -> hook diputar dengan waktu negatif, frame terakhir = frame 0 (Budi menekan tombol kipas).
// Set: kamar Nenek (kamarKipas, env_kipas), jalan kampung (kampungBG), dunia mikro kulit (kulitBG env_nyamuk + drawTitikAir/drawUap env_esteh).
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const C = (b, e) => Object.assign({}, b, e);
const LN = {}; WORDS.forEach(w => { (LN[w.line] = LN[w.line] || []).push(w); });
const ls = i => LN[i][0].s;
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const fw = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.s; };
const fe = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.e; };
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
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104, x = 540) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 1660) => list.forEach(([str, a, b, col, size, x]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', y, size || 100, x || 540));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const S = KL.s, FT = KL.feet, FS = KL.fanS;
const [F1X] = KL.fan1, [F2X] = KL.fan2, [TMX, TMY] = KL.termo;
const SLEEP = { eyes: 'normal', blink: 1, mouth: 'flat' };
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const rH = (px, flip, wx, wy, bend = 1) => reach(px, FT, S, flip, wx, wy, bend);
const BTN = [F1X, FT - 294 * FS - 12];            // tombol 3 di tiang kipas 1
const fanHead = x => [x - 30 * FS, FT - 640 * FS];  // pusat kepala kipas (menghadap kiri, dir -1)
const walkPose = (x0, x1, a, b, t) => { const k = inv(a, b, t), x = lerp(x0, x1, easeInOut(k)), moving = k > 0 && k < 1; return { x, w: moving ? walkCycle(Math.abs(x - x0), S, 1) : null }; };

// ===== set kamar (bersama) =====
// o: { jam, shut, plaque, door, heat, clockH, clockFast, f1: opsi drawKipasB | null, f2, termo: suhu | null, under(ctx), people: [fn], over(ctx) }
function kamar(ctx, t, cam, o = {}) {
  kamarKipas(ctx, t, cam, o);
  if (o.termo != null) drawTermoRuang(ctx, TMX, TMY, KL.termoS, { t, v: o.termo });
  if (o.under) o.under(ctx);
  if (o.f1) drawKipasB(ctx, F1X, FT, FS, Object.assign({ t, dir: -1 }, o.f1));
  if (o.f2) drawKipasB(ctx, F2X, FT, FS, Object.assign({ t, dir: -1 }, o.f2));
  (o.people || []).forEach(p => p(ctx));
  if (o.over) o.over(ctx);
}

// ===== 0 HOOK: Budi nyalain kipas di kamar kosong ini dari jam tiga, biar pas tidur nanti kamarnya udah adem. =====
// tl < 0 hanya dipakai shot loop (Budi masuk dari pintu, berjalan ke kipas). tl = 0: jari di tombol, kipas mulai berputar.
const H0 = { ny: wt(0, 'nyalain'), ki: wt(0, 'kipas'), ko: wt(0, 'kosong'), ja: wt(0, 'jam'), ti: wt(0, 'tiga'), bi: wt(0, 'biar'), ka: wt(0, 'kamarnya'), ad: wt(0, 'adem') };
const BX0 = 720;
const spd0 = tl => tl < 0 ? 0 : 3 * easeOut(inv(0, .7, tl));
const cam0 = tl => CKS(tl, [[-3, { x: 980, y: 1060, z: .95 }], [-.5, { x: 640, y: 1150, z: 1.25 }, easeInOut], [0, { x: 610, y: 1160, z: 1.35 }, ease], [.9, { x: 590, y: 1140, z: 1.48 }, easeOut],
  [H0.ko + .55, { x: 650, y: 1000, z: .72 }, easeInOut], [H0.ja, { x: 650, y: 980, z: .74 }, ease], [H0.ti + .35, { x: 640, y: 390, z: 1.6 }, easeInOut], [H0.bi + .4, { x: 690, y: 1090, z: 1.18 }, easeInOut],
  [H0.ad, { x: 600, y: 1080, z: 1.28 }, ease], [ls(1), { x: 590, y: 1070, z: 1.34 }, ease]], 2);
function hookScene(ctx, t, cam, tl) {
  const wk = walkPose(1260, BX0, -2.45, -.5, tl), bx = wk.x;
  const pressK = win(tl, -.35, .25, .2), point = win(tl, H0.ko - .1, H0.bi, .25), thumb = inv(H0.bi + .1, H0.bi + .4, tl);
  let arms;
  if (wk.w) arms = wk.w.arms;
  else if (pressK > 0) arms = { R: rH(bx, -1, lerp(BX0 - 120, BTN[0] + 6, pressK), lerp(1360, BTN[1], pressK), -1), L: [.25, -.3] };
  else if (point > 0) arms = { R: rH(bx, -1, lerp(BX0 - 100, BX0 - 330, point), lerp(1330, 1060, point), -1), L: [.25, -.3] };
  else if (thumb > 0) arms = { R: [.25, -.3], L: rH(bx, -1, lerp(BX0 + 20, BX0 + 120, thumb), lerp(1330, 1060, thumb), 1) };
  else arms = null;
  const fB = EM(tl, [[-9, 'netral', { look: [.8, 0] }], [-.45, 'ngeden', { look: [.6, .5] }], [.35, 'sombong'], [H0.bi + .1, 'bangga']], 1);
  kamar(ctx, t, cam, { jam: 15, termo: 31,
    f1: { spd: spd0(tl), btn: tl >= -.05 ? 3 : 0, press: pressK, face: EF(tl, [[-9, SLEEP], [.05, 'kaget'], [.75, 'ngeden']], 2) },
    people: [c => tokoh(c, t, BUDI, bx, fB, arms, -1, Object.assign({ armLen: 1.5 }, wk.w ? { legs: wk.w.legs, bob: wk.w.bob, footDir: wk.w.footDir, lean: wk.w.lean } : {}))] });
  if (tl > .02 && tl < .6) sfxS(ctx, 'KLIK', 330, 1450, 80, backOut(inv(.02, .2, tl)) * (1 - inv(.45, .6, tl)), '#ffd23a', -.15);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, t, cam0(t), t);
  if (t > H0.ja - .05) scr(ctx, c => { const p = toScreen(cam0(t), KL.clock[0], KL.clock[1]); glint(c, p[0] + 90, p[1] - 90, 80, t, H0.ti); });
  tagSeq(ctx, t, [['KAMAR KOSONG', H0.ko - .05, H0.ja, '#fff', 100], ['DARI JAM 3', H0.ja - .05, H0.bi, '#ffd23a', 110], ['BIAR NANTI ADEM', H0.bi - .05, null, '#8fd8f2', 100]]);
});

// ===== 1 Rani bingung: "Emang dingin bisa ditabung?" =====
const T1 = { ra: wt(1, 'rani'), bi: wt(1, 'bingung'), em: wt(1, 'emang'), di: wt(1, 'dingin'), bs: wt(1, 'bisa'), tb: wt(1, 'ditabung') };
const RX1 = 1330;
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 1180, y: 1080, z: 1.25 }], [T1.bi, { x: 1200, y: 1060, z: 1.4 }, easeOut], [T1.di, { x: 1170, y: 980, z: 1.32 }, ease], [ls(2), { x: 1150, y: 960, z: 1.38 }, ease]], 2);
  kamar(ctx, t, cam, { jam: 15, termo: 31, f1: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], 3) },
    people: [c => tokoh(c, t, RANI, RX1, EM(t, [[ls(1) - .5, { eyes: 'normal', mouth: 'flat', look: [-.8, 0] }], [T1.bi, 'curiga', { look: [-.8, -.1] }], [T1.tb, { eyes: 'half', mouth: 'smirk', browOne: 1, look: [-.5, -.3] }]], 4),
      { R: rH(RX1, -1, RX1 - 40, 1290, 1), L: rH(RX1, -1, RX1 + 40, 1300, -1) }, -1, { armLen: 1.3 })] });
  // gelembung pikiran: celengan DINGIN
  const bk = backOut(inv(T1.em - .1, T1.em + .25, t));
  if (bk > 0) scr(ctx, c => { const p = toScreen(cam, RX1 - 60, FT - 560); c.save(); c.translate(p[0] - 330, p[1] - 330); c.scale(bk, bk);
    for (const [dx, dy, r] of [[250, 250, 18], [210, 200, 28]]) { circle(c, dx, dy, r); fillStroke(c, '#fff', 6); }
    ellipse(c, 0, 0, 250, 165); fillStroke(c, '#fff', 7);
    drawCelengan(c, 10, 30, .72, { t, label: 'DINGIN', k: inv(T1.di, T1.tb + .6, t) });
    if (t > T1.tb) qmark(c, 200, -100, 110, .2, inv(T1.tb, T1.tb + .2, t));
    c.restore(); });
  tagSeq(ctx, t, [['DINGIN DITABUNG?', T1.tb - .05, null, '#8fd8f2', 100]]);
});

// ===== 2a Soalnya malam ini kamar itu buat Nenek, =====
const T2 = { so: wt(2, 'soalnya'), ma: wt(2, 'malam'), ka: wt(2, 'kamar'), bu: wt(2, 'buat'), ne: wt(2, 'nenek'), ya: wt(2, 'yang'), da: wt(2, 'datang'), kp: wt(2, 'kampung'), pa: wt(2, 'paling'), ta: wt(2, 'tahan'), ge: wt(2, 'gerah') };
const BX2 = 1290, PLQ = [KL.plaque[0] - 70, KL.plaque[1] + 20];
SH(ls(2), T2.ya, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 980, y: 1120, z: .98 }], [T2.ka, { x: 1020, y: 1100, z: 1.05 }, ease], [T2.ne + .2, { x: 1070, y: 1110, z: 1.22 }, easeInOut], [T2.ya, { x: 1080, y: 1100, z: 1.28 }, ease]], 2);
  const hang = inv(T2.ka, T2.ne, t), placed = t >= T2.ne;
  const hand = [lerp(BX2 - 60, PLQ[0], easeInOut(hang)), lerp(1300, PLQ[1], easeInOut(hang))];
  kamar(ctx, t, cam, { jam: 15.4, termo: 31, plaque: placed ? inv(T2.ne, T2.ne + .3, t) : 0, f1: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], 5) },
    people: [c => { tokoh(c, t, BUDI, BX2, EM(t, [[ls(2) - .5, 'netral', { look: [-.8, -.3] }], [T2.ne, 'bangga']], 6), { R: placed ? [.25, -.3] : rH(BX2, -1, hand[0], hand[1], -1), L: [.25, -.3] }, -1, { armLen: 1.6 });
      if (!placed) { c.save(); c.translate(hand[0] - 40, hand[1] + 20); c.scale(.55, .55); rrect(c, -150, -60, 300, 110, 18); fillStroke(c, '#fff3d6', 7); text(c, 'NENEK', 0, -5, 50, '#b5432f', INK, 0); c.restore(); } }] });
  if (placed) scr(ctx, c => { const p = toScreen(cam, KL.plaque[0], KL.plaque[1]); glint(c, p[0] + 140, p[1] - 60, 80, t, T2.ne + .05); });
  tagSeq(ctx, t, [['MALAM INI', T2.ma - .05, T2.ne - .1, '#ffd23a', 110]]);
});
// ===== 2b yang baru datang dari kampung dan paling nggak tahan gerah. =====
const NX0 = 120, NX1 = 640;
SH(T2.ya, ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const wk = walkPose(NX0, NX1, T2.ya - .3, T2.ge - .1, t), nx = wk.x;
  const cam = CKS(t, [[T2.ya, { x: nx + 60, y: 1180, z: 1.0 }], [T2.ge - .1, { x: NX1 + 40, y: 1140, z: 1.1 }, ease], [ls(3), { x: NX1 + 20, y: 1120, z: 1.24 }, easeOut]], 2);
  kampungBG(ctx, t, cam);
  const wipe = win(t, T2.ge, ls(3) + 1, .2), ww = wipe * Math.sin(t * 16) * 20;
  const arms = wipe > 0 ? { R: rH(nx, 1, nx + 60 + ww, FT - 520, -1), L: rH(nx, 1, nx - 40, FT - 280, 1) } : wk.w ? { R: wk.w.arms.R, L: rH(nx, 1, nx - 40, FT - 280, 1) } : { R: [.25, -.3], L: rH(nx, 1, nx - 40, FT - 280, 1) };
  drawStick(ctx, C(NENEK, { x: nx, y: FT, s: S, flip: 1, armLen: 1.3, arms, legs: wk.w ? wk.w.legs : standL, bob: wk.w ? wk.w.bob : 0, footDir: wk.w ? wk.w.footDir : 1, lean: wk.w ? wk.w.lean : 0,
    face: EM(t, [[T2.ya - 1, { eyes: 'half', mouth: 'smile', sweat: .3, look: [.8, 0] }], [T2.pa, 'cemas', { look: [.3, -.5] }], [T2.ge, 'meringis', { sweat: 1 }]], 7) }));
  drawTasNenek(ctx, nx - 40 * 1 - 10, FT - 300, .7);
  if (t > T2.ge) { scr(ctx, c => { const p = toScreen(cam, nx + 90, FT - 620); for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; drawTitikAir(c, p[0] + i * 40, p[1] + q * 120, 14, {}); } }); }
  tagSeq(ctx, t, [['DARI KAMPUNG', T2.kp - .05, T2.pa, '#fff', 100], ['NGGAK TAHAN GERAH', T2.pa - .05, null, '#ff7a4a', 96]]);
});

// ===== 3 Jam lima, Budi tutup jendela, biar dinginnya nggak kabur. =====
const T3 = { ja: wt(3, 'jam'), li: wt(3, 'lima'), bu: wt(3, 'budi'), tu: wt(3, 'tutup'), je: wt(3, 'jendela'), bi: wt(3, 'biar'), di: wt(3, 'dinginnya'), ka: wt(3, 'kabur') };
const BX3 = 240, WX = KL.win[0];
SH(ls(3), ls(4), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 640, y: 420, z: 1.5 }], [T3.li + .4, { x: 640, y: 430, z: 1.55 }, ease], [T3.bu + .1, { x: 420, y: 1010, z: 1.05 }, easeInOut], [T3.je + .2, { x: 360, y: 950, z: 1.18 }, ease], [ls(4), { x: 380, y: 980, z: 1.12 }, ease]], 2);
  const jam = lerp(15.4, 17, easeInOut(inv(ls(3), T3.li + .3, t))), shut = easeInOut(inv(T3.tu, T3.je + .25, t));
  const wk = walkPose(560, BX3, T3.bu - .2, T3.tu, t), bx = wk.x, pushK = inv(T3.tu - .1, T3.tu + .1, t) * (1 - inv(T3.bi + .2, T3.bi + .5, t)), tap = win(t, T3.di, T3.ka + .5, .15);
  const arms = wk.w ? wk.w.arms : pushK > 0 ? { R: rH(bx, -1, lerp(WX + 140, WX + 30, shut), 960, -1), L: rH(bx, -1, lerp(WX - 140, WX - 30, shut), 965, 1) }
    : tap > 0 ? { R: rH(bx, -1, WX + 20, 960 + Math.abs(Math.sin(t * 14)) * 20, -1), L: [.25, -.3] } : null;
  kamar(ctx, t, cam, { jam, shut, clockFast: win(t, ls(3), T3.li + .3, .1), termo: 31, f1: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], 8) },
    people: [c => tokoh(c, t, BUDI, bx, EM(t, [[ls(3) - .5, 'netral', { look: [-.8, -.3] }], [T3.tu, 'ngeden', { look: [-.6, -.6] }], [T3.di, 'bangga']], 9), arms, -1,
      Object.assign({ armLen: 1.75 }, wk.w ? { legs: wk.w.legs, bob: wk.w.bob, footDir: wk.w.footDir, lean: wk.w.lean } : {}))] });
  if (t > T3.je && t < T3.je + .5) sfxS(ctx, 'BRAK!', 300, 560, 96, backOut(inv(T3.je, T3.je + .15, t)) * (1 - inv(T3.je + .35, T3.je + .5, t)), '#fff', -.12);
  tagSeq(ctx, t, [['JAM 5', T3.ja - .05, T3.bu, '#ffd23a', 130, 540], ['JANGAN KABUR!', T3.di - .05, null, '#8fd8f2', 104]], 1660);
});

// ===== 4 Jam tujuh, Budi tambah satu kipas lagi. =====
const T4 = { ja: wt(4, 'jam'), tu: wt(4, 'tujuh'), bu: wt(4, 'budi'), ta: wt(4, 'tambah'), sa: wt(4, 'satu'), ki: wt(4, 'kipas'), la: wt(4, 'lagi') };
const BX4 = F2X + 230;
SH(ls(4), ls(5), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 900, y: 1000, z: .82 }], [T4.bu, { x: 870, y: 1010, z: .86 }, ease], [T4.sa, { x: 760, y: 1040, z: .95 }, easeInOut], [T4.la + .2, { x: 650, y: 1030, z: .86 }, easeInOut], [ls(5), { x: 660, y: 1020, z: .84 }, ease]], 2);
  const jam = lerp(17, 19, easeInOut(inv(ls(4), T4.tu + .3, t)));
  const wk = walkPose(1390, BX4, T4.ja - .2, T4.sa - .1, t), bx = wk.x, carry = t < T4.sa;
  const fanX = carry ? bx - 210 : F2X, lift = carry ? 60 + Math.abs(Math.sin(t * 9)) * 8 : 60 * (1 - easeOut(inv(T4.sa - .1, T4.sa + .2, t)));
  const press = win(t, T4.ki - .15, T4.la + .2, .12);
  const arms = carry ? { R: rH(bx, -1, fanX + 30, FT - 330 * FS - lift, -1), L: rH(bx, -1, fanX + 40, FT - 470 * FS - lift, 1) }
    : press > 0 ? { R: rH(bx, -1, F2X + 8, FT - 294 * FS - 12, -1), L: [.25, -.3] } : null;
  const f2spd = t < T4.la ? 0 : 3 * easeOut(inv(T4.la, T4.la + .5, t));
  kamar(ctx, t, cam, { jam, shut: 1, clockFast: win(t, ls(4), T4.tu + .3, .1), termo: 31, f1: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], 10) },
    people: [c => {
      drawKipasB(c, fanX, FT - lift, FS, { t, dir: -1, spd: f2spd, btn: t > T4.la - .05 ? 3 : 0, press, face: EF(t, [[0, SLEEP], [T4.la, 'kaget'], [T4.la + .6, 'ngeden']], 11) });
      tokoh(c, t, BUDI, bx, EM(t, [[ls(4) - .5, 'ngeden', { look: [-.8, 0] }], [T4.la, 'bangga']], 12), arms, -1, Object.assign({ armLen: 1.6 }, wk.w ? { legs: wk.w.legs, bob: wk.w.bob, footDir: wk.w.footDir, lean: wk.w.lean } : {})); }] });
  tagSeq(ctx, t, [['JAM 7', T4.ja - .05, T4.bu, '#ffd23a', 130], ['KIPAS KE-2!', T4.la - .05, null, '#fff', 110]]);
});

// ===== 5a Jam sembilan, Nenek masuk kamar. Gerah. =====
const T5 = { ja: wt(5, 'jam'), se: wt(5, 'sembilan'), ne: wt(5, 'nenek'), ma: wt(5, 'masuk'), ka: wt(5, 'kamar'), ge: wt(5, 'gerah'), te: wt(5, 'termometernya'), tt: wt(5, 'tetap'), n: wt(5, '31'), de: wt(5, 'derajat') };
const NX5 = 1250, BX5 = 930;
const fansMax = (t, s1, s2) => ({ f1: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], s1) }, f2: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], s2) } });
SH(ls(5), T5.te, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 900, y: 980, z: .8 }], [T5.ma, { x: 960, y: 1000, z: .86 }, ease], [T5.ge, { x: 1110, y: 1070, z: 1.2 }, easeInOut], [T5.te, { x: 1140, y: 1060, z: 1.3 }, ease]], 2);
  const jam = lerp(19, 21, easeInOut(inv(ls(5), T5.se + .4, t)));
  const wk = walkPose(1470, NX5, T5.ne - .1, T5.ka + .3, t), nx = wk.x, wilt = easeOut(inv(T5.ge, T5.ge + .4, t));
  const fanFace = wilt > 0 ? Math.sin(t * 12) * 30 * wilt : 0;
  kamar(ctx, t, cam, Object.assign({ jam, shut: 1, clockFast: win(t, ls(5), T5.se + .4, .1), termo: 31 }, fansMax(t, 13, 14), {
    people: [c => tokoh(c, t, BUDI, BX5, EM(t, [[ls(5) - .5, 'bangga', { look: [.8, 0] }], [T5.ge + .05, 'kaget', { look: [.8, -.1] }]], 15), t < T5.ge ? { R: rH(BX5, 1, BX5 - 180, 1180, -1), L: [.25, -.3] } : null, 1),
      c => { drawStick(c, C(NENEK, { x: nx, y: FT, s: S, flip: -1, armLen: 1.3, legs: wk.w ? wk.w.legs : standL, bob: wk.w ? wk.w.bob : 0, footDir: wk.w ? wk.w.footDir : 1, lean: wk.w ? wk.w.lean : .06 * wilt,
        arms: wilt > 0 ? { R: rH(nx, -1, nx - 60 + fanFace, FT - 560, -1), L: rH(nx, -1, nx + 50, FT - 290, 1) } : { R: wk.w ? wk.w.arms.R : [.25, -.3], L: rH(nx, -1, nx + 50, FT - 290, 1) },
        face: EM(t, [[T5.ne - 1, 'netral', { look: [-.6, 0] }], [T5.ge, 'meringis', { sweat: 1 }]], 16), headTilt: -.1 * wilt }));
        drawTasNenek(c, nx + 50 + 10, FT - 300, .7); }],
    over: c => { if (wilt > 0) drawPanasK(c, nx, FT - 700, 200, t, wilt); } }));
  tagSeq(ctx, t, [['JAM 9 MALAM', T5.ja - .05, T5.ne + .2, '#ffd23a', 110], ['GERAH!', T5.ge - .05, null, '#ff5a3a', 150]]);
});
// ===== 5b Termometernya tetap 31 derajat. =====
SH(T5.te, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.te, { x: TMX, y: TMY - 110, z: 1.55 }], [T5.n, { x: TMX, y: TMY - 130, z: 1.9 }, easeOut], [ls(6), { x: TMX + 10, y: TMY - 130, z: 2.0 }, ease]], 2);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 17, 18)));
  scr(ctx, c => { const p = toScreen(cam, TMX, TMY - 330 * KL.termoS); glint(c, p[0] + 80, p[1] - 50, 90, t, T5.n);
    const k = backOut(inv(T5.tt - .05, T5.tt + .2, t)); if (k > 0) { popText(c, 'JAM 3: 31°', 540, 380, 78, k, '#fff', INK, -.04); popText(c, 'JAM 9: 31°', 540, 480, 78, backOut(inv(T5.n - .05, T5.n + .2, t)), '#ff7a4a', INK, .03); } });
  tagSeq(ctx, t, [['TETAP 31°', T5.n - .05, null, '#ff5a3a', 130]]);
});

// ===== 6 Nenek nggak marah. Beliau ngeluarin kipas bambu, ngipasin mukanya sendiri, dan langsung adem. =====
const T6 = { ne: wt(6, 'nenek'), ma: wt(6, 'marah'), be: wt(6, 'beliau'), ng: wt(6, 'ngeluarin'), ki: wt(6, 'kipas'), ba: wt(6, 'bambu'), np: wt(6, 'ngipasin'), mu: wt(6, 'mukanya'), se: wt(6, 'sendiri'), la: wt(6, 'langsung'), ad: wt(6, 'adem') };
const NX6 = 1250;
// kipas tangan di tangan kanan Nenek (menghadap kiri): posisi + sudut kibas. f = fanning 0..1
const kipasNenek = (nx, t, f, up = 1) => ({ h: [nx - 120, lerp(FT - 300, FT - 540, up)], rot: lerp(.15, -.35 + .5 * Math.sin(t * 15), f) });
function nenekKipas(c, t, nx, face, f, up, flip = -1, extra = {}) {
  const k = kipasNenek(nx, t, f, up);
  drawStick(c, C(NENEK, Object.assign({ x: nx, y: FT, s: S, flip, armLen: 1.35, legs: standL, arms: { R: rH(nx, flip, k.h[0], k.h[1], -1), L: rH(nx, flip, nx + 50, FT - 290, 1) }, face, headTilt: -(face.pop || 0) * .05 }, extra)));
  if (up > 0) drawKipasTangan(c, k.h[0], k.h[1], .5, k.rot * (flip < 0 ? 1 : -1));
  return k;
}
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: NX6 - 40, y: 1080, z: 1.35 }], [T6.be, { x: NX6 - 60, y: 1070, z: 1.45 }, ease], [T6.np, { x: NX6 - 80, y: 1030, z: 1.62 }, easeInOut], [T6.ad, { x: NX6 - 70, y: 1020, z: 1.7 }, ease], [ls(7), { x: NX6 - 60, y: 1020, z: 1.72 }, ease]], 2);
  const up = easeOut(inv(T6.ng, T6.ba, t)), fan = inv(T6.np - .1, T6.np + .2, t), cool = inv(T6.la, T6.ad + .2, t);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 19, 20), {
    people: [c => {
      const k = nenekKipas(c, t, NX6, EC(t, [[ls(6) - .5, 'meringis', { sweat: 1 }], [T6.ma, { eyes: 'happy', mouth: 'smile', sweat: .8 }], [T6.np, { eyes: 'half', mouth: 'smile', sweat: .6, look: [-.4, -.2] }], [T6.ad, 'lega']], 21), fan, up);
      if (up < 1) drawTasNenek(c, NX6 + 60, FT - 300, .7);
      if (fan > 0) { for (let i = 0; i < 3; i++) { const p = ((t * 2.4 + i / 3) % 1) * 1.25; c.save(); c.globalAlpha = .9; drawWind(c, k.h[0] + 30, k.h[1] - 140 + i * 40, -.2 + .1 * i - Math.PI, -240, p, t + i, '#cdeeff', 9); c.restore(); } }
    }],
    over: c => { if (cool > 0) { c.save(); c.globalAlpha = .5 * cool; const g = c.createRadialGradient(NX6, FT - 460, 40, NX6, FT - 460, 260); g.addColorStop(0, 'rgba(140,210,255,.6)'); g.addColorStop(1, 'rgba(140,210,255,0)'); c.fillStyle = g; c.fillRect(NX6 - 300, FT - 760, 600, 600); c.restore(); } } }));
  if (t > T6.ba - .1) scr(ctx, c => { const k = kipasNenek(NX6, t, fan, up), p = toScreen(cam, k.h[0], k.h[1] - 170); glint(c, p[0], p[1] - 40, 90, t, T6.ba); });
  if (fan > 0 && t < T6.la) sfxS(ctx, 'KIPAS-KIPAS', 380, 520, 70, inv(T6.np, T6.np + .15, t), '#e9c77a', -.08);
  tagSeq(ctx, t, [['NGGAK MARAH', T6.ne - .05, T6.be, '#fff', 100], ['KIPAS BAMBU', T6.ba - .05, T6.la, '#e9c77a', 110], ['ADEM!', T6.ad - .1, null, '#8fd8f2', 150]]);
});

// ===== 7 Budi protes: "Kipas Budi dua, kok kalah sama kipas tangan?" =====
const T7 = { bu: wt(7, 'budi'), pr: wt(7, 'protes'), ki: wt(7, 'kipas'), du: wt(7, 'dua'), ko: wt(7, 'kok'), ka: wt(7, 'kalah'), ta: wt(7, 'tangan') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 820, y: 1020, z: .9 }], [T7.ki, { x: 800, y: 1020, z: .94 }, ease], [T7.ka, { x: 860, y: 1030, z: 1.0 }, easeInOut], [ls(8), { x: 900, y: 1040, z: 1.04 }, ease]], 2);
  const two = win(t, T7.du - .1, ls(8) + 1, .15);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 22, 23), {
    people: [c => tokoh(c, t, BUDI, BX5, EM(t, [[ls(7) - .5, 'kaget', { look: [.8, 0] }], [T7.pr, { eyes: 'normal', mouth: 'teeth', browAng: .3, sweat: 1, look: [.7, -.1] }], [T7.ka, 'cemas', { look: [.8, -.1] }]], 24),
      two > 0 ? { R: rH(BX5, 1, BX5 + 90, FT - 620, -1), L: rH(BX5, 1, BX5 - 200, FT - 420, 1) } : null, 1, { armLen: 1.5 }),
      c => nenekKipas(c, t, 1270, EM(t, [[ls(7) - 1, 'lega']], 25), 1, 1)],
    over: c => { if (two > 0) { c.save(); c.translate(BX5 + 90, FT - 700); c.scale(two, two); text(c, '2', 0, 0, 90, '#fff', INK, 14); c.restore(); } } }));
  scr(ctx, c => { const k1 = backOut(inv(T7.du - .05, T7.du + .2, t)), k2 = backOut(inv(T7.ta - .05, T7.ta + .2, t));
    const a = toScreen(cam, (F1X + F2X) / 2, FT - 640 * FS - 260), b = toScreen(cam, 1270, FT - 900);
    if (k1 > 0) popText(c, '2 KIPAS LISTRIK', a[0], a[1], 64, k1, '#fff', INK, -.04);
    if (k2 > 0) popText(c, '1 KIPAS TANGAN', Math.min(b[0], 800), b[1], 64, k2, '#e9c77a', INK, .04); });
  tagSeq(ctx, t, [['KOK KALAH?', T7.ka - .05, null, '#ff7a4a', 120]]);
});

// ===== 8a Kata Nenek, =====
const T8 = { ka: wt(8, 'kata'), ne: wt(8, 'nenek'), an: wt(8, 'angin'), ki: wt(8, 'kipas'), it: wt(8, 'itu'), ng: wt(8, 'nggak'), di: wt(8, 'dingin'), dia: wt(8, 'dia'), cu: wt(8, 'cuma'), bi: wt(8, 'bikin'), ke: wt(8, 'keringat'), ku: wt(8, 'kulit'), ce: wt(8, 'cepat'), ng2: wt(8, 'nguap') };
SH(ls(8), T8.an, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 1200, y: 1060, z: 1.5 }], [T8.an, { x: 1190, y: 1040, z: 1.62 }, easeOut]], 2);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 26, 27), {
    people: [c => nenekKipas(c, t, 1270, EC(t, [[ls(8) - .5, { eyes: 'half', mouth: 'smile', look: [-.6, -.1] }]], 28), .3, 1)] }));
});
// ===== 8b angin kipas itu nggak dingin. (angin membawa termometer kecil: tetap 31) =====
SH(T8.an, T8.dia, { tr: 'dissolve' }, (ctx, lt, t) => {
  const [hx, hy] = fanHead(F2X);
  const cam = CKS(t, [[T8.an, { x: hx - 120, y: hy, z: 1.4 }], [T8.it, { x: hx - 330, y: hy - 10, z: 1.3 }, easeInOut], [T8.dia, { x: hx - 420, y: hy - 20, z: 1.25 }, ease]], 2);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 29, 30)));
  // termometer kecil ikut terbawa angin
  const q = inv(T8.an + .1, T8.dia, t), tx = hx - 120 - 520 * easeInOut(q), ty = hy - 20 + Math.sin(t * 9) * 26;
  inCam(ctx, cam, c => drawTermoRuang(c, tx, ty + 120, .42, { t, v: 31 }));
  if (t > T8.ng) scr(ctx, c => { const p = toScreen(cam, tx + 160, ty - 120); c.save(); c.translate(p[0], p[1]); const k = backOut(inv(T8.ng, T8.ng + .2, t)); c.scale(k, k); drawSalju(c, 0, 0, 70, t * .5); drawX(c, 0, 0, 80, .9); c.restore(); });
  tagSeq(ctx, t, [['ANGINNYA 31° JUGA', T8.ki - .05, T8.ng, '#ff7a4a', 92], ['NGGAK DINGIN', T8.ng - .05, null, '#fff', 120]]);
});
// ===== 8c-9 dunia mikro kulit: keringat menguap, uap membawa panas pergi =====
// Dia cuma bikin keringat di kulit cepat nguap. / Keringat yang nguap itulah yang bawa panas pergi dari badan.
const T9 = { ke: wt(9, 'keringat'), ng: wt(9, 'nguap'), it: wt(9, 'itulah'), ba: wt(9, 'bawa'), pa: wt(9, 'panas'), pe: wt(9, 'pergi'), bd: wt(9, 'badan') };
const DROP = [[250, 800, 85, 0], [760, 660, 95, .15], [560, 1110, 80, .3], [300, 1600, 80, .1], [820, 1580, 75, .25]];
SH(T8.dia, ls(10), { tr: 'dissolve' }, (ctx, lt, t) => {
  const mc = { z: lerp(1, 1.1, inv(T8.dia, ls(10), t)), x: 0, y: 0 };
  const warm = 1 - easeInOut(inv(T9.pa, T9.bd + .3, t));
  kulitBG(ctx, t, { mc, warm });
  scr(ctx, c => {
    c.save(); c.setTransform(mc.z, 0, 0, mc.z, W / 2 * (1 - mc.z), H / 2 * (1 - mc.z));
    const wind = inv(T8.ce - .2, T8.ce + .1, t);
    if (wind > 0) for (let i = 0; i < 6; i++) { const p = ((t * 1.3 + i / 6) % 1) * 1.25; c.save(); c.globalAlpha = .9 * wind; drawWind(c, 1150, 500 + i * 220, Math.PI + .08, 900, p, t + i, '#ffffff', 16); c.restore(); }
    if (warm > .05) { c.save(); c.globalAlpha = warm; for (const [x, y] of [[180, 1150], [900, 1250]]) drawPanasK(c, x, y, 220, t, 1); c.restore(); }
    DROP.forEach(([x, y, r, d], i) => {
      const pop = backOut(inv(T8.ke - .2 + d * .5, T8.ke + .1 + d * .5, t)), ev = easeInOut(inv(T8.ng2 - .1 + d, T8.ng2 + .6 + d, t));
      // tetes keringat (mengecil saat menguap)
      if (pop > 0 && ev < 1) drawTitikAir(c, x + Math.sin(t * 20 + i) * 4 * wind, y, r * pop * (1 - ev), { t, face: EF(t, [[0, 'meringis']], 40 + i) });
      // uap naik + bola panas yang terbawa
      if (ev > 0) {
        const rise = easeIn(inv(T9.ba - .2 + d * .4, T9.bd + .4 + d * .3, t)), ux = x - 100 * ev - 380 * rise, uy = y - 160 * ev - 1500 * rise;
        drawUap(c, ux, uy, r * 1.15 * ev, { t, face: EF(t, [[0, 'lega']], 50 + i) });
        const grab = inv(T9.it - .1 + d * .3, T9.ba + d * .3, t);
        const bx = lerp(x + r * 1.1, ux + r * .9, easeInOut(grab)), by = lerp(y - r * .3, uy - r * 1.05, easeInOut(grab)); drawBolaPanas(c, bx, by, r * .62, { t, face: EF(t, [[0, 'bangga']], 60 + i) });
      }
      else if (pop > 0) drawBolaPanas(c, x + r * 1.1, y - r * .3, r * .62 * pop, { t, face: EF(t, [[0, 'bangga']], 60 + i) });
    });
    c.restore(); });
  tagSeq(ctx, t, [['KERINGAT', T8.ke - .05, T8.ce, '#cdeeff', 110], ['ANGIN = BANTU NGUAP', T8.ce - .05, T9.it, '#fff', 88], ['PANAS IKUT PERGI', T9.ba - .05, T9.bd, '#ff7a4a', 96], ['KULIT ADEM', T9.bd - .05, null, '#8fd8f2', 120]], 1680);
});

// ===== 10a Kamar kosong nggak punya keringat. =====
const T10 = { ka: wt(10, 'kamar'), ko: wt(10, 'kosong'), ng: wt(10, 'nggak'), pu: wt(10, 'punya'), ke: wt(10, 'keringat'), ki: wt(10, 'kipasnya'), cu: wt(10, 'cuma'), mu: wt(10, 'muter'), ma: wt(10, 'malah'), me: wt(10, 'mesinnya'), na: wt(10, 'nambah'), pa: wt(10, 'panas'), se: wt(10, 'sedikit') };
SH(ls(10), T10.ki, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 380, y: 1100, z: .95 }], [T10.ke, { x: 300, y: 1180, z: 1.15 }, easeInOut], [T10.ki, { x: 320, y: 1170, z: 1.2 }, ease]], 2);
  kamar(ctx, t, cam, Object.assign({ jam: 21, shut: 1, termo: 31 }, fansMax(t, 31, 32), { over: c => udaraPanas(c, t, [-100, 950, 900, 1500], 1, .9) }));
  const k = backOut(inv(T10.ke - .05, T10.ke + .2, t));
  if (k > 0) scr(ctx, c => { const p = toScreen(cam, KL.chair[0] + 40, FT - 420 * KL.chairS - 150); c.save(); c.translate(p[0] + 60, p[1]); c.scale(k, k); drawTitikAir(c, 0, 40, 50, {}); drawX(c, 50, -20, 46, 1); c.restore(); });
  tagSeq(ctx, t, [['KAMAR KOSONG', T10.ka - .05, T10.ke, '#fff', 104], ['NGGAK ADA KERINGAT', T10.ke - .05, null, '#cdeeff', 96]]);
});
// ===== 10b Kipasnya cuma muter, malah mesinnya nambah panas sedikit. =====
SH(T10.ki, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const [hx, hy] = fanHead(F1X);
  const cam = CKS(t, [[T10.ki, { x: hx + 20, y: hy + 40, z: 1.7 }], [T10.ma, { x: hx + 50, y: hy - 10, z: 1.95 }, easeInOut], [ls(11), { x: hx + 60, y: hy - 30, z: 2.05 }, ease]], 2);
  const heat = easeInOut(inv(T10.me, T10.pa + .2, t));
  kamar(ctx, t, cam, { jam: 21, shut: 1, termo: 31,
    f1: { spd: 3, btn: 3, heat, face: EF(t, [[0, 'ngeden'], [T10.cu, 'datar', { look: [-.6, .1] }], [T10.na, 'meringis', { sweat: 1 }]], 33) },
    f2: { spd: 3, btn: 3, face: EF(t, [[0, 'ngeden']], 34) }, over: c => udaraPanas(c, t, [-100, 880, 420, 1300], 1, .8) });
  if (t > T10.mu - .1 && t < T10.ma) sfxS(ctx, 'WUNG WUNG', 300, 600, 80, inv(T10.mu - .1, T10.mu + .1, t), '#cdeeff', -.08);
  tagSeq(ctx, t, [['CUMA MUTER', T10.mu - .1, T10.ma, '#fff', 104], ['MESIN = PANAS', T10.me - .05, null, '#ff7a4a', 110]]);
});

// ===== 11 Makanya nggak ada orang ngipasin kursi kosong pakai kipas tangan. =====
const T11 = { ma: wt(11, 'makanya'), ng: wt(11, 'nggak'), ad: wt(11, 'ada'), or: wt(11, 'orang'), np: wt(11, 'ngipasin'), ku: wt(11, 'kursi'), ko: wt(11, 'kosong'), pk: wt(11, 'pakai'), ki: wt(11, 'kipas'), ta: wt(11, 'tangan') };
const NX11 = 330;
SH(ls(11), ls(12), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 260, y: 1150, z: 1.05 }], [T11.np, { x: 220, y: 1170, z: 1.15 }, ease], [T11.ko, { x: 190, y: 1200, z: 1.25 }, easeInOut], [ls(12), { x: 240, y: 1150, z: 1.2 }, ease]], 2);
  const toChair = win(t, T11.np - .2, T11.pk, .25), self = inv(T11.pk, T11.ki, t);
  // Nenek menghadap kiri (ke kursi): saat mengipasi kursi tangan turun ke dudukan kursi; lalu kembali ke muka sendiri
  kamar(ctx, t, cam, { jam: 21, shut: 1, termo: 31, f1: { spd: 0, btn: 0, face: EF(t, [[0, SLEEP]], 35) }, f2: { spd: 0, btn: 0, face: EF(t, [[0, SLEEP]], 36) },
    people: [c => {
      const fx = NX11 - 150, fy = lerp(FT - 520, FT - 330, toChair);
      drawStick(c, C(NENEK, { x: NX11, y: FT, s: S, flip: -1, armLen: 1.45, legs: standL, arms: { R: rH(NX11, -1, fx, fy, -1), L: rH(NX11, -1, NX11 + 50, FT - 290, 1) },
        face: EC(t, [[ls(11) - .5, { eyes: 'half', mouth: 'smile', look: [-.5, 0] }], [T11.ku, { eyes: 'half', mouth: 'smirk', browOne: 1, look: [-.6, .4] }], [T11.ki, 'lega']], 37), lean: .08 * toChair }));
      drawKipasTangan(c, fx, fy, .5, toChair > 0 ? -.9 + .45 * Math.sin(t * 15) : .2 * (1 - self) - .3 + .45 * Math.sin(t * 15) * self);
      if (toChair > .5) for (let i = 0; i < 3; i++) { const p = ((t * 2.4 + i / 3) % 1) * 1.25; c.save(); c.globalAlpha = .9 * toChair; drawWind(c, fx - 120, fy + 60 + i * 30, Math.PI + .25, 220, p, t + i, '#cdeeff', 9); c.restore(); }
    }] });
  const xk = backOut(inv(T11.ko - .05, T11.ko + .2, t)) * (1 - inv(T11.ta, T11.ta + .3, t));
  if (xk > 0) scr(ctx, c => { const p = toScreen(cam, KL.chair[0], FT - 280 * KL.chairS); c.save(); c.translate(p[0], p[1] - 40); c.scale(xk, xk); drawX(c, 0, 0, 90, 1); c.restore(); qmark(c, p[0] + 140, p[1] - 220, 110, .2, xk); });
  tagSeq(ctx, t, [['KURSI KOSONG?', T11.ku - .05, T11.pk, '#fff', 110], ['KIPAS = BUAT ORANG', T11.pk - .05, null, '#8fd8f2', 96]]);
});

// ===== 12 loop: "Besoknya, nggak kapok," -> Budi masuk lagi, menekan tombol = frame 0 =====
const T12 = { be: wt(12, 'besoknya'), ng: wt(12, 'nggak'), ka: wt(12, 'kapok') };
SH(ls(12), ENDT, { tr: 'dissolve' }, (ctx, lt, t) => {
  const tl = t - ENDT + 1 / 30;
  hookScene(ctx, t, cam0(tl), tl);
  tagSeq(ctx, t, [['BESOKNYA...', ls(12) + .05, T12.ka + .25, '#ffd23a', 120]]);
});
