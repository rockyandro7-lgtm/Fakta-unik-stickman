// ---------- Fakta Unik: "Lalat cuma hinggap sebentar, terus gosok-gosok tangan" (~64 dtk, tanpa CTA) ----------
// Resep v8 (11-12-2026): hewan kecil di rumah, keyakinan umum "cuma hinggap sebentar = aman". Tokoh Budi, Rani, Ibu.
// Latar: ruang tengah siang (rumahBG env_jemur) + meja makan + env_lalat.js. Rani dari env_nasi, tong sampah & gelas teh dari env_nyamuk.
// Loop: shot terakhir = hook dengan waktu negatif (lalat terbang dari tong sampah ke nasi goreng Budi), frame terakhir = frame 0.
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
const EC = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed }));
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const pl = (pts, q) => { q = clamp(q); const n = pts.length - 1, i = Math.min(n - 1, Math.floor(q * n)), k = q * n - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; };

const FT = JL.feet, S = 600;
const armTo = (px, flip, wx, wy, bend = 1) => reach(px, FT, S, flip, wx, wy, bend);
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.3, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const BX = LL.budi, RX = LL.rani, PL = LL.plate, FS = .8;
const FLY_P = [646, 1231];                    // titik hinggap di nasi goreng Budi
const MOUTH_B = [770, 1140];                  // mulut Budi (menghadap kiri)
const DROP = [856, 1300];                     // tetesan teh di ujung meja
const BIN_PATH = [[-250, 1260], [-80, 700], [430, 820], [FLY_P[0], FLY_P[1] - 4]];
const OUT_PATH = [FLY_P, [760, 1000], [1000, 820], [1300, 700]];
const IN_PATH = [[1300, 860], [1040, 760], [780, 980], FLY_P];
const WALK = [[700, 1262], [770, 1292], [810, 1299], [DROP[0] - 22, 1299]];

// ===== ruang makan siang. o: { fB, armsB, bx, bExtra, fR, armsR, rx, rExtra, fI, armsI, ix, iflip, iExtra, back, plate, table, front, lid, cobek, noPlate }
function ruang(ctx, t, cam, o = {}) {
  rumahBG(ctx, t, cam, { rain: 0, night: 0, jam: 12 });
  drawTongSampah(ctx, LL.bin[0], LL.bin[1], .9, { lid: o.lid == null ? .12 : o.lid });
  bau(ctx, t, LL.bin[0], LL.bin[1] - 250);
  if (o.back) o.back(ctx);
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? LL.ibu : o.ix, o.fI, o.armsI, o.iflip || 1, o.iExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, 1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, -1, o.bExtra || {});
  drawMejaL(ctx);
  if (o.cobek) drawCobek(ctx, 330, LL.top + 2, .55, { dip: o.cobek });
  if (!o.noPlate) drawPiringNG(ctx, PL[0], PL[1], .8, { fill: 1 });
  if (o.plate) o.plate(ctx);
  if (o.table) o.table(ctx);
  if (o.front) o.front(ctx);
}
// garis bau dari tong sampah
function bau(ctx, t, x, y) { ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,150,60,.55)'; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const ox = x - 50 + k * 50; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const yy = y - i * 12, xx = ox + Math.sin(i * .8 + t * 3 + k) * 10; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore(); }
// lalat di nasi (diam / gosok tangan)
const flyOn = (c, t, o = {}) => drawLalatB(c, FLY_P[0], FLY_P[1], FS, Object.assign({ t }, o));
// lalat terbang di sepanjang jalur
function flyAlong(c, t, pts, q, o = {}) { if (q <= 0 || q >= 1) return; const p = bez(pts, q), p2 = bez(pts, Math.min(1, q + .02)); drawLalatB(c, p[0], p[1], FS, Object.assign({ t, fly: 1, flip: p2[0] >= p[0] ? 1 : -1, rot: clamp((p2[1] - p[1]) * .02, -.4, .4) }, o)); }
// tangan Budi memegang sendok di atas piring
const SP_HOLD = [858, 1236], SP_ROT = Math.PI - .28;   // sendok di tepi kanan piring
const SP_UP = [872, 1212], SP_UPR = -.75;   // sendok berhenti di samping (tidak menutupi wajah)
const EAT_H = [805, 1185], EAT_R = Math.PI + .6;   // sendok masuk mulut
function sendokBudi(c, hand, rot, rice = 0) { drawSendokL(c, hand[0], hand[1], rot, .7, { rice }); }

// ===== 0 HOOK: lalat hinggap sedetik di nasi goreng Budi, terus gosok-gosok tangan =====
const H0 = { hi: wt(0, 'hinggap'), se: wt(0, 'sedetik'), bu: wt(0, 'budi'), go: wt(0, 'gosokgosok'), ta: wt(0, 'tangan') };
const LAND = -.35;
const cam0 = lt => CKS(lt, [[-2, { x: 560, y: 1150, z: 2.2 }], [LAND, { x: 670, y: 1215, z: 2.45 }, easeOut], [0, { x: 690, y: 1220, z: 2.5 }], [H0.bu, { x: 710, y: 1200, z: 2.3 }, ease], [H0.go, { x: 668, y: 1215, z: 3.4 }, easeOut], [ls(1), { x: 662, y: 1222, z: 3.7 }, ease]], 1.5);
function hookScene(ctx, lt, t) {
  const cam = cam0(lt);
  ruang(ctx, t, cam, {
    fB: EM(lt, [[-9, 'curiga', { look: [.5, .5] }], [H0.go, 'kaget', { look: [.6, .7] }]], 1), bExtra: { headTilt: .06 },
    armsB: { L: armTo(BX, -1, SP_HOLD[0], SP_HOLD[1], 1), R: idleArms(t).R },
    rx: -9999, fR: null,
    table: c => {
      sendokBudi(c, SP_HOLD, SP_ROT, 1);
      if (lt < LAND) flyAlong(c, lt, BIN_PATH, inv(LAND - 1.7, LAND, lt));
      else flyOn(c, lt, { rub: inv(LAND + .1, LAND + .4, lt), dirt: .6, hair: .7 });
      if (lt >= LAND && lt < LAND + .25) { c.save(); c.globalAlpha = 1 - inv(LAND, LAND + .25, lt); puff(c, FLY_P[0], FLY_P[1] + 4, 26, lt * 3, '#fff4d8', 4); c.restore(); }
    },
  });
  // label waktu "1 DETIK"
  sfxS(ctx, 'DZZ', 300, 560, 80, win(lt, -1.6, LAND + .2), '#fff', -.1);
  scr(ctx, c => { const k = win(lt, H0.se, H0.bu + .3); if (k > 0) popText(c, '1 DETIK', 300, 520, 88, k, '#ffd23a', INK, -.08); });
  sfxS(ctx, 'SREK SREK', 300, 560, 74, win(lt, H0.go + .1, ls(1)), '#ffd23a', -.08);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani ngakak: "Sopan dia, Bud. Cuci tangan dulu sebelum makan." =====
const T1 = { ng: wt(1, 'ngakak'), so: wt(1, 'sopan'), cu: wt(1, 'cuci'), ma: wt(1, 'makan') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 520, y: 1120, z: 1.55 }], [ls(1) + .6, { x: 545, y: 1110, z: 1.42 }, easeOut], [T1.cu, { x: 500, y: 1120, z: 1.5 }, ease], [ls(2), { x: 470, y: 1130, z: 1.62 }, easeIn]]);
  const rub = t > T1.cu ? Math.sin((t - T1.cu) * 14) * 14 : 0, laugh = t < T1.cu ? Math.abs(Math.sin(t * 13)) * .02 : 0;
  ruang(ctx, t, cam, {
    fR: EM(t, [[ls(1), 'bangga', { look: [.4, 0] }], [T1.cu, 'licik', { look: [.7, .3] }]], 2), rExtra: { bob: -laugh, headTilt: -.08 },
    armsR: t < T1.cu ? { L: armTo(RX, 1, RX - 40, 1180, 1), R: armTo(RX, 1, RX + 80, 1240, 1) } : { L: armTo(RX, 1, RX + 70 + rub, 1235, -1), R: armTo(RX, 1, RX + 95 - rub, 1228, 1) },
    fB: EM(t, [[ls(1), 'datar', { look: [.8, .2] }]], 3),
    armsB: { L: armTo(BX, -1, SP_HOLD[0], SP_HOLD[1], 1), R: idleArms(t).R },
    table: c => { sendokBudi(c, SP_HOLD, SP_ROT, 1); flyOn(c, t, { rub: 1, dirt: .6 }); },
  });
  sfxS(ctx, 'HAHAHA', 300, 560, 96, win(t, T1.ng, T1.cu + .2), '#ffd23a', -.12);
  scr(ctx, c => popText(c, 'SOPAN!', 330, 520, 96, win(t, T1.so, T1.cu), '#fff', INK, -.06));
});

// ===== 2 Budi ngibas sekali, lalatnya pergi. "Santai, cuma hinggap bentar." =====
const T2 = { ng: wt(2, 'ngibas'), pe: wt(2, 'pergi'), sa: wt(2, 'santai'), be: wt(2, 'bentar') };
const OFF = T2.ng + .12, OFFD = 1.1;
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 690, y: 1140, z: 1.9 }], [ls(2) + .5, { x: 700, y: 1130, z: 1.8 }, easeOut], [T2.pe, { x: 760, y: 1060, z: 1.55 }, ease], [T2.sa, { x: 720, y: 1130, z: 1.75 }, ease], [ls(3), { x: 710, y: 1140, z: 1.9 }, easeIn]]);
  const sw = easeOut(inv(T2.ng - .1, T2.ng + .25, t)) * (1 - inv(T2.ng + .5, T2.ng + .9, t));
  const eat = inv(T2.sa, T2.sa + .5, t), back = inv(T2.be + .2, T2.be + .6, t);
  const m = eat * (1 - back), ah = back > 0 ? SP_UP : SP_HOLD, ar = back > 0 ? SP_UPR : SP_ROT;
  const spHand = [lerp(ah[0], EAT_H[0], m), lerp(ah[1], EAT_H[1], m)];
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(2), 'ngeden', { look: [.6, .6] }], [T2.pe, 'lega'], [T2.sa, 'sombong', { look: [.5, 0] }]], 4),
    armsB: { R: armTo(BX, -1, lerp(760, 560, sw), lerp(1200, 1150, sw), -1), L: armTo(BX, -1, spHand[0], spHand[1], 1) },
    bExtra: { headTilt: eat > 0 && back < 1 ? -.05 + Math.sin(t * 16) * .02 * eat : 0 },
    fR: EM(t, [[ls(2), 'datar', { look: [.8, .2] }]], 5),
    table: c => {
      sendokBudi(c, spHand, lerp(ar, EAT_R, m), back > 0 ? .1 : 1 - m * .9);
      if (t < OFF) flyOn(c, t, { rub: 1 - inv(OFF - .2, OFF, t), dirt: .6 });
      else flyAlong(c, t, OUT_PATH, inv(OFF, OFF + OFFD, t));
      if (sw > 0 && sw < 1) { c.save(); c.globalAlpha = .5 * Math.sin(sw * Math.PI); for (let k = 0; k < 3; k++) line(c, 760 - sw * 220, 1160 + k * 30, 800 - sw * 180, 1170 + k * 30, 8, '#fff'); c.restore(); }
    },
  });
  sfxS(ctx, 'WUSH', 760, 600, 90, win(t, T2.ng, T2.pe + .3), '#fff', .1);
  sfxS(ctx, 'NYAM', 760, 600, 90, win(t, T2.sa + .5, T2.be + .2), '#ffd23a', .1);
});

// ===== 3 Tapi lalatnya balik ke titik yang sama, dan gosok tangan lagi. =====
const T3 = { ba: wt(3, 'balik'), ti: wt(3, 'titik'), sa: wt(3, 'sama'), go: wt(3, 'gosok'), la: wt(3, 'lagi') };
const BACK0 = ls(3) + .1, BACK1 = T3.ti + .15;
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 760, y: 1060, z: 1.6 }], [T3.ba, { x: 740, y: 1080, z: 1.65 }, easeOut], [BACK1, { x: 680, y: 1180, z: 2.4 }, ease], [T3.go, { x: 670, y: 1185, z: 2.7 }, ease], [ls(4), { x: 680, y: 1180, z: 2.9 }, easeIn]]);
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(3), 'sombong', { look: [.5, 0] }], [T3.ba, 'curiga', { look: [.9, -.4] }], [BACK1, 'kaget', { look: [.6, .8] }]], 6),
    armsB: { L: armTo(BX, -1, SP_UP[0], SP_UP[1], 1), R: idleArms(t).R },
    rx: -9999, fR: null,
    plate: c => { const k = win(t, T3.ti - .2, ls(4)); if (k > 0) { c.save(); c.globalAlpha = k; c.setLineDash([12, 10]); circle(c, FLY_P[0], FLY_P[1] + 2, 34 + 4 * Math.sin(t * 8)); c.lineWidth = 6; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); } },
    table: c => {
      sendokBudi(c, SP_UP, SP_UPR, .1);
      if (t < BACK1) flyAlong(c, t, IN_PATH, inv(BACK0, BACK1, t));
      else flyOn(c, t, { rub: inv(T3.go - .1, T3.go + .15, t), dirt: .6, hair: .7 });
    },
  });
  scr(ctx, c => popText(c, 'LAGI!', 330, 520, 110, win(t, T3.la, ls(4) + .2), '#ffd23a', INK, -.08));
});

// ===== 4 Budi penasaran. Dia netesin teh manis di ujung meja. =====
const T4 = { pe: wt(4, 'penasaran'), ne: wt(4, 'netesin'), te: wt(4, 'teh'), uj: wt(4, 'ujung'), me: wt(4, 'meja') };
const DRIP = T4.te, DRIPL = T4.uj + .05;
const GL_H = [878, 1150];                     // tangan Budi memegang gelas
function gelasBudi(c, t, tilt) {             // gelas teh dipegang di tengah, dimiringkan ke kanan
  const rot = tilt * 1.05, s = .45, ox = GL_H[0] - Math.sin(rot) * 85 * s, oy = GL_H[1] + Math.cos(rot) * 85 * s;
  drawGelasTeh(c, ox, oy, s, { rot, fill: .7, t });
  return [ox + Math.sin(rot) * 170 * s + Math.cos(rot) * 40 * s, oy - Math.cos(rot) * 170 * s + Math.sin(rot) * 40 * s];
}
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 760, y: 1150, z: 1.7 }], [ls(4) + .5, { x: 780, y: 1150, z: 1.8 }, easeOut], [T4.ne, { x: 800, y: 1180, z: 2.0 }, ease], [T4.me, { x: 820, y: 1220, z: 2.35 }, ease], [ls(5), { x: 820, y: 1240, z: 2.6 }, easeIn]]);
  const tilt = easeOut(inv(T4.ne - .3, T4.ne + .1, t)) * (1 - inv(T4.me + .3, T4.me + .7, t)), up = inv(ls(4), ls(4) + .5, t);
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(4), 'curiga', { look: [.7, .4] }], [T4.ne, 'licik', { look: [-.6, .7] }]], 7), bExtra: { headTilt: .08 },
    armsB: { L: armTo(BX, -1, GL_H[0], lerp(1290, GL_H[1], up), 1), R: idleArms(t).R },
    rx: -9999, fR: null,
    table: c => {
      flyOn(c, t, { rub: 1, dirt: .6 });
      drawTetesTeh(c, DROP[0], DROP[1] - 2, .8, inv(DRIPL - .02, DRIPL + .1, t));
      const rim = gelasBudi(c, t, tilt);
      tetesJatuh(c, rim[0], rim[1], DROP[1] - 6, inv(DRIP, DRIPL, t), 11);
    },
  });
  sfxS(ctx, 'TES', 760, 620, 96, win(t, DRIPL, ls(5) + .2), '#fff', -.1);
});

// ===== 5 Lalatnya jalan di meja, cuek. Begitu kakinya nginjek teh, mulutnya langsung keluar. =====
const T5 = { ja: wt(5, 'jalan'), cu: wt(5, 'cuek'), ka: wt(5, 'kakinya'), ng: wt(5, 'nginjek'), mu: wt(5, 'mulutnya'), ke: wt(5, 'keluar') };
const WK0 = ls(5) - .2, WK1 = T5.ng;
const flyWalkPos = t => pl(WALK, inv(WK0, WK1, t));
const cam5 = (t) => CKS(t, [[ls(5), { x: 720, y: 1230, z: 3.1 }], [T5.cu, { x: 770, y: 1245, z: 3.3 }, ease], [T5.ng, { x: 825, y: 1250, z: 3.8 }, ease], [T5.ke, { x: 840, y: 1240, z: 4.1 }, easeOut], [ls(6), { x: 860, y: 1260, z: 4.6 }, easeIn]], 1);
const FOOT5 = [DROP[0] + 6, DROP[1] - 2];
SH(ls(5), ls(6), { tr: 'portal', zoomOut: (() => { const p = toScreen(cam5(ls(6)), FOOT5[0], FOOT5[1]); return { x: p[0], y: p[1], r: 120 }; })() }, (ctx, lt, t) => {
  const cam = cam5(t), q = inv(WK0, WK1, t), p = flyWalkPos(t), p2 = pl(WALK, Math.min(1, q + .03));
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(5), 'curiga', { look: [.2, .8] }], [T5.mu, 'takjub', { look: [-.4, .9] }]], 8), bExtra: { headTilt: .1 },
    armsB: idleArms(t), rx: -9999, fR: null,
    table: c => {
      drawTetesTeh(c, DROP[0], DROP[1] - 2, .8, 1);
      drawLalatB(c, p[0], p[1], FS, { t, walk: q < 1 ? 1 : 0, rot: q < 1 ? clamp((p2[1] - p[1]) * .03, -.5, .5) : 0, prob: easeOut(inv(T5.mu, T5.ke + .1, t)), glowFeet: win(t, T5.ng, T5.ke + .6), hair: .8 });
    },
  });
  sfxS(ctx, 'SLURP!', 540, 560, 110, win(t, T5.ke, ls(6) + .2), '#ffd23a', -.1);
});

// ===== 6 Ternyata lalat nyicip pakai kaki. Sekali injak, dia udah tahu itu makanan atau bukan. (dunia mikro kaki) =====
const T6 = { ny: wt(6, 'nyicip'), ka: wt(6, 'kaki'), se: wt(6, 'sekali'), in: wt(6, 'injak'), ma: wt(6, 'makanan'), bu: wt(6, 'bukan') };
function permukaanManis(c, t, y) {                 // genangan teh manis + kristal gula di bawah kaki mikro
  const g = c.createLinearGradient(0, y, 0, y + 400); g.addColorStop(0, '#d8862a'); g.addColorStop(1, '#8a4a14'); c.fillStyle = g; c.fillRect(-200, y, 1500, 900);
  line(c, -200, y, 1500, y, 10, '#f2b25a'); const r = rng(5);
  for (let i = 0; i < 9; i++) { const x = -80 + i * 150 + r() * 40, s = 26 + r() * 16; c.save(); c.translate(x, y + 30 + r() * 80); c.rotate(r()); rrect(c, -s, -s, s * 2, s * 2, 6); fillStroke(c, 'rgba(255,246,216,.85)', 5); c.restore(); }
}
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  mikroLalatBG(ctx, t);
  const cam = CKS(t, [[ls(6), { x: 560, y: 960, z: 1.25 }], [ls(6) + .7, { x: 540, y: 960, z: 1.0 }, easeOut], [T6.se, { x: 540, y: 990, z: 1.05 }, ease], [ls(7), { x: 560, y: 1000, z: 1.12 }, easeIn]], 1);
  applyCam(ctx, cam, 1);
  const stomp = Math.max(0, Math.sin(clamp((t - T6.in) / .35) * Math.PI)) * (t > T6.in ? 1 : 0);
  permukaanManis(ctx, t, 1500);
  drawKakiMikro(ctx, -170, 160, 690, 1420 - stomp * 70, 170, { t, sense: win(t, T6.ny - .1, ls(7), .3) * (.65 + .35 * Math.sin(t * 10)) });
  scr(ctx, c => {
    popText(c, 'LIDAH DI KAKI', 540, 330, 96, win(t, T6.ka, T6.se + .2), '#ffd23a', INK, -.05);
    const k1 = win(t, T6.ma - .1, ls(7) + .3), k2 = win(t, T6.bu - .1, ls(7) + .3);
    if (k1 > 0) { ikonCek(c, 330, 420, 70, k1, true); popText(c, 'MAKANAN', 330, 540, 60, k1, '#fff', INK, 0); }
    if (k2 > 0) { ikonCek(c, 750, 420, 70, k2, false); popText(c, 'BUKAN', 750, 540, 60, k2, '#fff', INK, 0); }
  });
});

// ===== 7 Terus Ibu nunjuk tong sampah di pojok. Lalat yang sama, barusan dari situ. =====
const T7 = { ib: wt(7, 'ibu'), nu: wt(7, 'nunjuk'), to: wt(7, 'tong'), po: wt(7, 'pojok'), la: wt(7, 'lalat'), ba: wt(7, 'barusan'), si: wt(7, 'situ') };
const IX7 = 40, IWALK0 = ls(7) - .2, IWALK1 = T7.nu - .05;
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 300, y: 1080, z: 1.05 }], [T7.nu, { x: 120, y: 1100, z: 1.05 }, ease], [T7.po, { x: 40, y: 1120, z: 1.1 }, ease], [T7.la, { x: 220, y: 1020, z: .86 }, ease], [ls(8), { x: 260, y: 1020, z: .84 }, easeIn]]);
  const wq = inv(IWALK0, IWALK1, t), ix = lerp(-520, IX7, easeOut(wq)), wc = walkCycle(ix + 520, S, 1);
  const pointing = inv(T7.nu, T7.nu + .2, t);
  const trail = inv(T7.la - .1, T7.si, t);
  ruang(ctx, t, cam, {
    lid: .12 + .2 * win(t, T7.to, ls(8)),
    fI: EM(t, [[ls(7), 'datar', { look: [-.6, 0] }], [T7.la, 'curiga', { look: [.7, -.2] }]], 9), ix, iflip: pointing > 0 ? -1 : 1,
    armsI: pointing > 0 ? { R: armTo(ix, -1, ix - 250, 1150, 1), L: idleArms(t).L } : wc.arms, iExtra: wq < 1 ? { legs: wc.legs, bob: wc.bob, lean: wc.lean } : {},
    fR: EM(t, [[ls(7), 'datar', { look: [-.8, 0] }], [T7.ba, 'kaget', { look: [.6, .4] }]], 10),
    fB: EM(t, [[ls(7), 'netral', { look: [.7, .3] }], [T7.ba, 'sadar', { look: [.8, .2] }]], 11), bExtra: { headTilt: Math.sin(t * 14) * .015 * (1 - inv(T7.ba, T7.ba + .2, t)) },
    armsB: { L: armTo(BX, -1, SP_UP[0], SP_UP[1], 1), R: idleArms(t).R },
    front: c => {
      jalurTerbang(c, BIN_PATH, trail);
      if (trail > 0 && trail < 1) drawLalatB(c, ...bez(BIN_PATH, trail), FS * 1.2, { t, fly: 1, a: .55 });
      flyOn(c, t, { rub: 1, dirt: .6 });
    },
    table: c => sendokBudi(c, SP_UP, SP_UPR, .1),
  });
  sfxS(ctx, 'NGUNG...', 540, 500, 90, win(t, T7.la, ls(8) + .2), '#fff', -.06);
});

// ===== 8 Budi berhenti ngunyah. =====
const T8 = { be: wt(8, 'berhenti'), ng: wt(8, 'ngunyah') };
SH(ls(8), ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 760, y: 1130, z: 2.3 }], [T8.be, { x: 770, y: 1120, z: 2.55 }, easeOut], [ls(9), { x: 775, y: 1115, z: 2.75 }, ease]], 1);
  const chew = t < T8.be ? Math.sin(t * 18) * .03 : 0;
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(8), 'netral', { look: [.6, .4] }], [T8.be, 'sadar', { look: [.3, .9], sweat: 1 }]], 12), bExtra: { headTilt: chew, squash: 1 + chew * .4 },
    armsB: { L: armTo(BX, -1, SP_UP[0], SP_UP[1], 1), R: idleArms(t).R }, rx: -9999, fR: null,
    table: c => { sendokBudi(c, SP_UP, SP_UPR, .1); flyOn(c, t, { rub: 1, dirt: .6 }); },
  });
  sfxS(ctx, '!!!', 840, 620, 110, win(t, T8.be + .1, ls(9) + .2), '#ff5a3c', .1);
});

// ===== 9 Jadi begini. Kaki lalat penuh bulu kecil buat nyicip, dan bulu itu bawa apa aja yang barusan dia injak. =====
const T9 = { ja: wt(9, 'jadi'), ka: wt(9, 'kaki'), bu: wt(9, 'bulu'), ny: wt(9, 'nyicip'), b2: wt(9, 'bulu', 0, 1), ba: wt(9, 'bawa'), ap: wt(9, 'apa'), in: wt(9, 'injak') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  mikroLalatBG(ctx, t);
  const cam = CKS(t, [[ls(9), { x: 540, y: 960, z: .9 }], [T9.ka, { x: 540, y: 960, z: 1.0 }, easeOut], [T9.ba, { x: 520, y: 900, z: 1.1 }, ease], [T9.in, { x: 540, y: 880, z: 1.18 }, ease], [ls(10), { x: 560, y: 860, z: 1.25 }, easeIn]], 1);
  applyCam(ctx, cam, 1);
  drawKakiMikro(ctx, -150, 1260, 840, 740, 165, { t, sense: win(t, T9.ny - .1, T9.ba + .2, .2), dirt: easeOut(inv(T9.ba, T9.in, t)) });
  // gelembung kenangan: tong sampah
  const kb = win(t, T9.ap - .2, ls(10) + .3);
  if (kb > 0) { ctx.save(); ctx.translate(820, 420); ctx.scale(backOut(kb), backOut(kb)); circle(ctx, 0, 0, 170); fillStroke(ctx, '#fff8e6', 9); ctx.save(); circle(ctx, 0, 0, 160); ctx.clip(); drawTongSampah(ctx, 0, 110, .7, { lid: .4 }); bau(ctx, t, 0, -70); ctx.restore(); ctx.restore();
    circle(ctx, 640, 600, 24); fillStroke(ctx, '#fff8e6', 7); circle(ctx, 600, 650, 14); fillStroke(ctx, '#fff8e6', 6); }
  scr(ctx, c => popText(c, 'BULU PERASA', 540, 1620, 84, win(t, T9.bu, T9.ba), '#ffd23a', INK, -.04));
});

// ===== 10 Gosok tangan itu dia lagi bersihin kakinya, biar bisa nyicip lagi. Di atas nasi kamu. =====
const T10 = { go: wt(10, 'gosok'), be: wt(10, 'bersihin'), bi: wt(10, 'biar'), di: wt(10, 'di'), at: wt(10, 'atas'), na: wt(10, 'nasi'), ka: wt(10, 'kamu') };
const SPECK = (() => { const r = rng(77), a = []; for (let i = 0; i < 26; i++) a.push({ x: FLY_P[0] + 30 + (r() - .5) * 120, y: FLY_P[1] + 6 + r() * 26, t0: r(), c: r() < .5 }); return a; })();
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 670, y: 1200, z: 4.4 }], [ls(10) + .6, { x: 665, y: 1205, z: 4.0 }, easeOut], [T10.at, { x: 668, y: 1215, z: 4.1 }, ease], [T10.ka, { x: 700, y: 1170, z: 2.1 }, ease], [ls(11), { x: 710, y: 1160, z: 2.0 }, easeIn]], 1);
  const sh = inv(T10.be, T10.at, t);
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(10), 'sadar', { look: [.3, .9] }], [T10.ka, 'meringis']], 13),
    armsB: { L: armTo(BX, -1, SP_UP[0], SP_UP[1], 1), R: idleArms(t).R }, rx: -9999, fR: null,
    plate: c => SPECK.forEach(s => { const k = inv(s.t0 * .8, s.t0 * .8 + .15, sh); if (k <= 0) return; const fy = lerp(FLY_P[1] - 30, s.y, easeIn(k)), fx = lerp(FLY_P[0] + 30, s.x, k);
      circle(c, fx, fy, 3.2); c.fillStyle = s.c ? LLP.germ : LLP.dirt; c.fill(); c.lineWidth = 1.2; c.strokeStyle = INK; c.stroke(); }),
    table: c => { sendokBudi(c, SP_UP, SP_UPR, .1); flyOn(c, t, { rub: 1, dirt: 1, shed: sh * .9, hair: .9 }); },
  });
  sfxS(ctx, 'SREK SREK', 300, 560, 80, win(t, T10.go, T10.be + .6), '#ffd23a', -.08);
  scr(ctx, c => popText(c, 'DI NASI KAMU', 540, 520, 96, win(t, T10.na, ls(11) + .2), '#ff5a3c', INK, -.05));
});

// ===== 11 Kayak nyicip sambal pakai jari habis megang tong sampah, terus jarinya dilap di piringmu. =====
const T11 = { ka: wt(11, 'kayak'), ny: wt(11, 'nyicip'), sa: wt(11, 'sambal'), ja: wt(11, 'jari'), me: wt(11, 'megang'), to: wt(11, 'tong'), te: wt(11, 'terus'), di: wt(11, 'dilap'), pi: wt(11, 'piringmu') };
const RX11 = 480;
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 470, y: 1140, z: 1.6 }], [T11.sa, { x: 430, y: 1150, z: 1.7 }, easeOut], [T11.me, { x: 450, y: 1110, z: 1.55 }, ease], [T11.di, { x: 590, y: 1150, z: 1.7 }, ease], [ls(12), { x: 610, y: 1150, z: 1.8 }, easeIn]]);
  const COB = [330, LL.top - 22];
  // urutan tangan kanan Rani: colek sambal -> cicip -> (kenangan tong sampah) -> lap di piring Budi
  let hand = [RX11 + 80, 1240];
  const dip = inv(T11.ny - .2, T11.sa + .1, t), taste = inv(T11.sa + .25, T11.ja + .2, t), wipe = inv(T11.te, T11.di + .1, t);
  if (t < T11.sa + .25) hand = [lerp(RX11 + 80, COB[0] + 20, easeOut(dip)), lerp(1240, COB[1], easeOut(dip))];
  else if (t < T11.te) hand = [lerp(COB[0] + 20, RX11 + 30, easeOut(taste)), lerp(COB[1], 1140, easeOut(taste))];
  else { const rub = t > T11.di ? Math.sin((t - T11.di) * 16) * 26 : 0; hand = [lerp(RX11 + 30, PL[0] - 70 + rub, easeOut(wipe)), lerp(1140, PL[1] - 36, easeOut(wipe))]; }
  ruang(ctx, t, cam, {
    cobek: 1, rx: RX11,
    fR: EM(t, [[ls(11), 'datar', { look: [-.6, .5] }], [T11.ja, 'lega'], [T11.te, 'licik', { look: [.7, .4] }]], 14),
    armsR: { R: armTo(RX11, 1, hand[0], hand[1], 1), L: idleArms(t).L },
    fB: EM(t, [[ls(11), 'curiga', { look: [.8, .3] }], [T11.di, 'kaget', { look: [.7, .8] }]], 15),
    armsB: idleArms(t), bExtra: { headTilt: t > T11.di ? .1 : 0 },
    table: c => { circle(c, hand[0], hand[1], 18); c.fillStyle = t > T11.sa ? LLP.sambal : INK; c.fill(); },
  });
  // kenangan: jari habis megang tong sampah
  const kb = win(t, T11.me - .15, T11.te + .2);
  scr(ctx, c => { if (kb <= 0) return; c.save(); c.translate(820, 470); c.scale(backOut(kb), backOut(kb)); circle(c, 0, 0, 165); fillStroke(c, '#fff8e6', 9); c.save(); circle(c, 0, 0, 156); c.clip(); drawTongSampah(c, 0, 120, .7, { lid: .1 }); bau(c, t, 0, -60);
    c.beginPath(); c.moveTo(-200, -40); c.lineTo(-40, -72); c.lineWidth = 22; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); circle(c, -40, -72, 18); c.fillStyle = INK; c.fill(); c.restore(); c.restore(); });
  sfxS(ctx, 'EEH!', 820, 560, 110, win(t, T11.di + .1, ls(12) + .2), '#ff5a3c', .1);
});

// ===== 12 Ibu nutup nasinya pakai tudung saji. Tapi buat Budi, udah telat. Soalnya tadi, =====
const T12 = { ib: wt(12, 'ibu'), nu: wt(12, 'nutup'), tu: wt(12, 'tudung'), sa: wt(12, 'saji'), ta: wt(12, 'tapi'), bu: wt(12, 'budi'), te: wt(12, 'telat'), so: wt(12, 'soalnya') };
const IX12 = 470;
SH(ls(12), T12.so, { tr: 'dissolve', xt: .2 }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 560, y: 1100, z: 1.45 }], [T12.tu, { x: 600, y: 1130, z: 1.55 }, easeOut], [T12.ta, { x: 640, y: 1130, z: 1.6 }, ease], [T12.so, { x: 690, y: 1120, z: 1.8 }, ease]]);
  const down = easeOut(inv(T12.nu - .1, T12.sa, t));
  const knob = [lerp(PL[0] - 40, PL[0], down), lerp(1040, PL[1] - 118 * .72 + 8, down)];
  ruang(ctx, t, cam, {
    ix: IX12, fI: EM(t, [[ls(12), 'netral', { look: [.7, .4] }], [T12.sa, 'lega']], 16),
    armsI: { R: armTo(IX12, 1, knob[0], knob[1] - 14, -1), L: idleArms(t).L },
    fB: EM(t, [[ls(12), 'sadar', { look: [-.4, .6] }], [T12.ta, 'meringis', { sweat: 1 }]], 17), bExtra: { headTilt: t > T12.ta ? Math.sin(t * 20) * .02 : 0 },
    armsB: t > T12.ta ? { L: armTo(BX, -1, BX - 30, 1290, 1), R: armTo(BX, -1, BX + 20, 1300, 1) } : idleArms(t), rx: -9999, fR: null,
    table: c => drawTudung(c, knob[0], knob[1] + 118 * .72, .72),
  });
  // muka hijau Budi
  inCam(ctx, cam, c => { const k = inv(T12.ta, T12.bu + .3, t); if (k > 0) { c.save(); c.globalAlpha = .35 * k; circle(c, BX, FT - .765 * S, .19 * S); c.fillStyle = '#7cc94a'; c.fill(); c.restore(); } });
  sfxS(ctx, 'KRUCUK', 820, 1580, 80, win(t, T12.te, T12.so + .2), '#7cc94a', .08);
  scr(ctx, c => popText(c, 'TELAT', 330, 520, 110, win(t, T12.te - .05, T12.so + .3), '#ff5a3c', INK, -.06));
});

// ===== 13 LOOP: hook dengan waktu negatif (lalat terbang dari tong sampah), frame terakhir = frame 0 =====
SH(T12.so, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));
