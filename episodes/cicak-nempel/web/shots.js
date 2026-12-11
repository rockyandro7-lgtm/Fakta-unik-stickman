// ---------- Fakta Unik: "Cicak jalan terbalik di langit-langit, kok nggak jatuh?" (~66 dtk, tanpa CTA) ----------
// Resep v8 (11-12-2026): hewan kecil di rumah. Keyakinan umum: kakinya berlem (Budi) / menyedot (Rani). Jawaban: bulu halus bercabang, lepas digulung.
// Latar: ruang tengah malam (rumahBG env_jemur) + plafon (env_cicakn). Cicak tampak samping baru (drawCicakS), tampak atas dari env_cicak.
// Loop: shot terakhir = hook dengan waktu negatif (kamera turun dari plafon, cicak masuk dari kanan), frame terakhir = frame 0.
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
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };

const FT = JL.feet, S = 600, CEIL = CN.ceil;
const armTo = (px, flip, wx, wy, bend = 1, py = FT) => reach(px, py, S, flip, wx, wy, bend);
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.35, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const BX = CN.budi, RX = CN.rani, IX = CN.ibu, HK = CN.hookW;

// ===== ruang tengah malam + plafon. o: { fB, armsB, bx, bExtra, bflip, fR, armsR, rx, rExtra, fI, armsI, ix, iExtra, wall, ceil, front, lamp }
function ruang(ctx, t, cam, o = {}) {
  rumahBG(ctx, t, cam, { rain: 0, night: .55, jam: 8 });
  drawPlafon(ctx, t, { lamp: o.lamp });
  if (o.ceil) o.ceil(ctx);
  if (o.wall) o.wall(ctx);
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, 1, o.iExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, 1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.bflip || -1, o.bExtra || {});
  if (o.front) o.front(ctx);
}
// ===== cicak di plafon: posisi x(t) (lari ke kiri lalu melambat, berhenti di CX_STOP). Aman untuk t negatif.
const V0 = 260, TSTOP = 2.6, CX0 = 720, CX_STOP = CX0 - V0 * TSTOP / 2;
const cicakX = lt => lt < 0 ? CX0 - V0 * lt : lt < TSTOP ? CX0 - (V0 * lt - V0 * lt * lt / (2 * TSTOP)) : CX_STOP;
const cicakPlafon = (c, lt, o = {}) => { const x = cicakX(lt), d = CX0 + 2000 - x; drawCicakS(c, x, CEIL + 22, 1.6, Object.assign({ t: lt, hang: true, flip: -1, walk: lt < TSTOP - .15 ? 1 : 0, ph: d / 150 }, o)); };

// ===== 0 HOOK: Cicak ini lari terbalik di langit-langit, dan nggak pernah jatuh =====
const H0 = { la: wt(0, 'lari'), te: wt(0, 'terbalik'), lg: wt(0, 'langitlangit'), ng: wt(0, 'nggak'), ja: wt(0, 'jatuh') };
const cam0 = lt => CKS(lt, [[-2.2, { x: 900, y: 520, z: 1.9 }], [-1.0, { x: 800, y: 600, z: 1.6 }, ease], [0, { x: 600, y: 660, z: 1.42 }, easeOut], [H0.te, { x: 560, y: 660, z: 1.45 }, ease], [H0.ja, { x: 540, y: 700, z: 1.3 }, ease], [ls(1), { x: 520, y: 760, z: 1.2 }, ease]], 1.5);
function hookScene(ctx, lt, t) {
  const cam = cam0(lt), catchK = easeOut(inv(H0.ng - .2, H0.ja, lt));
  const cx = cicakX(lt);
  ruang(ctx, t, cam, {
    ceil: c => cicakPlafon(c, lt),
    fB: EM(lt, [[-9, 'takjub', { look: [.3, -.9] }], [H0.ng - .1, 'cemas', { look: [.2, -.9] }]], 1), bExtra: { headTilt: .12 },
    armsB: catchK > 0 ? { L: armTo(BX, -1, BX - 170, lerp(1240, 860, catchK), 1), R: armTo(BX, -1, BX + 150, lerp(1240, 860, catchK), 1) } : idleArms(t),
    front: c => {
      // garis jatuh bayangan (nggak terjadi)
      const k = win(lt, H0.ng, ls(1) + .2);
      if (k > 0) { c.save(); c.globalAlpha = k * .8; c.setLineDash([16, 14]); line(c, cx + 20, CEIL + 120, cx + 20, 900, 8, '#fff'); c.setLineDash([]); c.restore();
        popText(c, '?', cx + 90, 760, 120, k, '#ffd23a', INK, .1); }
    },
  });
  sfxS(ctx, 'TAP TAP TAP', 640, 860, 76, win(lt, -1.5, H0.ng), '#fff', -.06);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Budi yakin: "Kakinya pasti ada lemnya." =====
const T1 = { ya: wt(1, 'yakin'), ka: wt(1, 'kakinya'), le: wt(1, 'lemnya') };
function gelembung(ctx, x, y, r, k, tailTo, draw) {
  if (k <= 0) return; const sc = backOut(clamp(k)); ctx.save();
  if (tailTo) { const [tx, ty] = tailTo; for (const [q, rr] of [[.55, 22], [.75, 14]]) { circle(ctx, lerp(x, tx, q), lerp(y, ty, q), rr * sc); fillStroke(ctx, '#fff8e6', 6); } }
  ctx.translate(x, y); ctx.scale(sc, sc); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff8e6', 9); ctx.save(); circle(ctx, 0, 0, r - 8); ctx.clip(); ctx.translate(-x, -y); draw(ctx); ctx.restore(); ctx.restore();
}
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 520, y: 820, z: 1.15 }], [ls(1) + .6, { x: 560, y: 830, z: 1.1 }, easeOut], [ls(2), { x: 600, y: 840, z: 1.18 }, easeIn]]);
  const pt = easeOut(inv(T1.ya, T1.ya + .3, t));
  ruang(ctx, t, cam, {
    ceil: c => cicakPlafon(c, 9, { walk: 0 }),
    fB: EM(t, [[ls(1), 'curiga', { look: [.4, -.8] }], [T1.ya, 'bangga']], 2), bExtra: { headTilt: -.05 },
    armsB: { R: armTo(BX, -1, lerp(BX - 80, BX - 190, pt), lerp(1240, 900, pt), 1), L: idleArms(t).L },
    front: c => gelembung(c, 820, 600, 180, inv(T1.ka - .1, T1.ka + .2, t), [BX + 40, 960], g => {
      g.fillStyle = '#efe6d6'; g.fillRect(640, 380, 400, 420);
      drawTelapak(g, 820, 520, .68, { rot: Math.PI });
      tetesLem(g, 820, 650, 170, inv(T1.le - .2, T1.le + .3, t), t);
      drawLem(g, 900, 700, .55, -.5, inv(T1.le - .2, T1.le + .2, t));
    }),
  });
});

// ===== 2 Rani nyela: "Ngaco. Kakinya nyedot, kayak gantungan di kamar mandi." =====
const T2 = { ny: wt(2, 'nyela'), ng: wt(2, 'ngaco'), ka: wt(2, 'kakinya'), se: wt(2, 'nyedot'), ga: wt(2, 'gantungan'), ma: wt(2, 'mandi') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 300, y: 900, z: 1.2 }], [ls(2) + .6, { x: 340, y: 900, z: 1.12 }, easeOut], [T2.ga, { x: 380, y: 920, z: 1.2 }, ease], [ls(3), { x: 400, y: 930, z: 1.28 }, easeIn]]);
  const up = easeOut(inv(T2.ga - .3, T2.ga + .1, t)), hold = [lerp(RX + 120, RX + 150, up), lerp(1250, 1000, up)];
  ruang(ctx, t, cam, {
    ceil: c => cicakPlafon(c, 9, { walk: 0 }),
    fR: EM(t, [[ls(2), 'datar', { look: [.8, -.2] }], [T2.ng, 'sombong'], [T2.ga, 'bangga']], 3),
    armsR: { R: armTo(RX, 1, hold[0], hold[1], -1), L: idleArms(t).L },
    fB: EM(t, [[ls(2), 'bangga'], [T2.ng, 'kaget', { look: [-.7, 0] }], [T2.se, 'curiga', { look: [-.8, -.2] }]], 4),
    front: c => {
      drawGantungan(c, hold[0] + 10, hold[1] - 60, .65, { rot: -.2 });
      gelembung(c, 150, 560, 170, inv(T2.se - .1, T2.se + .2, t), [RX - 20, 960], g => {
        g.fillStyle = '#efe6d6'; g.fillRect(-30, 380, 380, 380);
        drawTelapak(g, 150, 560, .5, { rot: Math.PI });
        const k = inv(T2.ka, T2.se + .3, t);
        for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .42 + Math.PI, px = 150 + Math.cos(a) * 80 * .5 * 2, py = 560 + Math.sin(a) * 80 * .5 * 2; circle(g, px, py, 18 * k); g.fillStyle = CNP.cup; g.fill(); g.lineWidth = 4; g.strokeStyle = CNP.cupLn; g.stroke(); }
      });
    },
  });
  sfxS(ctx, 'NGACO!', 300, 520, 100, win(t, T2.ng, T2.ka + .2), '#ff5a3c', -.1);
});

// ===== 3a Budi ngintip jejak cicak di kaca jendela pakai kaca pembesar. =====
const T3 = { ng: wt(3, 'ngintip'), je: wt(3, 'jejak'), ka: wt(3, 'kaca'), pe: wt(3, 'pembesar'), be: wt(3, 'bersih'), le: wt(3, 'lem'), sk: wt(3, 'sekali') };
const BXW = 820, LENS = [975, 925], LR = .85;
const lensGrip = () => [LENS[0] + Math.cos(Math.PI / 2 + .3) * 150 * LR, LENS[1] + Math.sin(Math.PI / 2 + .3) * 150 * LR];
const cam3 = t => CKS(t, [[ls(3), { x: 820, y: 920, z: 1.25 }], [T3.je, { x: 860, y: 900, z: 1.35 }, easeOut], [T3.pe, { x: 940, y: 920, z: 1.8 }, ease], [T3.be, { x: 965, y: 925, z: 2.4 }, easeIn]], 1);
function jejakKaca(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = k * .5; for (const [x, y] of [[CN.glassSpot[0] - 30, CN.glassSpot[1] + 10], [CN.glassSpot[0] + 26, CN.glassSpot[1] - 30], [1040, 760], [990, 700]]) { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5; circle(c, x + Math.cos(a) * 14, y + Math.sin(a) * 14, 4); c.fillStyle = 'rgba(255,255,255,.8)'; c.fill(); } } c.restore(); }
SH(ls(3), T3.be, { tr: 'portal', zoomOut: (() => { const p = toScreen(cam3(T3.be), LENS[0], LENS[1]); return { x: p[0], y: p[1], r: 68 * LR * 2.4 }; })() }, (ctx, lt, t) => {
  const cam = cam3(t), g = lensGrip(), up = easeOut(inv(ls(3), T3.ka, t));
  ruang(ctx, t, cam, {
    wall: c => { jejakKaca(c, 1); drawCicakB(c, 1060, lerp(780, 650, inv(ls(3), T3.be, t)), .55, { t, walk: 1, rot: 0 }); },
    bx: BXW, bflip: 1, fB: EM(t, [[ls(3), 'curiga', { look: [.8, -.3] }], [T3.pe, 'curiga', { look: [.9, -.5], eyeR: .05 }]], 5), bExtra: { headTilt: .1 },
    armsB: { R: armTo(BXW, 1, lerp(BXW + 120, g[0], up), lerp(1250, g[1], up), -1), L: idleArms(t).L },
    front: c => { if (up > .05) { const k = up; drawKacaPembesar(c, lerp(BXW + 140, LENS[0], k), lerp(1150, LENS[1], k), LR, Math.PI / 2 + .3); } },
  });
});
// ===== 3b ...Bersih. Nggak ada lem sama sekali. (pandangan lewat lensa) =====
SH(T3.be, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3466'); g.addColorStop(1, '#141a38'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[T3.be, { x: 540, y: 960, z: 1.3 }], [T3.be + .6, { x: 540, y: 960, z: 1.1 }, easeOut], [ls(4), { x: 560, y: 980, z: 1.16 }, ease]], 1);
  applyCam(ctx, cam, 1);
  // kaca: pantulan + jejak jari kering
  ctx.fillStyle = 'rgba(170,225,255,.16)'; ctx.fillRect(-400, -400, 1900, 2800);
  ctx.fillStyle = 'rgba(255,255,255,.16)'; for (const x of [-200, 300, 800]) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 160, -300); ctx.lineTo(x + 560, 2400); ctx.lineTo(x + 400, 2400); ctx.closePath(); ctx.fill(); }
  ctx.save(); ctx.globalAlpha = .55; ctx.setLineDash([14, 12]);
  for (const [x, y, r] of [[380, 820, .2], [700, 1120, -.3]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .42; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 150, Math.sin(a) * 150, 32, 44, a + Math.PI / 2, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); } ctx.restore(); }
  ctx.restore();
  // kilau "bersih"
  for (const [x, y, d] of [[300, 640, 0], [760, 900, .2], [520, 1260, .4]]) glint(ctx, x, y, 70, t, T3.be + d, .6);
  scr(ctx, c => {
    popText(c, 'BERSIH', 540, 600, 130, win(t, T3.be + .05, ls(4) + .3), '#7cf0a0', INK, -.06);
    const k = win(t, T3.le - .25, ls(4) + .3); if (k > 0) { drawLem(c, 540, 1600, 1.1 * backOut(clamp(k)), -.15); silangCN(c, 540, 1600, 120, inv(T3.le, T3.le + .3, t)); }
  });
  // bingkai lensa (vignette bundar)
  scr(ctx, c => { c.beginPath(); c.rect(0, 0, W, H); c.arc(540, 960, 600, 0, TAU, true); c.fillStyle = 'rgba(10,10,20,.85)'; c.fill(); c.beginPath(); c.arc(540, 960, 600, 0, TAU); c.lineWidth = 40; c.strokeStyle = '#c9ccd6'; c.stroke(); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); });
});

// ===== 4 Rani nempelin gantungan sedot ke tembok. Jatuh. Ditekan lebih keras, jatuh lagi. =====
const T4 = { ne: wt(4, 'nempelin'), te: wt(4, 'tembok'), j1: wt(4, 'jatuh'), di: wt(4, 'ditekan'), ke: wt(4, 'keras'), j2: wt(4, 'jatuh', 0, 1), la: wt(4, 'lagi') };
function hookPos(t, t0, t1) {     // t0 = jatuh, t1 = dipasang lagi. hasil [x,y,rot,onWall]
  if (t < t0 || t >= t1) return [HK[0], HK[1], 0, true];
  const q = inv(t0, t0 + .45, t), b = Math.abs(Math.sin(inv(t0 + .45, t0 + .9, t) * Math.PI)) * 50 * (1 - inv(t0 + .45, t0 + .9, t));
  return [HK[0] + q * 40, lerp(HK[1], 1490, easeIn(q)) - b, q * 1.6, false];
}
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 360, y: 1080, z: 1.45 }], [T4.te, { x: 380, y: 1100, z: 1.5 }, easeOut], [T4.j1, { x: 400, y: 1180, z: 1.35 }, ease], [T4.di, { x: 380, y: 1100, z: 1.6 }, ease], [T4.j2, { x: 400, y: 1200, z: 1.4 }, ease], [ls(5), { x: 420, y: 1180, z: 1.45 }, easeIn]]);
  const h = t < T4.di ? hookPos(t, T4.j1 - .1, 99) : hookPos(t, T4.j2 - .1, 99);
  const pressing = t < T4.j1 - .1 || (t > T4.di && t < T4.j2 - .1), hard = t > T4.di;
  const press = pressing ? (hard ? .8 + .2 * Math.sin(t * 30) : inv(T4.ne, T4.te, t)) : 0;
  const hand = pressing ? [HK[0] - 6, HK[1] + 4] : [RX + 120, 1250];
  const shk = hard && pressing ? Math.sin(t * 40) * 6 : 0;
  ruang(ctx, t, cam, {
    fR: EM(t, [[ls(4), 'bangga'], [T4.j1, 'kaget'], [T4.di, 'ngeden', { sweat: 1 }], [T4.j2, 'meringis']], 6), rExtra: { x: RX + shk },
    armsR: { R: armTo(RX, 1, hand[0], hand[1], -1), L: hard && pressing ? armTo(RX, 1, HK[0] - 30, HK[1] + 40, -1) : idleArms(t).L },
    fB: EM(t, [[ls(4), 'curiga', { look: [-.7, -.2] }], [T4.j1, 'bangga', { look: [-.7, .3] }]], 7), bx: 780,
    wall: c => drawGantungan(c, h[0], h[1], .7, { press, rot: h[2] }),
  });
  sfxS(ctx, 'JATUH!', 560, 560, 104, win(t, T4.j1, T4.di), '#ff5a3c', -.08);
  sfxS(ctx, 'JATUH LAGI!', 560, 560, 96, win(t, T4.j2, ls(5) + .2), '#ff5a3c', -.08);
  sfxS(ctx, 'NNGH!', 220, 640, 90, win(t, T4.ke, T4.j2), '#fff', .08);
});

// ===== 5 Cicaknya? Jalan santai di tembok yang sama, lewat di atas gantungan Rani. =====
const T5 = { ci: wt(5, 'cicaknya'), ja: wt(5, 'jalan'), sa: wt(5, 'santai'), te: wt(5, 'tembok'), le: wt(5, 'lewat'), at: wt(5, 'atas'), ga: wt(5, 'gantungan'), ra: wt(5, 'rani') };
const CW0 = ls(5) + .2, CW1 = T5.ra + .4;
const cicakWallY = t => lerp(520, 1300, easeInOut(inv(CW0, CW1, t)));
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cy = cicakWallY(t);
  const cam = CKS(t, [[ls(5), { x: 420, y: 700, z: 1.3 }], [T5.ja, { x: 430, y: 760, z: 1.4 }, easeOut], [T5.le, { x: 420, y: 1000, z: 1.45 }, ease], [T5.at, { x: 410, y: 1090, z: 1.6 }, ease], [ls(6), { x: 400, y: 1110, z: 1.65 }, easeIn]]);
  ruang(ctx, t, cam, {
    fR: EM(t, [[ls(5), 'ngeden', { look: [.6, -.3] }], [T5.le, 'kaget', { look: [.5, -.6] }], [T5.ra, 'sadar', { look: [.6, -.2] }]], 8),
    armsR: { R: armTo(RX, 1, HK[0] - 6, HK[1] + 4, -1), L: idleArms(t).L },
    front: c => {
      drawGantungan(c, HK[0], HK[1], .7, { press: .9 });
      drawCicakB(c, HK[0] + 6, cy, .62, { t, walk: 1, rot: Math.PI, face: EM(t, [[ls(5), 'datar', { look: [0, .6] }], [T5.sa, 'lega']], 9) });
    },
  });
  tag(ctx, 'SANTAI...', win(t, T5.sa, T5.le + .2), '#fff', 540, 300, 96);
});

// ===== 6 Ibu ketawa: "Dua-duanya salah. Rahasianya di bulu." =====
const T6 = { ke: wt(6, 'ketawa'), du: wt(6, 'duaduanya'), sa: wt(6, 'salah'), ra: wt(6, 'rahasianya'), bu: wt(6, 'bulu') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 200, y: 960, z: .98 }], [ls(6) + .6, { x: 240, y: 950, z: .94 }, easeOut], [T6.ra, { x: 250, y: 900, z: .95 }, ease], [ls(7), { x: 300, y: 860, z: 1.0 }, easeIn]]);
  const wq = inv(ls(6) - .2, ls(6) + .9, t), ix = lerp(-560, IX, easeOut(wq)), wc = walkCycle(ix + 560, S, 1), pt = easeOut(inv(T6.ra, T6.ra + .3, t));
  const laugh = t < T6.du ? Math.abs(Math.sin(t * 13)) * .02 : 0;
  ruang(ctx, t, cam, {
    ceil: c => cicakPlafon(c, 9, { walk: 0 }),
    fI: EM(t, [[ls(6), 'bangga'], [T6.ra, 'licik', { look: [.4, -.7] }]], 10), ix,
    armsI: pt > 0 ? { R: armTo(ix, 1, lerp(ix + 100, CX_STOP - 60, pt), lerp(1240, 860, pt), 1), L: idleArms(t).L } : wc.arms, iExtra: wq < 1 ? { legs: wc.legs, bob: wc.bob - laugh, lean: wc.lean } : { bob: -laugh },
    fR: EM(t, [[ls(6), 'kaget', { look: [-.8, 0] }], [T6.bu, 'curiga', { look: [.2, -.8] }]], 11),
    fB: EM(t, [[ls(6), 'kaget', { look: [-.8, 0] }], [T6.bu, 'curiga', { look: [-.3, -.8] }]], 12),
  });
  scr(ctx, c => {
    const k1 = inv(T6.du - .2, T6.du + .1, t) * (1 - inv(T6.ra + .4, T6.ra + .6, t));
    if (k1 > 0) { drawLem(c, 330, 560, .9 * backOut(clamp(k1)), -.1); drawGantungan(c, 760, 540, .95 * backOut(clamp(k1))); silangCN(c, 330, 560, 100, inv(T6.sa, T6.sa + .25, t)); silangCN(c, 760, 560, 100, inv(T6.sa + .12, T6.sa + .37, t)); }
    popText(c, 'BULU?', 540, 520, 130, win(t, T6.bu, ls(7) + .3), '#ffd23a', INK, -.06);
  });
  sfxS(ctx, 'HAHAHA', 260, 900, 90, win(t, T6.ke, T6.du + .3), '#ffd23a', -.1);
});

// ===== 7a Jadi begini. Telapak cicak penuh bulu... (telapak dari balik kaca) =====
const T7 = { ja: wt(7, 'jadi'), tel: wt(7, 'telapak'), pe: wt(7, 'penuh'), bu: wt(7, 'bulu'), ha: wt(7, 'halus'), ra: wt(7, 'rambut'), da: wt(7, 'dan'), uj: wt(7, 'ujung'), bc: wt(7, 'bercabang'), lg: wt(7, 'lagi') };
const PAD7 = [540 + Math.cos(-Math.PI / 2) * 160 * 1.5, 900 + Math.sin(-Math.PI / 2) * 160 * 1.5];
const cam7a = t => CKS(t, [[ls(7), { x: 540, y: 960, z: .9 }], [T7.tel, { x: 540, y: 900, z: 1.0 }, easeOut], [T7.pe, { x: 540, y: 820, z: 1.25 }, ease], [T7.bu, { x: PAD7[0], y: PAD7[1] + 20, z: 2.2 }, easeIn]], 1);
SH(ls(7), T7.bu, { tr: 'portal', zoomOut: (() => { const c = cam7a(T7.bu), p = toScreen(c, PAD7[0], PAD7[1]); return { x: p[0], y: p[1], r: 40 * 1.5 * c.z }; })() }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3466'); g.addColorStop(1, '#141a38'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = cam7a(t); applyCam(ctx, cam, 1);
  drawEkor(ctx, 540, 1020, 1.5, { t, len: 300, rot: Math.PI / 2, sway: 1, w0: 34 });
  drawTelapak(ctx, 540, 900, 1.5, { lam: win(t, T7.pe - .1, T7.bu + .2) * (.6 + .4 * Math.sin(t * 9)) });
  ctx.fillStyle = 'rgba(170,225,255,.14)'; ctx.fillRect(-500, -500, 2100, 3000);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; for (const x of [-100, 500]) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 140, -300); ctx.lineTo(x + 500, 2400); ctx.lineTo(x + 360, 2400); ctx.closePath(); ctx.fill(); }
  tag(ctx, 'TELAPAK CICAK', win(t, T7.tel, T7.bu), '#fff', 540, 1640, 84);
});
// ===== 7b ...bulu yang jauh lebih halus dari rambut =====
const SET_TOP = 260, GL = 1480;
const SETX = [120, 220, 320, 420, 520, 620, 720];
SH(T7.bu, T7.da, { tr: 'whip' }, (ctx, lt, t) => {
  mikroCicakBG(ctx, t);
  const cam = CKS(t, [[T7.bu, { x: 540, y: 960, z: 1.3 }], [T7.bu + .6, { x: 540, y: 900, z: 1.0 }, easeOut], [T7.ra, { x: 600, y: 900, z: .95 }, ease], [T7.da, { x: 620, y: 900, z: .98 }, ease]], 1);
  applyCam(ctx, cam, 1);
  kacaMikro(ctx, GL);
  rrect(ctx, -400, SET_TOP - 300, 2000, 300, 30); fillStroke(ctx, CNP.toeLam, 8);
  SETX.forEach((x, i) => drawSeta(ctx, x, SET_TOP, GL - SET_TOP - 10, { t, w: 10, br: 0, sway: 1 }));
  const rk = easeOut(inv(T7.ha - .3, T7.ra, t));
  if (rk > 0) drawRambut(ctx, lerp(1500, 900, rk), -200, lerp(1500, 900, rk), 2000, 150);
  scr(ctx, c => { popText(c, 'BULU CICAK', 330, 1700, 70, win(t, T7.bu + .3, T7.da + .3), '#ffd23a', INK, -.03); popText(c, 'RAMBUT', 860, 1700, 70, win(t, T7.ra - .1, T7.da + .3), '#fff', INK, .03); });
});
// ===== 7c ...dan ujung tiap bulunya bercabang lagi. =====
const SETA_C = { x: 540, top: 120, h: 1350, w: 34 };
SH(T7.da, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  mikroCicakBG(ctx, t);
  const cam = CKS(t, [[T7.da, { x: 540, y: 900, z: .95 }], [T7.uj, { x: 540, y: 1100, z: 1.05 }, easeOut], [T7.bc, { x: 540, y: 1250, z: 1.3 }, ease], [ls(8), { x: 540, y: 1290, z: 1.4 }, ease]], 1);
  applyCam(ctx, cam, 1);
  kacaMikro(ctx, GL);
  drawSeta(ctx, SETA_C.x, SETA_C.top, GL - SETA_C.top, { t, w: SETA_C.w, br: easeOut(inv(T7.bc - .2, T7.lg + .2, t)) });
  tag(ctx, 'BERCABANG', win(t, T7.bc, ls(8) + .2), '#ffd23a', 540, 300, 100);
});

// ===== 8a Tiap ujung cuma nempel sedikit banget, tapi jumlahnya jutaan. =====
const T8 = { ti: wt(8, 'tiap'), ne: wt(8, 'nempel'), se: wt(8, 'sedikit'), ta: wt(8, 'tapi'), ju: wt(8, 'jumlahnya'), jt: wt(8, 'jutaan'), dg: wt(8, 'digabung'), ku: wt(8, 'kuatnya'), ja: wt(8, 'jauh'), be: wt(8, 'berat'), ba: wt(8, 'badannya') };
const FOREST = (() => { const r = rng(9), a = []; for (let row = 0; row < 5; row++) for (let i = 0; i < 16; i++) a.push({ x: -500 + i * 135 + (row % 2) * 60 + r() * 20, row, ph: r() }); return a; })();
SH(ls(8), T8.dg, { tr: 'whip' }, (ctx, lt, t) => {
  mikroCicakBG(ctx, t);
  const out = easeInOut(inv(T8.ta, T8.jt, t));
  const cam = CKS(t, [[ls(8), { x: 540, y: 1290, z: 1.4 }], [T8.se, { x: 540, y: 1330, z: 1.6 }, easeOut], [T8.ta, { x: 540, y: 1300, z: 1.5 }, ease], [T8.jt, { x: 540, y: 1000, z: .42 }, ease], [T8.dg, { x: 540, y: 980, z: .4 }, ease]], 1);
  applyCam(ctx, cam, 1);
  kacaMikro(ctx, GL);
  const glow = inv(T8.ne - .1, T8.ne + .3, t) * (.7 + .3 * Math.sin(t * 12));
  // hutan bulu (terlihat saat kamera mundur)
  if (out > 0) { ctx.save(); ctx.globalAlpha = clamp(out * 2); FOREST.forEach(s => drawSeta(ctx, s.x, SETA_C.top - 200 + s.row * 40, GL - SETA_C.top + 200 - s.row * 40, { t, w: 18, br: 1, glow: inv(T8.ju + s.ph * .6, T8.ju + s.ph * .6 + .2, t) })); ctx.restore(); }
  drawSeta(ctx, SETA_C.x, SETA_C.top, GL - SETA_C.top, { t, w: SETA_C.w, br: 1, glow });
  tag(ctx, 'NEMPEL DIKIT', win(t, T8.ne, T8.ta + .2), '#fff', 540, 300, 92);
  tag(ctx, 'JUTAAN!', win(t, T8.jt - .05, T8.dg + .3), '#ffd23a', 540, 330, 140);
});
// ===== 8b Digabung, kuatnya jauh lebih dari berat badannya. (batang perbandingan) =====
SH(T8.dg, ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.dg, { x: 420, y: 760, z: 1.3 }], [T8.dg + .6, { x: 400, y: 740, z: 1.2 }, easeOut], [ls(9), { x: 380, y: 720, z: 1.26 }, ease]], 1);
  ruang(ctx, t, cam, { ceil: c => cicakPlafon(c, 9, { walk: 0 }) });
  scr(ctx, c => {
    c.fillStyle = 'rgba(15,20,40,.55)'; c.fillRect(0, 0, W, H);
    const kb = easeOut(inv(T8.dg, T8.dg + .4, t)), kf = easeOut(inv(T8.ja - .2, T8.ba + .3, t));
    drawBatang(c, 200, 1500, 220, 70 * kb + 4, CNP.bar1, 'BERAT BADAN');
    drawBatang(c, 660, 1500, 220, 1000 * kf * kb + 4, CNP.bar2, 'DAYA NEMPEL');
    drawCicakB(c, 310, 1380 - 70 * kb, .32, { t, walk: 0 });
    if (kf > .3) { for (let i = 0; i < 6; i++) { const y = 1460 - i * 170 * kf; if (y > 1500 - 1000 * kf + 60) drawCicakB(c, 770, y - 20, .28, { t, walk: 0 }); } }
  });
});

// ===== 9a Terus kok bisa lari? (cicak lari di plafon, close) =====
const T9 = { te: wt(9, 'terus'), la: wt(9, 'lari'), ja: wt(9, 'jarinya'), di: wt(9, 'ditarik'), lu: wt(9, 'lurus'), tp: wt(9, 'tapi'), dg: wt(9, 'digulung'), uj: wt(9, 'ujung'), ka: wt(9, 'kayak'), se: wt(9, 'selotip') };
SH(ls(9), T9.ja, { tr: 'whip' }, (ctx, lt, t) => {
  const run = t - ls(9), x = 1150 - 380 * run;
  const cam = CKS(t, [[ls(9), { x: x - 40, y: 470, z: 2.1 }], [T9.ja, { x: x - 300, y: 480, z: 2.2 }, ease]], 1);
  ruang(ctx, t, cam, { ceil: c => drawCicakS(c, x, CEIL + 22, 1.05, { t, hang: true, flip: -1, walk: 1, ph: run * 380 / 150 }) });
  tag(ctx, 'KOK BISA LARI?', win(t, T9.la - .3, T9.ja + .2), '#ffd23a', 540, 1600, 96);
});
// ===== 9b Jarinya nggak ditarik lurus, tapi digulung dari ujung, kayak ngelepas selotip. =====
SH(T9.ja, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  mikroCicakBG(ctx, t);
  const cam = CKS(t, [[T9.ja, { x: 540, y: 960, z: 1.1 }], [T9.ja + .5, { x: 540, y: 960, z: 1.0 }, easeOut], [ls(10), { x: 540, y: 980, z: 1.05 }, ease]], 1);
  applyCam(ctx, cam, 1);
  for (const y of [760, 1460]) { ctx.fillStyle = CNP.glass; ctx.fillRect(-300, y + 38, 1700, 260); line(ctx, -300, y + 38, 1400, y + 38, 8, CNP.glassLn); }
  const kp = win(t, T9.di - .1, T9.tp + .3, .4), kg = easeInOut(inv(T9.dg, T9.ka, t));
  drawJariS(ctx, 200, 760, 640, { mode: 'pull', k: kp, t });
  drawJariS(ctx, 200, 1460, 640, { mode: 'peel', k: kg, t });
  // panah tarikan
  if (kp > 0) { const a = 700 - 16 * kp; line(ctx, 520, a, 520, a - 170 * kp, 16, '#ff5a3c'); ctx.beginPath(); ctx.moveTo(520, a - 170 * kp - 46); ctx.lineTo(486, a - 170 * kp + 4); ctx.lineTo(554, a - 170 * kp + 4); ctx.closePath(); fillStroke(ctx, '#ff5a3c', 6); }
  for (const y of [760, 1460]) { ellipse(ctx, 160, y - 20, 90, 70); fillStroke(ctx, CKP.body, 8); }
  scr(ctx, c => { tandaCN(c, 900, 520, 70, inv(T9.lu, T9.lu + .2, t), false); popText(c, 'DITARIK LURUS', 540, 330, 76, win(t, T9.di, ls(10) + .2), '#fff', INK, -.03);
    tandaCN(c, 900, 1200, 70, inv(T9.uj, T9.uj + .2, t), true); popText(c, 'DIGULUNG', 540, 1060, 76, win(t, T9.dg, ls(10) + .2), '#7cf0a0', INK, -.03); });
});

// ===== 10 Selotip ditarik lurus susah lepas. Dikelupas dari ujung, gampang. =====
const T10 = { se: wt(10, 'selotip'), di: wt(10, 'ditarik'), lu: wt(10, 'lurus'), su: wt(10, 'susah'), le: wt(10, 'lepas'), dk: wt(10, 'dikelupas'), uj: wt(10, 'ujung'), ga: wt(10, 'gampang') };
const BOX = { x: 330, y: 1230, w: 460, h: 330 }, TAPE0 = [380, 1230], TAPEL = 360;
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 1100, z: 1.3 }], [T10.su, { x: 520, y: 1080, z: 1.4 }, easeOut], [T10.dk, { x: 560, y: 1110, z: 1.35 }, ease], [ls(11), { x: 600, y: 1120, z: 1.45 }, easeIn]]);
  const pullK = win(t, T10.di - .2, T10.dk, .3), lift = pullK * (60 + Math.sin(t * 30) * 6 * pullK), peel = easeInOut(inv(T10.dk + .1, T10.ga + .2, t));
  let tape;
  ruang(ctx, t, cam, {
    bx: 360, bflip: 1, fB: EM(t, [[ls(10), 'netral'], [T10.di, 'ngeden', { sweat: 1 }], [T10.dk, 'datar', { look: [.8, .3] }]], 13),
    rx: 800, fR: EM(t, [[ls(10), 'curiga', { look: [-.6, .4] }], [T10.dk, 'sombong', { look: [-.7, .6] }], [T10.ga, 'bangga']], 14),
    front: c => {
      drawKardus(c, BOX.x, BOX.y, BOX.w, BOX.h, lift * .9);
      tape = t < T10.dk ? drawSelotip(c, TAPE0[0], TAPE0[1] - lift * .9, TAPEL, { mode: 'pull', k: pullK, lift: lift * .1 }) : drawSelotip(c, TAPE0[0], TAPE0[1], TAPEL, { mode: 'peel', k: peel });
      const mid = tape[Math.floor(tape.length / 2)], end = tape[tape.length - 1];
      // tangan Budi (menarik di tengah) dan tangan Rani (mengelupas dari ujung) digambar ulang sebagai titik di atas selotip
      if (t < T10.dk) { circle(c, mid[0], mid[1] - 14, 20); c.fillStyle = INK; c.fill(); }
      else { circle(c, end[0] + 6, end[1] - 10, 20); c.fillStyle = INK; c.fill(); }
    },
    armsB: t < T10.dk ? { R: armTo(360, 1, TAPE0[0] + TAPEL / 2, TAPE0[1] - 14 - lift, -1), L: armTo(360, 1, TAPE0[0] + TAPEL / 2 - 30, TAPE0[1] - 10 - lift, -1) } : idleArms(t),
    armsR: t >= T10.dk ? { L: armTo(800, 1, TAPE0[0] + TAPEL - 40 - peel * 260, TAPE0[1] - 30 - peel * 60, 1), R: idleArms(t).R } : idleArms(t),
  });
  sfxS(ctx, 'SUSAH!', 360, 560, 100, win(t, T10.su, T10.dk), '#ff5a3c', -.08);
  sfxS(ctx, 'SREET', 760, 560, 100, win(t, T10.uj, ls(11) + .2), '#7cf0a0', .08);
});

// ===== 11 Malamnya, Budi nyoba manjat tembok pakai sendal dikasih lem. Tiga kali jatuh. =====
const T11 = { ma: wt(11, 'malamnya'), ny: wt(11, 'nyoba'), mj: wt(11, 'manjat'), te: wt(11, 'tembok'), se: wt(11, 'sendal'), di: wt(11, 'dikasih'), le: wt(11, 'lem'), ti: wt(11, 'tiga'), ka: wt(11, 'kali'), ja: wt(11, 'jatuh'), sm: wt(11, 'sementara') };
const B11 = 520;
const FALLS = [T11.ti - .05, T11.ka - .05, T11.ja - .05];
function climbLift(t) {             // tinggi Budi dari lantai: naik pelan lalu jatuh, 3 kali
  if (t < T11.mj) return 0;
  const tt = [T11.mj, ...FALLS]; let i = 0; while (i < 3 && t >= tt[i + 1]) i++;
  if (i === 0) { return 140 * easeOut(inv(T11.mj, FALLS[0] - .05, t)); }
  const f = FALLS[i - 1], next = i < 3 ? FALLS[i] : 99, q = inv(f, f + .18, t);
  if (q < 1) return lerp(i === 1 ? 140 : 110, 0, easeIn(q));
  return i < 3 ? 110 * easeOut(inv(f + .25, next - .05, t)) : 0;
}
function footW(x, y, flip, legs, side) { const [a1, a2] = legs[side]; const p = limbPts((side === 'L' ? -1 : 1) * .055, -.3, side === 'L' ? -1 : 1, a1, a2, .155, .155); return [x + flip * p[2][0] * S, y + p[2][1] * S]; }
SH(ls(11), T11.sm, { tr: 'dissolve', xt: .2 }, (ctx, lt, t) => {
  const lift = climbLift(t), down = t > FALLS[2] + .18, climbing = t > T11.mj && !down;
  const cam = CKS(t, [[ls(11), { x: 520, y: 1380, z: 1.7 }], [T11.se, { x: 520, y: 1420, z: 1.9 }, easeOut], [T11.mj, { x: 540, y: 1020, z: .92 }, ease], [T11.ti, { x: 540, y: 1000, z: .9 }, ease], [T11.sm, { x: 540, y: 980, z: .92 }, ease]], 1);
  const legs = climbing ? { L: [-.1 + Math.sin(t * 9) * .3, .9], R: [.4 - Math.sin(t * 9) * .3, -.6] } : down ? { L: [1.2, -.2], R: [1.25, -.3] } : standL;
  const y = FT - lift + (down ? -10 : 0);
  ruang(ctx, t, cam, {
    front: c => {
      drawStick(c, C(BUDI, { x: B11, y, s: S, flip: 1, armLen: 1.35, legs, lean: down ? -.9 : 0,
        arms: climbing ? { L: armTo(B11, 1, B11 - 120, 700 + Math.sin(t * 9) * 30 - lift, 1, y), R: armTo(B11, 1, B11 + 120, 720 - Math.sin(t * 9) * 30 - lift, -1, y) } : down ? { L: [1.6, -.3], R: [1.4, -.2] } : idleArms(t),
        face: EM(t, [[ls(11), 'licik', { look: [.4, .7] }], [T11.mj, 'ngeden', { look: [0, -.8] }], [FALLS[0], 'meringis'], [FALLS[2] + .3, 'sadar', { look: [0, -.9] }]], 15) }));
      // sendal berlem di kedua kaki
      for (const sd of ['L', 'R']) { const f = footW(B11, y, 1, legs, sd); drawSendal(c, f[0] + 4, f[1] + 10, .55, { lem: inv(T11.di, T11.le + .3, t), t, rot: down ? -.4 : 0 }); }
      // tube lem diperas (sebelum manjat)
      const kl = win(t, T11.se - .3, T11.mj + .1);
      if (kl > 0) { c.save(); c.globalAlpha = clamp(kl * 3); drawLem(c, B11 + 150, FT - 120, .7, 2.2, inv(T11.di, T11.le + .2, t)); c.restore(); }
    },
  });
  scr(ctx, c => FALLS.forEach((f, i) => popText(c, String(i + 1), 300 + i * 240, 560, 150, win(t, f + .1, T11.sm + .3), '#ff5a3c', INK, -.05)));
  sfxS(ctx, 'GEDEBUK', 760, 1580, 84, win(t, FALLS[0] + .15, FALLS[0] + .7), '#fff', .1);
});

// ===== 12 LOOP: Sementara di atas kepalanya, -> hook dengan waktu negatif (kamera turun dari plafon), frame terakhir = frame 0 =====
SH(T11.sm, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));
