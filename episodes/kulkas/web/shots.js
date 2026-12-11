// ---------- Mitos Rumahan: "Kulkas diputar ke angka paling dingin biar awet?" (~67 dtk, tanpa CTA) ----------
// Resep v8 (11-12-2026): alat listrik rumah. Keyakinan: makin dingin makin awet. Jawaban: di bawah nol air di sayur jadi es, merobek kantong sel; cair = lembek, cepat busuk.
// Latar: dapur kitchenBG (flat, lantai 1400) + kulkas besar berwajah (env_kulkas). Loop: shot terakhir = hook dengan waktu negatif (Budi mengendap ke kulkas).
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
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
const EM = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false }));
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const tag = (ctx, str, k, col = '#ffd23a', x = 540, y = 300, size = 104, rot = -.05) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, rot));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const handDot = (c, x, y, r = 15) => { circle(c, x, y, r); c.fillStyle = INK; c.fill(); };

const FT = KKL.feet, S = 600, BX = KKL.budi, RX = KKL.rani, IX = KKL.ibu;
const armTo = (px, flip, wx, wy, bend = 1, py = FT) => reach(px, py, S, flip, wx, wy, bend);
function tokoh(ctx, t, P, x, face, arms, flip = -1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.35, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const DW = kW(KG.dial[0], KG.dial[1]);            // tombol angka (dunia)
const CANW = kW(KG.can[0], KG.can[1]);            // kaleng soda (dasar)
const EGGW = kW(KG.eggs[0] + 60, KG.eggs[1] - 40); // tengah telur
const DRAWER = kW(KG.sawi[0], KG.sawi[1]);        // pangkal sawi di laci

// ===== dapur. o: { k (opsi kulkas), jam, fast, back, fB, armsB, bx, bflip, bExtra, fR, armsR, rx, rflip, rExtra, fI, armsI, ix, iflip, iExtra, front }
function dapurK(ctx, t, cam, o = {}) {
  kitchenBG(ctx, t, cam, { flat: true, floor: KKL.floor });
  if (o.jam != null) drawWallClock(ctx, KKL.clock[0], KKL.clock[1], 88, o.jam, o.fast || 0);
  if (o.back) o.back(ctx);
  drawKulkasK(ctx, Object.assign({ t }, o.k || {}));
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, o.iflip || -1, o.iExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, o.rflip || -1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.bflip || -1, o.bExtra || {});
  if (o.front) o.front(ctx);
}
// gelembung pikiran bundar (isi digambar di koordinat dunia; dipotong lingkaran)
function gelembung(ctx, x, y, r, k, tailTo, draw) {
  if (k <= 0) return; const sc = backOut(clamp(k)); ctx.save();
  if (tailTo) { const [tx, ty] = tailTo; for (const [q, rr] of [[.55, 22], [.75, 14]]) { circle(ctx, lerp(x, tx, q), lerp(y, ty, q), rr * sc); fillStroke(ctx, '#fff8e6', 6); } }
  ctx.translate(x, y); ctx.scale(sc, sc); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff8e6', 9); ctx.save(); circle(ctx, 0, 0, r - 8); ctx.clip(); ctx.translate(-x, -y); draw(ctx); ctx.restore(); ctx.restore();
}
// sisipan tombol besar (layar)
const dialInset = (ctx, v, k, o = {}) => { if (k <= 0) return; scr(ctx, c => { c.save(); c.globalAlpha = clamp(k * 3); const s = .7 + .3 * backOut(clamp(k)); c.translate(o.x || 820, o.y || 470); c.scale(s, s); drawDialBesar(c, 0, 0, o.r || 120, v, o); c.restore(); }); };
const sawiHand = (c, hx, hy, s, o) => { drawSawi(c, hx, hy + 30 * s / .62, s, o); handDot(c, hx, hy); };

// ===== 0 HOOK: Budi muter kulkas sampai angka paling dingin, biar sayurnya awet seminggu. =====
const H0 = { mu: wt(0, 'muter'), ku: wt(0, 'kulkas'), pa: wt(0, 'paling'), di: wt(0, 'dingin'), bi: wt(0, 'biar'), sa: wt(0, 'sayurnya'), aw: wt(0, 'awet'), se: wt(0, 'seminggu') };
const BH = 640, BIN = 1180;   // Budi berhenti di depan tombol; masuk dari kanan (waktu negatif)
function dialHook(lt) {
  if (lt < -.5) return 4; if (lt < 0) return lerp(4, 4.5, easeOut(inv(-.5, 0, lt)));
  const q = inv(0, H0.di + .15, lt), n = 4, f = q * n, i = Math.floor(Math.min(f, n - 1e-6));
  return q >= 1 ? 7 : 4.5 + 2.5 * (i + easeOut(clamp(f - i) * 2.2 > 1 ? 1 : clamp(f - i) * 2.2)) / n;
}
const frostHook = lt => .5 * easeOut(inv(H0.pa, ls(1) + .2, lt));
const cam0 = lt => CKS(lt, [[-2.4, { x: 700, y: 1060, z: 1.0 }], [-1.0, { x: 600, y: 1060, z: 1.1 }, ease], [0, { x: 540, y: 1050, z: 1.28 }, easeOut], [H0.di, { x: 500, y: 1040, z: 1.38 }, ease], [ls(1), { x: 560, y: 1060, z: 1.2 }, ease]], 1.5);
function hookScene(ctx, lt, t) {
  const cam = cam0(lt), bx = kf(lt, [[-2.4, BIN], [-1.1, BH, x => x]]), walking = lt > -2.4 && lt < -1.1, wk = walking ? walkCycle(BIN - bx, S, -1, { amp: .22 }) : null;
  const door = easeOut(inv(-1.05, -.45, lt)), v = dialHook(lt), up = easeOut(inv(-.6, -.1, lt));
  const hand = [lerp(bx - 90, DW[0] + 6, up), lerp(1210, DW[1] + 8, up)];
  const turning = lt > -.5 && lt < H0.di + .2;
  const fB = EM(lt, [[-9, 'licik', { look: [-.9, 0] }], [-.7, 'licik', { look: [-.9, -.4] }], [H0.pa, 'bangga'], [H0.aw, 'licik', { look: [-.8, -.3] }]], 1);
  const fr = frostHook(lt);
  dapurK(ctx, t, cam, {
    k: { door, dial: v, frost: fr, cold: door * .6, mood: lt < H0.pa ? 'happy' : lt < H0.di + .1 ? 'kaget' : 'shiver', look: .5, shake: turning ? 1.5 : lt > H0.di ? 2 : 0, dialGlow: win(lt, -.3, ls(1), .2) * .8 },
    bx, fB, bExtra: Object.assign({ lean: walking ? -.08 : .04 }, wk ? { legs: wk.legs, bob: wk.bob * .6, footDir: wk.footDir } : {}),
    armsB: lt < -.6 ? (wk ? { L: armTo(bx, -1, bx - 70, 1080, 1), R: armTo(bx, -1, bx + 60, 1090, -1) } : idleArms(t)) : { L: armTo(bx, -1, hand[0], hand[1], 1), R: idleArms(t).R },
    front: c => { if (lt > -.6) handDot(c, hand[0], hand[1], 14); },
  });
  // sisipan tombol besar
  dialInset(ctx, v, win(lt, -.35, ls(1) + .3, .2), { x: 830, y: 440, r: 118 });
  sfxS(ctx, 'KREK', 760, 700, 70, win(lt, H0.mu, H0.pa, .1), '#fff', -.12);
  sfxS(ctx, 'KREK', 880, 740, 70, win(lt, H0.ku, H0.di, .1), '#fff', .1);
  tag(ctx, 'PALING DINGIN!', win(lt, H0.pa - .05, ls(1) + .3), '#9fe0ff', 540, 250, 100);
  sfxS(ctx, 'BRRR', 300, 640, 84, win(lt, H0.di + .1, ls(1) + .3), '#bfe6ff', -.08);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani nyindir: "Mau nyimpen sayur, atau bikin es batu?" Budi cuek: "Makin dingin, makin awet." =====
const T1 = { ny: wt(1, 'nyindir'), mau: wt(1, 'mau'), sa: wt(1, 'sayur'), es: wt(1, 'es'), cu: wt(1, 'cuek'), mk: wt(1, 'makin'), di: wt(1, 'dingin'), aw: wt(1, 'awet') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 700, y: 1060, z: 1.08 }], [ls(1) + .6, { x: 720, y: 1060, z: 1.04 }, easeOut], [T1.cu, { x: 680, y: 1070, z: 1.1 }, ease], [ls(2), { x: 640, y: 1080, z: 1.16 }, easeIn]]);
  const fr = lerp(.5, .65, inv(ls(1), ls(2), t)), turn = t > T1.cu;
  dapurK(ctx, t, cam, {
    k: { door: 1, dial: 7, frost: fr, frostOut: .25 * inv(ls(1), ls(2), t), mood: 'shiver', look: .6, shake: 1.5, cold: .8 },
    rx: 930, fR: EM(t, [[ls(1), 'curiga', { look: [-.8, 0] }], [T1.mau, 'sombong'], [T1.cu, 'datar', { look: [-.8, .1] }]], 2),
    armsR: { L: armTo(930, -1, 870, 1200, -1), R: armTo(930, -1, 880, 1215, 1) },
    bx: 600, bflip: turn ? 1 : -1, fB: EM(t, [[ls(1), 'bangga', { look: [-.6, -.2] }], [T1.cu, 'sombong', { look: [.8, 0] }], [T1.aw, 'bangga']], 3),
    armsB: turn ? { R: armTo(600, 1, lerp(680, 700, inv(T1.mk, T1.di, t)), lerp(1180, 1050, inv(T1.mk, T1.di, t)), -1), L: armTo(600, 1, 470, 1180, 1) } : { L: armTo(600, -1, DW[0] + 6, DW[1] + 8, 1), R: idleArms(t).R },
    front: c => {
      if (turn) { const h = [lerp(680, 700, inv(T1.mk, T1.di, t)), lerp(1180, 1050, inv(T1.mk, T1.di, t))]; handDot(c, h[0], h[1], 15); line(c, h[0], h[1], h[0] + 4, h[1] - 40, 12); }
      gelembung(c, 860, 650, 150, win(t, T1.sa - .1, T1.cu + .1, .2), [930, 980], g => {
        g.fillStyle = '#e9f7ff'; g.fillRect(700, 490, 320, 320);
        drawSawi(g, 860, 760, .5, { frozen: 1, t });
        rrect(g, 760, 540, 200, 220, 26); g.fillStyle = 'rgba(190,230,255,.55)'; g.fill(); g.lineWidth = 7; g.strokeStyle = KKP.iceDk; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.7)'; path(g, [[780, 560], [820, 560], [790, 640], [770, 640]]); g.fill();
      });
    },
  });
  sfxS(ctx, 'BRRR', 300, 620, 80, win(t, ls(1), T1.mau, .1), '#bfe6ff', -.08);
});

// ===== 2a Besok paginya, isinya beku semua. =====
const T2 = { be: wt(2, 'besok'), pa: wt(2, 'paginya'), is: wt(2, 'isinya'), bk: wt(2, 'beku'), se: wt(2, 'semua'), sw: wt(2, 'sawi'), ka: wt(2, 'kaku'), ky: wt(2, 'kayak'), ke: wt(2, 'kerupuk'), te: wt(2, 'telurnya'), re: wt(2, 'retak') };
SH(ls(2), T2.sw, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 420, y: 1060, z: 1.0 }], [T2.is, { x: 380, y: 1120, z: 1.25 }, ease], [T2.sw, { x: 360, y: 1180, z: 1.5 }, ease]]);
  const door = easeOut(inv(T2.is - .2, T2.bk, t));
  dapurK(ctx, t, cam, {
    k: { door, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .5, shake: 1.2, cold: door },
    bx: 620, fB: EM(t, [[ls(2), 'netral', { look: [-.8, -.2] }], [T2.bk, 'kaget', { look: [-.8, 0] }]], 4),
    armsB: { L: armTo(620, -1, lerp(560, 360, door), lerp(1200, 1260, door), 1), R: idleArms(t).R },
  });
  tag(ctx, 'BESOK PAGI', win(t, ls(2), T2.is + .4), '#fff', 540, 250, 100);
  tag(ctx, 'BEKU SEMUA', win(t, T2.bk, T2.sw + .2), '#9fe0ff', 540, 380, 96, .04);
});
// ===== 2b Sawi kaku kayak kerupuk, telurnya retak. =====
SH(T2.sw, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.sw, { x: 620, y: 1060, z: 1.3 }], [T2.ky, { x: 640, y: 1040, z: 1.36 }, easeOut], [T2.te, { x: 520, y: 1100, z: 1.32 }, ease], [ls(3), { x: 520, y: 1110, z: 1.3 }, ease]]);
  const knock = t > T2.ka - .05 && t < T2.te ? Math.max(0, Math.sin((t - T2.ka) * 15)) : 0;
  const hs = [800, 1190], kn = [lerp(880, 830, knock), lerp(1030, 1010, knock)];
  dapurK(ctx, t, cam, {
    k: { door: 1, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .7, shake: 1, cold: 1, sawi: null, eggs: { crack: inv(T2.te, T2.re + .2, t) } },
    bx: 640, bflip: 1, fB: EM(t, [[T2.sw, 'takjub', { look: [.6, -.5] }], [T2.ky, 'bangga', { look: [.6, -.5] }], [T2.te, 'kaget', { look: [-.8, .2] }]], 5),
    armsB: { R: armTo(640, 1, hs[0], hs[1], -1), L: armTo(640, 1, kn[0], kn[1], -1) },
    front: c => { sawiHand(c, hs[0], hs[1], .62, { frozen: 1, t }); handDot(c, kn[0], kn[1], 15);
      // telur retak: gelembung zoom
      gelembung(c, 270, 900, 150, win(t, T2.te - .1, ls(3) + .2, .2), [EGGW[0], EGGW[1] - 20], g => { g.fillStyle = '#e9f7ff'; g.fillRect(100, 730, 340, 340); drawTelurK(g, 190, 960, 2.2, { crack: inv(T2.te, T2.re + .3, t), frost: 1 }); });
    },
  });
  sfxS(ctx, 'TOK TOK', 900, 760, 84, win(t, T2.ka, T2.te), '#fff', .08);
  sfxS(ctx, 'KRAK', 330, 700, 80, win(t, T2.re - .05, ls(3) + .2), '#ff5a3c', -.1);
});

// ===== 3 Budi bangga: "Tuh kan, awet!" =====
const T3 = { ba: wt(3, 'bangga'), tu: wt(3, 'tuh'), aw: wt(3, 'awet') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 640, y: 1000, z: 1.25 }], [T3.tu, { x: 660, y: 980, z: 1.2 }, easeOut], [ls(4), { x: 680, y: 990, z: 1.26 }, ease]]);
  const up = easeOut(inv(ls(3), T3.tu, t)), hs = [lerp(800, 770, up), lerp(1190, 930, up)];
  dapurK(ctx, t, cam, {
    k: { door: 1, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .7, shake: 1, cold: 1, sawi: null, eggs: { crack: 1 } },
    rx: 960, fR: EM(t, [[ls(3), 'curiga', { look: [-.8, -.3] }]], 6),
    bx: 640, bflip: 1, fB: EM(t, [[ls(3), 'bangga', { look: [.3, -.7] }]], 7), bExtra: { headTilt: .08 },
    armsB: { R: armTo(640, 1, hs[0], hs[1], -1), L: armTo(640, 1, lerp(560, 520, up), lerp(1200, 930, up), 1) },
    front: c => { sawiHand(c, hs[0], hs[1], .62, { frozen: 1, t, rot: .1 * up });
      for (const [dx, dy, d] of [[-90, -160, 0], [110, -220, .15], [40, -320, .3]]) glint(c, hs[0] + dx, hs[1] + dy, 34, t, T3.tu + d, .5); },
  });
  tag(ctx, 'AWET!', win(t, T3.aw - .05, ls(4) + .2), '#7cf0a0', 540, 300, 130);
});

// ===== 4 Ibu ngambil sawinya buat dimasak. Begitu cair: lembek, bening, berair. Hancur di tangan. =====
const T4 = { ng: wt(4, 'ngambil'), sw: wt(4, 'sawinya'), di: wt(4, 'dimasak'), bg: wt(4, 'begitu'), ca: wt(4, 'cair'), le: wt(4, 'lembek'), be: wt(4, 'bening'), ba: wt(4, 'berair'), ha: wt(4, 'hancur'), ta: wt(4, 'tangan') };
const IXH = 620, IH = [800, 1235];
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 660, y: 1060, z: 1.1 }], [T4.bg, { x: 760, y: 1020, z: 1.45 }, ease], [T4.ha, { x: 770, y: 1060, z: 1.5 }, ease], [ls(5), { x: 760, y: 1070, z: 1.42 }, ease]]);
  const thaw = easeInOut(inv(T4.bg, T4.ca + .3, t));
  const so = { frozen: 1 - thaw, limp: easeOut(inv(T4.le - .1, T4.be + .2, t)), clear: inv(T4.be - .1, T4.ba, t), drip: inv(T4.ba - .1, T4.ba + .2, t), broken: easeIn(inv(T4.ha - .05, T4.ta + .3, t)), t };
  const steam = win(t, T4.bg, T4.le + .3, .2);
  dapurK(ctx, t, cam, {
    k: { door: 0, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .9, shake: 1 },
    ix: IXH, iflip: 1, fI: EM(t, [[ls(4), 'netral', { look: [.7, .3] }], [T4.le, 'kaget', { look: [.6, .4] }], [T4.ha, 'sadar', { look: [.6, .5] }]], 8),
    armsI: { R: armTo(IXH, 1, IH[0], IH[1], -1), L: armTo(IXH, 1, IH[0] - 40, IH[1] + 20, -1) },
    bx: 990, fB: EM(t, [[ls(4), 'bangga', { look: [-.8, .2] }], [T4.le, 'kaget', { look: [-.8, .3] }], [T4.ha, 'meringis']], 9),
    front: c => {
      // genangan air di lantai
      const pd = inv(T4.ba, ls(5), t); if (pd > 0) { ellipse(c, IH[0] + 10, FT + 6, 140 * pd, 22 * pd); c.fillStyle = 'rgba(120,200,255,.55)'; c.fill(); c.lineWidth = 4; c.strokeStyle = KKP.waterDk; c.stroke(); }
      sawiHand(c, IH[0], IH[1], .62, so); handDot(c, IH[0] - 40, IH[1] + 20, 15);
      if (steam > 0) { c.save(); c.globalAlpha = steam * .6; for (let i = 0; i < 4; i++) puff(c, IH[0] - 60 + i * 40, IH[1] - 120 - ((t * 60 + i * 30) % 90), 26, t, '#ffffff', 3 + i); c.restore(); }
      // potongan daun jatuh ke lantai
      const br = inv(T4.ha, ls(5), t); if (br > 0) for (let i = 0; i < 3; i++) { const y = lerp(IH[1] - 60, FT - 6, easeIn(clamp(br * 1.6 - i * .2))); ellipse(c, IH[0] - 70 + i * 70, y, 26, 12, .4 * i); c.fillStyle = KKP.leafLimp; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); }
    },
  });
  // ikon waktu mencair (jam pasir)
  const kj = win(t, T4.bg - .1, T4.le + .2, .15);
  if (kj > 0) scr(ctx, c => { c.save(); c.globalAlpha = kj; c.translate(860, 470); c.rotate(Math.PI * inv(T4.bg, T4.le, t)); path(c, [[-50, -70], [50, -70], [0, 0], [50, 70], [-50, 70], [0, 0]]); fillStroke(c, '#fff7e0', 7); c.restore(); });
  tag(ctx, 'LEMBEK', win(t, T4.le - .05, T4.be + .2), '#c9e38a', 540, 250, 96, -.04);
  tag(ctx, 'BERAIR', win(t, T4.ba - .05, T4.ha + .1), '#9fd8ff', 540, 250, 96, .04);
  tag(ctx, 'HANCUR', win(t, T4.ha - .05, ls(5) + .2), '#ff5a3c', 540, 250, 110, -.04);
});

// ===== 5a Budi nyalahin sawinya: "Murah sih." =====
const T5 = { ny: wt(5, 'nyalahin'), sw: wt(5, 'sawinya'), mu: wt(5, 'murah'), si: wt(5, 'sih'), dia: wt(5, 'dia'), be: wt(5, 'beli'), pa: wt(5, 'paling'), ma: wt(5, 'mahal') };
SH(ls(5), T5.dia, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 820, y: 1040, z: 1.3 }], [T5.mu, { x: 840, y: 1030, z: 1.38 }, easeOut], [T5.dia, { x: 850, y: 1040, z: 1.42 }, ease]]);
  const pt = easeOut(inv(T5.ny, T5.sw, t));
  dapurK(ctx, t, cam, {
    k: { door: 0, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .9, shake: 1 },
    ix: IXH, iflip: 1, fI: EM(t, [[ls(5), 'datar', { look: [.8, 0] }]], 10),
    armsI: { R: armTo(IXH, 1, IH[0], IH[1], -1), L: armTo(IXH, 1, IH[0] - 40, IH[1] + 20, -1) },
    bx: 990, fB: EM(t, [[ls(5), 'curiga', { look: [-.8, .3] }], [T5.mu, 'sombong', { look: [-.7, .2] }]], 11),
    armsB: { R: armTo(990, -1, lerp(930, 860, pt), lerp(1200, 1120, pt), 1), L: t > T5.mu ? armTo(990, -1, 1060, 1060, -1) : idleArms(t).L },
    front: c => { ellipse(c, IH[0] + 10, FT + 6, 140, 22); c.fillStyle = 'rgba(120,200,255,.55)'; c.fill(); sawiHand(c, IH[0], IH[1], .62, { limp: 1, clear: 1, drip: .6, broken: 1, t }); handDot(c, IH[0] - 40, IH[1] + 20, 15);
      if (pt > .5) { const h = [lerp(930, 860, pt), lerp(1200, 1120, pt)]; line(c, h[0], h[1], h[0] - 36, h[1] - 6, 10); } },
  });
  tag(ctx, 'MURAH SIH', win(t, T5.mu - .05, T5.dia + .2), '#ffd23a', 540, 270, 100, -.05);
});
// ===== 5b Dia beli yang paling mahal. =====
SH(T5.dia, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.dia, { x: 760, y: 980, z: 1.3 }], [T5.pa, { x: 740, y: 960, z: 1.38 }, easeOut], [ls(6), { x: 720, y: 980, z: 1.42 }, ease]]);
  const bxp = kf(t, [[T5.dia, 1150], [T5.be + .3, 720, easeOut]]), wk = t < T5.be + .3 ? walkCycle(1150 - bxp, S, -1) : null, hs = [bxp - 160, lerp(1200, 1010, easeOut(inv(T5.pa - .2, T5.ma, t)))];
  dapurK(ctx, t, cam, {
    k: { door: 0, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .8, shake: 1, dialGlow: win(t, T5.ma, ls(6) + .2) },
    bx: bxp, fB: EM(t, [[T5.dia, 'bangga', { look: [-.6, -.3] }]], 12), bExtra: wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {},
    armsB: { R: armTo(bxp, -1, hs[0], hs[1], 1), L: wk ? wk.arms.L : idleArms(t).L },
    front: c => { sawiHand(c, hs[0], hs[1], .62, { crisp: .8, t, tag: inv(T5.pa - .1, T5.ma, t) });
      for (const [dx, dy, d] of [[-70, -200, 0], [90, -260, .2]]) glint(c, hs[0] + dx, hs[1] + dy, 30, t, T5.ma + d, .5); },
  });
});

// ===== 6 Besoknya, sama. Lembek. Kaleng soda Budi malah jebol. =====
const T6 = { be: wt(6, 'besoknya'), sa: wt(6, 'sama'), le: wt(6, 'lembek'), ka: wt(6, 'kaleng'), so: wt(6, 'soda'), ma: wt(6, 'malah'), je: wt(6, 'jebol') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 680, y: 1000, z: 1.3 }], [T6.le, { x: 690, y: 1000, z: 1.38 }, easeOut], [T6.ka, { x: 470, y: 1110, z: 1.7 }, ease], [ls(7), { x: 470, y: 1110, z: 1.62 }, ease]]);
  const hs = [820, 1235], limp = easeOut(inv(T6.sa, T6.le + .3, t)), bulge = inv(T6.so, T6.je, t), burst = inv(T6.je, T6.je + .4, t);
  dapurK(ctx, t, cam, {
    k: { door: 1, dial: 7, frost: 1, frostOut: .9, mood: 'shiver', look: .4, shake: 1, cold: 1, can: { bulge, burst, t } },
    bx: 680, bflip: 1, fB: EM(t, [[ls(6), 'netral', { look: [.5, -.4] }], [T6.le, 'sadar', { look: [.5, -.3] }], [T6.je, 'kaget', { look: [-.9, .1] }]], 13),
    armsB: { R: armTo(680, 1, hs[0], hs[1], -1), L: idleArms(t).L },
    front: c => { sawiHand(c, hs[0], hs[1], .62, { limp, clear: limp * .8, drip: limp, t, tag: 1 });
      if (burst > 0) { c.save(); c.globalAlpha = clamp(1 - inv(T6.je + .3, ls(7), t)) * .9; for (let i = 0; i < 8; i++) { const a = -.9 + i * .22, r = 40 + burst * 160; circle(c, CANW[0] + 30 + Math.cos(a) * r, CANW[1] - 60 + Math.sin(a) * r * .6, 10 - i * .6); c.fillStyle = i % 2 ? KKP.foam : KKP.foamHi; c.fill(); } c.restore(); } },
  });
  tag(ctx, 'BESOKNYA', win(t, ls(6), T6.le), '#fff', 540, 250, 100);
  sfxS(ctx, 'PSSHH!', 700, 640, 110, win(t, T6.je, ls(7) + .2), '#ffd23a', -.1);
});

// ===== 7 Dan mesin kulkasnya nyala terus, nggak pernah istirahat. =====
const T7 = { me: wt(7, 'mesin'), ku: wt(7, 'kulkasnya'), ny: wt(7, 'nyala'), te: wt(7, 'terus'), ng: wt(7, 'nggak'), is: wt(7, 'istirahat') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 420, y: 1120, z: 1.3 }], [T7.ny, { x: 430, y: 1110, z: 1.38 }, easeOut], [ls(8), { x: 440, y: 1100, z: 1.45 }, ease]]);
  const run = inv(ls(7), T7.me + .2, t), hrs = 7 + (t - ls(7)) * 6;
  dapurK(ctx, t, cam, { jam: hrs, fast: 1,
    k: { door: 0, dial: 7, frostOut: .9, mood: t < T7.ng ? 'shiver' : 'tired', look: .3, run },
  });
  scr(ctx, c => { const k = win(t, T7.ny - .1, ls(8) + .3, .2); if (k > 0) { c.save(); c.globalAlpha = clamp(k * 3); drawKwhMeter(c, 860, 1640, .9 * (.8 + .2 * backOut(k)), 1200 + (t - T7.ny) * 340, t * 3); c.restore(); } });
  sfxS(ctx, 'NGUUUNG', 330, 1640, 84, win(t, T7.me, ls(8) + .2), '#fff', -.06);
  tag(ctx, 'NONSTOP', win(t, T7.te, ls(8) + .2), '#ff9a2e', 540, 270, 100, .04);
});

// ===== 8 Rani muter angkanya balik ke tengah, sawi baru ditaruh di laci sayur. =====
const T8 = { mu: wt(8, 'muter'), an: wt(8, 'angkanya'), ba: wt(8, 'balik'), te: wt(8, 'tengah'), sw: wt(8, 'sawi'), dt: wt(8, 'ditaruh'), la: wt(8, 'laci'), sy: wt(8, 'sayur') };
const RH = 650;
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 520, y: 1040, z: 1.3 }], [T8.te, { x: 500, y: 1080, z: 1.3 }, ease], [T8.la, { x: 420, y: 1200, z: 1.4 }, ease], [ls(9), { x: 420, y: 1210, z: 1.42 }, ease]]);
  const v = lerp(7, 4, easeInOut(inv(T8.mu, T8.te, t))), door = easeOut(inv(T8.sw - .3, T8.dt, t)), put = easeInOut(inv(T8.dt, T8.sy, t));
  const melt = inv(T8.ba, ls(9), t);
  const onDial = t < T8.sw - .2;
  const sH = [lerp(560, DRAWER[0] + 40, put), lerp(1260, DRAWER[1] - 20, put)];
  dapurK(ctx, t, cam, {
    k: { door, dial: v, frost: 0, frostOut: .9 * (1 - melt), mood: t < T8.te ? 'tired' : 'calm', look: .6, sawi: put >= 1 ? { t, crisp: .3 } : null, sawiPos: [KG.sawi[0], KG.sawi[1]] },
    rx: RH, fR: EM(t, [[ls(8), 'datar', { look: [-.8, -.4] }], [T8.te, 'lega'], [T8.sw, 'netral', { look: [-.8, .5] }]], 14),
    armsR: onDial ? { L: armTo(RH, -1, DW[0] + 6, DW[1] + 8, 1), R: idleArms(t).R } : { L: armTo(RH, -1, put < 1 ? sH[0] : 470, put < 1 ? sH[1] : 1200, 1), R: idleArms(t).R },
    front: c => { if (onDial) handDot(c, DW[0] + 6, DW[1] + 8, 14); else if (put < 1) { drawSawi(c, sH[0], sH[1], .6, { rot: lerp(0, Math.PI / 2, put), t, crisp: .5 }); handDot(c, sH[0], sH[1]); } },
  });
  dialInset(ctx, v, win(t, ls(8), T8.sw + .2, .2), { x: 830, y: 440, r: 118, mark: inv(T8.te - .1, T8.te + .2, t), markV: 4 });
  sfxS(ctx, 'FIUUH', 300, 420, 80, win(t, T8.te, T8.sw + .2), '#fff', -.08);
});

// ===== 9 Hari ketujuh, sawinya masih renyah. =====
const T9 = { ha: wt(9, 'hari'), ke: wt(9, 'ketujuh'), sw: wt(9, 'sawinya'), ma: wt(9, 'masih'), re: wt(9, 'renyah') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 720, y: 1040, z: 1.32 }], [T9.sw, { x: 730, y: 1020, z: 1.45 }, easeOut], [ls(10), { x: 740, y: 1000, z: 1.6 }, ease]]);
  const hs = [760, 1120], snap = inv(T9.re, T9.re + .2, t);
  dapurK(ctx, t, cam, {
    k: { door: 1, dial: 4, frost: 0, mood: 'calm', look: .8, sawi: null },
    rx: 660, rflip: 1, fR: EM(t, [[ls(9), 'bangga', { look: [.6, -.3] }]], 15),
    armsR: { R: armTo(660, 1, hs[0], hs[1], -1), L: armTo(660, 1, hs[0] - 10, hs[1] - 150 + snap * 10, -1) },
    bx: 1010, fB: EM(t, [[ls(9), 'takjub', { look: [-.8, 0] }]], 16),
    front: c => { sawiHand(c, hs[0], hs[1], .62, { crisp: 1, t, broken: 0 }); handDot(c, hs[0] - 10, hs[1] - 150 + snap * 10, 15);
      for (const [dx, dy, d] of [[-60, -230, 0], [80, -180, .15], [10, -320, .3]]) glint(c, hs[0] + dx, hs[1] + dy, 32, t, T9.ma + d, .45); },
  });
  scr(ctx, c => drawKalK(c, 250, 470, .9, ['HARI', '7'], win(t, ls(9), ls(10) + .3, .2)));
  sfxS(ctx, 'KRES!', 760, 640, 110, win(t, T9.re, ls(10) + .2), '#7cf0a0', .08);
});

// ===== 10 Jadi begini. Sayur itu hampir semuanya air, disimpan di kantong-kantong kecil. (dunia mikro) =====
const T10 = { ja: wt(10, 'jadi'), bg: wt(10, 'begini'), sy: wt(10, 'sayur'), ha: wt(10, 'hampir'), se: wt(10, 'semuanya'), ai: wt(10, 'air'), ds: wt(10, 'disimpan'), ka: wt(10, 'kantongkantong'), ke: wt(10, 'kecil') };
const M0 = wt(10, 'sayur') - .05;
// 10a: daun sawi besar, kamera menyelam
const LEAF = [540, 1250];
SH(ls(10), M0, { tr: 'portal', zoomOut: { x: 540, y: 1290, r: 120 } }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#dff5d6'; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[ls(10), { x: 540, y: 960, z: 1 }], [M0, { x: 540, y: 960, z: 1.02 }, easeIn]], 1);
  applyCam(ctx, cam, 1);
  drawSawi(ctx, 540, 1720, 2.0, { crisp: .4, t });
  scr(ctx, c => { c.beginPath(); c.arc(540, 1290, 120, 0, TAU); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); });
});
// 10b: jaringan sel
SH(M0, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cam = CKS(t, [[M0, { x: 540, y: 960, z: 1.5 }], [T10.ai, { x: 540, y: 960, z: 1.2 }, easeOut], [T10.ka, { x: 540, y: 960, z: 1.05 }, ease], [ls(11), { x: 540, y: 960, z: 1.0 }, ease]], 1);
  applyCam(ctx, cam, 1);
  const gk = win(t, T10.ka - .05, ls(11) + .3, .25);
  mikroSawiBG(ctx, t, { hi: (r, c) => (r + c) % 3 === 0, glowK: gk * (.6 + .4 * Math.sin(t * 8)) });
  // tetes air besar = AIR
  const ka = win(t, T10.ai - .1, T10.ds + .2, .2);
  if (ka > 0) scr(ctx, c => { c.save(); c.globalAlpha = ka; drawTetesK(c, 540, 600, 70 * backOut(ka), 1); c.restore(); });
  tag(ctx, 'AIR', win(t, T10.ai - .05, T10.ds + .2), '#9fd8ff', 540, 380, 110);
  tag(ctx, 'KANTONG KECIL', win(t, T10.ka - .05, ls(11) + .2), '#fff', 540, 300, 96);
});

// ===== 11 Di bawah nol derajat, airnya jadi es. Esnya mengembang dan tajam, kantongnya robek. =====
const T11 = { di: wt(11, 'di'), ba: wt(11, 'bawah'), no: wt(11, 'nol'), de: wt(11, 'derajat'), ai: wt(11, 'airnya'), ja: wt(11, 'jadi'), es: wt(11, 'es'), en: wt(11, 'esnya'), me: wt(11, 'mengembang'), ta: wt(11, 'tajam'), ka: wt(11, 'kantongnya'), ro: wt(11, 'robek') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cam = CKS(t, [[ls(11), { x: 540, y: 960, z: 1.0 }], [T11.ai, { x: 560, y: 980, z: 1.2 }, ease], [T11.me, { x: 600, y: 1000, z: 1.6 }, ease], [T11.ro, { x: 610, y: 1010, z: 1.9 }, ease], [ls(12), { x: 610, y: 1010, z: 1.85 }, ease]], 1);
  const shk = t > T11.ro ? Math.sin(t * 60) * 6 * (1 - inv(T11.ro, T11.ro + .5, t)) : 0;
  applyCam(ctx, Object.assign({}, cam, { x: cam.x + shk }), 1);
  const ice = easeOut(inv(T11.ja - .1, T11.es + .3, t)), spike = easeInOut(inv(T11.me - .1, T11.ta + .3, t)), tear = easeOut(inv(T11.ro - .1, T11.ro + .25, t));
  mikroSawiBG(ctx, t, { ice, spike, tear });
  // lapisan dingin biru
  scr(ctx, c => { const k = inv(T11.no - .2, T11.de + .3, t); if (k > 0) { c.fillStyle = `rgba(90,160,240,${.22 * k})`; c.fillRect(0, 0, W, H); } });
  // termometer turun di bawah nol
  scr(ctx, c => { const k = win(t, ls(11), T11.en + .3, .2); if (k > 0) { c.save(); c.globalAlpha = clamp(k * 3); drawTermoK(c, 170, 560, .8, lerp(4, -5, easeInOut(inv(T11.ba, T11.de + .2, t)))); c.restore(); } });
  tag(ctx, 'NOL DERAJAT', win(t, T11.no - .05, T11.ai), '#9fe0ff', 620, 280, 92, .04);
  tag(ctx, 'JADI ES', win(t, T11.es - .1, T11.en + .1), '#fff', 540, 280, 110);
  tag(ctx, 'TAJAM', win(t, T11.ta - .05, T11.ka), '#bfe6ff', 540, 280, 120, -.06);
  sfxS(ctx, 'KREEK!', 540, 300, 120, win(t, T11.ro - .05, ls(12) + .2), '#ff5a3c', -.08);
});

// ===== 12a Begitu cair, airnya bocor keluar, sayurnya lembek dan cepat busuk. =====
const T12 = { bg: wt(12, 'begitu'), ca: wt(12, 'cair'), ai: wt(12, 'airnya'), bo: wt(12, 'bocor'), ke: wt(12, 'keluar'), sy: wt(12, 'sayurnya'), le: wt(12, 'lembek'), ce: wt(12, 'cepat'), bu: wt(12, 'busuk'), ky: wt(12, 'kayak'), ka: wt(12, 'kaleng'), bd: wt(12, 'budi'), is: wt(12, 'isinya'), bk: wt(12, 'beku'), kl: wt(12, 'kalengnya'), je: wt(12, 'jebol') };
SH(ls(12), T12.ky, { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cam = CKS(t, [[ls(12), { x: 610, y: 1010, z: 1.7 }], [T12.bo, { x: 580, y: 990, z: 1.35 }, ease], [T12.le, { x: 540, y: 960, z: 1.1 }, ease], [T12.ky, { x: 540, y: 960, z: 1.0 }, ease]], 1);
  applyCam(ctx, cam, 1);
  const ice = 1 - easeOut(inv(T12.bg, T12.ca + .3, t)), leak = easeOut(inv(T12.bo - .1, T12.ke + .4, t)), sag = easeInOut(inv(T12.le - .1, T12.ce, t)), rot2 = inv(T12.ce, T12.bu + .3, t);
  mikroSawiBG(ctx, t, { ice, spike: ice, tear: 1, leak, sag, rot2 });
  tag(ctx, 'BOCOR', win(t, T12.bo - .05, T12.sy), '#9fd8ff', 540, 280, 110);
  tag(ctx, 'LEMBEK', win(t, T12.le - .05, T12.ce), '#c9e38a', 540, 280, 110, .04);
  tag(ctx, 'CEPAT BUSUK', win(t, T12.ce - .05, T12.ky + .2), '#d8b36a', 540, 280, 100, -.04);
});
// ===== 12b Kayak kaleng soda Budi: isinya beku, kalengnya jebol. =====
SH(T12.ky, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#cfeefb'); g.addColorStop(1, '#9fd2ef'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[T12.ky, { x: 540, y: 960, z: 1.0 }], [T12.je, { x: 540, y: 980, z: 1.08 }, ease], [ls(13), { x: 540, y: 980, z: 1.05 }, ease]], 1);
  applyCam(ctx, cam, 1);
  const cut = inv(T12.is - .1, T12.bk, t), bulge = inv(T12.bk, T12.je, t), burst = inv(T12.je, T12.je + .35, t);
  drawKaleng(ctx, 360, 1240, 4.2, { cut, bulge, burst, t, frost: cut });
  // satu kantong sel di sebelahnya: sama-sama jebol
  drawSelK(ctx, 830, 900, 300, 220, { ice: 1, spike: bulge, tear: burst, t, seed: 3 });
  text(ctx, '=', 640, 935, 120, '#fff', INK, 10);
  tag(ctx, 'ISINYA BEKU', win(t, T12.is - .05, T12.kl), '#9fe0ff', 540, 300, 100);
  sfxS(ctx, 'JEBOL!', 560, 420, 130, win(t, T12.je - .05, ls(13) + .2), '#ff5a3c', -.08);
});

// ===== 13 Cukup angka tengah: dingin, tapi nggak beku. =====
const T13 = { cu: wt(13, 'cukup'), an: wt(13, 'angka'), te: wt(13, 'tengah'), di: wt(13, 'dingin'), ta: wt(13, 'tapi'), ng: wt(13, 'nggak'), bk: wt(13, 'beku') };
SH(ls(13), ls(14), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(13), { x: 430, y: 1000, z: 1.0 }], [ls(14), { x: 430, y: 980, z: 1.06 }, ease]]);
  dapurK(ctx, t, cam, { k: { door: 0, dial: 4, mood: 'calm', look: .2 } });
  scr(ctx, c => { c.fillStyle = 'rgba(20,30,60,.35)'; c.fillRect(0, 0, W, H); });
  dialInset(ctx, 4, win(t, ls(13), ls(14) + .3, .2), { x: 560, y: 440, r: 160, mark: inv(T13.te - .1, T13.te + .2, t), markV: 4 });
  scr(ctx, c => {
    const k1 = win(t, T13.di - .1, ls(14) + .3, .2); if (k1 > 0) { c.save(); c.globalAlpha = clamp(k1 * 3); drawTermoK(c, 270, 1180, .75, 4); c.restore(); popText(c, '✓', 380, 1000, 120, k1, KKP.ok, INK, 0); }
    const k2 = win(t, T13.ng - .1, ls(14) + .3, .2); if (k2 > 0) { c.save(); c.globalAlpha = clamp(k2 * 3); drawSawi(c, 780, 1260, .75, { crisp: 1, t }); c.restore(); popText(c, 'NGGAK BEKU', 780, 980, 70, k2, '#7cf0a0', INK, -.04); }
  });
});

// ===== 14a Seminggu kemudian, kulkasnya beku lagi. =====
const T14 = { se: wt(14, 'seminggu'), ke: wt(14, 'kemudian'), ku: wt(14, 'kulkasnya'), bk: wt(14, 'beku'), la: wt(14, 'lagi'), te: wt(14, 'ternyata') };
SH(ls(14), T14.te, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(14), { x: 500, y: 1060, z: 1.05 }], [T14.bk, { x: 480, y: 1060, z: 1.2 }, ease], [T14.te, { x: 470, y: 1060, z: 1.26 }, ease]]);
  const door = easeOut(inv(T14.ku - .2, T14.bk, t));
  dapurK(ctx, t, cam, {
    k: { door, dial: 7, frost: 1, frostOut: 1, mood: 'shiver', look: .6, shake: 1.5, cold: door, eggs: { crack: 1 } },
    rx: 640, fR: EM(t, [[ls(14), 'netral', { look: [-.8, -.2] }], [T14.bk, 'kaget', { look: [-.8, 0] }]], 17),
    armsR: { L: armTo(640, -1, lerp(560, 360, door), lerp(1200, 1260, door), 1), R: idleArms(t).R },
  });
  dialInset(ctx, 7, win(t, T14.bk, T14.te + .2, .15), { x: 830, y: 440, r: 110 });
  tag(ctx, 'SEMINGGU KEMUDIAN', win(t, ls(14), T14.ku + .2), '#fff', 540, 250, 84);
  sfxS(ctx, 'BEKU LAGI?!', 520, 360, 96, win(t, T14.bk, T14.te + .2), '#9fe0ff', -.06);
});
// ===== 14b LOOP: Ternyata diam-diam, -> hook dengan waktu negatif (Budi mengendap ke kulkas), frame terakhir = frame 0 =====
SH(T14.te, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));
